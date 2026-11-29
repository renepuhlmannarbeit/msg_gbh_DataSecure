import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { capturePackageSmokeScope, removePackageSmokeScope } from './helpers/standalone-package-scope.mjs';
import vm from 'node:vm';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { derivePdfjsTextPaintModule, PDFJS_TEXT_PAINT_HOOK } from '../scripts/lib/pdfjs-text-paint-hook.mjs';

const require = createRequire(import.meta.url);
const { bindTextRuns, classifyPdfTextVisibility, wordCandidates } = require('../plugins/data-secure/server/standalone/pdf-text-visibility');
const { uncoveredOcrText, renderPdfOcrLayer, nativeColumnOrder, nativePaintedPhraseRegions,
  coincidentNativePhraseCandidates } = require('../plugins/data-secure/server/standalone/pdf-text-layout');
const { contactQuality } = require('../plugins/data-secure/server/standalone/ocr-quality');
const { contactSpans } = require('../plugins/data-secure/server/core/ocr-contact-review');
const { attachContactCrops } = require('../plugins/data-secure/server/standalone/ocr-contact-crops');
const { renderPdfNativeWordEvidence } = require('../plugins/data-secure/server/standalone/pdf-ocr-native-words');
const { observePdfArtifactPrefix, provePdfArtifactWords } = require('../plugins/data-secure/server/standalone/pdf-artifact-ocr');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pdfRoot = path.join(root, 'native', 'pdfjs', 'pilot', 'node_modules', 'pdfjs-dist');
const original = fs.readFileSync(path.join(pdfRoot, 'legacy', 'build', 'pdf.mjs'));
assert.equal(PDFJS_TEXT_PAINT_HOOK.version, 4, 'operator identity augments the pinned text-paint derivative');
assert.throws(() => derivePdfjsTextPaintModule(Buffer.concat([original, Buffer.from(' ')])), /SOURCE_MISMATCH/u);
const canvasApi = require('../native/ocr/pilot/node_modules/@napi-rs/canvas');
for (const key of ['DOMMatrix', 'Path2D', 'ImageData']) globalThis[key] = canvasApi[key];
const derived = derivePdfjsTextPaintModule(original);
// Only this invocation's new derivative scratch is removed after every group
// succeeds. Failed runs retain their own evidence; older temp dirs are untouched.
const scope = fs.mkdtempSync(path.join(root, '.tmp-standalone-package-pdf-visibility-'));
const ownedScope = capturePackageSmokeScope(root, scope);
const moduleFile = path.join(scope, 'pdf.mjs');
fs.writeFileSync(moduleFile, derived, { flag: 'wx' });
const pdfjs = await import(pathToFileURL(moduleFile).href);
pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(path.join(pdfRoot, 'legacy', 'build', 'pdf.worker.mjs')).href;
class CanvasFactory {
  create(width, height) { const canvas = canvasApi.createCanvas(width, height); return { canvas, context: canvas.getContext('2d') }; }
  reset(value, width, height) { value.canvas.width = width; value.canvas.height = height; }
  destroy(value) { value.canvas.width = 1; value.canvas.height = 1; value.canvas = null; value.context = null; }
}
function pdf(stream, { wrongToUnicode = false, unusedBlend = false, pattern = false } = {}) {
  // Font glyph painting stays ABC; the syntactically valid but incorrect
  // semantic CMap claims XYZ. Native TextContent and glyph.unicode share it.
  const cmap = '/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /SyntheticMap def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n3 beginbfchar\n<41> <0058>\n<42> <0059>\n<43> <005A>\nendbfchar\nendcmap\nCMapName currentdict /CMap defineresource pop\nend end';
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 400 300] /Resources << /Font << /F1 5 0 R >> /ExtGState << /GS0 << /ca 0 /CA 0 >> /GSweak << /ca 0.000000001 /CA 0.000000001 >> ${unusedBlend ? '/UnusedBlend << /BM /Multiply >>' : ''} >> ${pattern ? '/Pattern << /Pat 7 0 R >>' : ''} >> /Contents 4 0 R >>`,
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
    `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding ${wrongToUnicode ? '/ToUnicode 6 0 R' : ''} >>`,
    `<< /Length ${Buffer.byteLength(cmap)} >>\nstream\n${cmap}\nendstream`];
  if (pattern) {
    const paint = '0 0 1 rg 0 0 5 5 re f';
    objects.push(`<< /Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 5 5] /XStep 5 /YStep 5 /Resources << >> /Length ${Buffer.byteLength(paint)} >>\nstream\n${paint}\nendstream`);
  }
  let output = '%PDF-1.7\n'; const offsets = [0];
  for (const [index, value] of objects.entries()) { offsets.push(Buffer.byteLength(output)); output += `${index + 1} 0 obj\n${value}\nendobj\n`; }
  const start = Buffer.byteLength(output);
  output += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.slice(1).map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;
  return new Uint8Array(Buffer.from(output));
}
async function check(name, stream, expected, options = {}) {
  const task = pdfjs.getDocument({ data: pdf(stream, { wrongToUnicode: options.wrongToUnicode === true }), CanvasFactory,
    isEvalSupported: false, stopAtErrors: true, disableAutoFetch: true,
    disableStream: true, disableRange: true, useWorkerFetch: false, useSystemFonts: false,
    enableXfa: false, verbosity: 0, standardFontDataUrl: path.join(pdfRoot, 'standard_fonts').replaceAll('\\', '/') + '/' });
  const document = await task.promise;
  try {
    const page = await document.getPage(1), text = await page.getTextContent({ disableNormalization: true });
    const result = await classifyPdfTextVisibility({ page, textItems: text.items,
      viewport: page.getViewport({ scale: 1 }), createCanvas: canvasApi.createCanvas,
      setTextPaintObserver: pdfjs.setDataSecureTextPaintObserver,
      annotationMode: pdfjs.AnnotationMode.DISABLE, ...options });
    assert.deepEqual(result.items.filter(item => item.str.trim()).map(item => item.str), expected, name);
    console.log(`PASS ${name}`);
    return result;
  } finally { await task.destroy(); }
}

await check('visible ordinary text retained', 'BT /F1 20 Tf 30 200 Td (Visible) Tj ET', ['Visible']);
await check('Tr3 native hidden text excluded', 'BT /F1 20 Tf 3 Tr 30 200 Td (Hidden) Tj ET', []);
await check('zero alpha native text excluded', 'q /GS0 gs BT /F1 20 Tf 30 200 Td (Hidden) Tj ET Q', []);
await check('later white paint hides text', 'BT /F1 20 Tf 30 200 Td (Hidden) Tj ET 1 1 1 rg 0 0 400 300 re f', []);
await check('merged hidden and visible operations remain unknown', 'BT /F1 20 Tf 30 200 Td 3 Tr (Hidden) Tj 0 Tr (Visible) Tj ET', ['HiddenVisible']);
await check('partially covered text retained', 'BT /F1 20 Tf 30 200 Td (Visible) Tj ET 1 1 1 rg 30 190 10 40 re f', ['Visible']);
await check('clipping text is unknown and retained', 'BT /F1 20 Tf 7 Tr 30 200 Td (Hidden) Tj ET', ['Hidden']);
await check('probe budget exhausted retains native text', 'BT /F1 20 Tf 3 Tr 30 200 Td (Hidden) Tj ET', ['Hidden'], { maxProbes: 0 });
await check('repeated text at separate positions not removed', 'BT /F1 20 Tf 30 200 Td (Same) Tj 0 -30 Td (Same) Tj ET', ['Same', 'Same']);
await check('rotated hidden glyph excluded', 'BT /F1 20 Tf 0.7 0.7 -0.7 0.7 100 100 Tm 3 Tr (R) Tj ET', []);
await check('rotated visible glyph retained', 'BT /F1 20 Tf 0.7 0.7 -0.7 0.7 100 100 Tm (R) Tj ET', ['R']);
await check('shared document budget exhausted retains text', 'BT /F1 20 Tf 3 Tr 30 200 Td (Hidden) Tj ET', ['Hidden'],
  { budget: { remainingProbes: 0, remainingPixels: 100_000_000 } });
await check('tiny legitimate native text retained despite zero final pixels', 'BT /F1 0.001 Tf 30 200 Td (Tiny) Tj ET', ['Tiny']);
await check('white native text is unknown and retained', '1 1 1 rg BT /F1 20 Tf 30 200 Td (White) Tj ET', ['White']);
await check('near-transparent native text retained', 'q /GSweak gs BT /F1 20 Tf 30 200 Td (Weak) Tj ET Q', ['Weak']);

const spaced = await check('spaced native words retained', 'BT /F1 20 Tf 30 200 Td (Alpha          Beta) Tj ET', ['Alpha', 'Beta']);
assert.deepEqual(spaced.wordRegions.map(region => region.text), ['Alpha', 'Beta']);
const [alphaRegion, betaRegion] = spaced.wordRegions;
assert.ok(alphaRegion.x1 + 20 < betaRegion.x0, 'large whitespace is not a covered region');
const graphic = { x0: alphaRegion.x1 + 5, y0: alphaRegion.y0, x1: alphaRegion.x1 + 20, y1: alphaRegion.y1 };
const ocr = { text: 'Alpha Alpha Beta', blocks: [{ paragraphs: [{ lines: [{ text: 'Alpha Alpha Beta', words: [
  { text: 'Alpha', bbox: alphaRegion }, { text: 'Alpha', bbox: graphic }, { text: 'Beta', bbox: betaRegion }
] }] }] }] };
assert.equal(uncoveredOcrText(ocr, spaced.wordRegions, { singleTokenOnly: true }).trim(), 'Alpha',
  'graphic word in whitespace survives exact native-word deduplication');
console.log('PASS actual glyph word bounds do not bridge whitespace');

const kerning = await check('numeric TJ advances remain literal', 'BT /F1 20 Tf 30 200 Td [(Alpha) -1500 (Beta)] TJ ET', ['Alpha', 'Beta']);
assert.deepEqual(kerning.wordRegions.map(region => region.text), ['Alpha', 'Beta']);
assert.ok(kerning.wordRegions[0].x1 + 20 < kerning.wordRegions[1].x0);
for (const gap of [-150, -200, -240, -250]) {
  const split = await check(`TJ ${gap} cannot suppress a token absent from native text`,
    `BT /F1 20 Tf 30 200 Td [(Alpha) ${gap} (Beta)] TJ ET`, ['Alpha Beta']);
  assert.ok(!split.wordRegions.some(region => region.text === 'AlphaBeta'));
  const ocr = { text: 'AlphaBeta\n', blocks: [{ paragraphs: [{ lines: [{ text: 'AlphaBeta\n', words: [
    { text: 'AlphaBeta', bbox: { x0: 31, y0: 85, x1: 120, y1: 105 } }
  ] }] }] }] };
  assert.equal(uncoveredOcrText(ocr, split.wordRegions, { singleTokenOnly: true }), ocr.text);
}
const repeated = await check('repeated native words keep separate word regions', 'BT /F1 20 Tf 30 200 Td (Same Same) Tj ET', ['Same Same']);
assert.deepEqual(repeated.wordRegions.map(region => region.text), ['Same', 'Same']);
assert.ok(repeated.wordRegions[0].x1 < repeated.wordRegions[1].x0);
const mixedCover = await check('hidden word in visible native item is not OCR coverage',
  'BT /F1 20 Tf 30 200 Td (Alpha Beta) Tj ET 1 1 1 rg 85 190 65 40 re f', ['Alpha Beta']);
assert.deepEqual(mixedCover.wordRegions.map(region => region.text), ['Alpha']);
assert.equal(mixedCover.paintedPhraseIndices.size, 0, 'one visible word cannot prove a partly covered phrase');
console.log('PASS per-word visibility and repeated-position countercases');

const viewport = { convertToViewportPoint: (x, y) => [x, y] };
const item = { str: 'A', dir: 'ltr', transform: [10, 0, 0, 10, 5, 6], fontName: 'F' };
const run = { text: 'A', eligible: true, baseline: [5, 6], fontName: 'F' };
assert.deepEqual(bindTextRuns([item], [run, run], viewport), [], 'ambiguous renderer runs remain unknown');
assert.deepEqual(bindTextRuns([item, item], [run], viewport), [], 'merged native items remain unknown');
assert.deepEqual(bindTextRuns([{ ...item, dir: 'rtl' }], [run], viewport), [], 'RTL remains unknown');
assert.deepEqual(bindTextRuns(Array.from({ length: 10001 }, () => item), [run], viewport), [], 'oversized item set remains unknown');
assert.deepEqual(bindTextRuns([item], Array.from({ length: 4097 }, () => run), viewport), [], 'oversized render set remains unknown');
assert.deepEqual(bindTextRuns(Array.from({ length: 1000 }, () => item), Array.from({ length: 1000 }, () => run), viewport), [],
  'comparison budget terminates ambiguous binding without guessing');
console.log('PASS conservative matching and source pin negatives');

const splitVisible = 'BT /F1 20 Tf 30 130 Td (Alpha Beta ) Tj 0.2 0.2 0.2 rg (Gamma Delta) Tj ET';
const wantedSplit = new Map([[0, new Set(['Alpha', 'Beta', 'Gamma', 'Delta'])]]);
const splitProof = await check('same-baseline native line binds distinct paint runs', splitVisible,
  ['Alpha Beta Gamma Delta'], { focusWords: wantedSplit });
assert.deepEqual(splitProof.focusedWordRegions.map(region => region.text), ['Alpha', 'Beta', 'Gamma', 'Delta']);
const splitItem = splitProof.items[0];
const existingOwner = { ...splitItem, str: 'Alpha Beta' };
const competing = await check('competing complete owners block reuse by a split line', splitVisible,
  ['Alpha Beta Gamma Delta', 'Alpha Beta', 'Alpha Beta'],
  { textItems: [splitItem, existingOwner, existingOwner], focusWords: wantedSplit });
assert.deepEqual(competing.focusedWordRegions, []);
const alternativeSplit = { ...splitItem, str: 'Al pha Beta Gamma Delta' };
const competingSplit = await check('an unfocused but coincident split owner blocks glyph reuse', splitVisible,
  ['Alpha Beta Gamma Delta', 'Al pha Beta Gamma Delta'],
  { textItems: [splitItem, alternativeSplit], focusWords: wantedSplit });
assert.deepEqual(competingSplit.focusedWordRegions, []);
const protectedPixels = await check('an opaque cover blocks evidence for the hidden word in a focused line',
  splitVisible + ' 1 1 1 rg 30 115 56 50 re f', ['Alpha Beta Gamma Delta'], { focusWords: wantedSplit });
assert.ok(!protectedPixels.focusedWordRegions.some(region => region.text === 'Alpha'));
assert.ok(protectedPixels.focusedWordRegions.some(region => region.text === 'Delta'));
let focusedObserver, proofImage;
const focusedEvent = { ...run, geometryEligible: true, glyphCount: 1, baseline: [5, 12], renderMode: 0,
  glyphs: [{ index: 0, text: 'A', space: false, supported: true, x0: 5, x1: 10, baseline: 12, height: 9 }] };
const focusedViewport = { ...viewport, width: 24, height: 24 };
for (const changesOutsideWord of [false, true]) {
  const model = await classifyPdfTextVisibility({
    page: { render: () => {
      const masked = focusedObserver(focusedEvent).suppressGlyphs;
      proofImage = new Uint8ClampedArray(24 * 24 * 4);
      if (masked) {
        proofImage[(9 * 24 + 7) * 4] = 255;
        if (changesOutsideWord) proofImage[(23 * 24 + 23) * 4] = 255;
      }
      return { promise: Promise.resolve() };
    } },
    viewport: focusedViewport,
    textItems: [{ ...item, transform: [10, 0, 0, 10, 5, 12] }],
    createCanvas: () => ({ width: 24, height: 24, getContext: () => ({
      clearRect() {}, getImageData: () => ({ data: proofImage })
    }) }),
    setTextPaintObserver: next => { focusedObserver = next; },
    focusWords: new Map([[0, new Set(['A'])]])
  });
  assert.equal(model.focusedWordRegions.length, changesOutsideWord ? 0 : 1);
}
console.log('PASS full-frame pixel proof rejects an unrelated counterfactual paint change');

for (const value of ['Alpha\u0000Beta', 'Alpha\u0080Beta', 'Alpha\uFFFFBeta', 'Alpha\uE001Beta', 'Alpha\uFFFDBeta']) {
  assert.deepEqual(wordCandidates({ geometryEligible: true, glyphCount: 1, glyphs: [{ index: 0, text: value,
    supported: true, space: false, x0: 5, x1: 50, baseline: 30, height: 10 }] }), [],
  'a token affected by extraction hygiene cannot authorize suppression before OCR hygiene');
}
console.log('PASS undecodable or hygiene-changing tokens cannot authorize OCR suppression');

let allocations = 0;
const exhausted = await classifyPdfTextVisibility({ page: {}, textItems: [item],
  viewport: { width: 20, height: 20 }, createCanvas: () => { allocations++; throw new Error('MUST_NOT_ALLOCATE'); },
  setTextPaintObserver() {}, budget: { remainingProbes: 0, remainingPixels: 0 } });
assert.equal(exhausted.items.length, 1); assert.equal(allocations, 0);
const tooLate = await classifyPdfTextVisibility({ page: {}, textItems: [item],
  viewport: { width: 20, height: 20 }, createCanvas: () => { allocations++; throw new Error('MUST_NOT_ALLOCATE'); },
  setTextPaintObserver() {}, budget: { remainingProbes: 10, remainingPixels: 10000, stopAt: 0 },
  focusWords: new Map([[0, new Set(['A'])]]) });
assert.deepEqual(tooLate.focusedWordRegions, []); assert.equal(allocations, 0);
console.log('PASS exhausted document budget skips allocation and rendering');

let unboundRenders = 0;
const sharedUnboundBudget = { remainingProbes: 1, remainingPixels: 400 };
for (let pageNumber = 0; pageNumber < 4; pageNumber++) {
  const canvas = { width: 20, height: 20, getContext: () => ({ clearRect() {},
    getImageData: () => ({ data: new Uint8ClampedArray(1600) }) }) };
  const actual = await classifyPdfTextVisibility({ page: { render: () => { unboundRenders++; return { promise: Promise.resolve() }; } },
    textItems: [{ ...item, dir: 'rtl' }], viewport: { width: 20, height: 20, convertToViewportPoint: (x, y) => [x, y] },
    createCanvas: () => canvas, setTextPaintObserver() {}, budget: sharedUnboundBudget });
  assert.equal(actual.items.length, 1);
}
assert.equal(unboundRenders, 1, 'even an unbindable baseline render consumes the shared document budget');
assert.deepEqual(sharedUnboundBudget, { remainingProbes: 0, remainingPixels: 0 });
console.log('PASS baseline and unbindable-page rendering is charged to the shared budget');

let observer = null, renderCount = 0;
const fakeItems = [item, { ...item, str: 'B', transform: [10, 0, 0, 10, 10, 6] }];
const fakeCanvas = { width: 20, height: 20, getContext: () => ({ clearRect() {}, getImageData: () => ({ data: new Uint8ClampedArray(1600) }) }) };
const fakePage = { render: () => ({ promise: Promise.resolve().then(() => {
  renderCount++;
  observer(run);
  observer({ ...run, text: renderCount === 4 ? 'Changed' : 'B', baseline: [10, 6] });
}) }) };
const unstable = await classifyPdfTextVisibility({ page: fakePage, textItems: fakeItems,
  viewport: { ...viewport, width: 20, height: 20 }, createCanvas: () => fakeCanvas,
  setTextPaintObserver: value => { observer = value; }, annotationMode: 0 });
assert.equal(unstable.hiddenIndices.size, 0, 'later event mismatch invalidates earlier classifications');
assert.equal(unstable.items.length, 2);
assert.equal(observer, null, 'observer released');
console.log('PASS event reproducibility failure discards all prior classifications');

let paintEvents = 0;
const unstableColor = await check('actual solid-paint event change invalidates geometry evidence',
  'BT /F1 20 Tf 3 Tr 30 200 Td (Alpha Beta) Tj ET', ['Alpha Beta'], {
    setTextPaintObserver: observer => pdfjs.setDataSecureTextPaintObserver(observer ? event => {
      const color = ++paintEvents === 1 ? '#000000' : '#ff0000';
      return observer(Object.freeze({ ...event, solidFillColor: color }));
    } : null)
  });
assert.equal(unstableColor.hiddenIndices.size, 0); assert.deepEqual(unstableColor.wordRegions, []);

async function renderOcrPixels(stream, ocrRaster, wrongToUnicode = false, phraseProof = false) {
  const task = pdfjs.getDocument({ data: pdf(stream, { wrongToUnicode }), CanvasFactory,
    isEvalSupported: false, stopAtErrors: true, disableAutoFetch: true,
    disableStream: true, disableRange: true, useWorkerFetch: false, useSystemFonts: false,
    enableXfa: false, verbosity: 0, standardFontDataUrl: path.join(pdfRoot, 'standard_fonts').replaceAll('\\', '/') + '/' });
  const document = await task.promise;
  const canvas = canvasApi.createCanvas(400, 300);
  try {
    const page = await document.getPage(1), content = await page.getTextContent({ disableNormalization: true });
    const viewport = page.getViewport({ scale: 1 });
    if (ocrRaster) await renderPdfOcrLayer({ page, canvas, viewport, annotationMode: pdfjs.AnnotationMode.DISABLE });
    else await page.render({ canvasContext: canvas.getContext('2d'), viewport, background: 'white', annotationMode: pdfjs.AnnotationMode.DISABLE }).promise;
    const analysis = phraseProof ? await classifyPdfTextVisibility({ page, textItems: content.items, viewport,
      createCanvas: canvasApi.createCanvas, setTextPaintObserver: pdfjs.setDataSecureTextPaintObserver,
      annotationMode: pdfjs.AnnotationMode.DISABLE,
      ...(phraseProof === 'focused' ? { phraseIndices: new Set([content.items.findIndex(item => item.str?.trim())]) } : {}) }) : undefined;
    const retained = content.items.map(item => item.str).join('\n');
    return { pixels: Uint8ClampedArray.from(canvas.getContext('2d').getImageData(0, 0, 400, 300).data), png: canvas.toBuffer('image/png'),
      nativeRegions: nativePaintedPhraseRegions(content.items, content.styles, viewport, analysis?.paintedPhraseIndices || [], retained,
        phraseProof === 'focused' ? analysis.paintedPhraseWords : undefined),
      candidateIndices: data => coincidentNativePhraseCandidates(data, content.items, content.styles, viewport, retained),
      wordRegions: analysis?.wordRegions || [],
      native: content.items.filter(item => item.str).map(item => item.str),
      ordered: nativeColumnOrder(content.items, viewport).filter(item => item.str).map(item => item.str) };
  } finally { canvas.width = 1; canvas.height = 1; await task.destroy(); }
}

const rasterAndVector = 'q 80 0 0 40 200 150 cm BI /W 2 /H 2 /CS /RGB /BPC 8 /F /AHx ID FF000000FF000000FF000000> EI Q 0 0 1 rg 240 80 40 30 re f';
const nativeStream = '0 0 0 rg BT /F1 20 Tf 30 200 Td (Native address 42) Tj ET';
const rasterExpected = await renderOcrPixels(rasterAndVector, false);
const ordinary = await renderOcrPixels(`${rasterAndVector} ${nativeStream}`, false);
const rasterUnchanged = await renderOcrPixels(`${rasterAndVector} ${nativeStream}`, true);
assert.deepEqual(rasterUnchanged.native, ['Native address 42'], 'complete native transcript remains available');
assert.deepEqual(rasterUnchanged.pixels, ordinary.pixels,
  'actual pinned PDF.js OCR raster preserves every original native/raster/vector pixel');
assert.notDeepEqual(ordinary.pixels, rasterExpected.pixels, 'counterfactual is causal, ordinary renderer does paint native glyphs');
console.log('PASS actual single-render OCR raster preserves all native/raster/vector paint and native text');

const glyphStream = `${rasterAndVector} 0 0 0 rg BT /F1 40 Tf 30 180 Td (ABC) Tj ET`;
const correctGlyphs = await renderOcrPixels(glyphStream, false);
const wrongMap = await renderOcrPixels(glyphStream, false, true);
const wrongMapOcr = await renderOcrPixels(glyphStream, true, true);
assert.deepEqual(correctGlyphs.native, ['ABC']); assert.deepEqual(wrongMap.native, ['XYZ']);
assert.deepEqual(wrongMap.pixels, correctGlyphs.pixels, 'ToUnicode changes semantic text but not visible ABC glyphs');
assert.deepEqual(wrongMapOcr.pixels, wrongMap.pixels, 'OCR must still see the complete visible ABC despite Unicode agreement on XYZ');
assert.notDeepEqual(wrongMapOcr.pixels, rasterExpected.pixels, 'visible glyphs cannot disappear into the graphics-only raster');
const wrongRegions = await check('wrong ToUnicode retains native search text without owning differently OCR-read glyphs',
  glyphStream, ['XYZ'], { wrongToUnicode: true });
assert.equal(wrongRegions.wordRegions.length, 1);
const independentAbc = { text: 'ABC\n', blocks: [{ paragraphs: [{ lines: [{ text: 'ABC\n', words: [
  { text: 'ABC', bbox: wrongRegions.wordRegions[0] }
] }] }] }] };
assert.equal(uncoveredOcrText(independentAbc, wrongRegions.wordRegions, { singleTokenOnly: true }), independentAbc.text,
  'exact post-OCR comparison retains independently read ABC rather than trusting the same untrusted ToUnicode twice');
console.log('PASS actual wrong-ToUnicode regression retains visible ABC pixels and exact differing OCR text');

const tableStream = 'BT /F1 16 Tf 10 250 Td (Name) Tj 170 0 Td (Account) Tj ET ' +
  'BT /F1 16 Tf 10 225 Td (Anna) Tj 170 0 Td (111) Tj ET ' +
  'BT /F1 16 Tf 10 200 Td (Bob) Tj 170 0 Td (222) Tj ET';
const tableNative = await renderOcrPixels(tableStream, true);
assert.deepEqual(tableNative.native.filter(text => text.trim()), ['Name', 'Account', 'Anna', '111', 'Bob', '222']);
assert.deepEqual(tableNative.ordered, tableNative.native,
  'actual pinned PDF.js table TextContent retains row-bound names/accounts rather than column prose');
console.log('PASS actual native table regression preserves Anna/111 and Bob/222 row binding');

for (const stream of [
  'BT /F1 20 Tf 3 Tr 30 200 Td (Search text) Tj ET',
  'BT /F1 20 Tf 7 Tr 30 200 Td (Clip text) Tj ET 0 0 1 rg 0 0 400 300 re f',
  'BT /F1 20 Tf 0.7 0.7 -0.7 0.7 100 100 Tm (Rotated) Tj ET',
  'q /GSweak gs BT /F1 20 Tf 30 200 Td (Weak) Tj ET Q'
]) {
  const original = await renderOcrPixels(stream, false), actual = await renderOcrPixels(stream, true);
  assert.deepEqual(actual.pixels, original.pixels, 'unknown/invisible/clipping/rotated/weak paint unchanged');
  assert.deepEqual(actual.native, original.native, 'search text always retained');
}
console.log('PASS actual clipping, rotation, transparent and invisible search-layer safety negatives');

// Real local Tesseract7/PSM3 countercase. Rasterize a separate text source into
// an inline PDF image (no native text layer for these words), then place native
// ABC with the incorrect XYZ map over a different area. Both independent image
// words and the visible differently mapped glyphs must reach the OCR result.
const imageText = await renderOcrPixels('BT /F1 32 Tf 30 60 Td (IMAGE DETAIL) Tj ET', false);
const rgb = Buffer.alloc(400 * 300 * 3);
for (let source = 0, destination = 0; source < imageText.pixels.length; source += 4) {
  rgb[destination++] = imageText.pixels[source]; rgb[destination++] = imageText.pixels[source + 1]; rgb[destination++] = imageText.pixels[source + 2];
}
const imageStream = `q 400 0 0 300 0 0 cm BI /W 400 /H 300 /CS /RGB /BPC 8 /F /AHx ID ${rgb.toString('hex')}> EI Q`;
const completeImageStream = `${imageStream} 0 0 0 rg BT /F1 40 Tf 30 180 Td (ABC) Tj ET`;
const completeImage = await renderOcrPixels(completeImageStream, true, true);
assert.deepEqual(completeImage.native, ['XYZ'], 'genuine image words are not present in native TextContent');
const completeRegions = await check('mixed inline image obtains its own source-bound native word regions',
  completeImageStream, ['XYZ'], { wrongToUnicode: true });
const modelRoot = path.join(root, 'native/ocr/pilot');
const lock = JSON.parse(fs.readFileSync(path.join(modelRoot, 'models.lock.json'), 'utf8'));
const { createHash } = await import('node:crypto');
for (const language of ['deu', 'eng']) {
  const model = fs.readFileSync(path.join(modelRoot, 'models', lock.models[language].file));
  assert.equal(model.length, lock.models[language].bytes);
  assert.equal(createHash('sha256').update(model).digest('hex'), lock.models[language].sha256);
}
const { createWorker, OEM } = require('../native/ocr/pilot/node_modules/tesseract.js');
assert.equal(JSON.parse(fs.readFileSync(path.join(root,'native/ocr/pilot/node_modules/tesseract.js/package.json'),'utf8')).version, '7.0.0');
let ocrWorker;
try {
  ocrWorker = await createWorker(['deu', 'eng'], OEM.LSTM_ONLY, { langPath: path.join(modelRoot, 'models'),
    cacheMethod: 'none', gzip: false, logger() {}, errorHandler() {} });
  await ocrWorker.setParameters({ tessedit_pageseg_mode: '3' });
  const result = await ocrWorker.recognize(completeImage.png, {}, { text: true, blocks: true });
  assert.match(result.data.text, /ABC/u); assert.match(result.data.text, /IMAGE\s+DETAIL/u);
  const retained = uncoveredOcrText(result.data, completeRegions.wordRegions, { singleTokenOnly: true });
  assert.match(retained, /ABC/u); assert.match(retained, /IMAGE\s+DETAIL/u);
  await ocrWorker.setParameters({ tessedit_pageseg_mode: '6' });
  const singleBlock = await ocrWorker.recognize(completeImage.png, {}, { text: true, blocks: true });
  const singleRetained = uncoveredOcrText(singleBlock.data, completeRegions.wordRegions, { singleTokenOnly: true });
  assert.match(singleRetained, /ABC/u); assert.match(singleRetained, /IMAGE\s+DETAIL/u);
  const phraseImage = await renderOcrPixels(`${imageStream} BT /F1 32 Tf 30 230 Td (IMAGE DETAIL) Tj ET`, true, false, true);
  const phraseData = (await ocrWorker.recognize(phraseImage.png, {}, { text: true, blocks: true })).data;
  assert.equal([...phraseData.text.matchAll(/IMAGE\s+DETAIL/gu)].length, 2, 'one painted native phrase and one separate image-only phrase');
  assert.equal(phraseImage.nativeRegions.length, 1, 'both text words have individual positive pixel differences');
  const phraseRetained = uncoveredOcrText(phraseData, [], { singleTokenOnly: true, phrases: phraseImage.nativeRegions });
  assert.equal([...phraseRetained.matchAll(/IMAGE\s+DETAIL/gu)].length, 1,
    'coincident phrase proof only deduplicates the native-position occurrence');
  const focused = await renderOcrPixels(`${imageStream} BT /F1 32 Tf 30 230 Td (IMAGE DETAIL) Tj ET`, true, false, 'focused');
  assert.deepEqual(focused.candidateIndices(phraseData), [0], 'only exact OCR geometry may schedule focused proof');
  assert.equal(focused.nativeRegions[0].words.length, 2, 'each focused word requires its own positive pixel evidence');
  assert.equal(uncoveredOcrText(phraseData, [], { singleTokenOnly: true, phrases: focused.nativeRegions }), phraseRetained);
  const rejectedProof = error => classifyPdfTextVisibility({
    page: { render: () => ({ promise: Promise.reject(error) }) },
    textItems: [], viewport: { width: 400, height: 300 }, createCanvas: canvasApi.createCanvas,
    setTextPaintObserver: pdfjs.setDataSecureTextPaintObserver, phraseIndices: new Set([0])
  });
  const unavailable = await rejectedProof(new Error('optional proof failed'));
  assert.equal(unavailable.paintedPhraseWords.size, 0);
  assert.equal(uncoveredOcrText(phraseData, [], { phrases: [] }), phraseData.text);
  await assert.rejects(rejectedProof(Object.assign(new Error('budget'), { code: 'CONVERSION_PIXEL_LIMIT' })),
    { code: 'CONVERSION_PIXEL_LIMIT' });
  const wrongPhrase = await renderOcrPixels(`${imageStream} BT /F1 40 Tf 30 180 Td (ABC ABC) Tj ET`, true, true, true);
  const wrongPhraseData = (await ocrWorker.recognize(wrongPhrase.png, {}, { text: true, blocks: true })).data;
  assert.match(wrongPhraseData.text, /ABC\s+ABC/u);
  assert.match(wrongPhrase.nativeRegions.map(region => region.text).join(' '), /XYZ\s+XYZ/u);
  assert.equal(uncoveredOcrText(wrongPhraseData, [], { singleTokenOnly: true, phrases: wrongPhrase.nativeRegions }), wrongPhraseData.text,
    'exact agreement is required even for a whole OCR run positioned on incorrectly mapped native glyphs');
  const contact = 'E-Mail: test@example.invalid';
  const contactText = await renderOcrPixels(`BT /F1 24 Tf 30 60 Td (${contact}) Tj ET`, false);
  const contactPixels = Buffer.alloc(400 * 300 * 3);
  for (let source = 0, destination = 0; source < contactText.pixels.length; source += 4) {
    contactPixels[destination++] = contactText.pixels[source];
    contactPixels[destination++] = contactText.pixels[source + 1];
    contactPixels[destination++] = contactText.pixels[source + 2];
  }
  const hiddenContactStream = `q 400 0 0 300 0 0 cm BI /W 400 /H 300 /CS /RGB /BPC 8 /F /AHx ID ${contactPixels.toString('hex')}> EI Q ` +
    `BT /F1 24 Tf 3 Tr 30 60 Td (${contact}) Tj ET`;
  const hiddenContact = await renderOcrPixels(hiddenContactStream, true, false, true);
  assert.deepEqual(hiddenContact.native, [contact]);
  assert.deepEqual(hiddenContact.nativeRegions, [], 'the congruent Tr3 run cannot supply positive phrase paint');
  assert.deepEqual(hiddenContact.wordRegions, [], 'the contact has no native paint right to suppress an OCR word');
  const contactData = (await ocrWorker.recognize(hiddenContact.png, {}, { text: true, blocks: true })).data;
  assert.deepEqual(hiddenContact.candidateIndices(contactData), [], 'contact review cannot be shortened by a focused probe');
  const contactRetained = uncoveredOcrText(contactData, hiddenContact.wordRegions, { singleTokenOnly: true, phrases: hiddenContact.nativeRegions });
  assert.equal(contactRetained, contactData.text);
  assert.equal(contactRetained.trim(), contact, 'native and raster independently contain the exact same review contact');
  const cropCanvas = canvasApi.createCanvas(400, 300);
  try {
    cropCanvas.getContext('2d').putImageData(new canvasApi.ImageData(hiddenContact.pixels, 400, 300), 0, 0);
    const contacts = contactSpans(contactRetained, contactQuality(contactData, contactRetained), 1);
    const withCrops = attachContactCrops(contacts, contactRetained, contactData.blocks, cropCanvas, { bytes: 0 }, contactData.text);
    assert.equal(withCrops.length, 1);
    assert.ok(withCrops[0].image?.png_base64, 'source-raster crop remains available for explicit review');
  } finally { cropCanvas.width = 1; cropCanvas.height = 1; }
  console.log('PASS congruent Tr3 search text cannot suppress a real mixed-page raster contact or its original crop');
  // The identical production fixture is not native text: large vector-outline
  // CLOUD is classified as a graphic by AUTO on this page. SINGLE_BLOCK must
  // retain it without removing any pixels/native text or guessing its spelling.
  const { pdf: fixturePdf } = await import('./helpers/conversion-fixtures.mjs');
  const vectorTask = pdfjs.getDocument({ data: Uint8Array.from(fixturePdf([{text:'Native prose',vectorText:'CLOUD'}])), CanvasFactory,
    isEvalSupported:false,stopAtErrors:true,useWorkerFetch:false,useSystemFonts:false,enableXfa:false,verbosity:0,
    standardFontDataUrl:path.join(pdfRoot,'standard_fonts').replaceAll('\\','/')+'/' });
  let vectorCanvas;
  try {
    const doc=await vectorTask.promise,page=await doc.getPage(1),content=await page.getTextContent({disableNormalization:true});
    assert.deepEqual(content.items.filter(item=>item.str.trim()).map(item=>item.str),['Native prose']);
    const viewport=page.getViewport({scale:2}); vectorCanvas=canvasApi.createCanvas(Math.ceil(viewport.width),Math.ceil(viewport.height));
    await renderPdfOcrLayer({page,canvas:vectorCanvas,viewport,annotationMode:pdfjs.AnnotationMode.DISABLE});
    const recognized=await ocrWorker.recognize(vectorCanvas.toBuffer('image/png'),{}, {text:true,blocks:true});
    assert.match(recognized.data.text,/CLOUD/u,'large vector-outline text reaches the actual selected OCR mode');
    assert.ok(recognized.data.blocks.some(block=>(block.paragraphs||[]).some(paragraph=>(paragraph.lines||[]).some(line=>
      (line.words||[]).some(word=>word.text==='CLOUD'&&word.bbox.y0>300)))),'vector recognition keeps actual source-pixel location');
  } finally {if(vectorCanvas){vectorCanvas.width=1;vectorCanvas.height=1;}await vectorTask.destroy();}
} finally { if (ocrWorker) await ocrWorker.terminate(); }
console.log('PASS actual local pinned Tesseract7 AUTO retains native-mismapped glyphs and genuine inline-image text');
console.log('PASS actual local pinned Tesseract7 SINGLE_BLOCK retains vector-outline CLOUD and wrong-ToUnicode image context');

async function directWordEvidence(stream, wrongToUnicode = false, { unusedBlend = false, pattern = false, onEvent, scale = 1 } = {}) {
  const task = pdfjs.getDocument({ data:pdf(stream, { wrongToUnicode, unusedBlend, pattern }), CanvasFactory,
    isEvalSupported:false, stopAtErrors:true, useSystemFonts:false, enableXfa:false, verbosity:0,
    standardFontDataUrl:path.join(pdfRoot,'standard_fonts').replaceAll('\\','/')+'/' });
  const canvas = canvasApi.createCanvas(Math.ceil(400*scale),Math.ceil(300*scale)), ordinary = canvasApi.createCanvas(Math.ceil(400*scale),Math.ceil(300*scale));
  try {
    const doc=await task.promise, page=await doc.getPage(1), content=await page.getTextContent({disableNormalization:true});
    const viewport=page.getViewport({scale}), operators=await page.getOperatorList({annotationMode:pdfjs.AnnotationMode.DISABLE});
    await page.render({canvasContext:ordinary.getContext('2d'),viewport,background:'white',annotationMode:pdfjs.AnnotationMode.DISABLE}).promise;
    const regions=await renderPdfNativeWordEvidence({page,canvas,viewport,annotationMode:pdfjs.AnnotationMode.DISABLE,
      textItems:content.items,styles:content.styles,operators,ops:pdfjs.OPS,
      setTextPaintObserver: observer => pdfjs.setDataSecureTextPaintObserver(observer && onEvent ? event => {
        onEvent(event, canvas); return observer(event);
      } : observer)});
    assert.deepEqual(canvas.toBuffer('image/png'),ordinary.toBuffer('image/png'),'word evidence never alters original paint');
    return regions;
  } finally {canvas.width=ordinary.width=1;canvas.height=ordinary.height=1;await task.destroy();}
}
const direct=await directWordEvidence('BT /F1 20 Tf 30 200 Td (Alpha          Beta) Tj ET');
assert.deepEqual(direct.map(word=>word.text),['Alpha','Beta']);
assert.ok(direct[0].x1+20<direct[1].x0,'no artificial coverage across whitespace');
const exactNativeOcr={text:'Alpha Alpha Beta\n',blocks:[{paragraphs:[{lines:[{text:'Alpha Alpha Beta\n',words:[
  {text:'Alpha',bbox:direct[0]},
  {text:'Alpha',bbox:{x0:direct[0].x1+3,y0:direct[0].y0,x1:direct[0].x1+16,y1:direct[0].y1}},
  {text:'Beta',bbox:direct[1]}
]}]}]}]};
assert.equal(uncoveredOcrText(exactNativeOcr,direct,{singleTokenOnly:true}).trim(),'Alpha');
for(const stream of [
  'BT /F1 20 Tf 3 Tr 30 200 Td (Alpha Beta) Tj ET',
  '1 1 1 rg BT /F1 20 Tf 30 200 Td (Alpha Beta) Tj ET',
  'q /GSweak gs BT /F1 20 Tf 30 200 Td (Alpha Beta) Tj ET Q',
  'BT /F1 20 Tf 30 200 Td (Alpha Beta) Tj ET 1 1 1 rg 30 190 100 40 re f'
]) {
  const regions=await directWordEvidence(stream);
  assert.ok(regions===null||regions.length===0,'unproven/white/transparent/covered text retains the fallback');
}
const wrongDirect=await directWordEvidence('BT /F1 20 Tf 30 200 Td (ABC) Tj ET',true);
assert.deepEqual(wrongDirect.map(word=>word.text),['XYZ']);
const independentlyReadAbc={text:'ABC\n',blocks:[{paragraphs:[{lines:[{text:'ABC\n',words:[{text:'ABC',bbox:wrongDirect[0]}]}]}]}]};
assert.equal(uncoveredOcrText(independentlyReadAbc,wrongDirect,{singleTokenOnly:true}),independentlyReadAbc.text);
console.log('PASS actual unchanged-raster native-word fast path, whitespace, paint refusal and ToUnicode countercases');

// An unused non-normal blend resource switches PDF.js to an internal page
// composition canvas, without adding a group/blend operator to page contents.
// The external context stays black while the actual text paint is white.
const whiteRun = '1 1 1 rg BT /F1 20 Tf 30 200 Td (Alpha          Beta) Tj ET';
for (const unusedBlend of [false,true]) {
  const observed = [];
  const regions = await directWordEvidence(whiteRun,false,{unusedBlend,scale:2,onEvent(event,canvas) {
    assert.ok(Object.isFrozen(event)); assert.equal(event.solidFillColor,'#ffffff');
    assert.throws(() => { event.solidFillColor='#000000'; },TypeError,'paint evidence is an immutable primitive');
    observed.push(canvas.getContext('2d').fillStyle);
  }});
  assert.deepEqual(regions,[],'white paint must never receive direct OCR coverage');
  assert.deepEqual(observed,[unusedBlend?'#000000':'#ffffff'],'the causal internal-context switch remains reproduced');
}
const blendBlack = await directWordEvidence('BT /F1 20 Tf 30 200 Td (Alpha Beta) Tj ET',false,{unusedBlend:true,scale:2,
  onEvent(event) { assert.equal(event.solidFillColor,'#000000'); }});
assert.deepEqual(blendBlack.map(word=>word.text),['Alpha','Beta']);
let patternEvents = 0;
const patternRegions = await directWordEvidence('/Pattern cs /Pat scn BT /F1 20 Tf 30 200 Td (Pattern) Tj ET',false,{pattern:true,
  onEvent(event) { patternEvents++; assert.equal(event.solidFillColor,null,'pattern paint is never a solid-color proof'); }});
assert.ok(patternEvents>0); assert.deepEqual(patternRegions,[]);
console.log('PASS real internal-page-composition color binding, immutable events, pattern refusal and unchanged normal raster');

// Same short OCR surface, three different physical origins. An Artifact tag
// alone and an apparently white counterfactual cannot delete visible text.
for (const { marker, sameGroupPaint = '', overlay, transcript, bodyToken, fragmentExpected, reason } of [
  { marker: 'Artifact', overlay: '', transcript: 'i Il', fragmentExpected: true, reason: 'repeated closed decorative paint' },
  { marker: 'Artifact', overlay: '', transcript: 'i Il', fragmentExpected: false, reason: 'unique marked graphic' },
  { marker: 'Span', overlay: '', transcript: 'i Il', fragmentExpected: false, reason: 'untagged semantic paint' },
  { marker: 'Artifact', overlay: 'q 1 1 1 rg 312 270 2 8 re f Q', transcript: 'i Il', fragmentExpected: false, reason: 'white independent glyph' },
  { marker: 'Artifact', overlay: '', transcript: 'a@b.de', fragmentExpected: false, reason: 'contact review surface' },
  { marker: 'Artifact', overlay: '/Artifact BMC q 1 w 50 200 m 200 200 l S Q EMC', transcript: 'li ii',
    fragmentExpected: true, reason: 'an unsupported later group does not discard the closed decorative paint proof' },
  { marker: 'Artifact', sameGroupPaint: 'q 1 w 50 200 m 200 200 l S Q', overlay: '', transcript: 'li ii',
    fragmentExpected: false, reason: 'unsupported paint does not admit an earlier fill in the same group' },
  { marker: 'Artifact', overlay: '/Artifact BMC q /GSweak gs 0 0 0 rg 50 30 250 120 re f Q EMC', transcript: 'li ii',
    fragmentExpected: true, reason: 'unrelated wide ornament in a later group does not revoke earlier evidence' },
  { marker: 'Artifact', overlay: '', transcript: 'li ii', bodyToken: ' li ',
    fragmentExpected: true, reason: 'outer OCR word spacing preserves exact transcript binding' },
  { marker: 'Artifact', overlay: '', transcript: 'li ii', bodyToken: 'l i',
    fragmentExpected: false, reason: 'internal OCR word spacing conflicts with the whole transcript' },
  { marker: 'Artifact', overlay: '/Artifact BMC q 0.85 0.85 0.85 rg 312 270 2 8 re f Q EMC', transcript: 'Ä QA',
    fragmentExpected: false, reason: 'faint independent paint keeps a short plausible label' },
  { marker: 'Artifact', overlay: '/Artifact BMC q 0 0 0 rg BT /F1 12 Tf 306 268 Td (A17) Tj ET Q EMC', transcript: 'A17',
    fragmentExpected: false, reason: 'independent native text inside a later artifact group' }
]) {
  const tasks = [];
  async function render(laterPaint, ownPaint = '') {
    const task = pdfjs.getDocument({ data: pdf(`/${marker} BMC q 0 0 0 rg 300 265 40 18 re f Q ${ownPaint} EMC
      ${laterPaint} BT /F1 12 Tf 32 150 Td (Meaningful label) Tj ET`),
      CanvasFactory, isEvalSupported: false, useSystemFonts: false, verbosity: 0 });
    tasks.push(task);
    const page = await (await task.promise).getPage(1);
    const viewport = page.getViewport({ scale: 1 });
    const canvas = canvasApi.createCanvas(viewport.width, viewport.height);
    const prefix = observePdfArtifactPrefix(pdfjs.OPS);
    const annotationMode = pdfjs.AnnotationMode.DISABLE;
    pdfjs.setDataSecureOperatorObserver(prefix.observe);
    try { await renderPdfOcrLayer({ page, canvas, viewport, annotationMode }); }
    finally { pdfjs.setDataSecureOperatorObserver(null); }
    return { page, canvas, viewport, prefix, annotationMode };
  }
  try {
    const prior = new Set();
    if (reason !== 'unique marked graphic') {
      const earlier = await render('');
      assert.equal(earlier.prefix.plan(earlier.viewport, prior), null, 'first occurrence must be retained');
    }
    const { page, canvas, viewport, prefix, annotationMode } = await render(overlay, sameGroupPaint);
    const tokens = transcript.split(' ');
    const fragment = { text: `${transcript}\n`, words: tokens.map(text =>
      ({ text, bbox: { x0: 307, x1: 320, y0: 20, y1: 32 } })) };
    const sameWord = { text: `${tokens[0]}\n`, words: [{ text: bodyToken ?? tokens[0], bbox: { x0: 39, x1: 52, y0: 141, y1: 152 } }] };
    const data = { text: fragment.text + sameWord.text, blocks: [{ paragraphs: [{ lines: [fragment, sameWord] }] }] };
    const budget = { remainingPixels: 120000, remainingProbes: 1 };
    const artifactWords = await provePdfArtifactWords({ data, plan: prefix.plan(viewport, prior), page, viewport, canvas,
      annotationMode, createCanvas: canvasApi.createCanvas, setOperatorObserver: pdfjs.setDataSecureOperatorObserver, budget });
    assert.equal(uncoveredOcrText(data, [], { artifactWords }), fragmentExpected ? sameWord.text : data.text, reason);
  } finally { for (const task of tasks) await task.destroy(); }
}
console.log('PASS actual marginal Artifact proof retains same words elsewhere, white vector foreground and contact inputs');

// Observe actual production tokenization, with modeled paint events only.
// Real raster/paint authority is exercised above, not claimed by this model.
{
  const filename = path.join(root, 'plugins/data-secure/server/standalone/pdf-ocr-native-words.js');
  const words = Array.from({ length: 100 }, (_, index) => `Word${index}`), targetText = words.join(' ');
  const model = { module: { exports: {} }, require: createRequire(filename), targetText, tokenizations: 0 };
  vm.runInNewContext(`const originalSplit = String.prototype.split;
    String.prototype.split = function(...args) { if (String(this) === targetText) globalThis.tokenizations++;
      return Reflect.apply(originalSplit, this, args); };\n${fs.readFileSync(filename, 'utf8')}`, model);
  let observer;
  const glyphs = [...targetText].map((text, index) => ({ index, text, space: text === ' ', supported: true,
    x0: index * 8, x1: index * 8 + 8, baseline: 20, height: 12 }));
  const event = { text: targetText, fontName: 'F', baseline: [0, 20], eligible: true, geometryEligible: true,
    glyphCount: glyphs.length, glyphs, contentVisible: true, renderMode: 0, fillAlpha: 1, solidFillColor: '#000000' };
  const item = { str: targetText, fontName: 'F', dir: 'ltr', transform: [12, 0, 0, 12, 0, 20], width: targetText.length * 8 };
  const page = { render() { observer(event); return { promise: Promise.resolve() }; } };
  const actual = await model.module.exports.renderPdfNativeWordEvidence({ page, canvas: { getContext() { return {}; } },
    viewport: { width: 10000, height: 100, convertToViewportPoint(x, y) { return [x, y]; } },
    annotationMode: 0, textItems: [item], styles: { F: { ascent: 1, descent: 0 } },
    operators: { fnArray: [1], argsArray: [[]] }, ops: { showText: 1 }, setTextPaintObserver(value) { observer = value; } });
  assert.deepEqual(Array.from(actual, word => word.text), words);
  assert.equal(observer, null);
  assert.ok(model.tokenizations <= 1, 'the identical text item is tokenized at most once per bound run');
}
removePackageSmokeScope(root, scope, ownedScope);
console.log('PASS actual word-helper tokenization observation with modeled paint input; no native timing claim');

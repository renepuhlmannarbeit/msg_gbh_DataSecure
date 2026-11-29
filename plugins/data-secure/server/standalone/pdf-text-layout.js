'use strict';

const { isContactLine } = require('./ocr-quality');

function horizontal(item) {
  return Array.isArray(item?.transform) && item.transform.length === 6 && item.transform.every(Number.isFinite) &&
    item.transform[0] > 0 && item.transform[3] > 0 && Math.abs(item.transform[1]) < 0.001 &&
    Math.abs(item.transform[2]) < 0.001 && Number.isFinite(item.width) && item.width > 0;
}

// Keep PDF draw order and exact characters. Only insert a missing boundary when
// two ordinary horizontal runs demonstrably occupy different lines or move back
// across the page (e.g. a page number drawn after its right-hand footer).
function nativeTextSeparator(previous, item) {
  if (!horizontal(previous) || !horizontal(item)) return '';
  const height = Math.max(previous.transform[3], item.transform[3]);
  if (Math.abs(item.transform[5] - previous.transform[5]) > height * 0.75 ||
      item.transform[4] < previous.transform[4] - height * 0.25) return '\n';
  return item.transform[4] - previous.transform[4] - previous.width > height * 0.25 ? ' ' : '';
}

// A gutter (even with staggered baselines) cannot distinguish a data table from
// prose columns. TextContent does not carry an independently proven row/column
// owner model here. Preserve every item in the original draw order until such
// a model exists; never turn Name/Account record pairs into unrelated columns.
function nativeColumnOrder(items) { return items; }

// TextContent and glyph.unicode share the same untrusted ToUnicode mapping.
// Their agreement cannot prove that native text matches the visible glyph.
// Keep the actual OCR raster wholly unchanged; only exact, geometrically bound
// comparisons AFTER independent OCR may remove duplicate transcript words.
async function renderPdfOcrLayer({ page, canvas, viewport, annotationMode }) {
  await page.render({ canvasContext: canvas.getContext('2d'), viewport, background: 'white', annotationMode }).promise;
}

function paintedTextGeometryAvailable(operators, ops, { strictMarkedContent = false } = {}) {
  if (!Array.isArray(operators?.fnArray) || !Array.isArray(operators?.argsArray)) return false;
  const textPaint = new Set(['showText', 'showSpacedText', 'nextLineShowText', 'nextLineSetSpacingShowText'].map(key => ops[key]).filter(Number.isInteger));
  const obscuringPaint = new Set(['paintImageXObject', 'paintInlineImageXObject', 'paintImageXObjectRepeat',
    'paintInlineImageXObjectGroup', 'paintImageMaskXObject', 'paintImageMaskXObjectGroup', 'paintImageMaskXObjectRepeat',
    'fill', 'eoFill', 'fillStroke', 'eoFillStroke', 'closeFillStroke', 'closeEOFillStroke', 'shadingFill',
    'constructPath', 'rawFillPath', 'paintSolidColorImageMask', 'stroke', 'closeStroke'].map(key => ops[key]).filter(Number.isInteger));
  const complex = new Set(['paintFormXObjectBegin', 'beginGroup', 'clip', 'eoClip',
    ...(strictMarkedContent ? ['beginMarkedContent', 'beginMarkedContentProps'] : [])].map(key => ops[key]).filter(Number.isInteger));
  let textSeen = false;
  for (let index = 0; index < operators.fnArray.length; index++) {
    const operation = operators.fnArray[index], args = operators.argsArray[index];
    // TextContent has no paint-order provenance. A later raster/fill may cover
    // its text, and forms/clipping cannot be aligned safely here. Retain OCR.
    if (complex.has(operation) || (textSeen && obscuringPaint.has(operation))) return false;
    if (textPaint.has(operation)) textSeen = true;
    // Invisible OCR layers and clipping/transparent text are not evidence that
    // an overlapping raster word duplicates visible native text. Keep OCR.
    if (operation === ops.setTextRenderingMode && (!Array.isArray(args) || ![0, 1, 2].includes(args[0]))) return false;
    if (operation === ops.setGState) {
      const states = args?.[0];
      if (!Array.isArray(states)) return false;
      if (states.some(state => !Array.isArray(state) || state.length !== 2 || typeof state[0] !== 'string')) return false;
      if (states.some(state => Array.isArray(state) &&
          ((['ca', 'CA'].includes(state[0]) && state[1] !== 1) ||
           (state[0] === 'BM' && !['source-over', 'Normal'].includes(state[1]))))) return false;
    }
  }
  return true;
}

function nativeTextRegions(items, styles, viewport) {
  if (typeof viewport?.convertToViewportPoint !== 'function') return [];
  const regions = [];
  let previous;
  for (const item of items) {
    if (typeof item.str !== 'string' || !item.str.trim()) continue;
    if (/[\p{Co}\uFFFD]/u.test(item.str) || !horizontal(item)) { previous = undefined; continue; }
    const style = styles?.[item.fontName];
    if (style?.vertical || !Number.isFinite(style?.ascent) || !Number.isFinite(style?.descent) ||
        style.ascent < 0.5 || style.ascent > 1.5 || style.descent < -0.5 || style.descent > 0) { previous = undefined; continue; }
    const [, , , size, x, baseline] = item.transform;
    const points = [...viewport.convertToViewportPoint(x, baseline + size * style.descent),
      ...viewport.convertToViewportPoint(x + item.width, baseline + size * style.ascent)];
    if (!Array.isArray(points) || points.length !== 4 || !points.every(Number.isFinite)) { previous = undefined; continue; }
    const region = { x0: Math.min(points[0], points[2]), y0: Math.min(points[1], points[3]),
      x1: Math.max(points[0], points[2]), y1: Math.max(points[1], points[3]), text: item.str };
    // A single word can be split between native font runs (often its period).
    // Merge only contiguous runs on the same baseline with near-equal font size;
    // never bridge spaces/columns, rotated runs or undecodable glyphs.
    const baselinePoint = viewport.convertToViewportPoint(x, baseline);
    if (previous && Math.abs(baselinePoint[1] - previous.baselineY) <= 1 &&
        Math.abs(baselinePoint[0] - previous.baselineX) > 0 &&
        Math.abs(size - previous.size) <= Math.max(size, previous.size) * 0.1 &&
        region.x0 >= previous.region.x0 && Math.abs(region.x0 - previous.region.x1) <= 1) {
      previous.region.x1 = Math.max(previous.region.x1, region.x1);
      previous.region.y0 = Math.min(previous.region.y0, region.y0);
      previous.region.y1 = Math.max(previous.region.y1, region.y1);
      previous.region.text += item.str;
    } else regions.push(region);
    previous = { region: regions.at(-1), size, baselineY: baselinePoint[1], baselineX: baselinePoint[0] };
    // Unknown/exceptionally complex geometry must retain OCR, not guess coverage.
    if (regions.length > 10000) return [];
  }
  return regions;
}

function validBox(box) {
  return box && ['x0', 'y0', 'x1', 'y1'].every(key => Number.isFinite(box[key])) && box.x1 > box.x0 && box.y1 > box.y0;
}

// A multiword run's bounding box includes inter-word whitespace and is not a
// collection of proven word boxes. Never suppress an equal graphic word in it.
function nativeSingleTokenRegions(items, styles, viewport) {
  return nativeTextRegions(items, styles, viewport).filter(region => !/\s/u.test(region.text));
}

function nativePaintedPhraseRegions(items, styles, viewport, paintedPhraseIndices, retainedText, paintedWords) {
  // Passing one item at a time prevents geometry merging across otherwise
  // adjacent text runs. Item indices come only from the final-pixel probe.
  return Array.from(paintedPhraseIndices).flatMap(index => nativeTextRegions([items[index]], styles, viewport)
    .map(region => paintedWords ? { ...region, words: paintedWords.get(index) } : region))
    .filter(region => retainedText.includes(region.text));
}

// Two independent readings can identify one occurrence when they agree on a
// complete positively painted run, its order and its tightly coincident box.
// This never matches a lone OCR token inside a multiword geometric envelope.
function coincidentPhraseCoverage(data, phrases, matchedRegions) {
  const byFirstWord = new Map();
  for (const phrase of phrases) {
    if (!validBox(phrase) || typeof phrase.text !== 'string' || phrase.text.length > 240) continue;
    const tokens = phrase.text.normalize('NFC').trim().split(/\s+/u);
    if (tokens.length < 2 || tokens.length > 24) continue;
    const bucket = byFirstWord.get(tokens[0]);
    const entry = { phrase, tokens };
    if (bucket) bucket.push(entry);
    else byFirstWord.set(tokens[0], [entry]);
  }
  const coverage = new Map();
  if (!byFirstWord.size) return coverage;
  // Review crops bind to the full unfiltered OCR transcript. Filtering a
  // separate line on a contact-bearing page would also invalidate that proof.
  if (data.text.split(/\r\n|\r|\n/u).some(isContactLine)) return coverage;
  const pageTokens = data.text.match(/\S+/gu) || [];
  if (pageTokens.length > 20000) return coverage;
  const matches = [], regionUses = new Map(), wordUses = new Uint32Array(pageTokens.length);
  let seen = 0, comparisons = 0;
  for (const block of data.blocks) {
    if (!Array.isArray(block?.paragraphs)) return coverage;
    for (const paragraph of block.paragraphs) {
      if (!Array.isArray(paragraph?.lines)) return coverage;
      for (const line of paragraph.lines) {
        if (!Array.isArray(line?.words) || typeof line.text !== 'string' || !line.words.length ||
            seen + line.words.length > pageTokens.length) return coverage;
        const lineTokens = line.text.match(/\S+/gu) || [];
        if (line.words.length !== lineTokens.length || line.words.some((word, index) =>
          word?.text !== lineTokens[index] || word.text !== pageTokens[seen + index] || !validBox(word.bbox))) return coverage;
        const lineStart = seen;
        seen += line.words.length;
        const tokens = lineTokens.map(token => token.normalize('NFC'));
        for (let offset = 0; offset < tokens.length; offset++) {
          for (const entry of byFirstWord.get(tokens[offset]) || []) {
            if (++comparisons > 100000) return coverage;
            const { phrase, tokens: expected } = entry;
            if (offset + expected.length > tokens.length ||
                expected.some((token, index) => token !== tokens[offset + index])) continue;
            const words = line.words.slice(offset, offset + expected.length);
            if (words.some((word, index) => index && word.bbox.x0 < words[index - 1].bbox.x1)) continue;
            if (Object.hasOwn(phrase, 'words') && (phrase.words?.length !== words.length ||
                words.some(({ bbox }, index) => {
                  const paint = phrase.words[index];
                  return !validBox(paint) || bbox.x0 < paint.x0 - 1 || bbox.y0 < paint.y0 - 1 ||
                    bbox.x1 > paint.x1 + 1 || bbox.y1 > paint.y1 + 1;
                }))) continue;
            const x0 = words[0].bbox.x0, x1 = words.at(-1).bbox.x1;
            const y0 = Math.min(...words.map(word => word.bbox.y0));
            const y1 = Math.max(...words.map(word => word.bbox.y1));
            const height = phrase.y1 - phrase.y0;
            const slop = Math.min(5, height * 0.2);
            const commonHeight = Math.min(y1, phrase.y1) - Math.max(y0, phrase.y0);
            if (Math.abs(x0 - phrase.x0) > slop || Math.abs(x1 - phrase.x1) > slop ||
                commonHeight < (y1 - y0) * 0.95 || commonHeight < height * 0.45) continue;
            matches.push({ line, entry, offset, start: lineStart + offset, length: expected.length });
            regionUses.set(entry, (regionUses.get(entry) || 0) + 1);
            for (let index = 0; index < expected.length; index++) wordUses[lineStart + offset + index]++;
          }
        }
      }
    }
  }
  if (seen !== pageTokens.length) return coverage;
  for (const match of matches) {
    if (regionUses.get(match.entry) !== 1 || wordUses.subarray(match.start, match.start + match.length).some(count => count !== 1)) continue;
    matchedRegions?.add(match.entry.phrase);
    let selected = coverage.get(match.line);
    if (!selected) coverage.set(match.line, selected = new Set());
    for (let index = 0; index < match.length; index++) selected.add(match.offset + index);
  }
  return coverage;
}

function coincidentNativePhraseCandidates(data, items, styles, viewport, retainedText, alreadyProven) {
  if (!Array.isArray(data.blocks) || items.length > 10000) return [];
  const regions = new Map();
  for (let index = 0; index < items.length; index++) {
    if (alreadyProven?.has(index) || !/\S\s+\S/u.test(items[index]?.str || '')) continue;
    for (const region of nativePaintedPhraseRegions(items, styles, viewport, [index], retainedText)) regions.set(region, index);
  }
  const matches = new Set();
  coincidentPhraseCoverage(data, regions.keys(), matches);
  // One extra probe per page. Prefer prominent text in its upper quarter.
  // OCR reading order can put a small banner ahead of the main heading.
  // Rank only after testing occurrence ownership against every candidate.
  return [...matches].filter(region => region.y0 < viewport.height / 4)
    .sort((a, b) => (b.y1 - b.y0) - (a.y1 - a.y0) || a.y0 - b.y0 || a.x0 - b.x0)
    .map(region => regions.get(region));
}

function attachedListMarker(items, index, styles, viewport) {
  const item = items[index], marker = items[index - 1];
  if (!horizontal(marker) || !/^[•▪‣◦∙]$/u.test(marker.str) || marker.transform[5] !== item.transform[5]) return null;
  const [bounds] = nativeTextRegions([marker], styles, viewport);
  const [textBounds] = nativeTextRegions([item], styles, viewport);
  if (!validBox(bounds) || !validBox(textBounds) || bounds.x0 >= textBounds.x0 ||
      Math.abs(bounds.x1 - textBounds.x0) > 2) return null;
  return { itemIndex: index - 1, text: marker.str, bounds };
}

function positionedOcrSpans(data, items, styles, viewport, retainedText) {
  const spanSize = 4;
  if (!Array.isArray(data.blocks) || items.length > 10000 ||
      data.text.split(/\r\n|\r|\n/u).some(isContactLine)) return [];
  const pageTokens = data.text.match(/\S+/gu) || [];
  if (pageTokens.length > 20000) return [];
  const starts = new Map();
  let offset = 0;
  for (const block of data.blocks) {
    if (!Array.isArray(block?.paragraphs)) return [];
    for (const paragraph of block.paragraphs) {
      if (!Array.isArray(paragraph?.lines)) return [];
      for (const line of paragraph.lines) {
        const words = line?.words;
        if (!Array.isArray(words) || !words.length || typeof line.text !== 'string' ||
            offset + words.length > pageTokens.length) return [];
        const tokens = line.text.match(/\S+/gu) || [];
        if (tokens.length !== words.length || words.some((word, index) =>
          word?.text !== tokens[index] || word.text !== pageTokens[offset + index] || !validBox(word.bbox))) return [];
        offset += words.length;
        const normalized = tokens.map(token => token.normalize('NFC'));
        for (let index = 0; index + spanSize <= words.length; index++) {
          const key = normalized.slice(index, index + spanSize).join(' ');
          if (!starts.has(key)) starts.set(key, []);
          starts.get(key).push({ line, index, normalized });
        }
      }
    }
  }
  if (offset !== pageTokens.length) return [];

  const spans = [];
  let comparisons = 0;
  for (const [itemIndex, item] of items.entries()) {
    if (typeof item?.str !== 'string' || item.str.length > 240 || !retainedText.includes(item.str)) continue;
    const tokens = item.str.normalize('NFC').trim().split(/\s+/u);
    if (tokens.length < spanSize || tokens.length > 32) continue;
    const [bounds] = nativeTextRegions([item], styles, viewport);
    if (!validBox(bounds)) continue;
    const height = bounds.y1 - bounds.y0;
    const marker = attachedListMarker(items, itemIndex, styles, viewport);
    for (const start of marker && tokens.length > spanSize ? [0, 1] : [0]) {
      const key = tokens.slice(start, start + spanSize).join(' ');
      for (const { line, index: offset, normalized } of starts.get(key) || []) {
        if (++comparisons > 50000 || spans.length >= 256) return [];
        const index = offset - start;
        if (index < 0 || index + tokens.length > normalized.length) continue;
        // Tesseract may attach its reading of a real list dot to the first
        // word. Permit that one punctuation variation only with a separately
        // positioned native list marker. Its paint still needs a second proof.
        const first = normalized[index];
        if (start && (!/^[«»*°•▪‣◦∙]\p{L}/u.test(first) || first.slice(1) !== tokens[0])) continue;
        if (tokens.some((token, position) => position >= start && token !== normalized[index + position])) continue;
        const leadingMark = start ? marker : null;
        const words = line.words.slice(index, index + tokens.length);
        const x0 = leadingMark ? leadingMark.bounds.x0 : bounds.x0;
        const closeNeighbour = box => box.x0 < bounds.x1 + height * .4 && box.x1 > x0 - height * .4 &&
          Math.min(box.y1, bounds.y1) - Math.max(box.y0, bounds.y0) > 2;
        // A nearby unmatched OCR value can depend on the same context. Keep
        // the whole optical line when the surrounding geometry is ambiguous.
        if (line.words.slice(0, index).some(word => closeNeighbour(word.bbox)) ||
            line.words.slice(index + tokens.length).some(word => closeNeighbour(word.bbox))) continue;
        if (words.some(({ bbox }) => bbox.x0 < x0 - height * .25 || bbox.x1 > bounds.x1 + height * .25 ||
            Math.min(bbox.y1, bounds.y1) - Math.max(bbox.y0, bounds.y0) < (bbox.y1 - bbox.y0) * .65)) continue;
        spans.push({ itemIndex, line, index, tokens, leadingMark });
      }
    }
  }
  return spans;
}

function positionedOcrCoverage(spans, evidence, scale) {
  const byItem = new Map();
  for (const word of evidence) {
    if (!byItem.has(word.itemIndex)) byItem.set(word.itemIndex, []);
    byItem.get(word.itemIndex).push(word);
  }
  const coverage = new Map(), nativeClaims = new Map(), opticalClaims = new Map();
  for (const span of spans) {
    const proven = byItem.get(span.itemIndex) || [];
    const owned = span.line.words.slice(span.index, span.index + span.tokens.length).map(({ bbox }, index) => {
      const height = bbox.y1 - bbox.y0, width = bbox.x1 - bbox.x0;
      const inBox = word => word.x0 * scale >= bbox.x0 - 2 && word.x1 * scale <= bbox.x1 + 2 &&
        word.y0 * scale >= bbox.y0 - 2 && word.y1 * scale <= bbox.y1 + 2;
      const marker = index === 0 ? span.leadingMark : null;
      const matches = proven.filter(word => word.text.normalize('NFC') === span.tokens[index] &&
        inBox(word) && (word.y1 - word.y0) * scale >= height * .55);
      if (matches.length !== 1) return null;
      const [word] = matches;
      if (!marker) return (word.x1 - word.x0) * scale >= width * .65 ? [word] : null;
      const marks = (byItem.get(marker.itemIndex) || []).filter(mark => mark.text === marker.text &&
        mark.x1 <= word.x0 + 1 && inBox(mark) && (word.x1 - mark.x0) * scale >= width * .65);
      return marks.length === 1 ? [marks[0], word] : null;
    });
    // Suppress only consecutive proven runs. A different account value, a
    // coincident OCR error, and other unproven words stay in the transcript.
    let start = 0;
    while (start < owned.length) {
      if (!owned[start]) { start++; continue; }
      let end = start + 1;
      while (end < owned.length && owned[end]) end++;
      if (end - start >= 3) {
        for (let index = start; index < end; index++) {
          const position = span.index + index;
          const owners = owned[index];
          if (!opticalClaims.has(span.line)) opticalClaims.set(span.line, new Map());
          const positions = opticalClaims.get(span.line);
          if (!positions.has(position)) positions.set(position, []);
          positions.get(position).push(owners);
          for (const owner of owners) nativeClaims.set(owner, (nativeClaims.get(owner) || 0) + 1);
        }
      }
      start = end;
    }
  }
  for (const [line, positions] of opticalClaims) {
    const accepted = new Set();
    let run = [];
    const keepRun = () => {
      if (run.length >= 3) for (const index of run) accepted.add(index);
      run = [];
    };
    for (const [index, claims] of positions) {
      if (claims.length !== 1 || !claims[0].every(owner => nativeClaims.get(owner) === 1)) { keepRun(); continue; }
      if (run.length && index !== run.at(-1) + 1) keepRun();
      run.push(index);
    }
    keepRun();
    if (accepted.size) coverage.set(line, accepted);
  }
  return coverage;
}

// Geometry AND exact text evidence: overlapping, different raster text must
// survive, including OCR errors and text covering an older native text layer.
// If the OCR layout is absent/invalid or the comparison budget is exceeded, keep
// all OCR. Never perform fuzzy word corrections or infer a graphic's meaning.
function uncoveredOcrText(data, regions, { singleTokenOnly = false, phrases = [], alignedWords, artifactWords } = {}) {
  if (!Array.isArray(data.blocks) || (!regions.length && !phrases.length && !alignedWords?.size && !artifactWords?.size)) return data.text;
  const phraseCoverage = coincidentPhraseCoverage(data, phrases);
  let comparisons = 0, wordsSeen = 0, omitted = false;
  const output = [];
  for (const block of data.blocks) {
    if (!Array.isArray(block.paragraphs)) return data.text;
    for (const paragraph of block.paragraphs) {
      if (!Array.isArray(paragraph.lines)) return data.text;
      for (const line of paragraph.lines) {
        if (!Array.isArray(line.words) || typeof line.text !== 'string' || !line.words.length) return data.text;
        const segments = [], kept = [];
        let changed = false;
        const phraseWords = phraseCoverage.get(line);
        for (const [index, word] of line.words.entries()) {
          if (++wordsSeen > 20000 || typeof word.text !== 'string' || !validBox(word.bbox)) return data.text;
          let covered = phraseWords?.has(index) === true || alignedWords?.get(line)?.has(index) === true ||
            artifactWords?.get(line)?.has(index) === true;
          for (const region of covered ? [] : regions) {
            if (++comparisons > 2000000) return data.text;
            if (singleTokenOnly && (typeof region.text !== 'string' || /\s/u.test(region.text))) continue;
            // One raster pixel permits antialiasing rounding, not nearby words.
            if (word.bbox.x0 >= region.x0 - 1 && word.bbox.y0 >= region.y0 - 1 &&
                word.bbox.x1 <= region.x1 + 1 && word.bbox.y1 <= region.y1 + 1 &&
                typeof region.text === 'string' && region.text.normalize('NFC').split(/\s+/u)
                  .includes(word.text.normalize('NFC').trim())) { covered = true; break; }
          }
          if (covered) {
            changed = omitted = true;
            if (kept.length) { segments.push(kept.join(' ')); kept.length = 0; }
          } else kept.push(word.text);
        }
        if (!changed) output.push((phraseCoverage.size || alignedWords?.size || artifactWords?.size) &&
          !/[\r\n]$/u.test(line.text) ? `${line.text}\n` : line.text);
        else {
          if (kept.length) segments.push(kept.join(' '));
          // Do not join separate image text fragments across an omitted run.
          if (segments.length) output.push(`${segments.join('\n')}\n`);
        }
      }
    }
  }
  return omitted ? output.join('') : data.text;
}

module.exports = Object.freeze({ ...require('./pdf-structure-layout'), nativeTextSeparator, nativeColumnOrder, renderPdfOcrLayer,
  paintedTextGeometryAvailable, nativeTextRegions, nativeSingleTokenRegions, nativePaintedPhraseRegions,
  coincidentNativePhraseCandidates, positionedOcrSpans, positionedOcrCoverage, uncoveredOcrText });

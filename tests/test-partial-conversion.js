'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const contract = require('../plugins/data-secure/server/standalone/markdown-contract');
const neutral = require('../plugins/data-secure/server/core/source-extraction-contract');
const { preparePartialOfficeImagePlan, prepareOfficeImagePlan, appendOfficeOcr } = require('../plugins/data-secure/server/standalone/office-image-ocr');
const { encodePng } = require('../plugins/data-secure/server/images/png');
const readable = require('../plugins/data-secure/server/standalone/readable-markdown');
const { pdfOcrAction } = require('../plugins/data-secure/server/core/content-ocr-plan');
const { nativeTextSeparator, nativeColumnOrder, taggedPdfTextLayout, renderPdfOcrLayer, positionedOcrSpans,
  positionedOcrCoverage } = require('../plugins/data-secure/server/standalone/pdf-text-layout');
const { projectRotatedPdfText } = require('../plugins/data-secure/server/standalone/pdf-rotated-text');
const { projectTaggedPdf } = require('../plugins/data-secure/server/standalone/pdf-structure-projection');
const visuals = require('../plugins/data-secure/server/standalone/markdown-visuals');
const metadata = require('../plugins/data-secure/server/core/private-document-metadata');
const { createPassivePdfContent } = require('../plugins/data-secure/server/standalone/pdf-passive-content');
const { contactSpans } = require('../plugins/data-secure/server/core/ocr-contact-review');
const { contactQuality } = require('../plugins/data-secure/server/standalone/ocr-quality');
const { pdfOcrRaster } = require('../plugins/data-secure/server/standalone/pdf-ocr-raster');
const { MAX_UNITS } = require('../plugins/data-secure/server/standalone/conversion-checkpoints');
const errors = new Set(require('../plugins/data-secure/server/core/conversion-worker-contract').ERROR_CODES);
const options = { schema: 'datasecure-content-options/1', markdownOutput: 'content-v1', scanOcr: true, imageOcr: true };
const off = { ...options, scanOcr: false, imageOcr: false };
const fail = code => { throw Object.assign(new Error(code), { code }); };
let passed = 0;
async function check(name, fn) { await fn(); passed++; process.stdout.write(`PASS ${name}\n`); }
const tiny = encodePng({ width: 1, height: 1, rgba: Buffer.from([255,255,255,255]) });
const attachment = (extension, data, index = 0) => ({ type: 'image', extension,
  mimeType: ({png:'image/png',emf:'image/x-emf',wmf:'image/x-wmf',svg:'image/svg+xml',gif:'image/gif',tif:'image/tiff',tiff:'image/tiff',webp:'image/webp'})[extension]||'image/unsupported',
  source_part: `word/media/image${index}.${extension}`, data: data.toString('base64') });

async function main() {
  await check('closed partial vocabulary is shared, bounded and never authorizes complete coverage', () => {
    assert.deepEqual(contract.COVERAGE_REASON_CODES, neutral.COVERAGE_REASON_CODES);
    assert.equal(contract.COVERAGE_REASON_CODES.length, 31);
    assert.equal(new Set(contract.COVERAGE_REASON_CODES).size, 31);
    assert.ok(contract.COVERAGE_REASON_CODES.includes('IMAGE_DOWNSAMPLED'));
    assert.ok(contract.COVERAGE_REASON_CODES.includes('OCR_READING_DISAGREEMENT'));
    assert.ok(contract.COVERAGE_REASON_CODES.includes('XLSX_CONTROL_CHARACTERS_PROJECTED'));
    assert.ok(contract.COVERAGE_REASON_CODES.includes('OFFICE_TABLE_LAYOUT_NORMALIZED'));
    assert.ok(contract.COVERAGE_REASON_CODES.every((code, index, codes) => index === 0 || codes[index - 1] < code),
      'both closed vocabularies must be strictly ascending, not merely equal as unsorted lists');
    for (const code of contract.COVERAGE_REASON_CODES.filter(code => code !== 'OCR_CONTACT_VALUES_UNVERIFIED')) {
      const input = { source_type: 'pptx', markdown: 'Ä Ö Ü ß 中文 §', content_options: options,
        coverage: { status: 'incomplete', reason_codes: [code] } };
      assert.equal(contract.createMarkdownExtraction(input).markdown, input.markdown);
      assert.throws(() => contract.createMarkdownExtraction({ ...input, coverage: { ...input.coverage, status: 'complete' } }));
    }
  });
  await check('optional PDF metadata omits whole size-only fields without weakening the serialized validator', () => {
    const record = entries => ({ schema: metadata.SCHEMA, source_type: 'pdf', entries });
    const valid = { key: 'Author', value: 'Änne Beispiel 😀' };
    const oversized = { key: 'Title', value: 'T'.repeat(metadata.MAX_VALUE_CHARS + 1) };
    const input = record([oversized, valid]), before = JSON.stringify(input);
    const selected = metadata.selectOptionalPrivatePdfMetadata(input);
    assert.equal(selected.omitted_entries, 1);
    assert.deepEqual(selected.metadata, record([valid]));
    assert.equal(JSON.stringify(input), before);
    assert.deepEqual(metadata.validatePrivateDocumentMetadata(selected.metadata), selected.metadata);
    assert.throws(() => metadata.validatePrivateDocumentMetadata(input), { code: 'PRIVATE_DOCUMENT_METADATA_INVALID' });
    assert.deepEqual(metadata.selectOptionalPrivatePdfMetadata(record([oversized])), { metadata: undefined, omitted_entries: 1 });
    const maximum = record([{ key: 'Title', value: '😀'.repeat(metadata.MAX_VALUE_CHARS / 2) }]);
    assert.deepEqual(metadata.selectOptionalPrivatePdfMetadata(maximum), { metadata: maximum, omitted_entries: 0 });
    const total = record(metadata.PDF_KEYS.map(key => ({ key, value: '漢'.repeat(metadata.MAX_VALUE_CHARS) })));
    const bounded = metadata.selectOptionalPrivatePdfMetadata(total);
    assert.ok(bounded.omitted_entries > 0);
    assert.deepEqual(metadata.validatePrivateDocumentMetadata(bounded.metadata), bounded.metadata);
    for (const invalid of [
      record([{ ...oversized, value: oversized.value + '\ud800' }]),
      record([oversized, oversized]), record([{ key: 'Unknown', value: oversized.value }]),
      record([{ key: 'Title', value: 42 }]), record([]),
      { ...input, schema: 'unknown' }, { ...input, source_type: 'docx' },
      record(Object.assign([valid], { extra: true })), record([Object.assign(Object.create({}), valid)])
    ]) assert.throws(() => metadata.selectOptionalPrivatePdfMetadata(invalid), { code: 'PRIVATE_DOCUMENT_METADATA_INVALID' });
    let accessed = false;
    const accessor = { key: 'Title', get value() { accessed = true; return oversized.value; } };
    assert.throws(() => metadata.selectOptionalPrivatePdfMetadata(record([accessor])), { code: 'PRIVATE_DOCUMENT_METADATA_INVALID' });
    assert.equal(accessed, false);
  });
  await check('Office visual metadata preflight quarantines malformed media before allocation; unknown formats remain explicit', () => {
    for (const ext of ['emf','wmf','svg','gif','tiff','tif','webp','other']) {
      const rows = [attachment('png', tiny), attachment(ext, Buffer.from('not executable'), 1), attachment('png', tiny, 2)];
      const plan = preparePartialOfficeImagePlan(rows);
      assert.deepEqual(plan.map(item => item.ordinal), [1,2,3]);
      if(ext==='other'){assert.match(plan[1].reason,/^OFFICE_IMAGE_FORMAT_OTHER_UNSUPPORTED$/u);assert.equal(plan[1].bytes,undefined);}
      else {assert.equal(plan[1].reason,ext==='wmf'?'OFFICE_IMAGE_FORMAT_WMF_UNSUPPORTED':'IMAGE_CONTENT_DAMAGED');assert.equal(plan[1].bytes,undefined);}
      assert.throws(() => prepareOfficeImagePlan(rows), { code: 'OFFICE_IMAGE_OCR_UNAVAILABLE' });
      for (const item of plan) item.bytes?.fill(0);
    }
  });
  await check('damaged and over-budget images preserve subsequent bounded raster and original ordinals', () => {
    const large = Buffer.from(tiny); large.writeUInt32BE(4000,16); large.writeUInt32BE(10000,20);
    const plan = preparePartialOfficeImagePlan([attachment('png',Buffer.from('bad')), attachment('png',large,1), attachment('png',tiny,2)]);
    assert.equal(plan[0].reason,'IMAGE_CONTENT_DAMAGED'); assert.equal(plan[1].reason,'IMAGE_PROCESSING_LIMIT');
    assert.equal(plan[2].ordinal,3); assert.ok(plan[2].bytes.equals(tiny)); plan[2].bytes.fill(0);
    assert.throws(() => preparePartialOfficeImagePlan([attachment('png',tiny),attachment('png',tiny)]), { code:'CONVERSION_INPUT_INVALID' });
  });
  await check('omission placeholders preserve OCR provenance and exact non-ASCII offsets', () => {
    const native = contract.createMarkdownExtraction({ source_type:'docx', markdown:'Ä😀 native',
      coverage:{status:'complete',reason_codes:[]} });
    const empty = contract.createMarkdownExtraction({source_type:'docx',markdown:'',content_options:options,
      coverage:{status:'incomplete',reason_codes:['OFFICE_IMAGE_FORMAT_EMF_UNSUPPORTED']} });
    const contact = { kind:'email',page:1,line:1,start:0,end:17 };
    // Use the real contact span builder, not a guessed shape or absolute index.
    const text = 'a@example.invalid';
    const spans = contactSpans(text,contactQuality(null,text));
    assert.ok(spans.length);
    const image = contract.createMarkdownExtraction({source_type:'docx',markdown:text,content_options:options,
      ocr_contacts:spans,coverage:{status:'incomplete',reason_codes:['OCR_CONTACT_VALUES_UNVERIFIED','OCR_NOT_VERIFIED']} });
    const result = appendOfficeOcr(native,[empty,image],options);
    assert.equal(result.ocr_contacts[0].page,2);
    assert.equal(result.markdown.slice(result.ocr_contacts[0].start,result.ocr_contacts[0].end),text);
    assert.ok(result.coverage.reason_codes.includes('OFFICE_IMAGE_FORMAT_EMF_UNSUPPORTED'));
    assert.throws(() => appendOfficeOcr({ ...native,markdown:'' },[empty],options), {code:'CONVERSION_OCR_TEXT_EMPTY'});
    assert.equal(contact.page,1);
  });

  // Execute the actual production function with deterministic PDF.js boundaries.
  // This is a causal source test, not a native PDF.js / Mac execution claim.
  const source = fs.readFileSync(path.join(__dirname,'../plugins/data-secure/server/standalone/conversion-worker-child.js'),'utf8');
  const start = source.indexOf('async function pdfMarkdown('), end = source.indexOf('\nasync function main()',start);
  assert.ok(start > 0 && end > start);
  const importExpression = "import(pathToFileURL(path.join(pdfRoot, 'legacy', 'build', 'pdf.datasecure.mjs')).href)";
  const functionSource = source.slice(start,end); assert.equal(functionSource.split(importExpression).length,2);
  const readOcrStart = source.indexOf('async function readOcr(');
  const readOcrEnd = source.indexOf('\nasync function recognize(', readOcrStart);
  assert.ok(readOcrStart > 0 && readOcrEnd > readOcrStart);
  const omissionStart = source.indexOf('function imageOmission('), omissionEnd = source.indexOf('\nfunction visualOmission(',omissionStart);
  assert.ok(omissionEnd>omissionStart,'closed helper slice, not an adjacent declaration');
  await check('actual Office worker refuses an empty no-media native unit instead of returning a generated or empty success',async()=> {
    const officeStart = source.indexOf('async function officeImageMarkdown('), officeEnd = source.indexOf('\nasync function markdownRasterImages(',officeStart);
    assert.ok(officeStart > 0 && officeEnd > officeStart);
    for (const [markdown,reasons,expected] of [
      ['', ['TEXT_LIMIT_PARTIAL'],'TEXT_TOO_LARGE'],
      ['', [],'CONVERSION_EXTRACTION_FAILED'],
      ['Behaltener Text äöüß', ['TEXT_LIMIT_PARTIAL'],null]
    ]) {
      const frames=[],extraction=contract.createMarkdownExtraction({source_type:'pptx',markdown,
        coverage:{status:reasons.length?'incomplete':'complete',reason_codes:reasons}});
      const context={fail,conversionTimings:require('../plugins/data-secure/server/standalone/conversion-timings').createConversionTimings(),
        extractOfficeMarkdownAndMedia:()=>({extraction,attachments:[]}),preparePartialOfficeImagePlan,
        createMarkdownExtraction:input=>contract.createMarkdownExtraction(JSON.parse(JSON.stringify(input)))};
      const operation=vm.runInNewContext(`(${source.slice(officeStart,officeEnd)})`,context);
      const result=operation(Buffer.from('owned synthetic source'),'pptx',{},options,
        async(value,index)=>{contract.validateMarkdownExtractionForOptions(value,options);frames.push({value,index});});
      if(expected)await assert.rejects(result,{code:expected});
      else assert.equal((await result).markdown,markdown);
      assert.equal(frames.length,1);assert.equal(frames[0].value.markdown,markdown);
    }
  });
  function page(text, overrides = {}) {
    return { getTextContent:async()=>({items:text ? [{str:text,hasEOL:true}] : [],styles:{}}), getStructTree:async()=>null, getAnnotations:async()=>[],
      getOperatorList:async()=>({fnArray:[]}),getViewport:()=>({width:400,height:300}),cleanup(){},...overrides };
  }
  async function run(pages, contentOptions = options, extra = {}) {
    const frames = []; let destroyed = 0;
    const document = { numPages:pages.length,getPermissions:async()=>null,hasJSActions:async()=>false,
      getFieldObjects:async()=>null,getAttachments:async()=>null,getOutline:async()=>null,
      getMetadata:async()=>({metadata:null,info:{IsXFAPresent:false}}),getPage:async number=> {
        const value = pages[number-1]; if (value instanceof Error) throw value; return value;
      },...extra.document };
    const context = { path,performance,root:'isolated-local-runtime',errors,fail,MAX_UNITS,createPassivePdfContent,pdfOcrRaster,...contract,...readable,...visuals,...metadata,
      conversionTimings:require('../plugins/data-secure/server/standalone/conversion-timings').createConversionTimings(),
      pdfOcrLayoutMode:facts=>require('../plugins/data-secure/server/standalone/pdf-ocr-layout-mode').pdfOcrLayoutMode(JSON.parse(JSON.stringify(facts))),
      renderPdfNativeWordEvidence:async()=>null,
      createMarkdownExtraction:input=>contract.createMarkdownExtraction(JSON.parse(JSON.stringify(input))),
      validatePrivateDocumentMetadata:input=>metadata.validatePrivateDocumentMetadata(JSON.parse(JSON.stringify(input))),
      selectOptionalPrivatePdfMetadata:input=>metadata.selectOptionalPrivatePdfMetadata(JSON.parse(JSON.stringify(input))),
      populated:value=>Boolean(value && (typeof value !== 'object' || Object.keys(value).length)),
      pdfOcrAction:(opts,facts)=>pdfOcrAction(opts,JSON.parse(JSON.stringify(facts))),nativeTextSeparator,nativeColumnOrder,renderPdfOcrLayer,contactQuality,contactSpans,
      projectRotatedPdfText, positionedOcrSpans, positionedOcrCoverage,
      // Recreate only the plain argument carrier across the VM realm. The
      // actual production layout/projection and original native items remain.
      taggedPdfTextLayout:input=>taggedPdfTextLayout({items:input.items,structureTree:input.structureTree,pageNumber:input.pageNumber,pageRef:input.pageRef}),
      projectTaggedPdf,
      mockModule:{ OPS:{paintImageXObject:1},AnnotationMode:{DISABLE:0},getDocument:()=>({promise:Promise.resolve(document),destroy:async()=>{destroyed++;}}) },
      dimensions(){},canvasApi:()=>({createCanvas:()=>({width:1,height:1,
        getContext:()=>({getImageData:()=>({data:Uint8ClampedArray.of(255,255,255,255)})})})}),
      classifyPdfTextVisibility:async()=>({wordRegions:[]}),paintedTextGeometryAvailable:()=>false,
      nativeTextRegions:()=>[],nativeSingleTokenRegions:()=>[],createOcr:async()=>({terminate:async()=>{},
        setParameters:async value=>assert.ok(['3','6'].includes(value.tessedit_pageseg_mode)),
        recognize:async()=>({data:{text:''}})}),
      recognize:async()=>fail('CONVERSION_OCR_FAILED'),attachContactCrops:spans=>spans,Uint8Array,Set,Boolean,
      ...extra.context };
    context.readOcr = vm.runInNewContext(`(${source.slice(readOcrStart,readOcrEnd)})`,context);
    context.imageOmission = vm.runInNewContext(`(${source.slice(omissionStart,omissionEnd)})`,context);
    const operation = vm.runInNewContext(`(${functionSource.replace(importExpression,'mockModule')})`,context);
    try { return { result:await operation(Buffer.from('%PDF-test'),true,'content-v1',contentOptions,
      async(result,index)=>{ contract.validateMarkdownExtractionForOptions(result,contentOptions); frames.push({result,index}); }),frames }; }
    finally { assert.equal(destroyed,1); }
  }
  await check('PDF destroys its parser task after OCR termination fails and keeps the primary extraction error', async () => {
    let terminations = 0;
    await assert.rejects(run([page('')], options, { context: { renderPdfOcrLayer: async () => {}, createOcr: async () => ({
      setParameters: async () => {}, recognize: async () => ({data:{text:''}}), terminate: async () => {
        terminations++;
        throw Object.assign(new Error('synthetic OCR teardown failure'), { code: 'OCR_TEARDOWN_INJECTED' });
      }
    }) } }), { code: 'CONVERSION_OCR_TEXT_EMPTY' });
    assert.equal(terminations, 1);
  });
  await check('actual PDF VM binds optional tags without changing untagged fallback or masking missing API methods',async()=> {
    let lookups=0;
    const marked=(id,str,x)=>[{type:'beginMarkedContentProps',id:`p3R_mc${id}`},
      {str,dir:'ltr',width:str.length*5,transform:[12,0,0,12,x,300],hasEOL:true},{type:'endMarkedContent'}];
    const items=[...marked(1,'Right',260),...marked(0,'Left',20)],before=JSON.stringify(items);
    const structureTree={role:'Root',children:[{role:'Document',children:[
      {role:'P',children:[{type:'content',id:'p3R_mc0'}]},
      {role:'P',children:[{type:'content',id:'p3R_mc1'}]}]}]};
    const output=await run([page('',{ref:{num:3,gen:0},getTextContent:async()=>({items,styles:{}}),
      getStructTree:async()=>{lookups++;return structureTree;}})],off);
    assert.equal(lookups,1);assert.match(output.frames[0].result.markdown,/Right[\s\S]*Left/u);
    assert.match(output.result.markdown,/Left[\s\S]*Right/u);
    assert.deepEqual(output.frames.map(row=>row.index),[0,0]);assert.equal(JSON.stringify(items),before);
    const plain=await run([page('Unchanged Ä ß',{getStructTree:async()=>{lookups++;return null;}})],off);
    assert.equal(lookups,2);assert.equal(plain.result.markdown,plain.frames[0].result.markdown);
    await assert.rejects(run([page('Body',{getStructTree:undefined})],off),{code:'PDF_EXTRACTION_FAILED'});
  });
  await check('PDF raster failure keeps the fully validated search text and proceeds to next page',async()=> {
    const output = await run([page('Erster Ä ß',{getOperatorList:async()=>{throw new Error('damaged image');}}),page('Zweiter')]);
    assert.match(output.result.markdown,/Erster Ä ß/u); assert.match(output.result.markdown,/Zweiter/u);
    assert.ok(output.result.coverage.reason_codes.includes('PDF_IMAGE_NOT_READ'));
    assert.deepEqual(output.frames.map(row=>row.index),[0,0,1,1]);
  });
  await check('passive omission-only notice cannot discard a valid almost-full native page before its first checkpoint',async()=>{
    const native='N'.repeat(7_999_900);
    const output=await run([page(native,{getAnnotations:async()=>[{id:'1R',subtype:'Link'}]})],off);
    assert.ok(output.result.markdown.includes(native));
    assert.ok(output.result.markdown.length<=8_000_000);
    assert.ok(output.result.coverage.reason_codes.includes('TEXT_LIMIT_PARTIAL'));
    assert.ok(output.frames.some(frame=>frame.result.markdown.includes(native)));
  });
  await check('optional XFA omission notice cannot overflow and invalidate an already secured native body',async()=>{
    const native='a'.repeat(7_999_980);
    const output=await run([page(native)],off,{document:{getMetadata:async()=>({metadata:null,info:{IsXFAPresent:true}})}});
    assert.ok(output.result.markdown.includes(native));assert.ok(output.result.markdown.length<=8_000_000);
    assert.equal(output.result.markdown,output.frames[0].result.markdown);
    assert.ok(output.result.coverage.reason_codes.includes('TEXT_LIMIT_PARTIAL'));
  });
  await check('omitted or unconfirmed XFA cannot enable annotation appearance operators for OCR planning',async()=>{
    for(const fact of [true,undefined,false]){
      const modes=[];let fieldReads=0,annotationReads=0;
      const output=await run([page('Independent native body',{
        getOperatorList:async value=>{modes.push(value?.annotationMode);return {fnArray:[]};},
        getAnnotations:async()=>{annotationReads++;return [];}
      })],off,{document:{getMetadata:async()=>({metadata:null,info:fact===undefined?{}:{IsXFAPresent:fact}}),
        getFieldObjects:async()=>{fieldReads++;return null;}}});
      assert.deepEqual(modes,[0]);assert.match(output.result.markdown,/Independent native body/u);
      assert.equal(fieldReads,fact===false?1:0);assert.equal(annotationReads,fact===false?1:0);
    }
  });
  await check('actual PDF producer omits only optional size-bound metadata while all useful page checkpoints survive', async () => {
    const title = 'PRIVATE_OVERSIZE_SENTINEL'.repeat(200);
    const info = { Title: title, Author: 'Valid private author' };
    const output = await run([page('Readable first'), page('Readable second')], off,
      { document: { getMetadata: async () => ({ metadata: null, info }) } });
    assert.match(output.result.markdown, /Readable first[\s\S]*Readable second/u);
    assert.doesNotMatch(output.result.markdown, /PRIVATE_OVERSIZE_SENTINEL|Valid private author/u);
    assert.deepEqual(output.result.private_document_metadata.entries, [{ key: 'Author', value: info.Author }]);
    assert.ok(output.result.coverage.reason_codes.includes('TEXT_LIMIT_PARTIAL'));
    assert.ok(output.frames.every(frame => frame.result.coverage.reason_codes.includes('TEXT_LIMIT_PARTIAL')));
    assert.equal(info.Title, title);
    const omitted = await run([page('Readable')], off,
      { document: { getMetadata: async () => ({ metadata: null, info: { Title: title } }) } });
    assert.equal(omitted.result.private_document_metadata, undefined);
    let requested = 0;
    await assert.rejects(run([page('Body')], off, { document: {
      getMetadata: async () => ({ metadata: null, info: { Title: title + '\ud800' } }),
      getPage: async () => { requested++; return page('Body'); }
    } }), { code: 'CONVERSION_METADATA_LIMIT' });
    assert.equal(requested, 0, 'malformed Unicode does not become a size-only omission');
    await assert.rejects(run([page('')], off,
      { document: { getMetadata: async () => ({ metadata: null, info }) } }), { code: 'PDF_TEXT_UNAVAILABLE_BY_POLICY' });
  });
  await check('PDF failed page is omitted whole; no unvalidated string prefix escapes',async()=> {
    const output = await run([page('Sicher'),page('',{getTextContent:async()=>({items:[{str:'UNTRUSTED PREFIX'},{str:42}]})}),page('Danach')]);
    assert.match(output.result.markdown,/Sicher/u); assert.match(output.result.markdown,/Danach/u);
    assert.doesNotMatch(output.result.markdown,/UNTRUSTED|Seite 2/u);
    assert.ok(output.result.coverage.reason_codes.includes('PDF_PAGE_NOT_READ'));
  });
  await check('PDF getPage failure preserves other independent pages and empty pages do not fake results',async()=> {
    const output = await run([page('Sicher'),new Error('bad page')]);
    assert.match(output.result.markdown,/Sicher/u); assert.ok(output.result.coverage.reason_codes.includes('PDF_PAGE_NOT_READ'));
    await assert.rejects(run([page('')],off),{code:'PDF_TEXT_UNAVAILABLE_BY_POLICY'});
  });
  await check('PDF model/policy and explicit OCR scope failures stay hard despite native text',async()=> {
    await assert.rejects(run([page('native',{getOperatorList:async()=>fail('CONVERSION_POLICY_FAILED')})]),{code:'CONVERSION_POLICY_FAILED'});
    await assert.rejects(run([page('native',{getOperatorList:async()=>({fnArray:[1]})})],{...options,scanOcr:false}),{code:'PDF_OCR_SCOPE_REQUIRED'});
    await assert.rejects(run([page('native',{getOperatorList:async()=>{throw new Error('broken');}})],null),{code:'PDF_EXTRACTION_FAILED'});
  });
  await check('PDF unknown coded resource failures never become image or passive-object omissions',async()=> {
    const resource = code => Object.assign(new Error('synthetic resource failure'),{code});
    await assert.rejects(run([page('valid native text',{getOperatorList:async()=>{throw resource('ENOMEM');}})]),
      {code:'PDF_EXTRACTION_FAILED'});
    await assert.rejects(run([page('valid native text')],options,
      {document:{getMetadata:async()=>{throw resource('EACCES');}}}),{code:'PDF_EXTRACTION_FAILED'});
  });
  await check('actual primary OCR read keeps unknown coded resource failure hard through PDF page handling',async()=> {
    let recognitionCalls = 0;
    await assert.rejects(run([page('native text',{getOperatorList:async()=>({fnArray:[1]}),
      render:()=>({promise:Promise.resolve()})})],options,{context:{
      createOcr:async()=>({terminate:async()=>{},setParameters:async()=>{},
        recognize:async()=>{recognitionCalls++;throw Object.assign(new Error('resource unavailable'),{code:'ENOMEM'});}})
    }}),{code:'PDF_EXTRACTION_FAILED'});
    assert.equal(recognitionCalls,1);
  });
  await check('actual raster decoder does not relabel unknown coded resource failure as damaged image',async()=> {
    const start = source.indexOf('async function imageMarkdown('), end = source.indexOf('\nfunction imageOmission(',start);
    assert.ok(start > 0 && end > start);
    const actualImageMarkdown = vm.runInNewContext(`(${source.slice(start,end)})`,{
      MAX_IMAGE_BYTES:32_000_000,errors,fail,
      conversionTimings:require('../plugins/data-secure/server/standalone/conversion-timings').createConversionTimings(),
      canvasApi:()=>({createCanvas:()=>({}),ImageData:class {},loadImage:async()=>{
        throw Object.assign(new Error('resource unavailable'),{code:'ENOMEM'});
      }})
    });
    await assert.rejects(actualImageMarkdown(Buffer.from([0xff,0xd8,0xff,0x00]),'jpeg','content-v1',options),
      {code:'ENOMEM'});
  });
  await check('PDF OCR failure keeps native text without inventing contact verification',async()=> {
    const output = await run([page('Kontakt nativ',{getOperatorList:async()=>({fnArray:[1]}),render:()=>({promise:Promise.resolve()})})]);
    assert.match(output.result.markdown,/Kontakt nativ/u); assert.ok(output.result.coverage.reason_codes.includes('IMAGE_OCR_FAILED'));
    assert.equal(output.result.ocr_contacts,undefined);
  });
  await check('PDF OCR parameter reset cannot replace a hard recognition failure with partial success', async () => {
    let calls = 0;
    await assert.rejects(run([page('Kontakt nativ',{getOperatorList:async()=>({fnArray:[1]}),render:()=>({promise:Promise.resolve()})})],
      options, { context: { createOcr: async () => ({ terminate: async () => {}, recognize: async () => ({data:{text:''}}), setParameters: async () => {
        if (++calls === 2) throw new Error('synthetic reset failure');
      } }), recognize: async () => fail('CONVERSION_POLICY_FAILED') } }), { code: 'CONVERSION_POLICY_FAILED' });
    assert.equal(calls, 2);
  });
  await check('PDF OCR parameter reset failure remains hard after an otherwise optional OCR omission', async () => {
    let calls = 0;
    await assert.rejects(run([page('Kontakt nativ',{getOperatorList:async()=>({fnArray:[1]}),render:()=>({promise:Promise.resolve()})})],
      options, { context: { createOcr: async () => ({ terminate: async () => {}, recognize: async () => ({data:{text:''}}), setParameters: async () => {
        if (++calls === 2) throw new Error('synthetic reset failure');
      } }), recognize: async () => fail('CONVERSION_OCR_FAILED') } }), { code: 'CONVERSION_POLICY_FAILED' });
    assert.equal(calls, 2);
  });
  await check('PDF page header cannot discard earlier validated pages at the unchanged text limit',async()=> {
    const output = await run([page('a'.repeat(7_999_980)),page('abc')],off);
    assert.equal(output.result.markdown,output.frames[0].result.markdown);
    assert.ok(output.result.markdown.length > 7_999_980 && output.result.markdown.length <= 8_000_000);
    assert.doesNotMatch(output.result.markdown,/abc/u);
    assert.ok(output.result.coverage.reason_codes.includes('TEXT_LIMIT_PARTIAL'));
    assert.equal(output.frames.at(-1).index,1); assert.equal(output.frames.at(-1).result.markdown,'');
  });
  await check('actual model and component initializers normalize missing/corrupt runtime data to hard codes',async()=> {
    const modelStart = source.indexOf('function checkedModels('), modelEnd = source.indexOf('\nasync function createOcr()',modelStart);
    const ocrStart = modelEnd + 1, ocrEnd = readOcrStart - 1;
    const modelSource = source.slice(modelStart,modelEnd), ocrSource = source.slice(ocrStart,ocrEnd);
    for (const readFileSync of [()=>{throw Object.assign(new Error('missing'),{code:'ENOENT'});},()=>'{invalid JSON}']) {
      const context = {fs:{readFileSync},root:'owned-runtime',path,fail,
        conversionTimings:require('../plugins/data-secure/server/standalone/conversion-timings').createConversionTimings()};
      const checkedModels = vm.runInNewContext(`(${modelSource})`,context);
      assert.throws(checkedModels,{code:'CONVERSION_MODEL_INVALID'});
      await assert.rejects(run([page('native',{getOperatorList:async()=>({fnArray:[1]}),render:()=>({promise:Promise.resolve()})})],options,
        {context:{createOcr:vm.runInNewContext(`(${ocrSource})`,{...context,checkedModels})}}),{code:'CONVERSION_MODEL_INVALID'});
    }
    const missingComponent = vm.runInNewContext(`(${ocrSource})`,{checkedModels(){},fail,
      conversionTimings:require('../plugins/data-secure/server/standalone/conversion-timings').createConversionTimings(),
      localRequire(){throw Object.assign(new Error('missing'),{code:'MODULE_NOT_FOUND'});} });
    await assert.rejects(missingComponent(),{code:'CONVERSION_POLICY_FAILED'});
  });
  await check('PDF producer stops before unit 10001 without invalidating 10000 completed pages',async()=> {
    assert.equal(MAX_UNITS,10000);
    let requested = 0;
    const one = page('bounded');
    const output = await run(Array.from({length:MAX_UNITS+1},()=>one),off,
      {document:{getPage:async()=>{requested++;return one;}}});
    assert.equal(requested,MAX_UNITS); assert.equal(output.frames.at(-1).index,MAX_UNITS-1);
    assert.ok(output.result.coverage.reason_codes.includes('CONVERSION_RESOURCE_LIMIT_PARTIAL'));
    assert.match(output.result.markdown,/Seite 10000/u); assert.doesNotMatch(output.result.markdown,/Seite 10001/u);
  });
  process.stdout.write(`${passed} partial source groups passed; no native desktop claimed\n`);
}
main().catch(error=>{process.stderr.write(`${error.stack}\n`);process.exitCode=1;});

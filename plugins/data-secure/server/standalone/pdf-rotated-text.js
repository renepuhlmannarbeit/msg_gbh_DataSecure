'use strict';

const MAX_ITEMS = 100000;
const MAX_RUN_ITEMS = 256;
const MAX_COORDINATE = 1e7;
// Compare distances in font-size units. Small negative gaps are ordinary
// kerning; an intermediate gap cannot establish a word boundary.
const MAX_WORD_OVERLAP = 0.16;
const MAX_IN_WORD_GAP = 0.08;
const MIN_WORD_GAP = 0.14;
const MAX_WORD_GAP = 0.36;
const MAX_NORMAL_DISPLACEMENT = 0.06;
const MIN_DIRECTION_AGREEMENT = Math.cos(Math.PI / 24);
const MIN_ROTATION = Math.sin(Math.PI / 36);

function geometry(item) {
  if (item.dir !== 'ltr' || typeof item.fontName !== 'string' || !item.fontName ||
      !Number.isFinite(item.width) || item.width <= 0 || item.width > MAX_COORDINATE ||
      !Array.isArray(item.transform) || item.transform.length !== 6 ||
      !item.transform.every(value => Number.isFinite(value) && Math.abs(value) <= MAX_COORDINATE)) return null;
  const [a, b, c, d, x, y] = item.transform;
  const width = Math.hypot(a, b), size = Math.hypot(c, d);
  if (size < 1 || width < size * 0.8 || width > size * 1.25 ||
      a * d - b * c <= 0 || Math.abs(a * c + b * d) > width * size * 0.03) return null;
  const ux = a / width, uy = b / width;
  return { x, y, ux, uy, size, rotated: ux < 0 || Math.abs(uy) >= MIN_ROTATION };
}

function sameSyntheticEndMarker(marker, next) {
  // PDF.js emits a zero-length hasEOL item at the next glyph's transform.
  // Real text, explicit spaces, and EOL flags attached to text stay intact.
  return marker.str === '' && marker.hasEOL === true && marker.width === 0 && marker.height === 0 &&
    marker.dir === next.dir && marker.fontName === next.fontName &&
    Array.isArray(marker.transform) && marker.transform.length === 6 &&
    marker.transform.every((entry, index) => entry === next.transform[index]);
}

function continuation(previous, item, position) {
  const { item: left, position: a } = previous;
  if (left.hasEOL || left.fontName !== item.fontName) return null;
  const b = position;
  const size = Math.max(a.size, b.size);
  if (Math.min(a.size, b.size) < size * 0.95 || a.ux * b.ux + a.uy * b.uy < MIN_DIRECTION_AGREEMENT) return null;
  // Average neighbouring tangents so a slowly curving baseline can continue
  // through horizontal or vertical without testing a global reading order.
  const length = Math.hypot(a.ux + b.ux, a.uy + b.uy);
  const ux = (a.ux + b.ux) / length, uy = (a.uy + b.uy) / length;
  const dx = b.x - a.x, dy = b.y - a.y;
  const advance = dx * ux + dy * uy;
  if (advance <= 0 || Math.abs(dx * uy - dy * ux) > size * MAX_NORMAL_DISPLACEMENT) return null;
  const gap = (advance - left.width) / size;
  if (gap < -MAX_WORD_OVERLAP || gap > MAX_WORD_GAP ||
      (gap > MAX_IN_WORD_GAP && gap < MIN_WORD_GAP)) return null;
  return gap >= MIN_WORD_GAP && !/\s$/u.test(left.str) && !/^\s/u.test(item.str) ? ' ' : '';
}

function projectRotatedPdfText(items) {
  if (!Array.isArray(items) || items.length > MAX_ITEMS) return items;
  let output;
  let run = [], markers = [], markStack = [], opaqueDepth = 0;

  function finishRun() {
    // An isolated pair is insufficient evidence. Require a chain with
    // fragmented glyphs and a rotation signal before editing its whitespace.
    if (run.length >= 3 && run.length <= MAX_RUN_ITEMS &&
        run.some(entry => entry.position.rotated) &&
        run.filter(entry => /^\p{L}\p{M}*$/u.test(entry.item.str)).length >= 2) {
      for (let index = 1; index < run.length; index++) {
        const entry = run[index];
        if (!entry.separator && !entry.markers.length) continue;
        output ??= items.slice();
        if (entry.separator) output[entry.index] = { ...entry.item, str: entry.separator + entry.item.str };
        for (const marker of entry.markers) output[marker] = { ...items[marker], hasEOL: false };
      }
    }
    run = [];
    markers = [];
  }

  for (const [index, item] of items.entries()) {
    if (!item || typeof item !== 'object') return items;
    if (!Object.hasOwn(item, 'str')) {
      if (item.type === 'beginMarkedContent' || item.type === 'beginMarkedContentProps') {
        // Only adjacent Span fragments and empty Artifact wrappers can share
        // a candidate run. Table/other marked content creates a hard boundary.
        const opaque = item.tag !== 'Span' && item.tag !== 'Artifact';
        if (opaque) finishRun();
        markStack.push(item.tag);
        if (opaque) opaqueDepth++;
        if (markStack.length > 64) return items;
      } else if (item.type === 'endMarkedContent') {
        if (!markStack.length) return items;
        const tag = markStack.pop();
        if (tag !== 'Span' && tag !== 'Artifact') {
          finishRun();
          opaqueDepth--;
        }
      } else finishRun();
      continue;
    }
    if (opaqueDepth || markStack.includes('Artifact')) {
      if (item.str || item.hasEOL) finishRun();
      continue;
    }
    if (item.str === '' && item.hasEOL && run.length && markers.length < 2) {
      markers.push(index);
      continue;
    }
    // Ordinary text, digits, protected-value punctuation, and non-LTR text
    // retain the original native typography and order.
    const position = typeof item.str === 'string' && item.str.length <= 32 &&
      /^[\p{L}\p{M} .,'’\-]+$/u.test(item.str) ? geometry(item) : null;
    if (!position) {
      finishRun();
      continue;
    }
    let separator = run.length ? continuation(run.at(-1), item, position) : null;
    if (separator === null || markers.some(marker => !sameSyntheticEndMarker(items[marker], item))) {
      finishRun();
      separator = '';
    }
    run.push({ item, index, position, separator, markers });
    markers = [];
    if (run.length > MAX_RUN_ITEMS) {
      // Discard the candidate page when a single putative label exceeds our
      // bounds. A chunk boundary cannot establish neighbouring ownership.
      return items;
    }
  }
  if (markStack.length) return items;
  finishRun();
  return output || items;
}

module.exports = Object.freeze({ projectRotatedPdfText });

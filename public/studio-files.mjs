// Browser-side document reader for the Studio. Files are read locally; only extracted text
// (and small page images for scanned PDF pages, via the ocr callback) ever leaves the browser.

export const FILE_TYPES = ['pptx', 'docx', 'pdf', 'txt', 'md'];
export const MAX_FILE_BYTES = 1024 * 1024 * 1024;
export const MAX_FILES = 30;

const UNIT_CHARS = 2000;
const SCANNED_MIN_CHARS = 25;
const MAX_ENTRY_BYTES = 512 * 1024 * 1024;
const PDFJS_URL = '/vendor/pdfjs/pdf.min.mjs';
const PDFJS_WORKER = '/vendor/pdfjs/pdf.worker.min.mjs';

export function formatBytes(n) {
  n = Number(n) || 0;
  if (n < 1024) return `${n} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let i = -1;
  do { n /= 1024; i++; } while (n >= 1024 && i < units.length - 1);
  return `${n >= 10 ? Math.round(n) : n.toFixed(1)} ${units[i]}`;
}

function fileExt(name) {
  const m = /\.([a-z0-9]+)$/i.exec(String(name || ''));
  return m ? m[1].toLowerCase() : '';
}

function abortError() {
  const e = new Error('Cancelled');
  e.name = 'AbortError';
  return e;
}
function checkAbort(signal) { if (signal?.aborted) throw abortError(); }

// ---------- ZIP reader (File.slice based, no full-file load) ----------

const u16 = (v, o) => v.getUint16(o, true);
const u32 = (v, o) => v.getUint32(o, true);
const BAD_ZIP = 'This file looks damaged or is not a valid Office document.';

async function sliceBytes(file, start, end) {
  return new Uint8Array(await file.slice(start, end).arrayBuffer());
}

// Returns [{ name, method, compressedSize, size, offset }] from the central directory.
export async function readZipEntries(file) {
  const total = file.size;
  if (total < 22) throw new Error(BAD_ZIP);
  const tailStart = Math.max(0, total - 65557);
  const tail = await sliceBytes(file, tailStart, total);
  const tv = new DataView(tail.buffer);
  let eocd = -1;
  for (let i = tail.length - 22; i >= 0; i--) {
    if (u32(tv, i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error(BAD_ZIP);
  const count = u16(tv, eocd + 10);
  const cdSize = u32(tv, eocd + 12);
  const cdOffset = u32(tv, eocd + 16);
  if (count === 0xffff || cdSize === 0xffffffff || cdOffset === 0xffffffff) {
    throw new Error('This file is too large for the in-browser reader (zip64 is not supported).');
  }
  if (cdOffset + cdSize > total) throw new Error(BAD_ZIP);
  const cd = await sliceBytes(file, cdOffset, cdOffset + cdSize);
  const dv = new DataView(cd.buffer);
  const dec = new TextDecoder();
  const entries = [];
  let p = 0;
  for (let i = 0; i < count; i++) {
    if (p + 46 > cd.length || u32(dv, p) !== 0x02014b50) throw new Error(BAD_ZIP);
    const nameLen = u16(dv, p + 28), extraLen = u16(dv, p + 30), commentLen = u16(dv, p + 32);
    if (p + 46 + nameLen > cd.length) throw new Error(BAD_ZIP);
    entries.push({
      name: dec.decode(cd.subarray(p + 46, p + 46 + nameLen)),
      method: u16(dv, p + 10),
      compressedSize: u32(dv, p + 20),
      size: u32(dv, p + 24),
      offset: u32(dv, p + 42),
    });
    p += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

export async function readZipEntry(file, entry) {
  if (entry.size > MAX_ENTRY_BYTES) throw new Error(`"${entry.name}" is too large to read in the browser.`);
  if (entry.method !== 0 && entry.method !== 8) throw new Error(`Unsupported compression in "${entry.name}".`);
  const head = await sliceBytes(file, entry.offset, entry.offset + 30);
  const hv = new DataView(head.buffer);
  if (head.length < 30 || u32(hv, 0) !== 0x04034b50) throw new Error(BAD_ZIP);
  const start = entry.offset + 30 + u16(hv, 26) + u16(hv, 28);
  const blob = file.slice(start, start + entry.compressedSize);
  if (entry.method === 0) return new Uint8Array(await blob.arrayBuffer());
  try {
    const stream = blob.stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  } catch {
    throw new Error(BAD_ZIP);
  }
}

async function readZipText(file, entry) {
  return new TextDecoder('utf-8').decode(await readZipEntry(file, entry));
}

// ---------- XML text extraction (pure, regex based, no DOMParser needed) ----------

function decodeXml(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (m, e) => {
    const k = e.toLowerCase();
    if (k === 'amp') return '&';
    if (k === 'lt') return '<';
    if (k === 'gt') return '>';
    if (k === 'quot') return '"';
    if (k === 'apos') return "'";
    const cp = k[1] === 'x' ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10);
    try { return String.fromCodePoint(cp); } catch { return m; }
  });
}

function wordParagraph(xml) {
  const style = /<w:pStyle\s[^>]*w:val="([^"]*)"/.exec(xml)?.[1] || '';
  const body = xml.replace(/<w:pPr>[\s\S]*?<\/w:pPr>/g, '');
  let text = '';
  const re = /<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>|<w:tab\s*\/>|<w:(?:br|cr)\b[^>]*\/>/g;
  let m;
  while ((m = re.exec(body))) {
    if (m[1] !== undefined) text += decodeXml(m[1]);
    else if (m[0].startsWith('<w:tab')) text += '\t';
    else text += '\n';
  }
  return { text: text.replace(/[ \t]+\n/g, '\n').trim(), style };
}

// Returns [{ text, heading:boolean }] in document order; table rows become "a | b | c".
export function parseDocxParagraphs(xml) {
  const out = [];
  const re = /<w:tbl\b[\s\S]*?<\/w:tbl>|<w:p(?:\s[^>]*[^/])?>[\s\S]*?<\/w:p>/g;
  let m;
  while ((m = re.exec(xml))) {
    if (m[0].startsWith('<w:tbl')) {
      for (const row of m[0].match(/<w:tr\b[\s\S]*?<\/w:tr>/g) || []) {
        const cells = (row.match(/<w:tc\b[\s\S]*?<\/w:tc>/g) || []).map(c =>
          (c.match(/<w:p(?:\s[^>]*[^/])?>[\s\S]*?<\/w:p>/g) || []).map(p => wordParagraph(p).text).filter(Boolean).join(' '));
        const line = cells.join(' | ').trim();
        if (line.replace(/[|\s]/g, '')) out.push({ text: line, heading: false });
      }
    } else {
      const { text, style } = wordParagraph(m[0]);
      if (text) out.push({ text, heading: /^(heading ?[12]|title)$/i.test(style) });
    }
  }
  return out;
}

function slideParagraphs(xml) {
  const body = xml.replace(/<a:fld\b[^>]*type="slidenum"[\s\S]*?<\/a:fld>/g, '');
  const lines = [];
  for (const p of body.match(/<a:p(?:\s[^>]*[^/])?>[\s\S]*?<\/a:p>/g) || []) {
    let t = '';
    const re = /<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>|<a:br\b[^>]*\/>/g;
    let m;
    while ((m = re.exec(p))) t += m[1] !== undefined ? decodeXml(m[1]) : '\n';
    t = t.trim();
    if (t) lines.push(t);
  }
  return lines;
}

// ---------- unit grouping ----------

function makeGrouper(labelPrefix) {
  const units = [];
  let cur = null;
  const flush = () => { if (cur && cur.text.trim()) units.push(cur); cur = null; };
  return {
    push(text, heading) {
      if (heading) { flush(); cur = { text, heading: text }; return; }
      if (cur && cur.text.length >= UNIT_CHARS) flush();
      if (!cur) cur = { text: '' };
      cur.text += (cur.text ? '\n\n' : '') + text;
    },
    finish() {
      flush();
      units.forEach((u, i) => { u.label = `${labelPrefix} ${i + 1}`; });
      return units;
    },
  };
}

// ---------- per-format readers ----------

async function readTextFile(file, type, report) {
  const grouper = makeGrouper('Section');
  const isMd = type === 'md';
  const addBlock = block => {
    block = block.trim();
    if (!block) return;
    const h = isMd ? /^#{1,6}\s+(.+)/.exec(block) : null;
    if (h) {
      const nl = block.indexOf('\n');
      grouper.push(h[1].trim(), true);
      if (nl > 0 && block.slice(nl).trim()) grouper.push(block.slice(nl).trim(), false);
    } else grouper.push(block, false);
  };
  const dec = new TextDecoder('utf-8');
  const CHUNK = 4 * 1024 * 1024;
  let buf = '';
  for (let pos = 0; pos < file.size || pos === 0; pos += CHUNK) {
    const bytes = new Uint8Array(await file.slice(pos, pos + CHUNK).arrayBuffer());
    buf += dec.decode(bytes, { stream: pos + CHUNK < file.size });
    if (pos === 0) buf = buf.replace(/^﻿/, '');
    const cut = buf.lastIndexOf('\n\n');
    if (cut > 0 || buf.length > 1_000_000) {
      const at = cut > 0 ? cut : Math.max(buf.lastIndexOf('\n'), buf.lastIndexOf(' '));
      const head = at > 0 ? buf.slice(0, at) : buf;
      buf = at > 0 ? buf.slice(at) : '';
      for (const b of head.split(/\n[ \t\r]*\n/)) addBlock(b);
    }
    await report(Math.min(pos + CHUNK, file.size), file.size, 'Reading text');
    if (file.size === 0) break;
  }
  for (const b of buf.split(/\n[ \t\r]*\n/)) addBlock(b);
  return { units: grouper.finish(), warnings: [] };
}

async function readDocx(file, report) {
  const entries = await readZipEntries(file);
  const main = entries.find(e => e.name === 'word/document.xml');
  if (!main) throw new Error('This does not look like a Word document (word/document.xml is missing).');
  await report(0, 1, 'Reading document');
  const paras = parseDocxParagraphs(await readZipText(file, main));
  const grouper = makeGrouper('Section');
  for (const p of paras) grouper.push(p.text, p.heading);
  await report(1, 1, 'Reading document');
  return { units: grouper.finish(), warnings: [] };
}

async function readPptx(file, report) {
  const entries = await readZipEntries(file);
  const num = (name, re) => { const m = re.exec(name); return m ? Number(m[1]) : null; };
  const slides = entries.map(e => ({ e, n: num(e.name, /^ppt\/slides\/slide(\d+)\.xml$/) })).filter(s => s.n !== null).sort((a, b) => a.n - b.n);
  if (!slides.length) throw new Error('This does not look like a PowerPoint file (no slides found).');
  const notes = new Map();
  for (const e of entries) { const n = num(e.name, /^ppt\/notesSlides\/notesSlide(\d+)\.xml$/); if (n !== null) notes.set(n, e); }
  const units = [];
  let empty = 0;
  for (let i = 0; i < slides.length; i++) {
    await report(i, slides.length, `Slide ${i + 1} of ${slides.length}`);
    const { e, n } = slides[i];
    const lines = slideParagraphs(await readZipText(file, e));
    let text = lines.join('\n');
    const ne = notes.get(n);
    if (ne) {
      const nt = slideParagraphs(await readZipText(file, ne)).join('\n');
      if (nt) text += `${text ? '\n' : ''}Notes: ${nt}`;
    }
    if (!lines.length) empty++;
    units.push({ label: `Slide ${i + 1}`, text });
  }
  await report(slides.length, slides.length, 'Done');
  const warnings = empty ? [`${empty} slide${empty === 1 ? ' has' : 's have'} no text (pictures only).`] : [];
  return { units, warnings };
}

// ---------- PDF ----------

let pdfjsPromise = null;
function loadPdfjs() {
  pdfjsPromise ||= import(PDFJS_URL).then(mod => {
    mod.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    return mod;
  }).catch(err => { pdfjsPromise = null; throw err; });
  return pdfjsPromise;
}

function pageText(items) {
  let out = '';
  let lastY = null;
  for (const it of items) {
    if (typeof it.str !== 'string') continue;
    const y = it.transform ? it.transform[5] : 0;
    if (lastY !== null && Math.abs(y - lastY) > Math.max(2, (it.height || 8) * 0.5) && !out.endsWith('\n')) out += '\n';
    out += it.str;
    if (it.hasEOL) out += '\n';
    lastY = y;
  }
  return out.split('\n').map(l => l.replace(/[ \t]+$/, '')).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function canvasToJpeg(canvas, quality) {
  return new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('Image export failed')), 'image/jpeg', quality));
}
function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

async function renderPageJpeg(page) {
  const base = page.getViewport({ scale: 1 });
  let target = 1600;
  let canvas = null;
  try {
    for (let attempt = 0; attempt < 3; attempt++) {
      const scale = target / Math.max(base.width, base.height);
      const vp = page.getViewport({ scale });
      canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(vp.width));
      canvas.height = Math.max(1, Math.round(vp.height));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      for (const q of [0.72, 0.6, 0.5, 0.4]) {
        const url = await blobToDataUrl(await canvasToJpeg(canvas, q));
        if (url.length < 900 * 1024) return url;
      }
      canvas.width = canvas.height = 0;
      target = Math.round(target * 0.75);
    }
    return await blobToDataUrl(await canvasToJpeg(canvas, 0.4));
  } finally {
    if (canvas) canvas.width = canvas.height = 0;
    page.cleanup();
  }
}

async function readPdf(file, { report, ocr, signal, maxOcrPages }) {
  const pdfjs = await loadPdfjs();
  checkAbort(signal);
  const objectUrl = URL.createObjectURL(file);
  let task = null;
  const open = async params => {
    task = pdfjs.getDocument({ isEvalSupported: false, ...params });
    return task.promise;
  };
  const friendly = err => {
    if (err?.name === 'PasswordException') return new Error('This PDF is password protected. Remove the password and try again.');
    if (err?.name === 'InvalidPDFException') return new Error('This PDF looks damaged or is not a valid PDF.');
    return err;
  };
  try {
    let pdf;
    try {
      pdf = await open({ url: objectUrl });
    } catch (err) {
      if (err?.name === 'PasswordException' || err?.name === 'InvalidPDFException' || signal?.aborted) throw friendly(err);
      if (file.size > 300 * 1024 * 1024) throw friendly(err);
      task?.destroy();
      pdf = await open({ data: new Uint8Array(await file.arrayBuffer()) });
    }
    const total = pdf.numPages;
    const units = [];
    const scannedIdx = [];
    for (let i = 1; i <= total; i++) {
      checkAbort(signal);
      await report(i - 1, total, `Page ${i} of ${total}`);
      const page = await pdf.getPage(i);
      let text = '';
      try {
        text = pageText((await page.getTextContent()).items);
      } finally {
        page.cleanup();
      }
      const unit = { label: `Page ${i}`, text };
      if (text.replace(/\s/g, '').length < SCANNED_MIN_CHARS) { unit.scanned = true; scannedIdx.push(i - 1); }
      units.push(unit);
    }
    await report(total, total, 'Text extracted');
    const warnings = [];
    let ocrPages = 0;
    if (scannedIdx.length && typeof ocr === 'function') {
      const todo = scannedIdx.slice(0, maxOcrPages);
      if (scannedIdx.length > todo.length) warnings.push(`${scannedIdx.length - todo.length} scanned pages were skipped (limit ${maxOcrPages} pages for text recognition).`);
      const batches = [];
      for (let i = 0; i < todo.length; i += 3) batches.push(todo.slice(i, i + 3));
      let next = 0, finished = 0, failed = 0;
      const runner = async () => {
        while (next < batches.length) {
          checkAbort(signal);
          const idxs = batches[next++];
          try {
            const images = [];
            for (const ix of idxs) {
              checkAbort(signal);
              images.push(await renderPageJpeg(await pdf.getPage(ix + 1)));
            }
            const texts = await ocr(images);
            idxs.forEach((ix, k) => {
              const t = String(texts?.[k] ?? '').trim();
              if (t) { units[ix].text = t; ocrPages++; }
            });
          } catch (err) {
            if (err?.name === 'AbortError' || signal?.aborted) throw abortError();
            failed += idxs.length;
            warnings.push(`Text recognition failed for page${idxs.length === 1 ? '' : 's'} ${idxs.map(i => i + 1).join(', ')}${err?.message ? `: ${err.message}` : ''}`);
          }
          finished += idxs.length;
          await report(finished, todo.length, `Recognising scanned pages ${finished} of ${todo.length}`);
        }
      };
      await Promise.all([runner(), runner()]);
      if (failed) warnings.push(`${failed} scanned page${failed === 1 ? '' : 's'} could not be read.`);
    } else if (scannedIdx.length) {
      warnings.push(`${scannedIdx.length} page${scannedIdx.length === 1 ? ' looks' : 's look'} scanned (no text found).`);
    }
    return { units, warnings, scannedPages: scannedIdx.length, ocrPages };
  } catch (err) {
    throw friendly(err);
  } finally {
    try { await task?.destroy(); } catch { /* ignore */ }
    URL.revokeObjectURL(objectUrl);
  }
}

// ---------- public API ----------

export async function readDocument(file, { onProgress, ocr, signal, maxOcrPages = 150 } = {}) {
  const name = String(file?.name || 'file');
  const type = fileExt(name);
  if (!FILE_TYPES.includes(type)) throw new Error(`"${name}" is not supported. Use ${FILE_TYPES.map(t => '.' + t).join(', ')}.`);
  if (file.size > MAX_FILE_BYTES) throw new Error(`"${name}" is ${formatBytes(file.size)}, which is over the ${formatBytes(MAX_FILE_BYTES)} limit.`);
  checkAbort(signal);
  const report = async (done, total, message) => {
    checkAbort(signal);
    try { onProgress?.({ done, total, message }); } catch { /* UI errors must not stop reading */ }
    if (done % 8 === 0) await new Promise(r => setTimeout(r, 0));
  };
  let res;
  if (type === 'txt' || type === 'md') res = await readTextFile(file, type, report);
  else if (type === 'docx') res = await readDocx(file, report);
  else if (type === 'pptx') res = await readPptx(file, report);
  else res = await readPdf(file, { report, ocr, signal, maxOcrPages });
  if (type === 'pdf') res.units = splitAtHeadings(res.units);
  return { name, type, bytes: file.size, units: res.units, scannedPages: res.scannedPages || 0, ocrPages: res.ocrPages || 0, warnings: res.warnings };
}

const HEADING_RE = /^\s*(?:(?:chapter|unit|lesson)\s+(?:\d+|[ivxl]+)\b|(?:الوحدة|الدرس|الفصل)(?:\s+\S+)?)/i;

function pdfHeading(text) {
  for (const raw of String(text || '').split('\n').slice(0, 12)) {
    const line = raw.trim();
    if (line.length <= 80 && HEADING_RE.test(line)) return line;
  }
  return '';
}

/* A chapter heading in the middle of a page starts a new unit, so short PDFs still split by chapter. */
function splitAtHeadings(units) {
  const out = [];
  units.forEach((u, i) => {
    const page = i + 1;
    const lines = String(u.text || '').split('\n');
    let cur = [];
    let first = true;
    const flush = () => {
      const text = cur.join('\n').trim();
      if (!text && !first) { cur = []; return; }
      out.push(first ? { ...u, text, page } : { label: u.label, text, page });
      first = false; cur = [];
    };
    lines.forEach((raw, k) => {
      const line = raw.trim();
      if (k > 0 && cur.join('').trim() && line.length <= 80 && HEADING_RE.test(line)) flush();
      cur.push(raw);
    });
    flush();
  });
  return out;
}

function rangeTitle(doc, from, to) {
  const a = (doc.units?.[from]?.page || from + 1), b = (doc.units?.[to]?.page || to + 1);
  if (doc.type === 'pdf') return a === b ? `Page ${a}` : `Pages ${a}-${b}`;
  if (doc.type === 'pptx') return a === b ? `Slide ${a}` : `Slides ${a}-${b}`;
  return null;
}

export function autoChapters(doc, { maxChars = 18000, maxUnits = 30 } = {}) {
  const units = doc?.units || [];
  if (!units.length) return [];
  const len = i => (units[i].text || '').length;
  const headingAt = i => units[i].heading || (doc.type === 'pdf' ? pdfHeading(units[i].text) : '');
  const hasHeadings = units.some((_, i) => headingAt(i));

  // Greedy split of [from..to] into pieces within the limits; never returns an empty piece.
  const greedy = (from, to) => {
    const out = [];
    let start = from, chars = 0;
    for (let i = from; i <= to; i++) {
      const l = len(i);
      if (i > start && (chars + l > maxChars || i - start >= maxUnits)) {
        out.push([start, i - 1, chars]);
        start = i; chars = 0;
      }
      chars += l;
    }
    out.push([start, to, chars]);
    return out;
  };

  const result = [];
  if (!hasHeadings) {
    greedy(0, units.length - 1).forEach(([f, t, c], k) => {
      result.push({ title: rangeTitle(doc, f, t) || `Part ${k + 1}`, from: f, to: t, chars: c });
    });
    return result;
  }
  /* A heading repeated page after page (a running header) is one chapter, not many. */
  const starts = [];
  let lastHead = '';
  for (let i = 0; i < units.length; i++) {
    const h = headingAt(i);
    if (!h) continue;
    const key = h.trim().toLowerCase();
    if (key !== lastHead) { starts.push(i); lastHead = key; }
  }
  if (starts[0] !== 0) starts.unshift(0);
  starts.forEach((s, k) => {
    const e = (k + 1 < starts.length ? starts[k + 1] : units.length) - 1;
    const base = headingAt(s) || rangeTitle(doc, s, e) || `Part ${result.length + 1}`;
    greedy(s, e).forEach(([f, t, c], j) => {
      result.push({ title: j === 0 ? base : `${base} (${j + 1})`, from: f, to: t, chars: c });
    });
  });
  return result;
}

export function chapterText(doc, from, to) {
  const labelled = doc.type === 'pdf' || doc.type === 'pptx';
  const parts = [];
  const hi = Math.min(to, doc.units.length - 1);
  for (let i = Math.max(0, from); i <= hi; i++) {
    const u = doc.units[i];
    parts.push(labelled ? `[${u.label}]\n${u.text || ''}` : (u.text || ''));
  }
  return parts.join('\n\n');
}

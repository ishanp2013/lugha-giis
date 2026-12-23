import test from 'node:test';
import assert from 'node:assert/strict';
import { deflateRawSync } from 'node:zlib';
import {
  FILE_TYPES, MAX_FILE_BYTES, readDocument, autoChapters, chapterText, formatBytes,
  readZipEntries, readZipEntry, parseDocxParagraphs,
} from '../public/studio-files.mjs';

function crc(buf) { let c, r = ~0; for (const b of buf) { c = (r ^ b) & 255; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; r = (r >>> 8) ^ c; } return ~r >>> 0; }
function zip(files, { store = [] } = {}) {
  const locals = [], central = []; let offset = 0;
  for (const [name, text] of Object.entries(files)) {
    const raw = Buffer.from(text), method = store.includes(name) ? 0 : 8;
    const data = method ? deflateRawSync(raw) : raw, nm = Buffer.from(name);
    const lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(method, 8);
    lh.writeUInt32LE(crc(raw), 14); lh.writeUInt32LE(data.length, 18); lh.writeUInt32LE(raw.length, 22); lh.writeUInt16LE(nm.length, 26);
    locals.push(lh, nm, data);
    const ch = Buffer.alloc(46); ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(method, 10);
    ch.writeUInt32LE(crc(raw), 16); ch.writeUInt32LE(data.length, 20); ch.writeUInt32LE(raw.length, 24); ch.writeUInt16LE(nm.length, 28); ch.writeUInt32LE(offset, 42);
    central.push(ch, nm);
    offset += 30 + nm.length + data.length;
  }
  const cd = Buffer.concat(central), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(central.length / 2, 8); end.writeUInt16LE(central.length / 2, 10);
  end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, end]);
}
const fileOf = (buf, name) => new File([buf], name);

const wp = (t, style) => `<w:p>${style ? `<w:pPr><w:pStyle w:val="${style}"/><w:tabs><w:tab w:val="left" w:pos="1"/></w:tabs></w:pPr>` : ''}<w:r><w:t xml:space="preserve">${t}</w:t></w:r></w:p>`;
const docxXml = body => `<?xml version="1.0"?><w:document xmlns:w="x"><w:body>${body}</w:body></w:document>`;
const sp = t => `<a:p><a:r><a:t>${t}</a:t></a:r></a:p>`;
const slideXml = (...ps) => `<p:sld xmlns:a="a"><p:cSld><p:spTree>${ps.map(sp).join('')}</p:spTree></p:cSld></p:sld>`;

test('zip reader handles stored and deflated entries and rejects bad files', async () => {
  const f = fileOf(zip({ 'a.txt': 'hello stored', 'b/c.txt': 'hello deflated '.repeat(50) }, { store: ['a.txt'] }), 'x.zip');
  const entries = await readZipEntries(f);
  assert.deepEqual(entries.map(e => e.name), ['a.txt', 'b/c.txt']);
  assert.equal(new TextDecoder().decode(await readZipEntry(f, entries[0])), 'hello stored');
  assert.equal(new TextDecoder().decode(await readZipEntry(f, entries[1])), 'hello deflated '.repeat(50));
  await assert.rejects(readZipEntries(fileOf(Buffer.from('not a zip file at all, definitely not'), 'x.zip')), /damaged/);
  await assert.rejects(readDocument(fileOf(Buffer.from('nope nope nope nope nope nope'), 'bad.docx')), /damaged/);
});

test('docx: headings, tables, tabs and Arabic text', async () => {
  const body = wp('Unit One', 'Heading1') + wp('مرحبا بالعالم') + '<w:p><w:r><w:t>a</w:t><w:tab/><w:t>b</w:t><w:br/><w:t>c &amp; d</w:t></w:r></w:p>'
    + '<w:tbl><w:tr><w:tc>' + wp('Name') + '</w:tc><w:tc>' + wp('الاسم') + '</w:tc></w:tr><w:tr><w:tc>' + wp('x') + '</w:tc><w:tc>' + wp('y') + '</w:tc></w:tr></w:tbl>'
    + wp('Second', 'Heading2') + wp('Body two');
  const doc = await readDocument(fileOf(zip({ 'word/document.xml': docxXml(body) }), 'd.docx'));
  assert.equal(doc.type, 'docx');
  assert.equal(doc.units.length, 2);
  assert.equal(doc.units[0].heading, 'Unit One');
  assert.match(doc.units[0].text, /مرحبا بالعالم/);
  assert.match(doc.units[0].text, /a\tb\nc & d/);
  assert.match(doc.units[0].text, /Name \| الاسم/);
  assert.match(doc.units[0].text, /x \| y/);
  assert.equal(doc.units[1].heading, 'Second');
  assert.equal(parseDocxParagraphs(docxXml('<w:p/>' + wp('only'))).length, 1);
});

test('pptx: slide order, notes and empty slides', async () => {
  const files = {
    'ppt/slides/slide10.xml': slideXml('Ten'),
    'ppt/slides/slide2.xml': slideXml('Two', 'مرحبا'),
    'ppt/slides/slide1.xml': '<p:sld><p:cSld><p:spTree></p:spTree></p:cSld></p:sld>',
    'ppt/notesSlides/notesSlide2.xml': slideXml('Say hi'),
  };
  const doc = await readDocument(fileOf(zip(files), 's.pptx'));
  assert.deepEqual(doc.units.map(u => u.label), ['Slide 1', 'Slide 2', 'Slide 3']);
  assert.equal(doc.units[0].text, '');
  assert.equal(doc.units[1].text, 'Two\nمرحبا\nNotes: Say hi');
  assert.equal(doc.units[2].text, 'Ten');
  assert.equal(doc.warnings.length, 1);
});

test('txt and md units', async () => {
  const para = 'word '.repeat(100).trim();
  const txt = await readDocument(fileOf(Buffer.from(Array(10).fill(para).join('\n\n')), 'a.txt'));
  assert.ok(txt.units.length >= 2 && txt.units.every(u => u.text.length > 0));
  assert.equal(txt.units.map(u => u.text).join('\n\n').split('word').length - 1, 1000);
  const md = await readDocument(fileOf(Buffer.from('# Intro\nhello\n\nmore text\n\n## ثانيا\nمرحبا'), 'a.md'));
  assert.deepEqual(md.units.map(u => u.heading), ['Intro', 'ثانيا']);
  assert.match(md.units[0].text, /more text/);
  const empty = await readDocument(fileOf(Buffer.alloc(0), 'e.txt'));
  assert.equal(empty.units.length, 0);
});

test('autoChapters: headings, greedy grouping, titles, no empty chapters', () => {
  const mk = (type, texts, headings = []) => ({ type, units: texts.map((t, i) => ({ label: `L${i + 1}`, text: t, ...(headings[i] ? { heading: headings[i] } : {}) })) });
  const h = autoChapters(mk('docx', ['a', 'b', 'c', 'd'], ['One', null, 'Two', null]));
  assert.deepEqual(h.map(c => [c.title, c.from, c.to]), [['One', 0, 1], ['Two', 2, 3]]);
  const lead = autoChapters(mk('docx', ['a', 'b', 'c'], [null, 'H', null]));
  assert.deepEqual(lead.map(c => [c.title, c.from, c.to]), [['Part 1', 0, 0], ['H', 1, 2]]);

  const pages = mk('pdf', Array(20).fill('x'.repeat(100)));
  const g = autoChapters(pages, { maxChars: 450, maxUnits: 30 });
  assert.equal(g[0].title, 'Pages 1-4');
  assert.equal(g[0].chars, 400);
  assert.equal(g.at(-1).to, 19);
  for (let i = 0; i < g.length; i++) { assert.ok(g[i].to >= g[i].from); if (i) assert.equal(g[i].from, g[i - 1].to + 1); }
  assert.equal(autoChapters(mk('pptx', Array(5).fill('s')), { maxUnits: 2 })[0].title, 'Slides 1-2');
  assert.equal(autoChapters(mk('pptx', Array(5).fill('s')), { maxUnits: 2 }).at(-1).title, 'Slide 5');
  assert.equal(autoChapters(mk('txt', Array(3).fill('s')), { maxUnits: 2 })[1].title, 'Part 2');
  assert.equal(autoChapters({ type: 'txt', units: [] }).length, 0);
  const huge = autoChapters(mk('txt', ['x'.repeat(50000)]), { maxChars: 100 });
  assert.equal(huge.length, 1);

  const pdf = mk('pdf', ['intro text here', 'Chapter 2\nbody', 'more', 'الوحدة الأولى\nنص', 'Unit tests are nice']);
  const pc = autoChapters(pdf);
  assert.deepEqual(pc.map(c => [c.title, c.from]), [['Page 1', 0], ['Chapter 2', 1], ['الوحدة الأولى', 3]]);
});

test('chapterText labels pdf/pptx only', () => {
  const units = [{ label: 'Page 5', text: 'five' }, { label: 'Page 6', text: 'six' }];
  assert.equal(chapterText({ type: 'pdf', units }, 0, 1), '[Page 5]\nfive\n\n[Page 6]\nsix');
  assert.equal(chapterText({ type: 'pptx', units }, 1, 1), '[Page 6]\nsix');
  assert.equal(chapterText({ type: 'docx', units }, 0, 1), 'five\n\nsix');
});

test('size and extension errors, formatBytes', async () => {
  await assert.rejects(readDocument(fileOf(Buffer.from('x'), 'a.exe')), /not supported/);
  await assert.rejects(readDocument(fileOf(Buffer.from('x'), 'noext')), /not supported/);
  const big = { name: 'big.pdf', size: MAX_FILE_BYTES + 1 };
  await assert.rejects(readDocument(big), /over the/);
  assert.deepEqual(FILE_TYPES, ['pptx', 'docx', 'pdf', 'txt', 'md']);
  assert.equal(formatBytes(512), '512 B');
  assert.equal(formatBytes(1536), '1.5 KB');
  assert.equal(formatBytes(MAX_FILE_BYTES), '1.0 GB');
  const ac = new AbortController(); ac.abort();
  await assert.rejects(readDocument(fileOf(Buffer.from('x'), 'a.txt'), { signal: ac.signal }), /Cancelled/);
});

test('a running header repeated on every page stays one chapter', () => {
  const units = [1, 2, 3].map(n => ({ label: 'Page ' + n, text: 'Chapter 1 Fruit\nbody ' + n })).concat([4, 5].map(n => ({ label: 'Page ' + n, text: 'Chapter 2 Family\nbody ' + n })));
  const chapters = autoChapters({ type: 'pdf', units });
  assert.equal(chapters.length, 2);
  assert.deepEqual(chapters.map(c => [c.from, c.to]), [[0, 2], [3, 4]]);
});

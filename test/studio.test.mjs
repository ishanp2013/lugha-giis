import test from 'node:test';
import assert from 'node:assert/strict';
import { deflateRawSync } from 'node:zlib';
import { extractPptx, extractDocx, readZip, normaliseCourse, parseModelJson } from '../course-studio.mjs';

function crc(buf) { let c, r = ~0; for (const b of buf) { c = (r ^ b) & 255; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; r = (r >>> 8) ^ c; } return ~r >>> 0; }
function zip(files, { store = [] } = {}) {
 const locals = [], central = []; let offset = 0;
 for (const [name, text] of Object.entries(files)) {
  const raw = Buffer.from(text), method = store.includes(name) ? 0 : 8, data = method ? deflateRawSync(raw) : raw, n = Buffer.from(name);
  const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(method, 8); h.writeUInt32LE(crc(raw), 14); h.writeUInt32LE(data.length, 18); h.writeUInt32LE(raw.length, 22); h.writeUInt16LE(n.length, 26);
  const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(method, 10); c.writeUInt32LE(crc(raw), 16); c.writeUInt32LE(data.length, 20); c.writeUInt32LE(raw.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(offset, 42);
  locals.push(h, n, data); central.push(c, n); offset += 30 + n.length + data.length;
 }
 const cd = Buffer.concat(central), end = Buffer.alloc(22);
 end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(Object.keys(files).length, 8); end.writeUInt16LE(Object.keys(files).length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
 return Buffer.concat([...locals, cd, end]);
}
const slide = (...t) => '<p:sld>' + t.map(x => '<a:p><a:r><a:t>' + x + '</a:t></a:r></a:p>').join('') + '</p:sld>';

test('zip reader handles deflated and stored entries and rejects non-zips', () => {
 const z = readZip(zip({ 'a.txt': 'hello', 'b.txt': 'world' }, { store: ['b.txt'] }));
 assert.equal(z.read('a.txt'), 'hello');
 assert.equal(z.read('b.txt'), 'world');
 assert.equal(z.read('missing'), null);
 assert.throws(() => readZip(Buffer.from('not a zip at all, definitely not')), /not a valid/);
});

test('PPTX text comes out in slide order with notes and entities', () => {
 const buf = zip({
  'ppt/slides/slide10.xml': slide('Ten'),
  'ppt/slides/slide2.xml': slide('Second &amp; last', 'مَرْحَبًا'),
  'ppt/slides/slide1.xml': slide('First'),
  'ppt/notesSlides/notesSlide2.xml': slide('Teacher note')
 });
 const out = extractPptx(buf);
 assert.ok(out.indexOf('First') < out.indexOf('Second & last') && out.indexOf('Second & last') < out.indexOf('Ten'));
 assert.match(out, /مَرْحَبًا/);
 assert.match(out, /Notes: Teacher note/);
});

test('DOCX text keeps paragraphs', () => {
 const xml = '<w:document><w:body><w:p><w:r><w:t xml:space="preserve">Hello </w:t></w:r><w:r><w:t>there</w:t></w:r></w:p><w:p><w:r><w:t>كِتَاب</w:t></w:r></w:p></w:body></w:document>';
 assert.equal(extractDocx(zip({ 'word/document.xml': xml })), 'Hello there\nكِتَاب');
});

const good = () => ({
 title: 'Fruit', titleAr: 'الْفَوَاكِه', grade: 3,
 objectives: [{ ar: 'أَتَعَلَّم', en: 'Learn' }],
 words: ['تُفَّاح:Apple', 'مَوْز:Banana', 'بُرْتُقَال:Orange', 'عِنَب:Grapes'].map(x => ({ ar: x.split(':')[0], en: x.split(':')[1], emoji: '🍎' })),
 reading: { title: { ar: 'نَصّ', en: 'Text' }, kind: 'text', lines: Array.from({ length: 4 }, (_, i) => ({ ar: 'جُمْلَة ' + i, en: 'Line ' + i })) },
 questions: Array.from({ length: 5 }, (_, i) => ({ q: { ar: '', en: 'Q' + i }, options: ['a', 'b', 'c'], answer: 1, why: 'because' })),
 discuss: [{ ar: 'لِمَاذَا؟', en: 'Why?' }]
});

test('validator accepts a good draft, strips emoji and marks it for review', () => {
 const c = normaliseCourse(good(), { id: 'up-1', grade: 3 });
 assert.equal(c.id, 'up-1'); assert.equal(c.source, 'Teacher upload'); assert.equal(c.review, true);
 assert.ok(c.words.every(w => w.emoji === ''));
 assert.equal(c.pairs.items.length, 4);
 assert.equal(c.questions[0].answer, 1);
});

test('validator repairs bad questions, duplicates, long text and bad indexes', () => {
 const raw = good();
 raw.title = '😀 ' + 'x'.repeat(500);
 raw.words.push({ ar: 'تُفَّاح', en: 'dup' }, { ar: 'english only', en: 'no arabic' });
 raw.questions.push(
  { q: { en: 'no answer' }, options: ['a', 'b'], answer: 7, why: 'x' },
  { q: { en: 'one option' }, options: ['a', 'a'], answer: 0 },
  { q: { en: 'dups fixed' }, options: ['a', 'b', 'b', 'c'], answer: 3, why: 'ok' },
  { q: { en: 'string answer' }, options: ['a', 'b'], answer: 'b' },
  { q: {}, options: ['a', 'b'], answer: 0 },
  { q: { en: 'six' }, options: ['1', '2', '3', '4', '5', '6'], answer: 5 }
 );
 const c = normaliseCourse(raw, { id: 'up-2' });
 assert.ok(c.title.length <= 100 && !/😀/u.test(c.title));
 assert.equal(c.words.length, 4);
 assert.equal(c.questions.length, 8);
 const fixed = c.questions.find(q => q.q.en === 'dups fixed');
 assert.deepEqual(fixed.options, ['a', 'b', 'c']); assert.equal(fixed.options[fixed.answer], 'c');
 const six = c.questions.find(q => q.q.en === 'six');
 assert.equal(six.options.length, 4); assert.equal(six.options[six.answer], '6');
 assert.equal(c.questions.find(q => q.q.en === 'string answer').answer, 1);
 for (const q of c.questions) { assert.ok(q.answer >= 0 && q.answer < q.options.length); assert.equal(new Set(q.options).size, q.options.length); assert.ok(q.why); }
});

test('validator rejects drafts that are too thin or not objects', () => {
 assert.throws(() => normaliseCourse(null, { id: 'up-3' }), /not readable/);
 assert.throws(() => normaliseCourse([], { id: 'up-3' }), /not readable/);
 const thin = good(); thin.words = thin.words.slice(0, 2);
 assert.throws(() => normaliseCourse(thin, { id: 'up-3' }), /key words/);
 const noq = good(); noq.questions = [];
 assert.throws(() => normaliseCourse(noq, { id: 'up-3' }), /questions/);
 assert.throws(() => normaliseCourse({ ...good(), title: '' }, { id: 'up-3' }), /title/);
 assert.doesNotThrow(() => normaliseCourse(noq, { id: 'up-3', strict: false }));
});

test('model output parsing tolerates fences and chatter, rejects junk', () => {
 assert.deepEqual(parseModelJson('```json\n{"a":1}\n```'), { a: 1 });
 assert.deepEqual(parseModelJson('Here you go: {"a":2} thanks'), { a: 2 });
 assert.throws(() => parseModelJson('no json'), /unreadable/);
});

test('studio migration is repeatable on PostgreSQL and enforces its checks', async () => {
 const { readFile } = await import('node:fs/promises');
 const { PGlite } = await import('@electric-sql/pglite');
 const db = new PGlite();
 try {
  await db.exec('CREATE ROLE anon; CREATE ROLE authenticated; CREATE SCHEMA auth; CREATE TABLE auth.users(id uuid PRIMARY KEY);');
  await db.exec(await readFile(new URL('../supabase/migrations/202611250001_lugha.sql', import.meta.url), 'utf8'));
  const sql = await readFile(new URL('../supabase/migrations/202612060001_studio_courses.sql', import.meta.url), 'utf8');
  await db.exec(sql); await db.exec(sql);
  await db.exec("SET search_path TO lugha, pg_catalog; INSERT INTO users(id,email,role,profile) VALUES('t','t@example.test','teacher','{}')");
  await db.query("INSERT INTO studio_courses VALUES('up-1','t','T',3,'draft','grade','{}','a','a')");
  await assert.rejects(db.query("INSERT INTO studio_courses VALUES('up-2','t','T',3,'live','grade','{}','a','a')"), /check constraint/);
 } finally { await db.close(); }
});

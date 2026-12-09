import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname);
const code = fs.readFileSync(path.join(root, 'midterm-prep.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'midterm-prep.css'), 'utf8');

const errors = [];
const assert = (cond, msg) => { if (!cond) errors.push(msg); };

// Static checks
assert(!/:has\(/.test(css), 'CSS must not use :has() (Android WebView rule)');
assert(!/\b(alert|confirm|prompt)\s*\(/.test(code), 'JS must not use alert/confirm/prompt');
assert(html.includes('midterm-prep.css') && html.includes('midterm-prep.js'), 'index.html must load midterm-prep.css and midterm-prep.js');

// Execute midterm-prep.js in a sandboxed VM
const UNITS = [];
const CHS = [];
const chapterRelease = {};
const shuf = arr => [...arr];
const choice = o => {
  const right = o.opts[0];
  const opts = shuf([...o.opts]);
  return { type: 'choice', ...o, opts, correct: opts.indexOf(right) };
};
const esc = s => String(s);
const ctx = {
  UNITS, CHS, chapterRelease, shuf, choice, esc,
  Math, Date, Set, Array, Object, String, Number, Boolean, RegExp, JSON
};
vm.runInNewContext(code + '\n;this.__MP = { MP_WARMUPS, MP_STORIES };', ctx, { filename: 'midterm-prep.js' });
const { MP_WARMUPS, MP_STORIES } = ctx.__MP;

assert(CHS.length === 1 && CHS[0].id === 'midterm-prep', 'MIDTERM_CARD must be unshifted into CHS');
assert(UNITS.length === 7, `Expected 7 levels, got ${UNITS.length}`);

const seenIds = new Set();
const audioRefs = new Set();
const imgRefs = new Set(['cover-midterm', 'snowmei']);

const icBlock = html.slice(html.indexOf('const IC={'), html.indexOf('};', html.indexOf('const IC={')));
for (const u of UNITS) {
  assert(!seenIds.has(u.id), `Duplicate level id: ${u.id}`);
  assert(new RegExp(`\\b${u.ic}:`).test(icBlock), `Unknown IC icon key "${u.ic}" on ${u.id}`);
  seenIds.add(u.id);
  if (u.art) imgRefs.add(u.art);

  const warmups = MP_WARMUPS[u.id] || [];
  if (!u.boss) {
    assert(warmups.length === 2, `${u.id}: expected 2 interactive warmup steps, got ${warmups.length}`);
    for (const w of warmups) {
      if (w.audio) audioRefs.add(`audio/midterm-prep/${w.audio}.mp3`);
      if (w.kind === 'tap-word') {
        assert(w.acceptTokens.some(t => w.tokens.includes(t)), `${u.id} warmup tap-word acceptToken missing in tokens`);
      } else {
        assert(w.opts.filter(o => o.ok).length === 1, `${u.id} warmup fix-cat must have exactly 1 ok option`);
      }
    }
  }

  const qs = u.make();
  assert(qs.length > 0, `${u.id}: empty questions`);
  for (const [qi, q] of qs.entries()) {
    assert(q.why && q.why.trim().length > 5, `${u.id}[${qi}]: missing why`);
    if (q.audio) audioRefs.add(q.audio);
    if (q.storyKey) {
      const st = MP_STORIES[q.storyKey];
      assert(!!st, `${u.id}[${qi}]: unknown storyKey ${q.storyKey}`);
      assert(q.proofIdx >= 0 && q.proofIdx < st.sentences.length, `${u.id}[${qi}]: proofIdx out of range`);
      audioRefs.add(`audio/midterm-prep/${st.audio}.mp3`);
    }
    if (q.mpCustom === 'choice' || q.mpCustom === 'reading' || q.mpCustom === 'bank') {
      assert(Array.isArray(q.opts) && q.opts.length >= 2, `${u.id}[${qi}]: bad opts`);
      assert(q.correct >= 0 && q.correct < q.opts.length, `${u.id}[${qi}]: bad correct index ${q.correct}`);
      assert(new Set(q.opts).size === q.opts.length, `${u.id}[${qi}]: duplicate options`);
    }
    if (q.mpCustom === 'text') {
      assert(Array.isArray(q.accept) && q.accept.length > 0 && q.accept[0].trim(), `${u.id}[${qi}]: bad accept`);
    }
    if (q.mpCustom === 'shop-match') {
      assert(q.pairs.length === 5, `${u.id}[${qi}]: expected 5 shop pairs`);
      assert(new Set(q.pairs.map(p => p.letter)).size === 5, `${u.id}[${qi}]: duplicate letters in shop-match`);
      for (const p of q.pairs) audioRefs.add(`audio/midterm-prep/${p.audio}.mp3`);
    }
  }
}

// Verify all referenced images & audio files exist and are non-empty
for (const name of imgRefs) {
  const f = path.join(root, 'img', 'midterm-prep', `${name}.webp`);
  assert(fs.existsSync(f) && fs.statSync(f).size > 5000, `Missing or tiny image: ${f}`);
}
for (const rel of audioRefs) {
  const f = path.join(root, rel);
  assert(fs.existsSync(f) && fs.statSync(f).size > 2000, `Missing or tiny audio: ${f}`);
}

// Verify zero spoilers from tomorrow's test (exact story titles & exact test sentences)
const forbidden = ['Postcards in the art room', 'Our school shop', 'sixty-three', 'forty-seven', 'My name is Nina', 'My name is Ben'];
for (const bad of forbidden) {
  assert(!code.includes(bad), `Spoiler detected in midterm-prep.js: "${bad}"`);
}

if (errors.length) {
  console.error('CHECK FAILED:\n - ' + errors.join('\n - '));
  process.exit(1);
}
console.log(`CHECK OK: 7 levels, ${UNITS.reduce((s, u) => s + u.make().length, 0)} questions, ${imgRefs.size} images, ${audioRefs.size} audio files verified, 0 spoilers.`);

#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const DIR = path.dirname(new URL(import.meta.url).pathname);
const wbSrc = fs.readFileSync(path.join(DIR, 'wb26-28.js'), 'utf8');
const cssSrc = fs.readFileSync(path.join(DIR, 'wb26-28.css'), 'utf8');
const htmlSrc = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');

const norm = s => String(s).toLowerCase().replace(/’/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim();
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const shuf = a => [...a];
const choice = q => ({ ...q, type: 'choice', correct: 0 });
const pc2Visual = (art, kind = 'scene') => `<div class="pc2-question-art pc2-${kind}">${art}</div>`;

const ctx = {
  UNITS: [],
  CHS: [],
  chapterRelease: {},
  esc,
  shuf,
  choice,
  pc2Visual,
  console,
  Math
};
vm.createContext(ctx);
vm.runInContext(wbSrc + '\n;this.__WB = { WB26_WARMUPS, WB26_CHEATS, WB26_PAPER_GUIDE, WB26_STAGES, wb26HeroesTable };', ctx);
const { WB26_WARMUPS, WB26_CHEATS, WB26_PAPER_GUIDE, WB26_STAGES, wb26HeroesTable } = ctx.__WB;

const errors = [];
if (/:has\(/.test(cssSrc)) errors.push('CSS must not use :has() (Android WebView rule)');
for (const m of cssSrc.matchAll(/font-size:\s*([0-9.]+)px/g)) {
  const px = parseFloat(m[1]);
  if (px < 13.5) errors.push(`CSS font-size too small (${px}px < 13.5px)`);
}
if (/\.wb26-tbl[^}]*11\.5px/.test(cssSrc)) errors.push('CSS still has tiny 11.5px table rule');
if (/\b(alert|confirm|prompt)\s*\(/.test(wbSrc)) errors.push('JS must not use alert/confirm/prompt');
if (!htmlSrc.includes('wb26Ask()') || !htmlSrc.includes('wb26Finish()')) errors.push('index.html missing wb26Ask/wb26Finish hooks');
if (!htmlSrc.includes('wb26-28.css?v=3') || !htmlSrc.includes('wb26-28.js?v=3')) {
  errors.push('index.html must reference wb26-28.css?v=3 and wb26-28.js?v=3');
}

const levels = ctx.UNITS;
const expectedIds = ['wb26-wellington', 'wb26-havegot', 'wb26-plurals-this', 'wb26-rewrite', 'wb26-boss'];
if (levels.length !== 5) errors.push(`Expected 5 levels, got ${levels.length}`);
if (JSON.stringify(levels.map(l => l.id)) !== JSON.stringify(expectedIds)) {
  errors.push('Stable level IDs mismatch: ' + levels.map(l => l.id).join(', '));
}

const imgRe = /src="([^"]+)"/g;
const checkedImgs = new Set();
const checkedAudio = new Set();

for (const u of levels) {
  if (!u.id || !u.name || !u.ref) errors.push(`Invalid level metadata: ${u.id}`);
  for (const m of String(u.art || '').matchAll(imgRe)) checkedImgs.add(m[1]);

  // Verify 2-step interactive warmup
  const warmups = WB26_WARMUPS[u.id] || [];
  if (warmups.length !== 2) errors.push(`${u.id}: expected 2 interactive warmup steps, got ${warmups.length}`);
  for (const [wi, w] of warmups.entries()) {
    if (w.audio) checkedAudio.add(w.audio);
    for (const p of (w.pron || [])) checkedAudio.add(p[2]);
    if (w.kind === 'tap-word') {
      if (!w.acceptTokens?.some(t => w.tokens?.includes(t))) {
        errors.push(`${u.id} warmup#${wi + 1}: acceptTokens missing in tokens`);
      }
    } else if (w.kind === 'fix-cat') {
      if (!w.opts || w.opts.filter(o => o.ok).length !== 1) {
        errors.push(`${u.id} warmup#${wi + 1}: fix-cat must have exactly 1 ok option`);
      }
    } else {
      errors.push(`${u.id} warmup#${wi + 1}: unknown warmup kind ${w.kind}`);
    }
  }

  // Verify cheat sheet and A4 paper guide exist
  const cheat = WB26_CHEATS[u.id];
  if (!cheat?.rules?.length) errors.push(`${u.id}: missing WB26_CHEATS`);
  for (const p of (cheat?.pron || [])) checkedAudio.add(p[2]);

  const guide = WB26_PAPER_GUIDE[u.id];
  if (!guide?.items?.length) errors.push(`${u.id}: missing WB26_PAPER_GUIDE`);

  // Verify animated grammar stage scenes & beats
  const stage = WB26_STAGES[u.id];
  if (!stage?.scenes?.length) {
    errors.push(`${u.id}: missing WB26_STAGES`);
  } else {
    for (const sc of stage.scenes) {
      if (!sc.tab || !sc.audio || !sc.beats?.length || sc.beats.length < 2) {
        errors.push(`${u.id} stage scene "${sc.id}": invalid tab/audio/beats`);
      }
      if (sc.audio) checkedAudio.add(sc.audio);
      for (const exAudio of (sc.extraAudios || [])) checkedAudio.add(exAudio);
      for (const [bi, b] of (sc.beats || []).entries()) {
        if (!b.note || typeof b.render !== 'function') {
          errors.push(`${u.id} stage "${sc.id}" beat#${bi}: missing note or render`);
          continue;
        }
        if (typeof sc.beatAudio === 'function') checkedAudio.add(sc.beatAudio(bi));
        const rendered = b.render();
        if (!rendered || !rendered.trim()) errors.push(`${u.id} stage "${sc.id}" beat#${bi}: empty render()`);
        for (const m of String(rendered).matchAll(imgRe)) checkedImgs.add(m[1]);
      }
    }
  }

  const qs = u.make();
  if (!qs.length) errors.push(`No questions in ${u.id}`);
  for (const [qi, q] of qs.entries()) {
    if (u.id === 'wb26-rewrite' && q.qid?.startsWith('wb28-ex6-')) {
      if (!q.wb26Wave?.length) errors.push(`${u.id} ${q.qid}: missing wb26Wave animation mapping`);
    }
    if (!q.prompt || !q.why || !q.hint || !q.book) {
      errors.push(`${u.id} q#${qi + 1}: missing prompt/why/hint/book`);
    }
    for (const m of String(q.show || '').matchAll(imgRe)) checkedImgs.add(m[1]);
    if (q.audio) checkedAudio.add(q.audio);
    if (q.audioAfter) checkedAudio.add(q.audioAfter);
    for (const p of (q.pron || [])) checkedAudio.add(p[2]);

    if (q.type === 'choice') {
      if (!q.opts || q.opts.length < 2) errors.push(`${u.id} q#${qi + 1}: <2 options`);
      const uniq = new Set(q.opts.map(norm));
      if (uniq.size !== q.opts.length) errors.push(`${u.id} q#${qi + 1}: duplicate options`);
      for (const [oi, opt] of q.opts.entries()) {
        if (opt.length > 48) errors.push(`${u.id} q#${qi + 1} opt#${oi + 1} too long (${opt.length} chars): "${opt}"`);
        if (oi !== q.correct && !q.trapWhy?.[opt]) {
          errors.push(`${u.id} q#${qi + 1}: missing trapWhy for distractor "${opt}"`);
        }
      }
    } else if (q.type === 'build') {
      const joined = norm(q.right.join(' '));
      if (!q.accept.some(a => norm(a) === joined)) {
        errors.push(`${u.id} q#${qi + 1}: right tiles do not match accept`);
      }
      const pool = [...q.tiles];
      for (const t of q.right) {
        const idx = pool.indexOf(t);
        if (idx === -1) errors.push(`${u.id} q#${qi + 1}: missing tile "${t}" in tiles`);
        else pool.splice(idx, 1);
      }
    } else if (q.type === 'text') {
      if (!q.accept?.length || !q.accept[0].trim()) errors.push(`${u.id} q#${qi + 1}: empty text accept`);
      // Make sure cheat sheet doesn't leak exact typed answers
      const cheatText = (cheat?.rules || []).join(' ').toLowerCase();
      for (const ans of q.accept) {
        if (cheatText.includes(ans.toLowerCase())) {
          errors.push(`${u.id} q#${qi + 1}: cheat sheet leaks typed answer "${ans}"`);
        }
      }
    }
  }
}

for (const cols of [['harry'], ['batman', 'robin'], ['frodo']]) {
  const html = wb26HeroesTable(cols);
  if (!html.includes('wb26-hero-focus-card') || !html.includes('wb26-heroes-all')) {
    errors.push(`wb26HeroesTable(${cols.join(',')}) missing focused Hero Card or collapsible table`);
  }
}

for (const rel of checkedImgs) {
  const fp = path.join(DIR, rel);
  if (!fs.existsSync(fp) || fs.statSync(fp).size < 1000) errors.push(`Missing or tiny image file: ${rel}`);
}
for (const rel of checkedAudio) {
  const fp = path.join(DIR, rel);
  if (!fs.existsSync(fp) || fs.statSync(fp).size < 2000) errors.push(`Missing or tiny audio file: ${rel}`);
}

if (errors.length) {
  console.error('CHECK FAILED:\n' + errors.map(e => ' - ' + e).join('\n'));
  process.exit(1);
}
const totalQ = levels.reduce((s, u) => s + u.make().length, 0);
const totalScenes = levels.reduce((s, u) => s + (WB26_STAGES[u.id]?.scenes?.length || 0), 0);
console.log(`OK: 5 levels, ${totalScenes} grammar animation scenes, 10 warmups, ${totalQ} questions, ${checkedImgs.size} verified images, ${checkedAudio.size} verified audio clips, 0 errors.`);

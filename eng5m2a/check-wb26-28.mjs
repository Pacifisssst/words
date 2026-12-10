#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const DIR = path.dirname(new URL(import.meta.url).pathname);
const wbSrc = fs.readFileSync(path.join(DIR, 'wb26-28.js'), 'utf8');

const norm = s => String(s).toLowerCase().replace(/’/g, "'").replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim();
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const shuf = a => [...a];
const choice = q => ({ ...q, type: 'choice', correct: 0 });
const pc2Frame = (note, tokens, extra) => ({ note, tokens, ...extra });
const pc2Visual = (art, kind = 'scene') => `<div class="pc2-question-art pc2-${kind}">${art}</div>`;

const ctx = {
  UNITS: [],
  CHS: [],
  chapterRelease: {},
  esc,
  shuf,
  choice,
  pc2Frame,
  pc2Visual,
  console,
  Math
};
vm.createContext(ctx);
vm.runInContext(wbSrc, ctx);

const errors = [];
const levels = ctx.UNITS;
if (levels.length !== 5) errors.push(`Expected 5 levels, got ${levels.length}`);

const imgRe = /src="([^"]+)"/g;
const checkedImgs = new Set();

for (const u of levels) {
  if (!u.id || !u.name || !u.frames?.length) errors.push(`Invalid level metadata: ${u.id}`);
  for (const f of u.frames) {
    if (!f.note || !f.tokens?.length) errors.push(`Empty frame in ${u.id}`);
    for (const m of String(f.art || '').matchAll(imgRe)) checkedImgs.add(m[1]);
  }
  const qs = u.make();
  if (!qs.length) errors.push(`No questions in ${u.id}`);
  for (const [qi, q] of qs.entries()) {
    if (!q.prompt || !q.why || !q.hint || !q.book) {
      errors.push(`${u.id} q#${qi + 1}: missing prompt/why/hint/book`);
    }
    for (const m of String(q.show || '').matchAll(imgRe)) checkedImgs.add(m[1]);
    if (q.type === 'choice') {
      if (!q.opts || q.opts.length < 2) errors.push(`${u.id} q#${qi + 1}: <2 options`);
      const uniq = new Set(q.opts.map(norm));
      if (uniq.size !== q.opts.length) errors.push(`${u.id} q#${qi + 1}: duplicate options`);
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
    }
  }
}

for (const rel of checkedImgs) {
  const fp = path.join(DIR, rel);
  if (!fs.existsSync(fp)) errors.push(`Missing image file: ${rel}`);
}

if (errors.length) {
  console.error('CHECK FAILED:\n' + errors.map(e => ' - ' + e).join('\n'));
  process.exit(1);
}
const totalQ = levels.reduce((s, u) => s + u.make().length, 0);
console.log(`OK: 5 levels, ${totalQ} questions, ${checkedImgs.size} verified images, 0 errors.`);

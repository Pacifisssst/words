import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('.', import.meta.url);
const read = file => fs.readFileSync(new URL(file, root), 'utf8');
const exists = file => fs.statSync(new URL(file, root)).size > 0;
const html = read('index.html');
const choiceStart = html.indexOf('function choice(o)');
assert(choiceStart > 0);

const make = new Function(`
  const UNITS = [], CHS = [], chapterRelease = {};
  const KEY = 'test-key';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const norm = s => String(s).toLowerCase().replace(/’/g,"'").replace(/[.,!?;:]+$/,'').replace(/\\s+/g,' ').trim();
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuf = items => {
    const list = [...items];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  };
  ${html.slice(choiceStart, html.indexOf('\n', choiceStart))}
  ${read('at-home.js')}
  return {
    UNITS, CHS, chapterRelease,
    AT_HOME_ROOMS, AT_HOME_ORDINALS, AT_HOME_FLOORS,
    AT_HOME_BOLD_WORDS, AT_HOME_TOWER_STATEMENTS, AT_HOME_PART1,
    AT_HOME_BUILDER_SLOTS, atHomeImgSrc, atHomeAudioSrc, atHomeBuildStoryText
  };
`)();

const {
  UNITS, CHS, chapterRelease,
  AT_HOME_ROOMS, AT_HOME_ORDINALS, AT_HOME_FLOORS,
  AT_HOME_BOLD_WORDS, AT_HOME_TOWER_STATEMENTS, AT_HOME_PART1,
  AT_HOME_BUILDER_SLOTS, atHomeImgSrc, atHomeAudioSrc, atHomeBuildStoryText
} = make;

assert.equal(CHS[0].id, '3a-at-home');
assert.equal(CHS[0].label, '3a');
assert.equal(chapterRelease['3a-at-home'], '2026-12-08-at-home');
assert.equal(UNITS.length, 6);
assert.equal(new Set(UNITS.map(u => u.id)).size, 6);

// Check all assets exist on disk
const imgsToCheck = [
  'hero-tower-cat', 'ordinals-medals', 'word-unusual', 'word-steps-roof', 'word-keep-fit',
  's02-am-is-are', 's06-tower-predict', 's10-my-home',
  ...AT_HOME_ROOMS.map(r => r.img),
  ...AT_HOME_FLOORS.map(f => f.img),
  ...AT_HOME_BOLD_WORDS.map(w => w.img),
  ...AT_HOME_TOWER_STATEMENTS.map(t => t.img)
];
for (const name of new Set(imgsToCheck)) {
  assert(exists(atHomeImgSrc(name)), `Missing image: ${atHomeImgSrc(name)}`);
}

const audiosToCheck = [
  ...AT_HOME_ROOMS.map(r => r.clip),
  ...AT_HOME_ORDINALS.map(o => o.clip),
  ...AT_HOME_FLOORS.flatMap(f => [f.qClip, f.aClip]),
  ...AT_HOME_BOLD_WORDS.map(w => w.clip),
  ...AT_HOME_TOWER_STATEMENTS.map(t => t.clip),
  's02-1', 's02-5', 's10-studio-model'
];
for (const clip of new Set(audiosToCheck)) {
  assert(exists(atHomeAudioSrc(clip)), `Missing audio: ${atHomeAudioSrc(clip)}`);
}

// Run 300 full randomized level generations
let checkedQuestions = 0;
for (let run = 0; run < 300; run++) {
  for (const unit of UNITS) {
    if (unit.id === '3a-my-home') continue;
    const qs = unit.make();
    const scored = qs.filter(q => q.type !== 'discover');
    assert(scored.length > 0, `No scored questions in ${unit.id}`);
    assert.equal(new Set(scored.map(q => q.qid)).size, scored.length, `Duplicate qid in ${unit.id}`);

    for (const q of scored) {
      checkedQuestions++;
      assert(q.prompt && !/undefined|NaN/.test(q.prompt), `Bad prompt in ${q.qid}`);
      assert(!/<[a-z/]/i.test(q.prompt), `Raw HTML tag in prompt (fmt escapes HTML!): ${q.qid} -> ${q.prompt}`);
      assert(q.why && !/undefined|NaN/.test(q.why), `Bad why in ${q.qid}`);
      if (q.audio) assert(exists(q.audio), `Missing question audio: ${q.audio}`);

      if (q.type === 'choice') {
        assert.equal(new Set(q.opts).size, q.opts.length, `Duplicate opts in ${q.qid}`);
        assert(q.correct >= 0 && q.correct < q.opts.length, `Bad correct index in ${q.qid}`);
        if (q.atHomePictures) {
          for (const opt of q.opts) {
            assert(AT_HOME_ROOMS.some(r => r.en === opt), `Unknown room picture option: ${opt}`);
          }
        }
      } else if (q.type === 'build') {
        assert(Array.isArray(q.tiles) && q.tiles.length >= 3);
        assert(Array.isArray(q.right) && q.right.length === q.tiles.length);
        assert.deepEqual([...q.tiles].sort(), [...q.right].sort(), `Tiles mismatch right in ${q.qid}`);
        assert(q.accept && q.accept.length > 0);
      } else if (q.type === 'pairs') {
        assert(Array.isArray(q.items) && q.items.length >= 3);
        for (const it of q.items) {
          assert(exists(atHomeImgSrc(it.img)), `Missing pair img: ${it.img}`);
          assert(exists(atHomeAudioSrc(it.clip)), `Missing pair clip: ${it.clip}`);
        }
      } else if (q.type === 'chunks') {
        assert(Array.isArray(q.parts) && q.parts.length >= 2);
        assert(Array.isArray(q.bank) && q.bank.length === q.parts.length + 1);
        assert.equal(q.parts.join(''), q.accept[0]);
        assert(exists(atHomeImgSrc(q.img)), `Missing chunk img: ${q.img}`);
      } else if (q.type === 'elevator') {
        assert(Array.isArray(q.buttons) && q.buttons.includes(q.targetTag));
        assert(exists(q.audio), `Missing elevator audio: ${q.audio}`);
      } else if (q.type === 'tower-tf') {
        assert(['True', 'False'].includes(q.answer));
        assert(exists(atHomeImgSrc(q.img)), `Missing tower img: ${q.img}`);
        assert(q.transcriptAfter && q.transcriptAfter.en && q.transcriptAfter.ru);
      } else if (q.type === 'text') {
        assert(q.accept && q.accept[0] && q.accept[0].trim().length > 0);
      }
    }
  }
}

// Check Level 6 Part 1 sentences and all Part 2 builder combinations
for (const item of AT_HOME_PART1) {
  assert(item.tokens.length >= 4 && item.ru);
}
for (const kind of AT_HOME_BUILDER_SLOTS.kind) {
  for (const floor of AT_HOME_BUILDER_SLOTS.floor) {
    for (const rooms of AT_HOME_BUILDER_SLOTS.rooms) {
      const story = atHomeBuildStoryText({
        kind: kind.id, floor: floor.id, houseFloors: 'two',
        rooms: rooms.id, special: 'lift-balcony', fav: 'bedroom'
      });
      assert(story.en && story.ru && !/undefined|NaN/.test(story.en + story.ru));
      assert(story.en.split('. ').length >= 4);
    }
  }
}

console.log(`PASS: 3a At home validated (${checkedQuestions} generated questions across 300 runs, all assets & story combinations OK).`);

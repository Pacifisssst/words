'use strict';

const API_URL = 'https://igra5b.evdolex.workers.dev';
const GAME_ID = 'signal-sasha';
const GAME_KEY = 'spidey5b-2026-open';

const PROGRESS_KEY = 'signal-english-progress-v1';
const PUPIL_KEY = 'signal-sasha-pupil-v1';
const QUEUE_KEY = 'signal-sasha-pending-logs-v1';
const TEST_STORAGE_KEY = 'signal-english-teacher-test-v2';
const TEST_PUPIL_KEY = 'signal-english-teacher-test-pupil-v2';
const IS_TEST =
 new URLSearchParams(location.search).has('test') ||
 location.hash.toLowerCase().includes('test');
const TEST_MODE = IS_TEST;

const SRS_INTERVALS = [1, 3, 7, 14, 30];

const app = document.getElementById('app');
const status = document.getElementById('status');
const xpEl = document.getElementById('xp');
const streakEl = document.getElementById('streak');

let vocab = [];
let packs = null;
let audio = null;
let screen = 'home';
let flushing = false;
let authMessage = '';
let teacherBarCollapsed = false;
let pendingTestJump = null;

const safeJson = (raw, fallback) => {
 try {
  const parsed = JSON.parse(raw);
  return parsed && typeof parsed === 'object' ? parsed : fallback;
 } catch {
  return fallback;
 }
};

const todayStr = () => new Date().toLocaleDateString('en-CA');

function addDays(dateStr, days) {
 const [y, m, d] = dateStr.split('-').map(Number);
 const dt = new Date(y, (m || 1) - 1, (d || 1) + days);
 return dt.toLocaleDateString('en-CA');
}

function buildTestSeedState() {
 const today = todayStr();
 const yesterday = addDays(today, -1);
 const tomorrow = addDays(today, 1);
 return {
  version: 2,
  xp: 120,
  stars: { actions: 3 },
  mistakes: {},
  round: null,
  days: [yesterday],
  srs: {
   29: { box: 0, due: today, lapses: 0, reps: 0 },
   30: { box: 0, due: today, lapses: 0, reps: 0 },
   31: { box: 1, due: today, lapses: 0, reps: 1 },
   32: { box: 1, due: today, lapses: 0, reps: 1 },
   28: { box: 2, due: today, lapses: 0, reps: 2 },
   35: { box: 2, due: today, lapses: 0, reps: 2 },
   33: { box: 0, due: tomorrow, lapses: 0, reps: 0 },
   34: { box: 0, due: tomorrow, lapses: 0, reps: 0 }
  },
  completedMissions: {},
  seeded: { migrated: true, u2: true },
  history: []
 };
}

function loadInitialState() {
 if (IS_TEST) {
  const raw = sessionStorage.getItem(TEST_STORAGE_KEY);
  const parsed = safeJson(raw, null);
  if (parsed) return parsed;
  const seeded = buildTestSeedState();
  try { sessionStorage.setItem(TEST_STORAGE_KEY, JSON.stringify(seeded)); } catch {}
  return seeded;
 }
 return safeJson(localStorage.getItem(PROGRESS_KEY), {});
}

function loadInitialPupil() {
 if (IS_TEST) {
  const raw = sessionStorage.getItem(TEST_PUPIL_KEY);
  return safeJson(raw, {
   id: 'teacher-preview',
   name: 'Саша (тест)',
   group: 1,
   code: 'FN77',
   guest: false,
   preview: true
  });
 }
 return safeJson(localStorage.getItem(PUPIL_KEY), null);
}

let state = {
 version: 2,
 xp: 0,
 stars: {},
 mistakes: {},
 round: null,
 days: [],
 srs: {},
 completedMissions: {},
 seeded: {},
 history: [],
 ...loadInitialState()
};
if (state.round && state.round.v !== 2) state.round = null;
if (!state.srs || typeof state.srs !== 'object') state.srs = {};
if (!state.completedMissions || typeof state.completedMissions !== 'object') state.completedMissions = {};
if (!state.seeded || typeof state.seeded !== 'object') state.seeded = {};
if (!Array.isArray(state.history)) state.history = [];
if (!Array.isArray(state.days)) state.days = [];

let pupil = loadInitialPupil();
let pendingLogs = IS_TEST ? [] : safeJson(localStorage.getItem(QUEUE_KEY), []);
if (!Array.isArray(pendingLogs)) pendingLogs = [];

const escape = s =>
 String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
 }[c]));

const shuffle = arr => {
 const a = arr.slice();
 for (let i = a.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [a[i], a[j]] = [a[j], a[i]];
 }
 return a;
};

const clean = s =>
 String(s ?? '')
  .toLowerCase()
  .replace(/[’‘`]/g, "'")
  .trim()
  .replace(/[.!?,]/g, '')
  .replace(/\s+/g, ' ');

const clipStr = (s, max) => String(s ?? '').trim().slice(0, max);

function calcStreak() {
 if (!state.days.length) return 0;
 const set = new Set(state.days);
 let cur = todayStr();
 if (!set.has(cur)) cur = addDays(cur, -1);
 let count = 0;
 while (set.has(cur)) {
  count++;
  cur = addDays(cur, -1);
 }
 return count;
}

const btn = (text, act, cls = '') =>
 `<button type="button" class="${cls}" data-act="${act}">${text}</button>`;

function persist() {
 try {
  state.version = 2;
  if (IS_TEST) {
   sessionStorage.setItem(TEST_STORAGE_KEY, JSON.stringify(state));
  } else {
   localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
  }
 } catch {
  status.textContent = 'Браузер не сохранил прогресс. Оставь вкладку открытой.';
 }
 xpEl.textContent = `${state.xp} XP`;
 const streak = calcStreak();
 if (streak > 0) {
  streakEl.hidden = false;
  streakEl.textContent = `🔥 ${streak} дн.`;
 } else {
  streakEl.hidden = true;
 }
}

function savePupil(nextPupil) {
 pupil = nextPupil;
 try {
  if (IS_TEST) {
   if (pupil) sessionStorage.setItem(TEST_PUPIL_KEY, JSON.stringify(pupil));
   else sessionStorage.removeItem(TEST_PUPIL_KEY);
   return;
  }
  if (pupil) localStorage.setItem(PUPIL_KEY, JSON.stringify(pupil));
  else localStorage.removeItem(PUPIL_KEY);
 } catch {}
}

function saveQueue() {
 if (IS_TEST) return;
 try {
  localStorage.setItem(QUEUE_KEY, JSON.stringify(pendingLogs));
 } catch {}
}

function render(html) {
 if (audio) audio.pause();
 const oldVideo = document.getElementById('clip-video');
 if (oldVideo) oldVideo.pause();
 app.innerHTML = html;
 status.textContent = '';
 scrollTo(0, 0);
 if (IS_TEST) updateTeacherBar();
}

function playAudio(prefix, id, slow = false) {
 if (audio) audio.pause();
 audio = new Audio(`audio/${prefix}${id}.mp3`);
 audio.playbackRate = slow ? 0.78 : 1;
 audio.play().catch(() => {
  status.textContent = 'Запись не загрузилась. Проверь интернет и нажми ещё раз.';
 });
}

function parseCodeFromUrl() {
 const searchParams = new URLSearchParams(location.search);
 const hashRaw = location.hash.startsWith('#') ? location.hash.slice(1) : location.hash;
 const hashParams = new URLSearchParams(hashRaw);
 const rawCode = searchParams.get('code') || hashParams.get('code');
 if (!rawCode) return null;

 const cleanedCode = rawCode.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
 searchParams.delete('code');
 hashParams.delete('code');
 const nextSearch = searchParams.toString();
 const nextHash = hashParams.toString();
 const nextUrl =
  location.pathname +
  (nextSearch ? `?${nextSearch}` : '') +
  (nextHash ? `#${nextHash}` : '');
 try {
  history.replaceState(null, '', nextUrl);
 } catch {}
 return cleanedCode || null;
}

async function fetchWho(code) {
 const controller = new AbortController();
 const timer = setTimeout(() => controller.abort(), 8000);
 try {
  const res = await fetch(
   `${API_URL}/who?game=${encodeURIComponent(GAME_ID)}&code=${encodeURIComponent(code)}`,
   {
    headers: { 'x-key': GAME_KEY },
    signal: controller.signal,
    cache: 'no-store'
   }
  );
  if (res.status === 404) return { status: 'not_found' };
  if (res.status === 429) return { status: 'rate_limit' };
  if (!res.ok) return { status: 'error' };
  const data = await res.json();
  if (data && data.pupil && data.pupil.id) return { status: 'ok', pupil: data.pupil };
  return { status: 'error' };
 } catch {
  return { status: 'offline' };
 } finally {
  clearTimeout(timer);
 }
}

async function verifyCode(rawCode, fromUrl = false) {
 const code = String(rawCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
 if (!/^[A-Z0-9]{3,12}$/.test(code)) {
  authMessage = 'Введи код из букв и цифр (например, FN77).';
  if (screen === 'home') home();
  return;
 }

 const res = await fetchWho(code);
 if (res.status === 'ok') {
  const next = {
   id: res.pupil.id,
   name: res.pupil.name,
   group: res.pupil.group || 1,
   code,
   guest: false,
   pendingVerify: false
  };
  const oldId = pupil && pupil.id;
  savePupil(next);
  if (oldId && oldId !== next.id && pendingLogs.length) {
   pendingLogs = pendingLogs.map(item =>
    item.pupil && item.pupil.id === oldId
     ? { ...item, pupil: { id: next.id, name: next.name } }
     : item
   );
   saveQueue();
  }
  authMessage = fromUrl ? '' : `Вход выполнен: ${next.name} (${next.code}).`;
  flushLogs();
 } else if (res.status === 'not_found') {
  authMessage = `Код ${code} не найден. Проверь код у учителя.`;
  if (!fromUrl && pupil && pupil.code === code) savePupil(null);
 } else if (res.status === 'rate_limit') {
  authMessage = 'Слишком много попыток. Попробуй через несколько минут.';
 } else {
  const fallback = {
   id: code === 'FN77' ? 'sasha-7b' : `code-${code.toLowerCase()}`,
   name: code === 'FN77' ? 'Саша' : `Ученик ${code}`,
   group: 1,
   code,
   guest: false,
   pendingVerify: true
  };
  savePupil(fallback);
  authMessage = `Код ${code} сохранён локально — подтвердится при появлении сети.`;
 }

 if (screen === 'home') home();
}

async function flushLogs() {
 if (TEST_MODE || flushing || !pendingLogs.length || !navigator.onLine) return;
 flushing = true;
 try {
  while (pendingLogs.length) {
   const batch = pendingLogs.slice(0, 20);
   const sentSet = new Set(batch);
   const res = await fetch(`${API_URL}/log`, {
    method: 'POST',
    headers: {
     'content-type': 'application/json',
     'x-key': GAME_KEY
    },
    body: JSON.stringify({ game: GAME_ID, items: batch })
   });
   if (!res.ok) break;
   const data = await res.json();
   if (!data || data.saved !== batch.length) break;
   const sentAt = new Set(batch.map(x => `${x.at}|${x.level}`));
   state.history = state.history.map(h =>
    sentAt.has(`${h.at}|${h.level}`) ? { ...h, synced: true } : h
   );
   pendingLogs = pendingLogs.filter(rec => !sentSet.has(rec));
   saveQueue();
   persist();
  }
 } catch {
  // CORS or offline error: keep items queued silently.
 } finally {
  flushing = false;
 }
 if (screen === 'home') renderSyncBadgeOnly();
}

function renderSyncBadgeOnly() {
 const el = document.getElementById('sync-state-label');
 if (!el) return;
 el.textContent = pendingLogs.length
  ? `⏳ В очереди: ${pendingLogs.length}`
  : '✅ Синхронизировано';
}

function queueTelemetry(level, levelName, stars, sec, mist, wrong) {
 const activePupil =
  pupil && !pupil.guest
   ? { id: clipStr(pupil.id || 'sasha-7b', 40), name: clipStr(pupil.name || 'Саша', 40) }
   : { id: 'sasha-7b', name: 'Саша' };

 const cleanWrong = (wrong || [])
  .map(w => clipStr(w, 60))
  .filter(Boolean)
  .slice(0, 30);

 const rec = {
  pupil: activePupil,
  level: clipStr(level, 20),
  levelName: clipStr(levelName, 40),
  stars: Math.max(1, Math.min(3, Math.round(stars || 1))),
  sec: Math.max(1, Math.min(36000, Math.round(sec || 1))),
  mist: Math.max(0, Math.min(500, Math.round(mist || 0))),
  wrong: cleanWrong,
  at: new Date().toISOString()
 };

 state.history = [{
  level: rec.level,
  levelName: rec.levelName,
  stars: rec.stars,
  sec: rec.sec,
  mist: rec.mist,
  at: rec.at,
  synced: false
 }, ...state.history].slice(0, 30);

 if (!TEST_MODE) {
  const keyOf = r => `${r.at}|${r.level}|${r.pupil?.id}`;
  pendingLogs = pendingLogs.filter(r => keyOf(r) !== keyOf(rec)).concat([rec]).slice(-200);
  saveQueue();
  flushLogs();
 }
}

function seedSrs() {
 const today = todayStr();
 let changed = false;

 for (const idStr of Object.keys(state.mistakes || {})) {
  if (!state.srs[idStr]) {
   state.srs[idStr] = { box: 0, due: today, lapses: 1, reps: 0 };
   changed = true;
  }
 }

 if (!state.seeded.migrated && (state.stars.actions || state.stars.opinions)) {
  const mapIds = [];
  if (state.stars.actions) mapIds.push(16, 17, 18, 19);
  if (state.stars.opinions) mapIds.push(20, 21, 22, 23);
  for (const id of mapIds) {
   const k = String(id);
   if (!state.srs[k]) {
    state.srs[k] = { box: 2, due: today, lapses: 0, reps: 1 };
    changed = true;
   }
  }
  state.seeded.migrated = true;
  changed = true;
 }

 if (!state.seeded.u2 && packs?.mission?.srsSeedIds) {
  for (const id of packs.mission.srsSeedIds) {
   const k = String(id);
   if (!state.srs[k]) {
    state.srs[k] = { box: 0, due: today, lapses: 0, reps: 0 };
    changed = true;
   }
  }
  state.seeded.u2 = true;
  changed = true;
 }

 if (changed) persist();
}

function getDueIds(limit = 6) {
 const today = todayStr();
 const ids = Object.keys(state.srs)
  .map(Number)
  .filter(id => Number.isInteger(id) && vocab[id] && (state.srs[id].due || today) <= today);

 ids.sort((a, b) => {
  const sa = state.srs[a];
  const sb = state.srs[b];
  const ma = state.mistakes[a] ? 1 : 0;
  const mb = state.mistakes[b] ? 1 : 0;
  if (ma !== mb) return mb - ma;
  if ((sa.lapses || 0) !== (sb.lapses || 0)) return (sb.lapses || 0) - (sa.lapses || 0);
  if ((sa.box || 0) !== (sb.box || 0)) return (sa.box || 0) - (sb.box || 0);
  return String(sa.due || '').localeCompare(String(sb.due || ''));
 });

 return ids.slice(0, limit);
}

function getPracticePoolIds(limit = 6) {
 const ids = Object.keys(state.srs)
  .map(Number)
  .filter(id => Number.isInteger(id) && vocab[id]);
 ids.sort((a, b) => {
  const sa = state.srs[a];
  const sb = state.srs[b];
  if ((sa.box || 0) !== (sb.box || 0)) return (sa.box || 0) - (sb.box || 0);
  return String(sa.due || '').localeCompare(String(sb.due || ''));
 });
 return ids.slice(0, limit);
}

function markMissionDone(stepId) {
 const today = todayStr();
 if (!state.completedMissions[today]) state.completedMissions[today] = {};
 state.completedMissions[today][stepId] = true;
}

function isMissionDone(stepId) {
 const today = todayStr();
 return !!(state.completedMissions[today] && state.completedMissions[today][stepId]);
}

function getUnits() {
 return packs?.vocabUnits || [];
}

function recommendedUnit() {
 const units = getUnits();
 const focus = new URLSearchParams(location.hash.slice(1)).get('focus');
 return (
  units.find(u => u.id === focus && !state.stars[u.id]) ||
  units.find(u => !state.stars[u.id]) ||
  units[0]
 );
}

function renderAuthBlock() {
 if (!pupil) {
  return `
   <section class="auth-card" aria-label="Код ученика">
    <p><strong>Введи код учителя (4 знака)</strong>, чтобы сохранять прогресс и отправлять результаты.</p>
    <div class="auth-row">
     <input id="code-input" type="text" maxlength="12" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" placeholder="FN77">
     ${btn('Войти', 'signin-code', 'primary')}
    </div>
    <div class="row sub">
     ${btn('Заниматься без кода', 'signin-guest', 'ghost small-btn')}
    </div>
    ${authMessage ? `<p class="muted sub">${escape(authMessage)}</p>` : ''}
   </section>
  `;
 }

 const syncLabel = IS_TEST
  ? '🧪 Не идёт в журнал'
  : pendingLogs.length
   ? `⏳ В очереди: ${pendingLogs.length}`
   : '✅ Синхронизировано';

 if (pupil.guest) {
  return `
   <div class="sync-bar">
    <span>Режим без кода · прогресс на телефоне</span>
    ${btn('Ввести код', 'switch-code', 'small-btn')}
   </div>
   ${authMessage ? `<p class="muted">${escape(authMessage)}</p>` : ''}
  `;
 }

 return `
  <div class="sync-bar">
   <span>👤 ${escape(pupil.name || 'Саша')} · <strong>${escape(pupil.code || 'FN77')}</strong>${pupil.pendingVerify ? ' (офлайн)' : ''}</span>
   <span id="sync-state-label">${syncLabel}</span>
   ${btn('Сменить', 'switch-code', 'ghost small-btn')}
  </div>
  ${authMessage ? `<p class="muted">${escape(authMessage)}</p>` : ''}
 `;
}

function home() {
 screen = 'home';
 seedSrs();
 const dueIds = getDueIds(packs.mission.srsLimit || 6);
 const dueCount = Object.keys(state.srs).filter(id => {
  const s = state.srs[id];
  return vocab[Number(id)] && (s.due || todayStr()) <= todayStr();
 }).length;

 const srsDone = isMissionDone('srs-daily');
 const videoDone = isMissionDone('u2-video') || !!state.stars['u2-video'];
 const grammarDone = isMissionDone('u2-grammar') || !!state.stars['u2-grammar'];

 const nextAction = !srsDone && dueCount > 0
  ? { act: 'start-srs', label: 'Шаг 1: Начать Anki →' }
  : !videoDone
   ? { act: 'start-video-u2-video', label: 'Шаг 2: Смотреть клипы →' }
   : !grammarDone
    ? { act: 'start-grammar-u2-grammar', label: 'Шаг 3: Грамматика →' }
    : { act: 'start-srs-extra', label: 'Миссия дня выполнена! Повторить ещё →' };

 const r = state.round;
 const resumeBlock = r && !r.done
  ? `<div class="resume-banner">
      <p><strong>Есть незавершённый урок:</strong> ${escape(r.title)}</p>
      ${btn('Продолжить →', 'resume', 'primary small-btn')}
     </div>`
  : '';

 const units = getUnits();
 const rec = recommendedUnit();
 const mistakeCount = Object.keys(state.mistakes || {}).length;
 const masteredCount = Object.values(state.srs || {}).filter(s => (s.box || 0) >= 3).length;

 render(`
  ${renderAuthBlock()}
  ${resumeBlock}
  <section class="hero">
   <img class="hero-cover" src="city.jpg" alt="Маршрут по английскому">
   <section>
    <h1>${escape(packs.mission.title)}</h1>
    <p>${escape(packs.mission.subtitle)}</p>
    <div class="hero-stats">
     <span class="hero-chip">🔥 Серия: ${calcStreak()} дн.</span>
     <span class="hero-chip">⚡ ${state.xp} XP</span>
     <span class="hero-chip">🧠 К повтору: ${dueCount}</span>
    </div>
    <div class="mission-steps">
     <button type="button" class="mission-step ${srsDone ? 'done' : ''}" data-act="${dueCount ? 'start-srs' : 'start-srs-extra'}">
      <span class="step-icon">🧠</span>
      <span class="step-meta">
       <strong>Шаг 1 · Anki Повторение</strong>
       <small>${srsDone ? (dueCount ? `Сегодня пройдено · осталось ещё ${dueCount} сл.` : 'На сегодня всё повторено · нажми для доп. повтора') : `${dueIds.length} карточ${dueIds.length === 1 ? 'ка' : dueIds.length < 5 ? 'ки' : 'ек'} на сегодня (из ${dueCount})`}</small>
      </span>
      <span class="step-badge">${srsDone ? '✓ Готово' : `${dueIds.length} сл.`}</span>
     </button>
     <button type="button" class="mission-step ${videoDone ? 'done' : ''}" data-act="start-video-u2-video">
      <span class="step-icon">🎬</span>
      <span class="step-meta">
       <strong>Шаг 2 · Видео Fortnite</strong>
       <small>3 клипа (SypherPK и Nick Eh 30) · 3 режима + сбор фраз</small>
      </span>
      <span class="step-badge">${state.stars['u2-video'] ? '★'.repeat(state.stars['u2-video']) : '→'}</span>
     </button>
     <button type="button" class="mission-step ${grammarDone ? 'done' : ''}" data-act="start-grammar-u2-grammar">
      <span class="step-icon">⚡</span>
      <span class="step-meta">
       <strong>Шаг 3 · Грамматика</strong>
       <small>can / can't + I like V-ing · правило и 6 шагов</small>
      </span>
      <span class="step-badge">${state.stars['u2-grammar'] ? '★'.repeat(state.stars['u2-grammar']) : '→'}</span>
     </button>
    </div>
    ${btn(nextAction.label, nextAction.act, 'primary')}
   </section>
  </section>

  <h2>🏫 Школьный мост 7Б</h2>
  <p class="muted">Две быстрые 3-минутные разминки прямо перед школьным тестом.</p>
  ${(packs.bridgePacks || []).map((bp, idx) => `
   <button type="button" class="unit bridge-card" data-act="start-bridge-${bp.id}">
    <span class="num">${state.stars[bp.id] ? '✓' : idx + 1}</span>
    <span>
     <strong>${escape(bp.title)}</strong>
     <small>${escape(bp.subtitle)}</small>
    </span>
    <i>${state.stars[bp.id] ? '★'.repeat(state.stars[bp.id]) : '→'}</i>
   </button>
  `).join('')}

  <h2>📚 Словарь и темы</h2>
  ${units.map((u, i) => `
   <button type="button" class="unit ${u.featured || u.id === rec?.id ? 'featured' : ''}" data-act="unit-${u.id}">
    <span class="num">${state.stars[u.id] ? '✓' : i + 1}</span>
    <span>
     <strong>${escape(u.name)}</strong>
     <small>${escape(u.summary)}</small>
    </span>
    <i>${state.stars[u.id] ? '★'.repeat(state.stars[u.id]) : '→'}</i>
   </button>
  `).join('')}

  <div class="group row">
   ${btn(`Мои ошибки · ${mistakeCount}`, 'review')}
   ${btn('Словарь со звуком', 'dictionary')}
  </div>

  <details class="homework">
   <summary>Домашнее задание</summary>
   <p>Сделай 3 шага миссии на сегодня (~4 мин). Если в школе тест, пробеги нужный блок в «Школьном мосте 7Б».</p>
   <a href="https://www.duolingo.com/learn" target="_blank" rel="noopener">Открыть Duolingo</a>
  </details>

  <details>
   <summary>Мои результаты</summary>
   <p>Опыт: <strong>${state.xp} XP</strong> · Дней практики: <strong>${state.days.length}</strong> · Выучено в Anki (box 3+): <strong>${masteredCount}</strong></p>
   ${state.history.length ? `
    <ul class="log-list">
     ${state.history.slice(0, 6).map(h => `
      <li>
       <span>${escape(h.levelName)} (${'★'.repeat(h.stars)})</span>
       <span>${h.synced ? '✅' : '⏳'} ${h.sec}с</span>
      </li>
     `).join('')}
    </ul>
   ` : ''}
   ${btn('Скачать отчёт (.txt)', 'report')}
  </details>
 `);
}

function picture(id) {
 const row = vocab[id];
 if (!row || !row[4]) return '';
 const cue = row[4];
 return `<figure class="memory-art"><img src="pictures/${id}.webp" alt="${escape(cue)}"><figcaption>${escape(cue)}</figcaption></figure>`;
}

function dictionary() {
 screen = 'dict';
 const units = getUnits();
 render(
  btn('← На главную', 'home') +
  '<h1 class="sub">Словарь со звуком</h1>' +
  units.map(u => `
   <section class="group">
    <h2>${escape(u.name)}</h2>
    ${vocab.map(([en, ru, phrase, skill], i) => skill === u.skill ? `
     <details>
      <summary>${escape(en)} — ${escape(ru)}</summary>
      <p>${escape(phrase)}</p>
      ${picture(i)}
      <div class="row">
       ${btn('▶ Слово', `sound-w-${i}`, 'small-btn')}
       ${btn('▶ Фраза', `sound-p-${i}`, 'small-btn')}
      </div>
     </details>
    ` : '').join('')}
   </section>
  `).join('')
 );
}

function makeRoundBase(mode, level, levelName, title, queue, extra = {}) {
 const scoredCount = queue.filter(q => q.kind !== 'learn' && q.kind !== 'video' && q.kind !== 'rule').length;
 return {
  v: 2,
  mode,
  level,
  levelName,
  title,
  q: queue,
  pos: 0,
  hits: 0,
  mist: 0,
  wrong: [],
  origTotal: scoredCount,
  done: false,
  elapsedMs: 0,
  activeSince: Date.now(),
  feedback: null,
  typed: '',
  picked: [],
  hintShown: false,
  usedSlow: false,
  selectedWord: null,
  ...extra
 };
}

function confirmSwitchRound(forceRestart = false) {
 if (IS_TEST || forceRestart) return true;
 if (state.round && !state.round.done) {
  return confirm('Начать новое задание? Выполненные ответы уже принесли опыт.');
 }
 return true;
}

function prepareCurrentItem() {
 const r = state.round;
 if (!r || r.done) return;
 const item = r.q[r.pos];
 r.feedback = null;
 r.typed = '';
 r.picked = [];
 r.hintShown = false;
 r.usedSlow = false;
 r.selectedWord = null;

 if (item.kind === 'hear' || item.kind === 'srs-choice') {
  const id = item.id;
  const sameSkill = vocab.map((_, i) => i).filter(i => i !== id && vocab[i][3] === vocab[id][3]);
  const otherPool = vocab.map((_, i) => i).filter(i => i !== id && vocab[i][3] !== vocab[id][3]);
  const distractors = shuffle(sameSkill).concat(shuffle(otherPool)).slice(0, 3);
  r.choices = shuffle([id, ...distractors]);
 } else if (item.kind === 'build' || item.kind === 'srs-tiles') {
  r.tokens = shuffle(vocab[item.id][2].split(' '));
 } else if (item.kind === 'tiles' || item.kind === 'video-tiles') {
  const words = item.target.split(' ').concat(item.distractors || []);
  r.tokens = shuffle(words);
 }
 persist();
 draw();
}

function startVocabUnit(id, forceRestart = false) {
 if (!forceRestart && state.round && !state.round.done && state.round.level === (id === 'review' ? 'review' : `vocab-${id}`)) {
  state.round.activeSince = Date.now();
  draw();
  return;
 }
 if (!confirmSwitchRound(forceRestart)) return;

 const unit = getUnits().find(u => u.id === id);
 const ids = unit
  ? vocab.map((w, i) => (w[3] === unit.skill ? i : -1)).filter(i => i >= 0)
  : Object.keys(state.mistakes).map(Number).filter(i => vocab[i]).slice(0, 6);

 if (!ids.length) {
  status.textContent = 'Трудных слов пока нет. Они появятся здесь после ошибки.';
  return;
 }

 const q = unit
  ? [
     ...ids.map(i => ({ id: i, kind: 'learn' })),
     ...shuffle(ids).map((i, n) => ({
      id: i,
      kind: unit.id === 'report' ? 'hear' : ['hear', 'build', 'type', 'hear'][n % 4]
     }))
    ]
  : ids.map(i => ({ id: i, kind: vocab[i][3] === 'BBC listening' ? 'hear' : 'type' }));

 state.round = makeRoundBase(
  unit ? 'vocab' : 'review',
  unit ? `vocab-${unit.id}` : 'review',
  unit ? unit.name : 'Повтор ошибок',
  unit ? unit.name : 'Мои ошибки',
  q,
  { unitId: unit ? unit.id : 'review' }
 );
 prepareCurrentItem();
}

function startSrs(allowExtra = false, forceRestart = false) {
 if (!forceRestart && state.round && !state.round.done && state.round.level === 'srs-daily') {
  state.round.activeSince = Date.now();
  draw();
  return;
 }
 if (!confirmSwitchRound(forceRestart)) return;

 seedSrs();
 let ids = getDueIds(packs.mission.srsLimit || 6);
 if (!ids.length && allowExtra) {
  ids = getPracticePoolIds(packs.mission.srsLimit || 6);
 }
 if (!ids.length) {
  status.textContent = 'Карточек для повторения пока нет.';
  return;
 }

 const q = ids.map(id => {
  const box = (state.srs[String(id)]?.box) || 0;
  if (box === 0) return { id, kind: 'srs-choice' };
  if (box === 1) return { id, kind: 'srs-tiles' };
  return { id, kind: 'srs-type', box };
 });

 state.round = makeRoundBase(
  'srs',
  'srs-daily',
  'Anki · повторение слов',
  'Anki Повторение',
  q
 );
 prepareCurrentItem();
}

function startVideoLesson(videoId, forceRestart = false, startClipIdx = null) {
 if (!forceRestart && startClipIdx === null && state.round && !state.round.done && state.round.level === videoId) {
  state.round.activeSince = Date.now();
  draw();
  return;
 }
 if (!confirmSwitchRound(forceRestart || startClipIdx !== null)) return;

 const lesson = (packs.videoLessons || []).find(v => v.id === videoId);
 if (!lesson) return;
 const q = [];
 lesson.clips.forEach((clip, clipIdx) => {
  q.push({ kind: 'video', videoId, clipIdx, step: 1 });
  clip.challenges.forEach((ch, chIdx) => {
   if (ch.kind === 'choice') {
    q.push({
     kind: 'choice',
     videoId,
     clipIdx,
     prompt: ch.prompt,
     hint: ch.hint,
     options: ch.options,
     answer: ch.answer,
     explain: ch.explain,
     diag: ch.diag
    });
   } else {
    q.push({
     kind: 'video-tiles',
     videoId,
     clipIdx,
     prompt: ch.prompt,
     ru: ch.ru,
     target: ch.target,
     distractors: ch.distractors || [],
     explain: ch.explain,
     diag: ch.diag
    });
   }
  });
 });

 state.round = makeRoundBase(
  'video',
  lesson.id,
  lesson.levelName || lesson.title,
  lesson.title,
  q
 );
 if (startClipIdx !== null) {
  const targetPos = q.findIndex(item => item.kind === 'video' && item.clipIdx === startClipIdx);
  if (targetPos >= 0) state.round.pos = targetPos;
 }
 prepareCurrentItem();
}

function startRulePack(pack, mode, forceRestart = false) {
 if (!forceRestart && state.round && !state.round.done && state.round.level === pack.id) {
  state.round.activeSince = Date.now();
  draw();
  return;
 }
 if (!confirmSwitchRound(forceRestart)) return;

 const q = [
  { kind: 'rule', packId: pack.id, mode },
  ...pack.items.map(it => ({ ...it, packId: pack.id }))
 ];

 state.round = makeRoundBase(
  mode,
  pack.id,
  pack.levelName || pack.title,
  pack.title,
  q
 );
 prepareCurrentItem();
}

function startGrammarLesson(id, forceRestart = false) {
 const pack = (packs.grammarLessons || []).find(g => g.id === id);
 if (pack) startRulePack(pack, 'grammar', forceRestart);
}

function startBridgePack(id, forceRestart = false) {
 const pack = (packs.bridgePacks || []).find(b => b.id === id);
 if (pack) startRulePack(pack, 'bridge', forceRestart);
}

function getSrsTypeSpec(item) {
 const id = item.id;
 const custom = packs?.srsPrompts?.[String(id)];
 if (custom) {
  if ((item.box || 2) >= 3 && custom.alt) return custom.alt;
  return custom;
 }
 const [en, ru, phrase] = vocab[id];
 return {
  audioMode: 'p',
  ru: `${ru} (${phrase})`,
  template: '',
  answer: en,
  accept: [en],
  hint: `Первая буква: ${en.slice(0, 2)}…`,
  diag: en
 };
}

function renderRuleCard(item) {
 const pack =
  (packs.grammarLessons || []).find(g => g.id === item.packId) ||
  (packs.bridgePacks || []).find(b => b.id === item.packId);
 if (!pack) return '';
 return `
  <div class="badge">Правило за 20 секунд</div>
  <h1>${escape(pack.ruleTitle || pack.title)}</h1>
  ${(pack.ruleBlocks || []).map(block => `
   <div class="rule-box">
    <span class="rule-badge">${escape(block.badge)}</span>
    <ul class="rule-lines">
     ${block.lines.map(line => `<li>${escape(line)}</li>`).join('')}
    </ul>
    ${block.audio ? `<div class="row sub">${btn('▶ Пример вслух', `pack-audio-${block.audio[0]}-${block.audio[1]}`, 'small-btn')}</div>` : ''}
   </div>
  `).join('')}
  ${btn(`Понятно, начать задания (${pack.items.length}) →`, 'next', 'primary')}
 `;
}

function renderGlossTranscript(clip, selectedWord) {
 const parts = clip.transcript.split(/\s+/);
 const htmlWords = parts.map((raw, idx) => {
  const key = raw.toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/gi, '');
  const isSel = selectedWord && selectedWord.idx === idx;
  return `<button type="button" class="word-tap ${isSel ? 'selected' : ''}" data-word-idx="${idx}" data-word-key="${escape(key)}">${escape(raw)}</button>`;
 }).join(' ');

 let popHtml = '<div class="gloss-pop" id="gloss-pop">Нажми на любое слово, чтобы увидеть перевод.</div>';
 if (selectedWord) {
  const meaning = lookupGloss(clip, selectedWord.key);
  popHtml = `<div class="gloss-pop" id="gloss-pop">${escape(selectedWord.raw)} → ${escape(meaning)}</div>`;
 }

 return `
  <div class="caption-box" id="video-caption-box">
   <div class="badge">3. Текст + перевод (нажми на слово)</div>
   ${popHtml}
   <div class="sub">${htmlWords}</div>
   <details class="sub">
    <summary>Показать русский перевод целиком</summary>
    <p>${escape(clip.translation)}</p>
   </details>
  </div>
 `;
}

function lookupGloss(clip, key) {
 if (clip.gloss && clip.gloss[key]) return clip.gloss[key];
 const stripped = key.replace(/'[a-z]+$/, '');
 if (clip.gloss && clip.gloss[stripped]) return clip.gloss[stripped];
 const vocabHit = vocab.find(v => clean(v[0]) === key);
 if (vocabHit) return vocabHit[1];
 return 'слово из фразы (смотри общий перевод ниже)';
}

function renderVideoCaptionHtml(clip, step, selectedWord) {
 if (step === 1) {
  return `
   <div class="caption-box dark-hint" id="video-caption-box">
    <strong>1. Без субтитров (1.0×)</strong>
    <p>Послушай живую речь и поймай, что делает игрок на экране.</p>
   </div>
  `;
 }
 if (step === 2) {
  return `
   <div class="caption-box" id="video-caption-box">
    <div class="badge">2. Медленно 0.8× + ключевая фраза</div>
    <p class="phrase"><strong>${escape(clip.keyChunk)}</strong><br>${escape(clip.keyRu)}</p>
   </div>
  `;
 }
 return renderGlossTranscript(clip, selectedWord);
}

function renderVideoCard(item) {
 const lesson = (packs.videoLessons || []).find(v => v.id === item.videoId);
 const clip = lesson.clips[item.clipIdx];
 const step = item.step || 1;
 return `
  <div class="badge">${escape(clip.speaker)} · Клип ${item.clipIdx + 1} из ${lesson.clips.length}</div>
  <h2>${escape(clip.title)}</h2>
  <div class="video-stage">
   <video id="clip-video" controls playsinline webkit-playsinline preload="metadata" poster="${escape(clip.poster)}" src="${escape(clip.src)}"></video>
  </div>
  <div class="step-tabs" id="video-steps">
   <button type="button" class="${step === 1 ? 'active' : ''}" data-vstep="1">▶ 1. Без субтитров</button>
   <button type="button" class="${step === 2 ? 'active' : ''}" data-vstep="2">🐢 2. 0.8× + фраза</button>
   <button type="button" class="${step === 3 ? 'active' : ''}" data-vstep="3">💬 3. Текст + перевод</button>
  </div>
  <div id="video-caption-wrap">${renderVideoCaptionHtml(clip, step, state.round.selectedWord)}</div>
  ${btn('К вопросам по клипу →', 'next', 'primary')}
 `;
}

function draw() {
 screen = 'round';
 const r = state.round;
 if (!r) return home();

 if (r.done) {
  const speaking =
   r.unitId === 'actions' || r.unitId === 'opinions' || r.unitId === 'fortnite2' || r.level === 'u2-video'
    ? `<p>Скажи вслух 3 фразы о своей игре:</p>
       <p class="phrase">My favourite game is Fortnite.<br>I can build structures and shoot from high ground.<br>I like it because it's exciting.</p>`
    : '';
  const totalScored = r.origTotal || r.q.filter(x => x.kind !== 'learn' && x.kind !== 'video' && x.kind !== 'rule').length;
  const shownHits = Math.min(r.hits, totalScored);
  const starsShown = r.level === 'review' ? '' : `<p>Оценка: <strong>${'★'.repeat(r.lastStars || state.stars[r.level] || 1)}</strong></p>`;
  const syncMsg = !TEST_MODE
   ? `<p class="muted">${pendingLogs.length ? 'Результат сохранён в очереди и отправится при появлении сети.' : 'Результат отправлен учителю ✅'}</p>`
   : '<p class="muted">Тестовый режим (?test): результат не отправляется учителю.</p>';

  render(`
   <section class="card">
    <div class="badge">Готово · ${escape(r.title)}</div>
    <h1>${shownHits} из ${totalScored} с первой попытки</h1>
    ${starsShown}
    ${syncMsg}
    ${speaking}
    ${btn('На главную', 'home', 'primary')}
   </section>
  `);
  return;
 }

 const item = r.q[r.pos];
 let body = '';

 if (item.kind === 'rule') {
  body = renderRuleCard(item);
 } else if (item.kind === 'video') {
  body = renderVideoCard(item);
 } else if (item.kind === 'learn') {
  const [en, ru, phrase] = vocab[item.id];
  body = `
   <h1 class="word">${escape(en)}</h1>
   ${picture(item.id)}
   <p>${escape(ru)}</p>
   <p class="phrase">${escape(phrase)}</p>
   <div class="row">${btn('▶ Слово', 'word')}${btn('▶ Пример', 'phrase')}</div>
   <p></p>
   ${btn('Запомнил →', 'next', 'primary')}
  `;
 } else if (item.kind === 'hear' || item.kind === 'srs-choice') {
  const [en, ru, phrase] = vocab[item.id];
  const isSrs = item.kind === 'srs-choice';
  body = `
   ${item.isRetry ? '<div class="badge">Повтор трудного слова</div>' : ''}
   <h1>${isSrs ? 'Выбери английское выражение' : 'Что ты услышал?'}</h1>
   <p>${isSrs ? `Перевод: <strong>${escape(ru)}</strong>` : 'Послушай фразу и выбери её значение.'}</p>
   <div class="row">
    ${btn('▶ Слушать фразу', 'phrase', 'primary')}
    ${btn('▶ Слово', 'word')}
    ${btn('🐢 0.8×', 'slow')}
   </div>
   <div class="answers sub">
    ${r.choices.map(i => `
     <button type="button" data-choice="${i}" ${r.feedback ? 'disabled' : ''}>
      ${escape(isSrs ? vocab[i][0] : vocab[i][1])}
     </button>
    `).join('')}
   </div>
  `;
  if (r.feedback) {
   body += renderFeedbackNote(en, ru, phrase, true);
  }
 } else if (item.kind === 'build' || item.kind === 'srs-tiles') {
  const [en, ru, phrase] = vocab[item.id];
  body = `
   ${item.isRetry ? '<div class="badge">Повтор трудного слова</div>' : ''}
   <h1>Собери фразу по порядку</h1>
   <p>${item.kind === 'srs-tiles' ? `Смысл: <strong>${escape(ru)}</strong>` : 'Нажимай слова по порядку. Нажми выбранное слово, чтобы вернуть.'}</p>
   <div class="row">
    ${btn('▶ Слушать', 'phrase', 'primary')}
    ${btn('🐢 0.8×', 'slow')}
   </div>
   ${renderTilesArea()}
   ${r.feedback ? renderFeedbackNote(en, ru, phrase, true) : ''}
  `;
 } else if (item.kind === 'type' || item.kind === 'srs-type') {
  const hasVocabId = item.id !== undefined && !!vocab[item.id];
  const [en, ru, phrase] = hasVocabId ? vocab[item.id] : ['', item.ru || '', ''];
  const spec = item.kind === 'srs-type' ? getSrsTypeSpec(item) : (hasVocabId ? null : item);
  const heading = hasVocabId
   ? (spec ? 'Впиши пропущенное слово' : 'Как это по-английски?')
   : (item.prompt || 'Допиши ответ');
  const promptRu = spec ? (spec.ru || '') : ru;
  const templateHtml = spec && spec.template ? `<div class="cloze-box">${escape(spec.template)}</div>` : '';
  const hintText = spec ? spec.hint : `Первая буква: ${en.slice(0, 2)}…`;
  const audioControls = hasVocabId ? `
   <div class="row">
    ${btn('▶ Слушать', spec && spec.audioMode === 'w' ? 'word' : 'phrase', 'primary small-btn')}
    ${btn('🐢 0.8×', 'slow', 'small-btn')}
    ${!r.feedback && hintText ? btn('💡 Подсказка', 'hint', 'small-btn') : ''}
   </div>` : (!r.feedback && hintText ? `<div class="row">${btn('💡 Подсказка', 'hint', 'small-btn')}</div>` : '');

  body = `
   ${item.isRetry ? '<div class="badge">Повтор трудного слова</div>' : ''}
   <h1>${escape(heading)}</h1>
   ${spec ? '' : picture(item.id)}
   ${promptRu ? `<p class="phrase">${escape(promptRu)}</p>` : ''}
   ${templateHtml}
   ${audioControls}
   ${r.hintShown && hintText ? `<div class="hint-box">💡 ${escape(hintText)}</div>` : ''}
   <label class="sub" style="display:block">Твой ответ
    <input id="answer" lang="en" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="none" value="${escape(r.typed)}" ${r.feedback ? 'disabled' : ''}>
   </label>
   ${!r.feedback ? `<div class="row">${btn('Проверить', 'check', 'primary')}${btn('Не помню', 'miss')}</div>` : ''}
   ${r.feedback ? (hasVocabId ? renderFeedbackNote(spec ? spec.answer : en, promptRu, phrase, true) : renderGenericFeedback(item.explain)) : ''}
  `;
 } else if (item.kind === 'choice') {
  const clipReplay = item.clipIdx !== undefined
   ? `<details class="sub"><summary>🎬 Пересмотреть подсказку из клипа</summary><p class="phrase">${escape(packs.videoLessons[0].clips[item.clipIdx].keyChunk)}<br><small>${escape(packs.videoLessons[0].clips[item.clipIdx].keyRu)}</small></p></details>`
   : '';
  body = `
   <h1>${escape(item.prompt)}</h1>
   ${item.hint && !r.feedback ? `<div class="row">${btn('💡 Подсказка', 'hint', 'small-btn')}</div>` : ''}
   ${r.hintShown && item.hint ? `<div class="hint-box">💡 ${escape(item.hint)}</div>` : ''}
   <div class="answers sub">
    ${item.options.map((opt, idx) => `
     <button type="button" data-opt="${idx}" ${r.feedback ? 'disabled' : ''}>${escape(opt)}</button>
    `).join('')}
   </div>
   ${clipReplay}
   ${r.feedback ? renderGenericFeedback(item.explain) : ''}
  `;
 } else if (item.kind === 'tiles' || item.kind === 'video-tiles') {
  body = `
   <h1>${escape(item.prompt)}</h1>
   <p class="phrase">${escape(item.ru)}</p>
   ${renderTilesArea()}
   ${r.feedback ? renderGenericFeedback(item.explain) : ''}
  `;
 }

 render(`
  <div class="bar">
   ${btn('←', 'home')}
   <progress value="${r.pos}" max="${r.q.length}"></progress>
   <span>${r.pos + 1} / ${r.q.length}</span>
  </div>
  <section class="card">${body}</section>
 `);

 if (item.kind === 'video') {
  const vid = document.getElementById('clip-video');
  if (vid) vid.playbackRate = (item.step || 1) === 2 ? 0.8 : 1.0;
 }
}

function renderTilesArea() {
 const r = state.round;
 return `
  <div class="chips row">
   ${r.picked.map((i, n) => `<button type="button" data-undo="${n}" ${r.feedback ? 'disabled' : ''}>${escape(r.tokens[i])}</button>`).join('')}
  </div>
  <div class="tokens row">
   ${r.tokens.map((v, i) => `<button type="button" data-token="${i}" ${r.feedback || r.picked.includes(i) ? 'disabled' : ''}>${escape(v)}</button>`).join('')}
  </div>
  ${!r.feedback ? `<div class="row sub">${btn('Проверить', 'check', 'primary')}${btn('Не помню', 'miss')}</div>` : ''}
 `;
}

function renderFeedbackNote(en, ru, phrase, showAudio = false) {
 const fb = state.round.feedback;
 return `
  <div class="note ${fb.ok ? '' : 'miss'}">
   <strong>${fb.ok ? (fb.xpNote || 'Верно · +10 XP') : 'Запомним и закрепим!'}</strong>
   <p>${escape(en)} — ${escape(ru)}<br>${escape(phrase)}</p>
   ${fb.srsText ? `<div class="srs-badge">${escape(fb.srsText)}</div>` : ''}
   ${showAudio ? `<div class="row sub">${btn('▶ Послушать', 'phrase', 'small-btn')}</div>` : ''}
  </div>
  <p></p>
  ${btn('Дальше →', 'next', 'primary')}
 `;
}

function renderGenericFeedback(explain) {
 const fb = state.round.feedback;
 return `
  <div class="note ${fb.ok ? '' : 'miss'}">
   <strong>${fb.ok ? 'Верно · +10 XP' : 'Почти! Обрати внимание:'}</strong>
   <p>${escape(explain || '')}</p>
  </div>
  <p></p>
  ${btn('Дальше →', 'next', 'primary')}
 `;
}

function applySrsUpdate(item, ok) {
 const r = state.round;
 const idKey = String(item.id);
 const today = todayStr();
 const prev = state.srs[idKey] || { box: 0, due: today, lapses: 0, reps: 0 };

 if (ok) {
  delete state.mistakes[item.id];
  if (!item.hadError && !r.usedSlow && !r.hintShown) {
   const nextBox = Math.min((prev.box || 0) + 1, 5);
   const days = SRS_INTERVALS[nextBox - 1];
   state.srs[idKey] = {
    ...prev,
    box: nextBox,
    due: addDays(today, days),
    reps: (prev.reps || 0) + 1,
    last: today
   };
   return `✓ Запомнил · повтор через ${days} дн.`;
  }
  if (!item.hadError) {
   const keptBox = Math.max(1, prev.box || 0);
   state.srs[idKey] = {
    ...prev,
    box: keptBox,
    due: addDays(today, 1),
    reps: (prev.reps || 0) + 1,
    last: today
   };
   return '✓ Верно (с подсказкой) · повторим завтра';
  }
  state.srs[idKey] = {
   ...prev,
   box: 0,
   due: addDays(today, 1),
   reps: (prev.reps || 0) + 1,
   last: today
  };
  return '✓ Исправлено! Повторим завтра';
 }

 state.mistakes[item.id] = true;
 state.srs[idKey] = {
  ...prev,
  box: 0,
  lapses: (prev.lapses || 0) + 1,
  due: addDays(today, 1),
  last: today
 };
 if ((item.retryCount || 0) < 2) {
  r.q.push({
   ...item,
   isRetry: true,
   hadError: true,
   retryCount: (item.retryCount || 0) + 1
  });
 }
 return '↺ Вернём в конце раунда и повторим завтра';
}

function markAnswer(ok, diagMsg = '') {
 const r = state.round;
 if (!r || r.feedback) return;
 const item = r.q[r.pos];

 if (ok) {
  if (!item.hadError) r.hits++;
  const xpGain = item.hadError ? 5 : 10;
  state.xp += xpGain;
  if (item.id !== undefined) delete state.mistakes[item.id];
 } else {
  r.mist++;
  if (item.id !== undefined) state.mistakes[item.id] = true;
  if (diagMsg) r.wrong.push(clipStr(diagMsg, 60));
 }

 let srsText = '';
 if (r.mode === 'srs' && item.id !== undefined) {
  srsText = applySrsUpdate(item, ok);
 } else if (r.mode === 'vocab' && item.id !== undefined) {
  const k = String(item.id);
  const today = todayStr();
  if (ok && !state.srs[k]) {
   state.srs[k] = { box: 1, due: addDays(today, 1), lapses: 0, reps: 1, last: today };
  } else if (!ok) {
   const prev = state.srs[k] || { box: 0, due: today, lapses: 0, reps: 0 };
   state.srs[k] = { ...prev, box: 0, lapses: (prev.lapses || 0) + 1, due: today };
  }
 }

 r.feedback = {
  ok,
  srsText,
  xpNote: item.hadError ? 'Исправлено · +5 XP' : 'Верно · +10 XP'
 };
 persist();
 draw();
}

function advanceRound() {
 const r = state.round;
 if (!r) return home();

 if (++r.pos >= r.q.length) {
  r.done = true;
  const activeDelta = r.activeSince ? Date.now() - r.activeSince : 0;
  const sec = Math.max(1, Math.round(((r.elapsedMs || 0) + activeDelta) / 1000));
  r.activeSince = null;

  const totalScored = Math.max(1, r.origTotal || 1);
  const ratio = r.hits / totalScored;
  const stars = ratio >= 0.99 ? 3 : ratio >= 0.5 ? 2 : 1;
  r.lastStars = stars;

  if (r.level !== 'review') {
   state.stars[r.level] = Math.max(state.stars[r.level] || 0, stars);
   if (r.unitId) state.stars[r.unitId] = Math.max(state.stars[r.unitId] || 0, stars);
  }
  if (r.level === 'srs-daily' || r.level === 'u2-video' || r.level === 'u2-grammar') {
   markMissionDone(r.level);
  }

  const today = todayStr();
  if (!state.days.includes(today)) state.days.push(today);

  if (r.level !== 'review') {
   queueTelemetry(r.level, r.levelName, stars, sec, r.mist, r.wrong);
  }
  persist();
  draw();
 } else {
  prepareCurrentItem();
 }
}

function downloadReport() {
 const units = getUnits();
 const content = [
  'Signal English · Отчёт Саши',
  `Опыт: ${state.xp} XP`,
  `Активных дней: ${state.days.length}`,
  `Видео Fortnite (урок 2): ${state.stars['u2-video'] || 0}/3 ★`,
  `Грамматика урока 2: ${state.stars['u2-grammar'] || 0}/3 ★`,
  `Мост 7Б · Модуль 3: ${state.stars['bridge-m3'] || 0}/3 ★`,
  `Мост 7Б · Покупки: ${state.stars['bridge-shop'] || 0}/3 ★`,
  ...units.map(u => `${u.name} · ${state.stars[u.id] || 0}/3 ★`),
  'Повторить: ' + Object.keys(state.mistakes).map(i => vocab[Number(i)]?.[0]).filter(Boolean).join(', ')
 ].join('\n');

 const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
 const a = document.createElement('a');
 a.href = url;
 a.download = 'signal-english.txt';
 a.click();
 setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function setVideoStep(nextStep) {
 const r = state.round;
 if (!r) return;
 const item = r.q[r.pos];
 if (!item || item.kind !== 'video') return;

 item.step = nextStep;
 r.selectedWord = null;

 const lesson = (packs.videoLessons || []).find(v => v.id === item.videoId);
 const clip = lesson.clips[item.clipIdx];

 const tabs = document.querySelectorAll('#video-steps button');
 tabs.forEach(tb => tb.classList.toggle('active', Number(tb.dataset.vstep) === nextStep));

 const wrap = document.getElementById('video-caption-wrap');
 if (wrap) wrap.innerHTML = renderVideoCaptionHtml(clip, nextStep, null);

 const vid = document.getElementById('clip-video');
 if (vid) {
  const rate = nextStep === 2 ? 0.8 : 1.0;
  vid.playbackRate = rate;
  if (vid.ended) vid.currentTime = 0;
  vid.play().catch(() => {});
  vid.onplaying = () => {
   vid.playbackRate = rate;
  };
 }
 persist();
}

function handleTapWord(btnEl) {
 const r = state.round;
 const item = r?.q?.[r.pos];
 if (!item || item.kind !== 'video') return;
 const lesson = (packs.videoLessons || []).find(v => v.id === item.videoId);
 const clip = lesson.clips[item.clipIdx];

 const idx = Number(btnEl.dataset.wordIdx);
 const key = btnEl.dataset.wordKey;
 const raw = btnEl.textContent;
 r.selectedWord = { idx, key, raw };

 document.querySelectorAll('.word-tap').forEach(el => {
  el.classList.toggle('selected', Number(el.dataset.wordIdx) === idx);
 });
 const pop = document.getElementById('gloss-pop');
 if (pop) pop.textContent = `${raw} → ${lookupGloss(clip, key)}`;
}

function handleCheckAnswer() {
 const r = state.round;
 const item = r.q[r.pos];

 if (item.kind === 'build' || item.kind === 'srs-tiles' || item.kind === 'tiles' || item.kind === 'video-tiles') {
  const guess = r.picked.map(i => r.tokens[i]).join(' ');
  if (!guess.trim()) {
   status.textContent = 'Сначала составь фразу из плиток.';
   return;
  }
  const target = item.target || vocab[item.id][2];
  const ok = clean(guess) === clean(target);
  const label = item.diag || (vocab[item.id] ? vocab[item.id][0] : target);
  markAnswer(ok, ok ? '' : `${label} (собрал: ${guess})`);
  return;
 }

 const guess = (r.typed || '').trim();
 if (!guess) {
  status.textContent = 'Сначала введи ответ.';
  return;
 }

 if (item.kind === 'srs-type') {
  const spec = getSrsTypeSpec(item);
  const accepted = (spec.accept || [spec.answer]).map(clean);
  const ok = accepted.includes(clean(guess));
  markAnswer(ok, ok ? '' : `${spec.diag || spec.answer} (написал: ${guess})`);
  return;
 }

 if (item.kind === 'type' && (item.accept || item.answer)) {
  const accepted = (item.accept || [item.answer]).map(clean);
  const ok = accepted.includes(clean(guess));
  markAnswer(ok, ok ? '' : `${item.diag || item.answer} (написал: ${guess})`);
  return;
 }

 const target = vocab[item.id][0];
 const ok = clean(guess) === clean(target);
 markAnswer(ok, ok ? '' : `${target} (написал: ${guess})`);
}

function handleMiss() {
 const r = state.round;
 const item = r.q[r.pos];
 let label = item.diag || '';
 if (!label && item.id !== undefined) {
  label = item.kind === 'srs-type' ? getSrsTypeSpec(item).diag : vocab[item.id][0];
 }
 markAnswer(false, `${label || 'вопрос'} (не вспомнил)`);
}

app.onclick = e => {
 const wordBtn = e.target.closest('[data-word-idx]');
 if (wordBtn) {
  handleTapWord(wordBtn);
  return;
 }

 const vStepBtn = e.target.closest('[data-vstep]');
 if (vStepBtn) {
  setVideoStep(Number(vStepBtn.dataset.vstep));
  return;
 }

 const b = e.target.closest('button');
 if (!b) return;

 const r = state.round;
 const a = b.dataset.act || '';

 if (b.hasAttribute('data-choice')) {
  const pickedId = Number(b.dataset.choice);
  const expectedId = r.q[r.pos].id;
  const ok = pickedId === expectedId;
  markAnswer(ok, ok ? '' : `${vocab[expectedId][0]} (выбрал: ${vocab[pickedId][0]})`);
  return;
 }

 if (b.hasAttribute('data-opt')) {
  const pickedIdx = Number(b.dataset.opt);
  const item = r.q[r.pos];
  const ok = pickedIdx === item.answer;
  markAnswer(ok, ok ? '' : `${item.diag || item.options[item.answer]} (выбрал: ${item.options[pickedIdx]})`);
  return;
 }

 if (b.hasAttribute('data-token') || b.hasAttribute('data-undo')) {
  if (b.hasAttribute('data-token')) r.picked.push(Number(b.dataset.token));
  else r.picked.splice(Number(b.dataset.undo), 1);
  persist();
  draw();
  return;
 }

 if (a === 'signin-code') {
  const input = document.getElementById('code-input');
  verifyCode(input ? input.value : '', false);
  return;
 }
 if (a === 'signin-guest') {
  savePupil({ guest: true });
  authMessage = '';
  home();
  return;
 }
 if (a === 'switch-code') {
  savePupil(null);
  authMessage = '';
  home();
  return;
 }

 if (a === 'home') {
  if (r && !r.done && r.activeSince) {
   r.elapsedMs = (r.elapsedMs || 0) + (Date.now() - r.activeSince);
   r.activeSince = null;
   persist();
  }
  return home();
 }
 if (a === 'resume') {
  if (state.round) state.round.activeSince = Date.now();
  return draw();
 }
 if (a === 'review') return startVocabUnit('review');
 if (a === 'dictionary') return dictionary();
 if (a === 'report') return downloadReport();
 if (a === 'start-srs') return startSrs(false);
 if (a === 'start-srs-extra') return startSrs(true);
 if (a.startsWith('start-video-')) return startVideoLesson(a.slice(12));
 if (a.startsWith('start-grammar-')) return startGrammarLesson(a.slice(14));
 if (a.startsWith('start-bridge-')) return startBridgePack(a.slice(13));
 if (a.startsWith('unit-')) return startVocabUnit(a.slice(5));

 if (a.startsWith('sound-') || a.startsWith('pack-audio-')) {
  const parts = a.split('-');
  return playAudio(parts[parts.length - 2], parts[parts.length - 1]);
 }

 if (!r || r.done) return;
 const item = r.q[r.pos];

 if (a === 'word' || a === 'phrase' || a === 'slow') {
  if (a === 'slow') {
   r.usedSlow = true;
   persist();
  }
  const spec = item.kind === 'srs-type' ? getSrsTypeSpec(item) : null;
  const prefix = a === 'word' ? 'w' : a === 'phrase' ? 'p' : (spec && spec.audioMode === 'w' ? 'w' : 'p');
  return playAudio(prefix, item.id, a === 'slow');
 }

 if (a === 'hint') {
  r.hintShown = true;
  persist();
  draw();
  return;
 }
 if (a === 'check') return handleCheckAnswer();
 if (a === 'miss') return handleMiss();
 if (a === 'next') return advanceRound();
};

app.oninput = e => {
 if (e.target.id === 'answer' && state.round) {
  state.round.typed = e.target.value;
  persist();
 }
};

app.onkeydown = e => {
 if (e.key === 'Enter' && e.target.id === 'answer') {
  app.querySelector('[data-act=check]')?.click();
 } else if (e.key === 'Enter' && e.target.id === 'code-input') {
  app.querySelector('[data-act=signin-code]')?.click();
 }
};

document.addEventListener('visibilitychange', () => {
 const r = state.round;
 if (!r || r.done) return;
 if (document.visibilityState === 'hidden') {
  if (r.activeSince) {
   r.elapsedMs = (r.elapsedMs || 0) + (Date.now() - r.activeSince);
   r.activeSince = null;
   persist();
  }
 } else {
  r.activeSince = Date.now();
 }
});

addEventListener('online', () => {
 if (pupil && pupil.code && pupil.pendingVerify) verifyCode(pupil.code, true);
 flushLogs();
});

addEventListener('hashchange', () => {
 const urlCode = parseCodeFromUrl();
 if (urlCode) verifyCode(urlCode, true);
 else if (screen === 'home') home();
});

addEventListener('pagehide', () => {
 if (TEST_MODE || !pendingLogs.length) return;
 try {
  navigator.sendBeacon(
   `${API_URL}/log?key=${encodeURIComponent(GAME_KEY)}`,
   new Blob([JSON.stringify({ game: GAME_ID, items: pendingLogs.slice(0, 20) })], {
    type: 'application/json'
   })
  );
 } catch {}
});

function isGradedKind(kind) {
 return ['hear', 'srs-choice', 'choice', 'build', 'srs-tiles', 'tiles', 'video-tiles', 'type', 'srs-type'].includes(kind);
}

function testSkip() {
 const r = state.round;
 if (!IS_TEST || !r || r.done) return;
 advanceRound();
}

function testSolve() {
 const r = state.round;
 if (!IS_TEST || !r || r.done) return;
 if (r.feedback) {
  advanceRound();
  return;
 }
 const item = r.q[r.pos];
 if (!item || !isGradedKind(item.kind)) {
  advanceRound();
  return;
 }

 if (item.kind === 'hear' || item.kind === 'srs-choice' || item.kind === 'choice') {
  markAnswer(true);
  return;
 }

 if (item.kind === 'build' || item.kind === 'srs-tiles' || item.kind === 'tiles' || item.kind === 'video-tiles') {
  const targetWords = (item.target || vocab[item.id]?.[2] || '').split(' ').filter(Boolean);
  const used = new Set();
  const seq = [];
  for (const w of targetWords) {
   const idx = r.tokens.findIndex((tok, i) => !used.has(i) && tok === w);
   if (idx >= 0) {
    used.add(idx);
    seq.push(idx);
   }
  }
  r.picked = seq;
  markAnswer(true);
  return;
 }

 if (item.kind === 'type' || item.kind === 'srs-type') {
  const answer =
   item.kind === 'srs-type'
    ? getSrsTypeSpec(item).answer
    : (item.answer || vocab[item.id]?.[0] || '');
  r.typed = answer;
  markAnswer(true);
 }
}

function testFail() {
 const r = state.round;
 if (!IS_TEST || !r || r.done || r.feedback) return;
 const item = r.q[r.pos];
 if (!item || !isGradedKind(item.kind)) return;

 if (item.kind === 'hear' || item.kind === 'srs-choice') {
  const wrongId = (r.choices || []).find(id => id !== item.id);
  const wrongWord = wrongId !== undefined && vocab[wrongId] ? vocab[wrongId][0] : 'другое';
  markAnswer(false, `${vocab[item.id][0]} (выбрал: ${wrongWord})`);
  return;
 }

 if (item.kind === 'choice') {
  const wrongIdx = (item.options || []).findIndex((_, i) => i !== item.answer);
  const pickedText = wrongIdx >= 0 ? item.options[wrongIdx] : 'другое';
  markAnswer(false, `${item.diag || item.options[item.answer]} (выбрал: ${pickedText})`);
  return;
 }

 if (item.kind === 'build' || item.kind === 'srs-tiles' || item.kind === 'tiles' || item.kind === 'video-tiles') {
  r.picked = r.tokens && r.tokens.length ? [0] : [];
  markAnswer(false, `${item.diag || item.target || vocab[item.id]?.[0] || 'фраза'} (тест ошибки)`);
  return;
 }

 r.typed = 'test-error';
 const label =
  item.kind === 'srs-type'
   ? (getSrsTypeSpec(item).diag || getSrsTypeSpec(item).answer)
   : (item.diag || item.answer || vocab[item.id]?.[0] || 'ответ');
 markAnswer(false, `${label} (написал: test-error)`);
}

function testFinish() {
 const r = state.round;
 if (!IS_TEST || !r || r.done) return;
 r.pos = r.q.length - 1;
 advanceRound();
}

function resetTestSession() {
 if (!IS_TEST) return;
 state = buildTestSeedState();
 savePupil({
  id: 'teacher-preview',
  name: 'Саша (тест)',
  group: 1,
  code: 'FN77',
  guest: false,
  preview: true
 });
 authMessage = '';
 persist();
 home();
}

function jumpToTestTarget(rawTarget) {
 if (!IS_TEST || !rawTarget) return;
 const target = String(rawTarget).trim();
 if (!packs) {
  pendingTestJump = target;
  return;
 }

 if (target === 'home') return home();
 if (target === 'srs-daily') return startSrs(true, true);
 if (target === 'u2-video') return startVideoLesson('u2-video', true, 0);
 if (/^u2-video:\d+$/.test(target)) {
  const clipIdx = Number(target.split(':')[1]);
  return startVideoLesson('u2-video', true, clipIdx);
 }
 if (target === 'u2-grammar') return startGrammarLesson('u2-grammar', true);
 if (target === 'bridge-m3') return startBridgePack('bridge-m3', true);
 if (target === 'bridge-shop') return startBridgePack('bridge-shop', true);
 if (target.startsWith('vocab-')) return startVocabUnit(target.slice(6), true);
 if (target === 'skip') return testSkip();
 if (target === 'solve') return testSolve();
 if (target === 'fail') return testFail();
 if (target === 'finish') return testFinish();
 if (target === 'reset' || target === 'reset-test') return resetTestSession();
}

function ensureTeacherBar() {
 if (!IS_TEST) return null;
 document.body.classList.add('is-test');
 let bar = document.getElementById('teacher-bar');
 if (bar) return bar;
 bar = document.createElement('aside');
 bar.id = 'teacher-bar';
 bar.className = 'teacher-bar';
 bar.setAttribute('aria-label', 'Панель тестирования учителя');
 bar.addEventListener('click', e => {
  const actBtn = e.target.closest('[data-tact]');
  if (actBtn) {
   const act = actBtn.dataset.tact;
   if (act === 'toggle-bar') {
    teacherBarCollapsed = !teacherBarCollapsed;
    updateTeacherBar();
   } else if (act === 'skip') testSkip();
   else if (act === 'solve') testSolve();
   else if (act === 'fail') testFail();
   else if (act === 'finish') testFinish();
   return;
  }
  const jumpBtn = e.target.closest('[data-tjump]');
  if (jumpBtn) {
   jumpToTestTarget(jumpBtn.dataset.tjump);
  }
 });
 document.body.appendChild(bar);
 return bar;
}

function updateTeacherBar() {
 const bar = ensureTeacherBar();
 if (!bar) return;
 bar.classList.toggle('collapsed', teacherBarCollapsed);
 document.body.classList.toggle('test-collapsed', teacherBarCollapsed);

 const r = state.round;
 const inRound = screen === 'round' && r && !r.done;
 const curItem = inRound ? r.q[r.pos] : null;
 const canFail = inRound && curItem && isGradedKind(curItem.kind) && !r.feedback;

 let activeJump = 'home';
 if (screen === 'round' && r) {
  if (r.level === 'u2-video') {
   activeJump = `u2-video:${curItem?.clipIdx ?? 0}`;
  } else {
   activeJump = r.level;
  }
 }

 const jumps = [
  ['home', '🏠 Главная'],
  ['srs-daily', '🧠 SRS'],
  ['u2-video:0', '🎬 Клип 1'],
  ['u2-video:1', '🎬 Клип 2'],
  ['u2-video:2', '🎬 Клип 3'],
  ['u2-grammar', '⚡ Грамматика'],
  ['bridge-m3', '🏫 Мост M3'],
  ['bridge-shop', '🛒 Мост Покупки'],
  ['reset-test', '🔄 Сброс']
 ];

 bar.innerHTML = `
  <div class="teacher-bar-top">
   <span class="teacher-pill">🧪 Тест учителя · в журнал не идёт</span>
   <button type="button" data-tact="toggle-bar">${teacherBarCollapsed ? 'Развернуть ▴' : 'Свернуть ▾'}</button>
  </div>
  ${inRound ? `
   <div class="teacher-actions">
    <button type="button" class="t-skip" data-tact="skip">⏭ Пропуск</button>
    <button type="button" class="t-ok" data-tact="solve">✓ Верно</button>
    <button type="button" class="t-bad" data-tact="fail" ${canFail ? '' : 'disabled'}>✗ Ошибка</button>
    <button type="button" data-tact="finish">🏁 В конец</button>
   </div>
  ` : ''}
  <div class="teacher-jumps">
   <span class="teacher-jump-lbl">Перейти:</span>
   ${jumps.map(([id, label]) => `
    <button type="button" class="${activeJump === id ? 'active-jump' : ''}" data-tjump="${id}">${label}</button>
   `).join('')}
  </div>
 `;
 const activeJumpEl = bar.querySelector('.active-jump');
 if (activeJumpEl && activeJumpEl.scrollIntoView) {
  activeJumpEl.scrollIntoView({ inline: 'center', block: 'nearest' });
 }
}

window.addEventListener('message', e => {
 if (!IS_TEST) return;
 const msg = e.data;
 if (msg && typeof msg === 'object' && msg.type === 'sasha-test-jump' && typeof msg.target === 'string') {
  jumpToTestTarget(msg.target);
 }
});

Promise.all([
 fetch('words.json?v=v2-test1').then(r => {
  if (!r.ok) throw Error('words');
  return r.json();
 }),
 fetch('packs.json?v=v2-test1').then(r => {
  if (!r.ok) throw Error('packs');
  return r.json();
 })
])
 .then(([wordsData, packsData]) => {
  vocab = wordsData;
  packs = packsData;
  persist();
  const urlCode = parseCodeFromUrl();
  home();
  if (pendingTestJump) {
   const target = pendingTestJump;
   pendingTestJump = null;
   jumpToTestTarget(target);
  }
  if (!IS_TEST) {
   if (urlCode) {
    verifyCode(urlCode, true);
   } else if (pupil && pupil.code && pupil.pendingVerify && navigator.onLine) {
    verifyCode(pupil.code, true);
   }
   flushLogs();
  }
 })
 .catch(() => {
  app.textContent = 'Не удалось загрузить материалы урока. Обнови страницу.';
 });

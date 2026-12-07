const AT_HOME_CHAPTER = '3a-at-home';
const AT_HOME_RELEASE = '2026-12-08-at-home';
const AT_HOME_STORY_ID = '3a-my-home';
const AT_HOME_ACTIVE = KEY + '-at-home-active';
const AT_HOME_IMAGE = 'img/at-home/';
const AT_HOME_AUDIO = 'audio/at-home/';
const AT_HOME_TITLE = 'At home';
const AT_HOME_CARD = {
  id: AT_HOME_CHAPTER,
  label: '3a',
  title: AT_HOME_TITLE,
  sub: '8 декабря · с. 46–47 · комнаты, этажи и дом-башня',
  c: '#b84b2c',
  cd: '#84331d',
  release: AT_HOME_RELEASE
};

chapterRelease[AT_HOME_CHAPTER] = AT_HOME_RELEASE;

// Flip a key to true after compressing its PNG from img/codex/3a/ into img/at-home/.
const AT_HOME_CODEX_READY = {
  'hero-tower-cat': true,
  'ordinals-medals': true,
  'word-unusual': true,
  'word-steps-roof': true,
  'word-keep-fit': true
};
const AT_HOME_FALLBACKS = {
  'hero-tower-cat': 's01-cover',
  'ordinals-medals': 's04-ordinals',
  'word-unusual': 'f02-six-floors',
  'word-steps-roof': 'f06-steps-roof',
  'word-keep-fit': 'f07-no-lift-fit'
};

function atHomeImgSrc(name) {
  const resolved = AT_HOME_FALLBACKS[name]
    ? (AT_HOME_CODEX_READY[name] ? name : AT_HOME_FALLBACKS[name])
    : name;
  return AT_HOME_IMAGE + resolved + '.webp';
}

function atHomePhoto(name, alt = '') {
  return `<img src="${esc(atHomeImgSrc(name))}" alt="${esc(alt)}">`;
}

function atHomeAudioSrc(clip) {
  return AT_HOME_AUDIO + clip + '.mp3';
}

// 11 rooms from Spotlight 5, Module 3a, p. 46 Ex. 1 (6 main A–F + 5 secret rooms)
const AT_HOME_ROOMS = [
  { id: 'dining-room', en: 'dining room', ipa: '/ˈdaɪnɪŋ ruːm/', ru: 'столовая', img: 'r01-dining-room', clip: 'r01-word' },
  { id: 'bedroom', en: 'bedroom', ipa: '/ˈbedruːm/', ru: 'спальня', img: 'r02-bedroom', clip: 'r02-word' },
  { id: 'hall', en: 'hall', ipa: '/hɔːl/', ru: 'прихожая', img: 'r03-hall', clip: 'r03-word' },
  { id: 'kitchen', en: 'kitchen', ipa: '/ˈkɪtʃɪn/', ru: 'кухня', img: 'r04-kitchen', clip: 'r04-word' },
  { id: 'living-room', en: 'living room', ipa: '/ˈlɪvɪŋ ruːm/', ru: 'гостиная', img: 'r05-living-room', clip: 'r05-word' },
  { id: 'bathroom', en: 'bathroom', ipa: '/ˈbɑːθruːm/', ru: 'ванная комната', img: 'r06-bathroom', clip: 'r06-word' },
  { id: 'garage', en: 'garage', ipa: '/ˈɡærɑːʒ/', ru: 'гараж', img: 'r07-garage', clip: 'r07-word' },
  { id: 'study', en: 'study', ipa: '/ˈstʌdi/', ru: 'кабинет', img: 'r08-study', clip: 'r08-word' },
  { id: 'playroom', en: 'playroom', ipa: '/ˈpleɪruːm/', ru: 'игровая комната', img: 'r09-playroom', clip: 'r09-word' },
  { id: 'laundry-room', en: 'laundry room', ipa: '/ˈlɔːndri ruːm/', ru: 'прачечная', img: 'r10-laundry-room', clip: 'r10-word' },
  { id: 'attic', en: 'attic', ipa: '/ˈætɪk/', ru: 'чердак', img: 'r11-attic', clip: 'r11-word' }
];

const AT_HOME_ORDINALS = [
  { n: 1, tag: '1st', word: 'first', ru: 'первый', clip: 'ord-01', medal: true },
  { n: 2, tag: '2nd', word: 'second', ru: 'второй', clip: 'ord-02', medal: true },
  { n: 3, tag: '3rd', word: 'third', ru: 'третий', clip: 'ord-03', medal: true },
  { n: 4, tag: '4th', word: 'fourth', ru: 'четвёртый', clip: 'ord-04' },
  { n: 5, tag: '5th', word: 'fifth', ru: 'пятый', clip: 'ord-05', trap: true, why: '<b>five → fifth</b>: буквы <b>ve</b> меняются на <b>f</b>.' },
  { n: 6, tag: '6th', word: 'sixth', ru: 'шестой', clip: 'ord-06' },
  { n: 7, tag: '7th', word: 'seventh', ru: 'седьмой', clip: 'ord-07' },
  { n: 8, tag: '8th', word: 'eighth', ru: 'восьмой', clip: 'ord-08', trap: true, why: '<b>eight → eighth</b>: добавляем только <b>h</b> (одна буква t).' },
  { n: 9, tag: '9th', word: 'ninth', ru: 'девятый', clip: 'ord-09', trap: true, why: '<b>nine → ninth</b>: буква <b>e</b> в конце исчезает.' },
  { n: 10, tag: '10th', word: 'tenth', ru: 'десятый', clip: 'ord-10' },
  { n: 11, tag: '11th', word: 'eleventh', ru: 'одиннадцатый', clip: 'ord-11' },
  { n: 12, tag: '12th', word: 'twelfth', ru: 'двенадцатый', clip: 'ord-12', trap: true, why: '<b>twelve → twelfth</b>: буквы <b>ve</b> меняются на <b>f</b>.' },
  { n: 13, tag: '13th', word: 'thirteenth', ru: 'тринадцатый', clip: 'ord-13' },
  { n: 14, tag: '14th', word: 'fourteenth', ru: 'четырнадцатый', clip: 'ord-14' },
  { n: 15, tag: '15th', word: 'fifteenth', ru: 'пятнадцатый', clip: 'ord-15' },
  { n: 16, tag: '16th', word: 'sixteenth', ru: 'шестнадцатый', clip: 'ord-16' },
  { n: 17, tag: '17th', word: 'seventeenth', ru: 'семнадцатый', clip: 'ord-17' },
  { n: 18, tag: '18th', word: 'eighteenth', ru: 'восемнадцатый', clip: 'ord-18' },
  { n: 19, tag: '19th', word: 'nineteenth', ru: 'девятнадцатый', clip: 'ord-19' },
  { n: 20, tag: '20th', word: 'twentieth', ru: 'двадцатый', clip: 'ord-20', trap: true, why: '<b>twenty → twentieth</b>: буква <b>y</b> меняется на <b>ie</b>.' }
];

// p. 46 Ex. 2b: 8 floors in the building
const AT_HOME_FLOORS = [
  { f: 1, tag: '1st', ord: 'first', who: 'Lucy & Peter', pl: true, pro: 'They’re', fullPro: 'They are', img: 'fl-1-lucy-peter', qClip: 's05-f1-q', aClip: 's05-f1-a' },
  { f: 2, tag: '2nd', ord: 'second', who: 'Steve', pl: false, pro: 'He’s', fullPro: 'He is', img: 'fl-2-steve', qClip: 's05-f2-q', aClip: 's05-f2-a' },
  { f: 3, tag: '3rd', ord: 'third', who: 'Ann', pl: false, pro: 'She’s', fullPro: 'She is', img: 'fl-3-ann', qClip: 's05-f3-q', aClip: 's05-f3-a' },
  { f: 4, tag: '4th', ord: 'fourth', who: 'Linda', pl: false, pro: 'She’s', fullPro: 'She is', img: 'fl-4-linda', qClip: 's05-f4-q', aClip: 's05-f4-a' },
  { f: 5, tag: '5th', ord: 'fifth', who: 'Billy', pl: false, pro: 'He’s', fullPro: 'He is', img: 'fl-5-billy', qClip: 's05-f5-q', aClip: 's05-f5-a' },
  { f: 6, tag: '6th', ord: 'sixth', who: 'Mary & Helen', pl: true, pro: 'They’re', fullPro: 'They are', img: 'fl-6-mary-helen', qClip: 's05-f6-q', aClip: 's05-f6-a' },
  { f: 7, tag: '7th', ord: 'seventh', who: 'John & Bob', pl: true, pro: 'They’re', fullPro: 'They are', img: 'fl-7-john-bob', qClip: 's05-f7-q', aClip: 's05-f7-a' },
  { f: 8, tag: '8th', ord: 'eighth', who: 'Tony', pl: false, pro: 'He’s', fullPro: 'He is', img: 'fl-8-tony', qClip: 's05-f8-q', aClip: 's05-f8-a' }
];

// p. 47 Ex. 4b bold words from Live High Up!
const AT_HOME_BOLD_WORDS = [
  { id: 'architect', en: 'architect', ru: 'архитектор', img: 'f01-architect', clip: 's09-bw1',
    def: 'Проектирует дома' },
  { id: 'unusual', en: 'unusual', ru: 'необычный', img: 'word-unusual', clip: 's09-bw2',
    def: 'Не такой как все' },
  { id: 'water-tower', en: 'water tower', ru: 'водонапорная башня', img: 's06-tower-predict', clip: 's09-bw3',
    def: 'Башня для воды' },
  { id: 'reception-room', en: 'reception room', ru: 'приёмная-гостиная', img: 'f03-ground-reception', clip: 's09-bw4',
    def: 'Комната для гостей' },
  { id: 'steps', en: 'steps', ru: 'ступеньки', img: 'word-steps-roof', clip: 's09-bw5',
    def: 'Их 142 до крыши' },
  { id: 'lift', en: 'lift', ru: 'лифт', img: 'f12-no-lift', clip: 's09-bw6',
    def: 'В башне его нет!' },
  { id: 'keep-fit', en: 'keep fit', ru: 'поддерживать форму', img: 'word-keep-fit', clip: 's09-bw7',
    def: 'Оставаться сильным' }
];

const AT_HOME_TOWER_ZONES = ['100+ yrs', 'Ground', '1–3 fl', '4–5 fl', 'Roof'];
const AT_HOME_TOWER_STATEMENTS = [
  {
    id: 'tower-q1',
    zone: 0,
    book: 'с. 47 · упр. 4a.1',
    statement: 'The building is new.',
    answer: 'False',
    clip: 'tower-q1',
    img: 'f02-six-floors',
    why: 'Башня старая: ей больше <b>100 лет</b> (more than 100 years old).',
    hint: 'Послушай, сколько лет этой башне.',
    quoteEn: '“It’s a water tower, 130 feet tall. The house is 100 years old. The tower has got six floors.”',
    quoteRu: '«Это водонапорная башня высотой 130 футов. Дому больше 100 лет. В башне шесть этажей.»'
  },
  {
    id: 'tower-q2',
    zone: 2,
    book: 'с. 47 · упр. 4a.2',
    statement: 'There are nine rooms in it.',
    answer: 'True',
    clip: 'tower-q2',
    img: 'f04-bedrooms-123',
    why: 'Считаем вместе: 1 приёмная + 3 спальни + 3 ванные + 1 кухня + 1 гостиная = <b>9 комнат</b>!',
    hint: 'Не забудь посчитать 3 ванные комнаты — у каждой спальни своя.',
    quoteEn: '“There is a reception room on the ground floor. The bedrooms are on the first, second and third floors. They have all got their own bathrooms. The kitchen is on the fourth floor and the living room is on the fifth floor.”',
    quoteRu: '«На первом этаже приёмная. Спальни на 1-м, 2-м и 3-м этажах — у всех есть свои ванные. Кухня на 4-м этаже, а гостиная — на 5-м.»'
  },
  {
    id: 'tower-q3',
    zone: 3,
    book: 'с. 47 · упр. 4a.3',
    statement: 'The living room is on the ground floor.',
    answer: 'False',
    clip: 'tower-q3',
    img: 'f05-kitchen-living-45',
    why: 'Гостиная (living room) находится на <b>пятом этаже</b> (fifth floor), а внизу — reception room.',
    hint: 'Послушай, на каком этаже находится living room.',
    quoteEn: '“The kitchen is on the fourth floor and the living room is on the fifth floor.”',
    quoteRu: '«Кухня находится на четвёртом этаже, а гостиная — на пятом.»'
  },
  {
    id: 'tower-q4',
    zone: 4,
    book: 'с. 47 · упр. 4a.4',
    statement: 'There are 113 steps to the kitchen.',
    answer: 'False',
    clip: 'tower-q4',
    img: 'word-steps-roof',
    why: 'До кухни <b>88 ступенек</b> (88 to the kitchen), а 113 (в учебнике 116) — до гостиной.',
    hint: 'Послушай внимательно: сколько ступенек именно до кухни (kitchen)?',
    quoteEn: '“There are 142 steps to the roof, 88 to the kitchen and 113 to the living room.”',
    quoteRu: '«До крыши 142 ступеньки, 88 до кухни и 113 (116) до гостиной.»'
  }
];

function atHomeRoomByName(en) {
  return AT_HOME_ROOMS.find(r => r.en === en);
}

function atHomeRoomArt(room) {
  return atHomePhoto(room.img, '');
}

function atHomePictureOptions(q) {
  return `<div class="picopts ah-options">${q.opts.map((name, i) => {
    const room = atHomeRoomByName(name);
    return `<button class="picopt" data-o="${i}" aria-label="Картинка ${i + 1}">${atHomeRoomArt(room)}<span>${i + 1}</span></button>`;
  }).join('')}</div>`;
}

// ====== LEVEL 1: Micro-Batches (4 + 4 + 3 rooms) — Tap-to-Open Door → Instant Match Pairs! ======
function atHomeWordsPath() {
  const batches = [
    { num: 1, total: 3, rooms: AT_HOME_ROOMS.slice(0, 4) },
    { num: 2, total: 3, rooms: AT_HOME_ROOMS.slice(4, 8) },
    { num: 3, total: 3, rooms: AT_HOME_ROOMS.slice(8, 11) }
  ];
  const queue = [];
  for (const batch of batches) {
    batch.rooms.forEach((room, idx) => {
      queue.push({
        type: 'discover',
        atHomeCustom: 'door',
        atHomeCard: room,
        batchNum: batch.num,
        batchTotal: batch.total,
        cardIdx: idx + 1,
        cardCount: batch.rooms.length
      });
    });
    queue.push({
      type: 'pairs',
      atHomeCustom: 'pairs',
      qid: `3a pairs batch ${batch.num}`,
      book: 'с. 46 · упр. 1',
      prompt: `Соедини пары · раунд ${batch.num} из ${batch.total}`,
      sub: 'Нажми на комнату слева и на её английское название справа.',
      showClue: true,
      items: batch.rooms.map(r => ({ id: r.id, img: r.img, en: r.en, ru: r.ru, clip: r.clip })),
      why: batch.rooms.map(r => `<b>${esc(r.en)}</b> — ${esc(r.ru)}`).join(' · '),
      accept: [batch.rooms.map(r => r.en).join(', ')]
    });
  }
  // Final quick ear check across all rooms
  const target = pick(AT_HOME_ROOMS);
  const others = shuf(AT_HOME_ROOMS.filter(r => r !== target)).slice(0, 2);
  queue.push(choice({
    qid: '3a word final check · ' + target.en,
    book: 'с. 46 · упр. 1',
    prompt: 'Финальная проверка: послушай и найди комнату!',
    audio: atHomeAudioSrc(target.clip),
    atHomePictures: true,
    opts: [target, ...others].map(r => r.en),
    why: `<b>${esc(target.en)}</b> — ${esc(target.ru)}.`,
    hint: 'Нажми ▶, чтобы послушать название ещё раз.'
  }));
  return queue;
}

// ====== LEVEL 2: Drops Syllable Snapper + Audio Room Hunt + Free-Typing Recall ======
const AT_HOME_CHUNKS = [
  { room: 'kitchen', parts: ['kit', 'chen'], extra: 'gar' },
  { room: 'bathroom', parts: ['bath', 'room'], extra: 'bed' },
  { room: 'playroom', parts: ['play', 'room'], extra: 'hall' },
  { room: 'garage', parts: ['ga', 'rage'], extra: 'at' }
];

function atHomeRoomsQuestions() {
  const chunkQs = shuf([...AT_HOME_CHUNKS]).slice(0, 3).map(spec => {
    const room = atHomeRoomByName(spec.room);
    return {
      type: 'chunks',
      atHomeCustom: 'chunks',
      qid: '3a chunks · ' + room.en,
      book: 'с. 46 · упр. 1',
      prompt: 'Собери название комнаты из кусочков!',
      img: room.img,
      audio: atHomeAudioSrc(room.clip),
      parts: spec.parts,
      bank: shuf([...spec.parts, spec.extra]),
      accept: [room.en],
      why: `<b>${esc(room.en)}</b> (${spec.parts.join(' + ')}) — ${esc(room.ru)}.`,
      hint: `Начинается с кусочка «${spec.parts[0]}» (один кусочек лишний!).`
    };
  });

  const usedIds = new Set(chunkQs.map(q => q.accept[0]));
  const restRooms = shuf(AT_HOME_ROOMS.filter(r => !usedIds.has(r.en)));
  const earQs = restRooms.slice(0, 3).map(room => {
    const others = shuf(AT_HOME_ROOMS.filter(r => r !== room)).slice(0, 2);
    return choice({
      qid: '3a room ear · ' + room.en,
      book: 'с. 46 · упр. 1',
      prompt: 'Послушай и найди нужную комнату.',
      audio: atHomeAudioSrc(room.clip),
      atHomePictures: true,
      opts: [room, ...others].map(r => r.en),
      why: `<b>${esc(room.en)}</b> — ${esc(room.ru)}.`,
      hint: 'Послушай слово ещё раз и посмотри на детали комнаты.'
    });
  });

  const shortA = pick(AT_HOME_ROOMS.filter(r => ['hall', 'attic', 'study'].includes(r.en)));
  const shortB = pick(AT_HOME_ROOMS.filter(r => ['bedroom', 'kitchen', 'garage'].includes(r.en) && r !== shortA));
  const typeQs = [shortA, shortB].map(room => ({
    type: 'text',
    qid: '3a room type · ' + room.en,
    book: 'с. 46 · упр. 1',
    prompt: 'Вспомни и напиши название этой комнаты без подсказок.',
    show: `<div class="ah-question-art">${atHomePhoto(room.img, 'Комната в доме')}</div>`,
    accept: [room.en],
    why: `<b>${esc(room.en)}</b> — ${esc(room.ru)}.`,
    hint: `Начинается на букву «${room.en[0]}» (${room.en.length} букв).`,
    inputNote: 'Напиши одно слово по-английски.'
  }));

  return [...chunkQs, ...earQs, ...typeQs];
}

// ====== LEVEL 3: Interactive Elevator Keypad + Spelling Bug-Squasher + Trap Typing ======
function atHomeOrdinalQuestions() {
  const elevators = [
    {
      qid: '3a elevator · 3rd',
      prompt: 'Послушай и нажми нужную кнопку в лифте!',
      target: AT_HOME_ORDINALS[2], // 3rd
      buttons: ['1st', '2nd', '3rd', '5th', '13th', '20th'],
      why: '<b>3rd — third</b> (третий). Не путай с 13th (thirteenth)!',
      hint: 'Короткое особое слово без -teenth.'
    },
    {
      qid: '3a elevator · 12th',
      prompt: 'Послушай и отправь лифт на нужный этаж!',
      target: AT_HOME_ORDINALS[11], // 12th
      buttons: ['2nd', '8th', '11th', '12th', '15th', '20th'],
      why: AT_HOME_ORDINALS[11].why,
      hint: 'Послушай начало слова: twelve → twelfth.'
    },
    {
      qid: '3a elevator · 5th',
      prompt: 'Куда едет лифт? Послушай и нажми кнопку!',
      target: AT_HOME_ORDINALS[4], // 5th
      buttons: ['1st', '4th', '5th', '9th', '15th', '19th'],
      why: AT_HOME_ORDINALS[4].why,
      hint: 'Короткое слово: five → fifth (не fifteenth!).'
    }
  ].map(e => ({
    type: 'elevator',
    atHomeCustom: 'elevator',
    book: 'с. 46 · упр. 2a',
    qid: e.qid,
    prompt: e.prompt,
    audio: atHomeAudioSrc(e.target.clip),
    targetTag: e.target.tag,
    targetWord: e.target.word,
    buttons: e.buttons,
    accept: [`${e.target.tag} (${e.target.word})`],
    why: e.why,
    hint: e.hint
  }));

  const bugSquash = [
    {
      qid: '3a ord trap · 12th',
      prompt: 'Поймай правильную табличку для 12th!',
      audio: atHomeAudioSrc('ord-12'),
      opts: ['twelfth', 'twelveth', 'twelth'],
      why: AT_HOME_ORDINALS[11].why,
      hint: 'В слове twelve буквы ve меняются на f.'
    },
    {
      qid: '3a ord trap · 8th',
      prompt: 'Поймай правильную табличку для 8th!',
      audio: atHomeAudioSrc('ord-08'),
      opts: ['eighth', 'eightth', 'eigth'],
      why: AT_HOME_ORDINALS[7].why,
      hint: 'Две буквы t подряд НЕ пишем!'
    },
    {
      qid: '3a ord trap · 20th',
      prompt: 'Поймай правильную табличку для 20th!',
      audio: atHomeAudioSrc('ord-20'),
      opts: ['twentieth', 'twentyth', 'twentith'],
      why: AT_HOME_ORDINALS[19].why,
      hint: 'Буква y меняется на ie перед -th.'
    }
  ].map(item => choice({ book: 'с. 46 · упр. 2a', ...item }));

  const typeTraps = [
    {
      type: 'text',
      qid: '3a ord type · fifth',
      book: 'с. 46 · упр. 2a',
      prompt: 'Напиши 5th (пятый) словом по-английски.',
      audio: atHomeAudioSrc('ord-05'),
      accept: ['fifth'],
      why: AT_HOME_ORDINALS[4].why,
      hint: 'В слове five буквы ve меняются на f.',
      inputNote: 'Напиши слово целиком (5 букв).'
    },
    {
      type: 'text',
      qid: '3a ord type · ninth',
      book: 'с. 46 · упр. 2a',
      prompt: 'Напиши 9th (девятый) словом по-английски.',
      audio: atHomeAudioSrc('ord-09'),
      accept: ['ninth'],
      why: AT_HOME_ORDINALS[8].why,
      hint: 'Убери немую букву e из слова nine и добавь -th.',
      inputNote: 'Напиши слово целиком (5 букв).'
    }
  ];

  return [...elevators, ...bugSquash, ...typeTraps];
}

// ====== LEVEL 4: 9-Floor Visual Building Q&A + Word Tiles + am/is/are Clinic ======
function atHomeBuildingCard(fl) {
  const rows = [8, 7, 6, 5, 4, 3, 2, 1].map(n => {
    const lit = n === fl.f;
    return `<div class="ah-bldg-row ${lit ? 'lit' : ''}" aria-hidden="true">
      <span>${n}</span>
      <span class="ah-bldg-wins"><i></i><i></i><i></i></span>
      <span>${lit ? '◀' : ''}</span>
    </div>`;
  }).join('');
  return `<div class="ah-bldg-card" role="img" aria-label="${esc(fl.who)} на этаже ${fl.f} из 8">
    <div class="ah-bldg">
      <div class="ah-bldg-roof"></div>
      ${rows}
      <div class="ah-bldg-row ground" aria-hidden="true"><span>G</span><span class="ah-bldg-wins"><i></i><i></i></span><span></span></div>
    </div>
    <div class="ah-bldg-side">
      <div class="ah-bldg-photo">${atHomePhoto(fl.img, fl.who)}</div>
      <div class="ah-bldg-who" lang="en">${esc(fl.who)}</div>
    </div>
  </div>`;
}

function atHomeFloorsQuestions() {
  const floorChoices = [
    {
      fl: AT_HOME_FLOORS[2], // Ann, 3rd
      opts: ['She’s on the third floor.', 'They’re on the third floor.', 'She’s on the second floor.'],
      why: 'Ann — одна девочка (<b>She’s</b>), 3rd — <b>third</b> floor.'
    },
    {
      fl: AT_HOME_FLOORS[5], // Mary & Helen, 6th
      opts: ['They’re on the sixth floor.', 'She’s on the sixth floor.', 'They’re on the seventh floor.'],
      why: 'Mary & Helen — двое (<b>They’re</b>), 6th — <b>sixth</b> floor.'
    },
    {
      fl: AT_HOME_FLOORS[7], // Tony, 8th
      opts: ['He’s on the eighth floor.', 'He’s on the fifth floor.', 'They’re on the eighth floor.'],
      why: 'Tony — один мальчик (<b>He’s</b>), 8th — <b>eighth</b> floor.'
    }
  ].map(({ fl, opts, why }) => choice({
    qid: `3a floor choice · ${fl.who}`,
    book: 'с. 46 · упр. 2b',
    prompt: `Which floor ${fl.pl ? 'are' : 'is'} ${fl.who} on?`,
    audio: atHomeAudioSrc(fl.qClip),
    show: atHomeBuildingCard(fl),
    opts,
    why,
    hint: fl.pl ? 'Жильцов двое → выбирай They’re.' : 'Жилец один → выбирай He’s или She’s.'
  }));

  const buildFloors = [
    AT_HOME_FLOORS[0], // Lucy & Peter, 1st
    AT_HOME_FLOORS[4], // Billy, 5th
    AT_HOME_FLOORS[6]  // John & Bob, 7th
  ].map(fl => {
    const tokens = [fl.pro, 'on', 'the', fl.ord, 'floor.'];
    let tiles = shuf([...tokens]);
    if (tiles.every((t, i) => t === tokens[i])) tiles.push(tiles.shift());
    return {
      type: 'build',
      qid: `3a floor build · ${fl.who}`,
      book: 'с. 46 · упр. 2b',
      prompt: `Which floor ${fl.pl ? 'are' : 'is'} ${fl.who} on?`,
      ru: 'Собери ответ из плиток.',
      audio: atHomeAudioSrc(fl.qClip),
      show: atHomeBuildingCard(fl),
      tiles,
      right: tokens,
      accept: [tokens.join(' '), `${fl.fullPro} on the ${fl.ord} floor.`],
      why: `<b>${esc(tokens.join(' '))}</b> (${fl.pl ? 'двое → They’re' : 'один → ' + fl.pro}, ${fl.tag} = ${fl.ord}).`,
      hint: `Начни с ${fl.pro}, потом on the … floor.`
    };
  });

  const clinicQs = [
    choice({
      qid: '3a clinic · Yes, I am',
      prompt: 'Are you ready for Module 3? — Yes, I ___!',
      audio: atHomeAudioSrc('s02-1'),
      show: `<div class="ah-question-art">${atHomePhoto('s02-am-is-are', 'Повторяем am, is, are')}</div>`,
      opts: ['am', '’m', 'is'],
      why: 'В коротком ответе с <b>Yes</b> форму НЕ сокращаем: только <b>Yes, I am!</b>',
      hint: 'Вспомни правило с урока: в ответе Yes нельзя ставить ’m.'
    }),
    choice({
      qid: '3a clinic · Is there a lift',
      prompt: 'Is there a lift in the tower? — No, there ___.',
      audio: atHomeAudioSrc('s02-5'),
      opts: ['isn’t', 'aren’t', 'am not'],
      why: '<b>a lift</b> — один предмет, вопрос начинался с <b>Is</b> → <b>No, there isn’t.</b>',
      hint: 'Посмотри на первое слово вопроса (Is) и ответ No.'
    })
  ];

  return [...floorChoices, ...buildFloors, ...clinicQs];
}

// ====== LEVEL 5: 6-Floor Tower Detective Stamps + Bold-Words Match Pairs + Active Recall ======
function atHomeTowerQuestions() {
  const detectiveQs = AT_HOME_TOWER_STATEMENTS.map((item, idx) => ({
    type: 'tower-tf',
    atHomeCustom: 'tower-tf',
    qid: '3a tower tf · ' + item.id,
    book: item.book,
    stepIdx: idx,
    zone: item.zone,
    prompt: item.statement,
    audio: atHomeAudioSrc(item.clip),
    img: item.img,
    answer: item.answer,
    accept: [item.answer],
    why: item.why,
    hint: item.hint,
    transcriptAfter: { en: item.quoteEn, ru: item.quoteRu }
  }));

  const boldBatch1 = AT_HOME_BOLD_WORDS.slice(0, 4);
  const boldBatch2 = AT_HOME_BOLD_WORDS.slice(4, 7);

  const boldPairs1 = {
    type: 'pairs',
    atHomeCustom: 'pairs',
    qid: '3a bold pairs 1',
    book: 'с. 47 · упр. 4b',
    prompt: 'Соедини слова из текста (1 из 2)',
    sub: 'Нажми на картинку-подсказку слева и на английское слово справа.',
    showClue: true,
    items: boldBatch1.map(w => ({ id: w.id, img: w.img, en: w.en, ru: w.def, clip: w.clip })),
    why: boldBatch1.map(w => `<b>${esc(w.en)}</b> — ${esc(w.ru)}`).join(' · '),
    accept: [boldBatch1.map(w => w.en).join(', ')]
  };

  const boldPairs2 = {
    type: 'pairs',
    atHomeCustom: 'pairs',
    qid: '3a bold pairs 2',
    book: 'с. 47 · упр. 4b',
    prompt: 'Соедини слова из текста (2 из 2)',
    sub: 'Оставшиеся три слова из рассказа о башне!',
    showClue: true,
    items: boldBatch2.map(w => ({ id: w.id, img: w.img, en: w.en, ru: w.def, clip: w.clip })),
    why: boldBatch2.map(w => `<b>${esc(w.en)}</b> — ${esc(w.ru)}`).join(' · '),
    accept: [boldBatch2.map(w => w.en).join(', ')]
  };

  const boldType = {
    type: 'text',
    qid: '3a bold type · lift',
    book: 'с. 47 · упр. 4b',
    prompt: 'Чего НЕТ в доме-башне Элспет Бирд? Напиши слово по-английски (4 буквы).',
    show: `<div class="ah-question-art">${atHomePhoto('f12-no-lift', 'В башне нет лифта')}</div>`,
    accept: ['lift'],
    why: '<b>lift</b> — лифт. В башне 142 ступеньки и нет лифта (There isn’t a lift!).',
    hint: 'Начинается на букву «l» (4 буквы).',
    inputNote: 'Напиши одно слово (4 буквы).'
  };

  return [...detectiveQs, boldPairs1, boldPairs2, boldType];
}

// ====== LEVEL 6: Interactive 2-part My Home Studio ======
const AT_HOME_PART1 = [
  {
    id: 'm1',
    title: 'Предложение 1 · Где я живу',
    ru: 'Я живу в квартире на четвёртом этаже.',
    tokens: ['I', 'live', 'in', 'a flat', 'on', 'the fourth', 'floor.']
  },
  {
    id: 'm2',
    title: 'Предложение 2 · Комнаты',
    ru: 'В ней три комнаты: гостиная и две спальни.',
    tokens: ['There', 'are', 'three rooms:', 'a living room', 'and', 'two bedrooms.']
  },
  {
    id: 'm3',
    title: 'Предложение 3 · Особенность',
    ru: 'У нас есть лифт и солнечный балкон.',
    tokens: ['We', 'have got', 'a lift', 'and', 'a sunny balcony.']
  }
];

const AT_HOME_BUILDER_SLOTS = {
  kind: [
    { id: 'flat', badge: '🏢 Квартира', label: 'Квартира (flat)', en: 'a flat in Saint Petersburg', ru: 'в квартире в Санкт-Петербурге' },
    { id: 'house', badge: '🏡 Дом', label: 'Дом (house)', en: 'a house', ru: 'в частном доме' }
  ],
  floor: [
    { id: 'first', badge: '1st этаж', label: '1st · first', en: 'first', ru: 'первом' },
    { id: 'second', badge: '2nd этаж', label: '2nd · second', en: 'second', ru: 'втором' },
    { id: 'third', badge: '3rd этаж', label: '3rd · third', en: 'third', ru: 'третьем' },
    { id: 'fourth', badge: '4th этаж', label: '4th · fourth', en: 'fourth', ru: 'четвёртом' },
    { id: 'fifth', badge: '5th этаж', label: '5th · fifth', en: 'fifth', ru: 'пятом' },
    { id: 'seventh', badge: '7th этаж', label: '7th · seventh', en: 'seventh', ru: 'седьмом' },
    { id: 'ninth', badge: '9th этаж', label: '9th · ninth', en: 'ninth', ru: 'девятом' },
    { id: 'twelfth', badge: '12th этаж', label: '12th · twelfth', en: 'twelfth', ru: 'двенадцатом' }
  ],
  houseFloors: [
    { id: 'two', badge: '2 этажа', label: '2 этажа (two floors)', en: 'two floors', ru: 'два этажа' },
    { id: 'three', badge: '3 этажа', label: '3 этажа (three floors)', en: 'three floors', ru: 'три этажа' }
  ],
  rooms: [
    { id: 'r4', badge: '4 комнаты', label: '4 комнаты (гостиная, спальня, кухня, ванная)',
      en: 'four rooms: a living room, a bedroom, a kitchen and a bathroom',
      ru: 'четыре комнаты: гостиная, спальня, кухня и ванная' },
    { id: 'r5', badge: '5 комнат', label: '5 комнат (гостиная, 2 спальни, кухня, ванная)',
      en: 'five rooms: a living room, two bedrooms, a kitchen and a bathroom',
      ru: 'пять комнат: гостиная, две спальни, кухня и ванная' },
    { id: 'r6h', badge: '6 комнат', label: '6 комнат (+ прихожая hall)',
      en: 'six rooms: a living room, two bedrooms, a kitchen, a hall and a bathroom',
      ru: 'шесть комнат: гостиная, две спальни, кухня, прихожая и ванная' },
    { id: 'r6s', badge: '6 комнат', label: '6 комнат (+ кабинет study)',
      en: 'six rooms: a living room, two bedrooms, a kitchen, a bathroom and a study',
      ru: 'шесть комнат: гостиная, две спальни, кухня, ванная и кабинет' }
  ],
  special: [
    { id: 'lift-balcony', badge: '🛗 Лифт + балкон', label: 'Лифт и балкон', en: 'a lift and a sunny balcony', ru: 'лифт и солнечный балкон' },
    { id: 'balcony', badge: '☀️ Балкон', label: 'Балкон', en: 'a big balcony', ru: 'большой балкон' },
    { id: 'garden-garage', badge: '🌳 Сад + гараж', label: 'Сад и гараж', en: 'a big garden and a garage', ru: 'большой сад и гараж' },
    { id: 'attic-laundry', badge: '🧺 Чердак + прачечная', label: 'Чердак и прачечная', en: 'an attic and a laundry room', ru: 'чердак и прачечная' }
  ],
  fav: [
    { id: 'bedroom', badge: '❤️ Спальня', label: 'Моя спальня (my bedroom)', en: 'my bedroom', ru: 'моя спальня' },
    { id: 'living-room', badge: '❤️ Гостиная', label: 'Гостиная (the living room)', en: 'the living room', ru: 'гостиная' },
    { id: 'kitchen', badge: '❤️ Кухня', label: 'Кухня (the kitchen)', en: 'the kitchen', ru: 'кухня' },
    { id: 'playroom', badge: '❤️ Игровая', label: 'Игровая (the playroom)', en: 'the playroom', ru: 'игровая комната' },
    { id: 'study', badge: '❤️ Кабинет', label: 'Кабинет (the study)', en: 'the study', ru: 'кабинет' }
  ]
};

function atHomeBuildStoryText(draft) {
  const kind = AT_HOME_BUILDER_SLOTS.kind.find(x => x.id === draft.kind) || AT_HOME_BUILDER_SLOTS.kind[0];
  const floor = AT_HOME_BUILDER_SLOTS.floor.find(x => x.id === draft.floor) || AT_HOME_BUILDER_SLOTS.floor[3];
  const hFl = AT_HOME_BUILDER_SLOTS.houseFloors.find(x => x.id === draft.houseFloors) || AT_HOME_BUILDER_SLOTS.houseFloors[0];
  const rooms = AT_HOME_BUILDER_SLOTS.rooms.find(x => x.id === draft.rooms) || AT_HOME_BUILDER_SLOTS.rooms[1];
  const special = AT_HOME_BUILDER_SLOTS.special.find(x => x.id === draft.special) || AT_HOME_BUILDER_SLOTS.special[0];
  const fav = AT_HOME_BUILDER_SLOTS.fav.find(x => x.id === draft.fav) || AT_HOME_BUILDER_SLOTS.fav[0];

  const s1En = kind.id === 'flat'
    ? `I live in ${kind.en}. It is on the ${floor.en} floor.`
    : `I live in ${kind.en}. It has got ${hFl.en}.`;
  const s1Ru = kind.id === 'flat'
    ? `Я живу ${kind.ru}. Она на ${floor.ru} этаже.`
    : `Я живу ${kind.ru}. В нём ${hFl.ru}.`;

  return {
    badges: [kind.badge, kind.id === 'flat' ? floor.badge : hFl.badge, rooms.badge, special.badge, fav.badge],
    en: [s1En, `There are ${rooms.en}.`, `We have got ${special.en}.`, `My favourite room is ${fav.en}.`].join(' '),
    ru: [s1Ru, `Там ${rooms.ru}.`, `У нас есть ${special.ru}.`, `Моя любимая комната — ${fav.ru}.`].join(' ')
  };
}

// ====== CHAPTER LEVELS REGISTRATION ======
const AT_HOME_LEVELS = [
  {
    id: '3a-words', ic: 'gift', c: '#b84b2c', cd: '#84331d',
    name: 'Слова урока', sub: 'Открой комнаты и соедини пары',
    skipIntro: true,
    make: atHomeWordsPath
  },
  {
    id: '3a-rooms', ic: 'ear', c: '#1b5e63', cd: '#114145',
    name: 'Вспомни комнаты', sub: 'Собери из кусочков, слух и письмо',
    introArt: 'r05-living-room',
    introLead: 'Собирай названия комнат из слогов, ищи их на слух и напиши два коротких слова по памяти!',
    introRules: [
      { title: '6 главных комнат (A–F)', text: 'dining room, bedroom, hall, kitchen, living room, bathroom', clip: 'r04-word' },
      { title: '5 секретных комнат', text: 'garage, study, playroom, laundry room, attic', clip: 'r11-word' }
    ],
    make: atHomeRoomsQuestions
  },
  {
    id: '3a-ordinals', ic: 'tiles', c: '#c47b1a', cd: '#8e570e',
    name: 'Этажи 1st–20th', sub: 'Пульт лифта и 5 ловушек',
    introArt: 'ordinals-medals',
    introLead: 'Нажимай кнопки лифта на слух, лови правильные таблички и напиши два хитрых слова без ошибок!',
    introOrdinals: true,
    make: atHomeOrdinalQuestions
  },
  {
    id: '3a-floors', ic: 'pair', c: '#2e6ea6', cd: '#1d4c77',
    name: 'На каком этаже?', sub: 'He’s / She’s / They’re + am/is/are',
    introArt: 'fl-3-ann',
    introLead: 'Один жилец → is / He’s / She’s. Двое жильцов → are / They’re. В ответе Yes форму не сокращаем!',
    introRules: [
      { title: 'Which floor is Ann on? — She’s on the third floor.', text: '1 человек → is · He’s / She’s', clip: 's05-f3-a' },
      { title: 'Which floor are Lucy & Peter on? — They’re on the first floor.', text: '2 человека → are · They’re', clip: 's05-f1-a' },
      { title: 'Are you ready? — Yes, I am!', text: 'Полная форма после Yes (никогда «Yes, I’m!»)', clip: 's02-1' }
    ],
    make: atHomeFloorsQuestions
  },
  {
    id: '3a-tower', ic: 'sound', c: '#7a4999', cd: '#54306b',
    name: 'Дом-башня Live High Up!', sub: 'Детектив башни + пары слов',
    introArt: 's06-tower-predict',
    introLead: 'Слушай историю про 6-этажную башню в Англии, ставь штампы True / False и соедини новые слова!',
    introRules: [
      { title: 'Детектив башни (с. 47, упр. 4a)', text: 'Слушай отрывки и проверяй 4 факта. После ответа можно открыть текст.', clip: 'tower-q1' },
      { title: 'Пары новых слов (упр. 4b)', text: 'architect, unusual, water tower, reception room, steps, lift, keep fit', clip: 's09-bw1' }
    ],
    make: atHomeTowerQuestions
  },
  {
    id: AT_HOME_STORY_ID, ic: 'pen', c: '#2d7a4f', cd: '#1e5838',
    name: 'Мой дом', sub: 'Собери рассказ к упр. 8 в тетрадь',
    skipIntro: true,
    make: () => []
  }
].map(u => ({ ...u, ch: AT_HOME_CHAPTER, reportPrefix: '08.12 · ' }));

UNITS.push(...AT_HOME_LEVELS);
CHS.unshift(AT_HOME_CARD);

function atHomeChapterHeader() {
  return `<h1 class="ah-path-title" lang="en">${AT_HOME_TITLE}</h1>
    <div class="ah-path-art">${atHomePhoto('hero-tower-cat', 'Уютный дом-башня с котом.')}</div>
    <p class="ah-path-lead">Module 3a · с. 46–47. Открывай комнаты, соединяй пары, запускай лифт этажей, расследуй тайны башни и собери рассказ о доме!</p>`;
}

function atHomeIntro(index) {
  const u = UNITS[index];
  if (u.skipIntro) return lesson(index);
  const ordChips = u.introOrdinals ? `
    <div class="ah-ord-grid">
      ${[0, 1, 2, 4, 7, 8, 11, 19].map(idx => {
        const o = AT_HOME_ORDINALS[idx];
        return `<button type="button" class="ah-ord-chip ${o.trap ? 'trap' : ''}" data-ah-audio="${o.clip}">
          <span>${o.tag}</span><b lang="en">${o.word}</b></button>`;
      }).join('')}
    </div>` : '';
  const rulesHtml = (u.introRules || []).map(r => `
    <div class="ah-rule-card">
      <div><b lang="en">${esc(r.title)}</b><small>${esc(r.text)}</small></div>
      ${r.clip ? `<button type="button" class="ah-chip-audio" data-ah-audio="${r.clip}" aria-label="Слушать">${IC.sound}</button>` : ''}
    </div>`).join('');

  app.innerHTML = `<div class="wrap">
    <div class="lbar"><button class="iconbtn" id="x" aria-label="Назад на карту">${IC.close}</button></div>
    <main class="intro ah-intro">
      <div class="ah-intro-art">${atHomePhoto(u.introArt || 'hero-tower-cat', u.name)}</div>
      <h1>${esc(u.name)}</h1>
      <p class="lead">${esc(u.introLead)}</p>
      ${ordChips}
      ${rulesHtml ? `<div class="ah-intro-cards">${rulesHtml}</div>` : ''}
    </main>
  </div>
  <div class="bottom"><div class="wrap"><button class="btn" id="go" style="background:${u.c};box-shadow:0 4px 0 ${u.cd}">Играть!</button></div></div>`;

  document.getElementById('x').onclick = home;
  document.getElementById('go').onclick = () => { sTap(); lesson(index); };
  app.querySelectorAll('[data-ah-audio]').forEach(btn => {
    btn.onclick = () => speak(atHomeAudioSrc(btn.dataset.ahAudio), btn);
  });
  window.scrollTo(0, 0);
}

// ====== CUSTOM INTERACTIVE ENGINE DISPATCHER ======
function renderAtHomeCustom(q) {
  if (q.atHomeCustom === 'door') return renderAtHomeDoor(q);
  if (q.atHomeCustom === 'pairs') return renderAtHomePairs(q);
  if (q.atHomeCustom === 'chunks') return renderAtHomeChunks(q);
  if (q.atHomeCustom === 'elevator') return renderAtHomeElevator(q);
  if (q.atHomeCustom === 'tower-tf') return renderAtHomeTowerDetective(q);
}

function atHomeShellTop(pct, hasBad = true) {
  return `<div class="lbar">
    <button class="iconbtn" id="x" aria-label="Выйти">${IC.close}</button>
    <div class="prog" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(pct, 3)}%"></i></div>
  </div>
  <div class="combo"><span class="${L.combo >= 3 ? 'fire' : ''}">${L.combo >= 3 ? `${L.combo} подряд — огонь!` : ''}</span></div>
  ${TEST ? `<div class="testbar"><button id="tOk">✓ Верно</button>${hasBad ? '<button id="tBad">✗ Ошибка</button>' : ''}<button id="tWin">⏭ Весь уровень</button></div>` : ''}`;
}

function atHomeShowSheet({ good, rightLabel, why, audio, transcriptAfter, onNext }) {
  const sh = document.getElementById('sh');
  const praise = pick(['Отлично!', 'Верно!', 'Супер!', 'Точно!', 'Так держать!']);
  const trHtml = transcriptAfter
    ? `<details class="ah-transcript"><summary>Показать отрывок из текста</summary><p lang="en">${esc(transcriptAfter.en)}</p><p class="ah-tr-ru">${esc(transcriptAfter.ru)}</p></details>`
    : '';
  sh.className = 'sheet ' + (good ? 'ok' : 'bad');
  sh.innerHTML = `<div class="wrap"><div class="row"><div style="flex:1">
    <h3>${good ? IC.check + praise : IC.cross + 'Почти!'}</h3>
    ${good ? '' : '<p class="joke">Это задание вернётся в конце.</p>'}
    <p class="why">${good ? why : `Правильно: <b>${esc(rightLabel)}</b>.<br>${why}`}</p>
    ${trHtml}
    ${audio ? `<button class="again" id="ag2">${IC.waveic} послушать ещё раз</button>` : ''}
  </div></div><button class="btn" id="nx">Дальше</button></div>`;
  const bt = document.getElementById('bt');
  if (bt) bt.style.visibility = 'hidden';
  requestAnimationFrame(() => sh.classList.add('show'));
  const p = app.querySelector('.prog i');
  if (p) p.style.width = Math.max(Math.round(L.ok / Math.max(L.total, 1) * 100), 3) + '%';
  const a2 = document.getElementById('ag2');
  if (a2) a2.onclick = () => speak(audio, a2);
  document.getElementById('nx').onclick = () => { L.locked = false; onNext(); };
  document.getElementById('nx').focus({ preventScroll: true });
}

// 1. Clean Micro-Batch Word Card (shows full room + English + IPA + Russian immediately, no extra click!)
function renderAtHomeDoor(q) {
  const card = q.atHomeCard;
  const isLastInBatch = q.cardIdx === q.cardCount;

  app.innerHTML = `<main class="wrap ah-study">
    <button class="chback" id="ah-study-back">← К уровням</button>
    <div class="ah-batch-pill">Раунд ${q.batchNum} из ${q.batchTotal} · Комната ${q.cardIdx} из ${q.cardCount}</div>
    <div class="ah-study-card">
      <figure class="ah-study-picture">${atHomePhoto(card.img, card.ru)}</figure>
      <div class="ah-reveal-box">
        <h1 lang="en">${esc(card.en)}</h1>
        <p class="ah-ipa">${esc(card.ipa)}</p>
        <p class="ah-ru">${esc(card.ru)}</p>
        <button type="button" class="btn ah-audio-btn" id="ah-play">${IC.sound} Послушать</button>
      </div>
    </div>
    <button type="button" class="btn ah-primary" id="ah-next">${isLastInBatch ? '🎮 Соедини пары!' : 'Дальше →'}</button>
    ${TEST ? '<div class="testbar"><button id="tOk">Следующая</button><button id="tWin">⏭ Весь уровень</button></div>' : ''}
  </main>`;

  const next = () => { L.queue.shift(); ask(); };
  const playBtn = app.querySelector('#ah-play');
  app.querySelector('#ah-study-back').onclick = home;
  playBtn.onclick = () => speak(atHomeAudioSrc(card.clip), playBtn);
  app.querySelector('#ah-next').onclick = next;
  if (TEST) {
    app.querySelector('#tOk').onclick = next;
    app.querySelector('#tWin').onclick = () => { L.queue = []; L.ok = Math.max(L.ok, L.total); finish(); };
  }
  if (audioOk) setTimeout(() => { if (L.q === q && playBtn.isConnected) speak(atHomeAudioSrc(card.clip), playBtn); }, 180);
  window.scrollTo(0, 0);
}

// 2. Duolingo-Style Match Pairs Board (Full square room + Russian on left ↔ English word on right!)
function renderAtHomePairs(q) {
  L.locked = false;
  const pct = Math.round(L.ok / Math.max(L.total, 1) * 100);
  const leftOrder = shuf([...q.items]);
  let rightOrder = shuf([...q.items]);
  if (rightOrder.length > 1 && rightOrder.every((it, i) => it.id === leftOrder[i].id)) {
    rightOrder.push(rightOrder.shift());
  }
  const matched = new Set();
  let selLeft = null;
  let selRight = null;
  let badPair = null;

  function draw() {
    app.innerHTML = `<div class="wrap">
      ${atHomeShellTop(pct, true)}
      <div class="qbody" id="qb">
        ${q.book ? `<div><span class="tag">из учебника · ${esc(q.book)}</span></div>` : ''}
        <p class="ah-game-title">${esc(q.prompt)}</p>
        <p class="ah-game-sub">${esc(q.sub)}</p>
        <div class="ah-pairs-board">
          <div class="ah-pairs-col" role="group" aria-label="Комнаты">
            ${leftOrder.map(it => {
              const cls = matched.has(it.id) ? 'good' : badPair?.l === it.id ? 'bad' : selLeft === it.id ? 'sel' : '';
              return `<button type="button" class="ah-pair-tile ${cls}" data-pl="${it.id}">
                ${atHomePhoto(it.img, it.ru)}
                ${q.showClue ? `<span class="ah-pair-clue">${esc(it.ru)}</span>` : ''}
              </button>`;
            }).join('')}
          </div>
          <div class="ah-pairs-col" role="group" aria-label="Английские слова">
            ${rightOrder.map(it => {
              const cls = matched.has(it.id) ? 'good' : badPair?.r === it.id ? 'bad' : selRight === it.id ? 'sel' : '';
              return `<button type="button" class="ah-pair-tile ${cls}" data-pr="${it.id}" lang="en">${esc(it.en)}</button>`;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
    <div class="sheet" id="sh"></div>`;

    document.getElementById('x').onclick = () => yesNo('Выйти из уровня?', 'Выйти', home);

    function tryPair() {
      if (!selLeft || !selRight) return;
      if (selLeft === selRight) {
        const hit = q.items.find(x => x.id === selLeft);
        matched.add(selLeft);
        selLeft = null;
        selRight = null;
        badPair = null;
        L.combo++;
        L.best = Math.max(L.best, L.combo);
        if (hit?.clip) speak(atHomeAudioSrc(hit.clip));
        else if (L.combo >= 3) sCombo(L.combo);
        else sGood();
        draw();
        if (matched.size === q.items.length) {
          L.locked = true;
          L.queue.shift();
          L.ok++;
          atHomeShowSheet({ good: true, why: q.why, onNext: ask });
        }
      } else {
        L.mist++;
        L.combo = 0;
        if (!L.seen.has(q)) { L.seen.add(q); if (q.qid) L.wrong.push(q.qid); }
        badPair = { l: selLeft, r: selRight };
        selLeft = null;
        selRight = null;
        sBad();
        draw();
        setTimeout(() => {
          if (badPair) { badPair = null; if (document.querySelector('.ah-pairs-board')) draw(); }
        }, 420);
      }
    }

    app.querySelectorAll('[data-pl]').forEach(btn => {
      btn.onclick = () => {
        if (L.locked) return;
        const id = btn.dataset.pl;
        if (matched.has(id)) return;
        sTap();
        selLeft = selLeft === id ? null : id;
        badPair = null;
        if (selLeft && selRight) tryPair();
        else draw();
      };
    });

    app.querySelectorAll('[data-pr]').forEach(btn => {
      btn.onclick = () => {
        if (L.locked) return;
        const id = btn.dataset.pr;
        if (matched.has(id)) return;
        sTap();
        const item = q.items.find(x => x.id === id);
        if (item?.clip && !selLeft) speak(atHomeAudioSrc(item.clip));
        selRight = selRight === id ? null : id;
        badPair = null;
        if (selLeft && selRight) tryPair();
        else draw();
      };
    });

    if (TEST) {
      document.getElementById('tOk').onclick = () => {
        if (L.locked) return;
        q.items.forEach(it => matched.add(it.id));
        L.locked = true;
        L.queue.shift();
        L.ok++;
        sGood();
        draw();
        atHomeShowSheet({ good: true, why: q.why, onNext: ask });
      };
      document.getElementById('tBad').onclick = () => {
        if (L.locked) return;
        const rem = q.items.filter(it => !matched.has(it.id));
        if (rem.length >= 2) { selLeft = rem[0].id; selRight = rem[1].id; tryPair(); }
      };
      document.getElementById('tWin').onclick = () => {
        L.queue = [];
        L.ok = Math.max(L.ok, L.total);
        finish();
      };
    }
  }
  draw();
  window.scrollTo(0, 0);
}

// 3. Drops-Style Syllable / Chunk Snapper (Level 2)
function renderAtHomeChunks(q) {
  L.locked = false;
  L.hintShown = false;
  const pct = Math.round(L.ok / Math.max(L.total, 1) * 100);
  const picked = [];

  function draw() {
    const slots = q.parts.map((_, idx) => {
      if (idx < picked.length) {
        const bankIdx = picked[idx];
        return `<button type="button" class="ah-chunk-pill picked" data-cr="${idx}" lang="en">${esc(q.bank[bankIdx])}</button>`;
      }
      return `<span class="ah-chunk-blank" aria-hidden="true">___</span>`;
    }).join('');

    app.innerHTML = `<div class="wrap">
      ${atHomeShellTop(pct, true)}
      <div class="qbody" id="qb">
        ${q.book ? `<div><span class="tag">из учебника · ${esc(q.book)}</span></div>` : ''}
        <p class="prompt">${esc(q.prompt)}</p>
        <div class="ah-question-art">${atHomePhoto(q.img, 'Комната в доме')}</div>
        <div class="ah-chunk-slots" aria-label="Собранное слово">${slots}</div>
        <div class="ah-chunk-bank">${q.bank.map((chunk, idx) =>
          `<button type="button" class="ah-chunk-pill ${picked.includes(idx) ? 'used' : ''}" data-cb="${idx}" lang="en">${esc(chunk)}</button>`
        ).join('')}</div>
        <button class="hintbtn" id="hb">${IC.bulb}Подсказка</button>
        <div id="hint"></div>
      </div>
    </div>
    <div class="bottom" id="bt"><div class="wrap"><button class="btn" id="chk" ${picked.length < q.parts.length ? 'disabled' : ''}>Проверить</button></div></div>
    <div class="sheet" id="sh"></div>`;

    document.getElementById('x').onclick = () => yesNo('Выйти из уровня?', 'Выйти', home);
    document.getElementById('hb').onclick = () => {
      if (L.hintShown) return;
      L.hintShown = true;
      sTap();
      document.getElementById('hint').innerHTML = `<div class="hint pop">${pic('think')}<span>${esc(q.hint)}</span></div>`;
    };

    app.querySelectorAll('[data-cb]').forEach(btn => {
      btn.onclick = () => {
        if (L.locked || picked.length >= q.parts.length) return;
        sTap();
        picked.push(Number(btn.dataset.cb));
        draw();
      };
    });
    app.querySelectorAll('[data-cr]').forEach(btn => {
      btn.onclick = () => {
        if (L.locked) return;
        sTap();
        picked.splice(Number(btn.dataset.cr), 1);
        draw();
      };
    });

    function submit(forceRight) {
      if (L.locked) return;
      L.locked = true;
      const word = picked.map(i => q.bank[i]).join('');
      const good = forceRight !== undefined ? forceRight : norm(word) === norm(q.accept[0]);
      L.queue.shift();
      if (!L.seen.has(q)) { L.seen.add(q); if (!good && q.qid) L.wrong.push(q.qid); }
      if (good) {
        L.ok++; L.combo++; L.bad = 0; L.best = Math.max(L.best, L.combo);
        if (L.combo >= 3) sCombo(L.combo); else sGood();
        if (q.audio) speak(q.audio);
      } else {
        L.mist++; L.combo = 0; L.bad++; sBad();
        L.queue.push(q);
        document.getElementById('qb').classList.add('shake');
      }
      atHomeShowSheet({ good, rightLabel: q.accept[0], why: q.why, audio: q.audio, onNext: ask });
    }

    document.getElementById('chk').onclick = () => submit();
    if (TEST) {
      document.getElementById('tOk').onclick = () => submit(true);
      document.getElementById('tBad').onclick = () => submit(false);
      document.getElementById('tWin').onclick = () => { L.queue = [q]; L.total = L.ok + 1; submit(true); };
    }
  }
  draw();
  window.scrollTo(0, 0);
}

// 4. Interactive Elevator Keypad (Level 3 — Ordinals 1st–20th!)
function renderAtHomeElevator(q) {
  L.locked = false;
  L.hintShown = false;
  const pct = Math.round(L.ok / Math.max(L.total, 1) * 100);
  let chosen = null;

  function draw() {
    app.innerHTML = `<div class="wrap">
      ${atHomeShellTop(pct, true)}
      <div class="qbody" id="qb">
        ${q.book ? `<div><span class="tag">из учебника · ${esc(q.book)}</span></div>` : ''}
        <div class="listen">
          <button class="play" id="pl" aria-label="Слушать этаж">${IC.playic}</button>
          <button class="again" id="ag">${IC.waveic} послушать этаж ещё раз</button>
        </div>
        <p class="prompt">${esc(q.prompt)}</p>
        <div class="ah-elevator-box">
          <div class="ah-elev-display">
            <div class="ah-elev-led" id="ah-led">${chosen ? '▲ ' + esc(chosen) : '▲ --'}</div>
            <div class="ah-elev-sub">${chosen ? 'Этаж выбран' : 'Нажми кнопку этажа'}</div>
          </div>
          <div class="ah-elev-grid" role="group" aria-label="Кнопки лифта">
            ${q.buttons.map(tag => `<button type="button" class="ah-elev-btn ${chosen === tag ? 'sel' : ''}" data-el="${tag}">${esc(tag)}</button>`).join('')}
          </div>
        </div>
        <button class="hintbtn" id="hb">${IC.bulb}Подсказка</button>
        <div id="hint"></div>
      </div>
    </div>
    <div class="bottom" id="bt"><div class="wrap"><button class="btn" id="chk" ${chosen ? '' : 'disabled'}>Поехали!</button></div></div>
    <div class="sheet" id="sh"></div>`;

    document.getElementById('x').onclick = () => yesNo('Выйти из уровня?', 'Выйти', home);
    const playEl = document.getElementById('pl');
    const playAudio = () => { sTap(); speak(q.audio, playEl); };
    playEl.onclick = playAudio;
    document.getElementById('ag').onclick = playAudio;

    document.getElementById('hb').onclick = () => {
      if (L.hintShown) return;
      L.hintShown = true;
      sTap();
      document.getElementById('hint').innerHTML = `<div class="hint pop">${pic('think')}<span>${esc(q.hint)}</span></div>`;
    };

    app.querySelectorAll('[data-el]').forEach(btn => {
      btn.onclick = () => {
        if (L.locked) return;
        sTap();
        chosen = btn.dataset.el;
        draw();
      };
    });

    function submit(forceRight) {
      if (L.locked) return;
      L.locked = true;
      if (player) player.pause();
      const good = forceRight !== undefined ? forceRight : chosen === q.targetTag;
      L.queue.shift();
      if (!L.seen.has(q)) { L.seen.add(q); if (!good && q.qid) L.wrong.push(q.qid); }
      if (good) {
        L.ok++; L.combo++; L.bad = 0; L.best = Math.max(L.best, L.combo);
        if (L.combo >= 3) sCombo(L.combo); else sGood();
        const led = document.getElementById('ah-led');
        if (led) led.textContent = `✓ ${q.targetTag} · ${q.targetWord}`;
      } else {
        L.mist++; L.combo = 0; L.bad++; sBad();
        L.queue.push(q);
        document.getElementById('qb').classList.add('shake');
      }
      atHomeShowSheet({
        good,
        rightLabel: `${q.targetTag} (${q.targetWord})`,
        why: q.why,
        audio: q.audio,
        onNext: ask
      });
    }

    document.getElementById('chk').onclick = () => submit();
    if (TEST) {
      document.getElementById('tOk').onclick = () => { chosen = q.targetTag; submit(true); };
      document.getElementById('tBad').onclick = () => { chosen = q.buttons.find(b => b !== q.targetTag); submit(false); };
      document.getElementById('tWin').onclick = () => { L.queue = [q]; L.total = L.ok + 1; submit(true); };
    }
  }
  draw();
  if (audioOk) setTimeout(() => { if (L.q === q && !L.locked) speak(q.audio, document.getElementById('pl')); }, 320);
  window.scrollTo(0, 0);
}

// 5. Interactive 6-Floor Tower Detective Stamps (Level 5 — Live High Up!)
function renderAtHomeTowerDetective(q) {
  L.locked = false;
  L.hintShown = false;
  const pct = Math.round(L.ok / Math.max(L.total, 1) * 100);
  let picked = null;

  function draw() {
    const strip = AT_HOME_TOWER_ZONES.map((label, z) => {
      const cls = z === q.zone ? 'active' : z < q.zone ? 'solved' : '';
      return `<div class="ah-tower-cell ${cls}">${esc(label)}</div>`;
    }).join('');

    app.innerHTML = `<div class="wrap">
      ${atHomeShellTop(pct, true)}
      <div class="qbody" id="qb">
        ${q.book ? `<div><span class="tag">из учебника · ${esc(q.book)}</span></div>` : ''}
        <div class="ah-tower-strip" aria-label="Карта 6-этажной башни">${strip}</div>
        <div class="listen">
          <button class="play" id="pl" aria-label="Слушать отрывок">${IC.playic}</button>
          <button class="again" id="ag">${IC.waveic} послушать отрывок</button>
        </div>
        <p class="prompt" lang="en">${esc(q.prompt)}</p>
        <div class="ah-question-art">${atHomePhoto(q.img, 'Дом-башня Live High Up')}</div>
        <div class="ah-stamp-row" role="group" aria-label="Выбери True или False">
          <button type="button" class="ah-stamp t ${picked === 'True' ? 'sel' : ''}" data-st="True">✅ TRUE<small>Верно</small></button>
          <button type="button" class="ah-stamp f ${picked === 'False' ? 'sel' : ''}" data-st="False">❌ FALSE<small>Неверно</small></button>
        </div>
        <button class="hintbtn" id="hb">${IC.bulb}Подсказка</button>
        <div id="hint"></div>
      </div>
    </div>
    <div class="bottom" id="bt"><div class="wrap"><button class="btn" id="chk" ${picked ? '' : 'disabled'}>Поставить штамп</button></div></div>
    <div class="sheet" id="sh"></div>`;

    document.getElementById('x').onclick = () => yesNo('Выйти из уровня?', 'Выйти', home);
    const playEl = document.getElementById('pl');
    const playAudio = () => { sTap(); speak(q.audio, playEl); };
    playEl.onclick = playAudio;
    document.getElementById('ag').onclick = playAudio;

    document.getElementById('hb').onclick = () => {
      if (L.hintShown) return;
      L.hintShown = true;
      sTap();
      document.getElementById('hint').innerHTML = `<div class="hint pop">${pic('think')}<span>${esc(q.hint)}</span></div>`;
    };

    app.querySelectorAll('[data-st]').forEach(btn => {
      btn.onclick = () => {
        if (L.locked) return;
        sTap();
        picked = btn.dataset.st;
        draw();
      };
    });

    function submit(forceRight) {
      if (L.locked) return;
      L.locked = true;
      if (player) player.pause();
      const good = forceRight !== undefined ? forceRight : picked === q.answer;
      L.queue.shift();
      if (!L.seen.has(q)) { L.seen.add(q); if (!good && q.qid) L.wrong.push(q.qid); }
      if (good) {
        L.ok++; L.combo++; L.bad = 0; L.best = Math.max(L.best, L.combo);
        if (L.combo >= 3) sCombo(L.combo); else sGood();
      } else {
        L.mist++; L.combo = 0; L.bad++; sBad();
        L.queue.push(q);
        document.getElementById('qb').classList.add('shake');
      }
      atHomeShowSheet({
        good,
        rightLabel: q.answer === 'True' ? 'True (Верно)' : 'False (Неверно)',
        why: q.why,
        audio: q.audio,
        transcriptAfter: q.transcriptAfter,
        onNext: ask
      });
    }

    document.getElementById('chk').onclick = () => submit();
    if (TEST) {
      document.getElementById('tOk').onclick = () => { picked = q.answer; submit(true); };
      document.getElementById('tBad').onclick = () => { picked = q.answer === 'True' ? 'False' : 'True'; submit(false); };
      document.getElementById('tWin').onclick = () => { L.queue = [q]; L.total = L.ok + 1; submit(true); };
    }
  }
  draw();
  window.scrollTo(0, 0);
}

// ====== LEVEL 6: My Home Story Studio ======
function atHomeProgress() {
  return save.pupil && save.atHomePractice?.[save.pupil.id];
}

function markAtHomeActive(active) {
  try {
    if (active) sessionStorage.setItem(AT_HOME_ACTIVE, '1');
    else sessionStorage.removeItem(AT_HOME_ACTIVE);
  } catch {}
}

function resumeAtHome() {
  try {
    const progress = atHomeProgress();
    if (progress && sessionStorage.getItem(AT_HOME_ACTIVE) === '1') {
      if (!progress.run?.stage) {
        progress.run = newAtHomeRun(progress.draft);
        store();
      }
      CH = AT_HOME_CHAPTER;
      return true;
    }
  } catch {}
  return false;
}

function shuffledIndices(len) {
  const arr = shuf(Array.from({ length: len }, (_, i) => i));
  if (len > 1 && arr.every((v, i) => v === i)) arr.push(arr.shift());
  return arr;
}

function newAtHomeRun(savedDraft) {
  return {
    stage: 'tiles',
    tileStep: 0,
    pool: shuffledIndices(AT_HOME_PART1[0].tokens.length),
    picked: [],
    feedback: '',
    feedbackOk: false,
    started: Date.now(),
    mistakes: 0,
    showRu: false,
    copied: false,
    draft: savedDraft || {
      kind: 'flat',
      floor: 'fourth',
      houseFloors: 'two',
      rooms: 'r5',
      special: 'lift-balcony',
      fav: 'bedroom'
    }
  };
}

function openAtHomeStory({ restart = false } = {}) {
  const open = () => {
    const progress = atHomeProgress() || {};
    save.atHomePractice ||= {};
    const run = restart || !progress.run?.stage ? newAtHomeRun(progress.draft) : progress.run;
    save.atHomePractice[save.pupil.id] = { ...progress, run, draft: run.draft };
    CH = AT_HOME_CHAPTER;
    markAtHomeActive(true);
    store();
    saveSeenLesson(AT_HOME_RELEASE);
    if (syncingLessons) resyncAfterOpen = true;
    renderAtHomeStory();
    syncLessonState();
    window.scrollTo(0, 0);
    app.querySelector('h1')?.focus({ preventScroll: true });
  };
  if (!save.pupil || (!TEST && navigator.onLine && save.lessonSession?.id !== save.pupil.id)) return askName(open);
  open();
}

function updateAtHomeStory(focus = 'h1') {
  const progress = atHomeProgress();
  if (progress?.run) progress.draft = progress.run.draft;
  store();
  renderAtHomeStory();
  (app.querySelector(focus) || app.querySelector('h1'))?.focus({ preventScroll: true });
}

function checkAtHomeTiles(run) {
  const item = AT_HOME_PART1[run.tileStep];
  if (run.picked.length !== item.tokens.length) return;
  const built = run.picked.map(idx => item.tokens[idx]).join(' ');
  const target = item.tokens.join(' ');
  if (norm(built) === norm(target)) {
    sGood();
    if (run.tileStep + 1 < AT_HOME_PART1.length) {
      run.tileStep++;
      run.pool = shuffledIndices(AT_HOME_PART1[run.tileStep].tokens.length);
      run.picked = [];
      run.feedback = 'Отлично! Собери следующее предложение.';
      run.feedbackOk = true;
    } else {
      run.stage = 'build';
      run.feedback = '';
      run.feedbackOk = false;
    }
    updateAtHomeStory();
    window.scrollTo(0, 0);
    return;
  }
  run.mistakes++;
  run.picked = [];
  run.feedback = 'Попробуй другой порядок слов. Начни с подлежащего!';
  run.feedbackOk = false;
  sBad();
  updateAtHomeStory('[data-ah-tile]');
}

function finishAtHomeStory(run) {
  run.stage = 'done';
  run.copied = false;
  const progress = atHomeProgress();
  progress.draft = { ...run.draft };
  const stars = run.mistakes === 0 ? 3 : run.mistakes <= 2 ? 2 : 1;
  if (!progress.completed || stars > progress.completed.stars) {
    progress.completed = { stars, at: Date.now() };
    queueResult({
      pupil: save.pupil,
      level: AT_HOME_STORY_ID,
      levelName: '08.12 · Мой дом',
      stars,
      sec: Math.round((Date.now() - run.started) / 1000),
      mist: run.mistakes,
      wrong: [],
      at: new Date().toISOString()
    });
  }
  sWin();
  confetti();
  updateAtHomeStory();
  window.scrollTo(0, 0);
}

function renderAtHomeTilesStage(run) {
  const item = AT_HOME_PART1[run.tileStep];
  const lineHtml = run.picked.map((idx, pos) =>
    `<button type="button" class="ah-tile" data-ah-remove="${pos}" lang="en">${esc(item.tokens[idx])}</button>`
  ).join('');
  const bankHtml = run.pool.map(idx => {
    const used = run.picked.includes(idx);
    return `<button type="button" class="ah-tile ${used ? 'used' : ''}" data-ah-tile="${idx}" lang="en">${esc(item.tokens[idx])}</button>`;
  }).join('');

  return `<h1>Собери пример рассказа</h1>
    <p class="ah-lead">${esc(item.title)} (${run.tileStep + 1} из ${AT_HOME_PART1.length})</p>
    <div class="ah-panel">
      <p><b>Смысл:</b> ${esc(item.ru)}</p>
      <div class="ah-tile-box ${run.picked.length ? '' : 'empty'}">${lineHtml}</div>
      <div class="ah-tile-bank">${bankHtml}</div>
      <p class="ah-feedback ${run.feedbackOk ? 'ok' : ''}" role="status">${esc(run.feedback || '')}</p>
    </div>
    <button type="button" class="btn ah-primary" id="ah-check-tiles" ${run.picked.length < item.tokens.length ? 'disabled' : ''}>Проверить предложение</button>`;
}

function renderAtHomeBuildStage(run) {
  const d = run.draft;
  const story = atHomeBuildStoryText(d);
  const pillGroup = (slotKey, label, items) => `
    <div class="ah-slot-group">
      <span class="ah-slot-label">${esc(label)}</span>
      <div class="ah-pills">
        ${items.map(it => `<button type="button" class="ah-pill-btn ${d[slotKey] === it.id ? 'on' : ''}" data-ah-slot="${slotKey}" data-ah-val="${it.id}">${esc(it.label)}</button>`).join('')}
      </div>
    </div>`;

  return `<h1>Расскажи о своём доме</h1>
    <p class="ah-lead">Выбери детали о своей квартире или доме. В конце получишь готовый рассказ для тетради (с. 47, упр. 8).</p>
    <button type="button" class="btn ah-audio-btn" id="ah-model-audio">${IC.sound} Послушать образец про квартиру</button>
    <div class="ah-house-badges">${story.badges.map(b => `<span>${esc(b)}</span>`).join('')}</div>
    <div class="ah-panel">
      ${pillGroup('kind', '1. Квартира или дом?', AT_HOME_BUILDER_SLOTS.kind)}
      ${d.kind === 'flat'
        ? pillGroup('floor', 'На каком этаже?', AT_HOME_BUILDER_SLOTS.floor)
        : pillGroup('houseFloors', 'Сколько этажей?', AT_HOME_BUILDER_SLOTS.houseFloors)}
      ${pillGroup('rooms', '2. Какие комнаты есть?', AT_HOME_BUILDER_SLOTS.rooms)}
      ${pillGroup('special', '3. Что особенного?', AT_HOME_BUILDER_SLOTS.special)}
      ${pillGroup('fav', '4. Любимая комната', AT_HOME_BUILDER_SLOTS.fav)}
    </div>
    <div class="ah-story-card">
      <span class="ah-story-tag">Черновик рассказа</span>
      <div class="ah-story-text" lang="en">${esc(story.en)}</div>
    </div>
    <button type="button" class="btn ah-primary" id="ah-finish-story">Готово! Сохранить рассказ</button>`;
}

function renderAtHomeDoneStage(run) {
  const story = atHomeBuildStoryText(run.draft);
  return `<h1>Рассказ готов!</h1>
    <div class="ah-intro-art">${atHomePhoto('s10-my-home', 'Мой дом')}</div>
    <div class="ah-house-badges">${story.badges.map(b => `<span>${esc(b)}</span>`).join('')}</div>
    <div class="ah-story-card">
      <span class="ah-story-tag">Перепиши в тетрадь (с. 47, упр. 8)</span>
      <div class="ah-story-text" lang="en">${esc(story.en)}</div>
      ${run.showRu ? `<div class="ah-story-ru">${esc(story.ru)}</div>` : ''}
      <div class="ah-story-actions">
        <button type="button" class="btn ghost" id="ah-copy">${run.copied ? '✓ Скопировано' : 'Скопировать текст'}</button>
        <button type="button" class="btn ghost" id="ah-toggle-ru">${run.showRu ? 'Скрыть перевод' : 'Показать перевод'}</button>
      </div>
    </div>
    <button type="button" class="btn ah-audio-btn" id="ah-model-audio">${IC.sound} Послушать образец про квартиру</button>
    <button type="button" class="btn ah-primary" id="ah-done-map">К уровням</button>
    <button type="button" class="btn ghost" id="ah-repeat-story">Собрать другой рассказ</button>`;
}

function renderAtHomeStory() {
  const { run, completed } = atHomeProgress();
  const canFail = run.stage === 'tiles';
  const stageLabel = run.stage === 'done' ? 'Пройдено' : run.stage === 'tiles' ? 'Часть 1 из 2' : 'Часть 2 из 2 · Конструктор';

  app.setAttribute('data-at-home', '');
  app.innerHTML = `${topbar(completed ? 1 : 0, 1)}
    <main class="wrap ah-wrap">
      <button class="chback" id="ah-back">← К уровням</button>
      <div class="ah-meta"><b lang="en">${AT_HOME_TITLE} · Мой дом</b><span>${stageLabel}</span></div>
      ${TEST && run.stage !== 'done' ? `<div class="testbar"><button id="tOk">✓ Верно</button><button id="tBad" ${canFail ? '' : 'disabled'}>✗ Ошибка</button><button id="tWin">⏭ Весь уровень</button></div>` : ''}
      <div class="ah-content">${
        run.stage === 'tiles' ? renderAtHomeTilesStage(run)
        : run.stage === 'build' ? renderAtHomeBuildStage(run)
        : renderAtHomeDoneStage(run)
      }</div>
    </main>`;

  app.querySelector('h1').tabIndex = -1;
  topEvents(renderAtHomeStory);

  const on = (id, fn) => { const el = app.querySelector('#' + id); if (el) el.onclick = fn; };
  on('ah-back', home);
  on('ah-done-map', home);
  on('ah-repeat-story', () => {
    const p = atHomeProgress();
    p.run = newAtHomeRun(p.draft);
    updateAtHomeStory();
    window.scrollTo(0, 0);
  });
  on('ah-check-tiles', () => checkAtHomeTiles(run));
  on('ah-finish-story', () => finishAtHomeStory(run));
  on('ah-toggle-ru', () => { run.showRu = !run.showRu; updateAtHomeStory('#ah-toggle-ru'); });
  on('ah-copy', async () => {
    const story = atHomeBuildStoryText(run.draft);
    try { await navigator.clipboard.writeText(story.en); } catch {}
    run.copied = true;
    updateAtHomeStory('#ah-copy');
  });
  on('ah-model-audio', () => speak(atHomeAudioSrc('s10-studio-model'), app.querySelector('#ah-model-audio')));

  app.querySelectorAll('[data-ah-tile]').forEach(btn => {
    btn.onclick = () => {
      sTap();
      const idx = Number(btn.dataset.ahTile);
      if (!run.picked.includes(idx)) {
        run.picked.push(idx);
        run.feedback = '';
        updateAtHomeStory(run.picked.length === AT_HOME_PART1[run.tileStep].tokens.length ? '#ah-check-tiles' : '[data-ah-tile]');
      }
    };
  });
  app.querySelectorAll('[data-ah-remove]').forEach(btn => {
    btn.onclick = () => {
      sTap();
      run.picked.splice(Number(btn.dataset.ahRemove), 1);
      run.feedback = '';
      updateAtHomeStory('[data-ah-tile]');
    };
  });
  app.querySelectorAll('[data-ah-slot]').forEach(btn => {
    btn.onclick = () => {
      sTap();
      run.draft[btn.dataset.ahSlot] = btn.dataset.ahVal;
      updateAtHomeStory(`[data-ah-slot="${btn.dataset.ahSlot}"][data-ah-val="${btn.dataset.ahVal}"]`);
    };
  });

  if (TEST && run.stage !== 'done') {
    on('tOk', () => {
      if (run.stage === 'tiles') {
        const len = AT_HOME_PART1[run.tileStep].tokens.length;
        run.picked = Array.from({ length: len }, (_, i) => i);
        return checkAtHomeTiles(run);
      }
      if (run.stage === 'build') return finishAtHomeStory(run);
    });
    on('tBad', () => {
      if (run.stage === 'tiles') {
        const len = AT_HOME_PART1[run.tileStep].tokens.length;
        run.picked = Array.from({ length: len }, (_, i) => len - 1 - i);
        return checkAtHomeTiles(run);
      }
    });
    on('tWin', () => finishAtHomeStory(run));
  }
}

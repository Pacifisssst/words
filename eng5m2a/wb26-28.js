// ====== Личная миссия Леры · Spotlight 5 Workbook (стр. 26–28) ======
// Видна только по коду Леры (valeri / FWUK) и в режиме учителя (?test).
const WB26_CHAPTER = 'wb26-28';
const WB26_RELEASE = '2026-12-10-wb26';
const WB26_TITLE = 'Моя миссия · РТ с. 26–28';

const WB26_CARD = {
  id: WB26_CHAPTER,
  label: '26–28',
  title: WB26_TITLE,
  sub: 'Личный тренажёр по Spotlight 5 Workbook · 5 шагов с озвучкой и подсказками',
  c: '#0f766e',
  cd: '#0a534d',
  release: WB26_RELEASE,
  onlyFor: ['valeri']
};

const wb26Img = (src, alt = '') => `<img src="${esc(src)}" alt="${esc(alt)}">`;
const wb26Obj = (name, alt = '') => wb26Img('img/w/2b/' + name + '.webp', alt);
const wb26Cat = (name, alt = '') => wb26Img('img/w/cat-' + name + '.webp', alt);
const wb26Audio = clip => 'audio/wb26/' + clip + '.mp3';

function wb26Build(prompt, rightTiles, extra = {}) {
  const tiles = shuf([...rightTiles, ...(extra.extraTiles || [])]);
  const full = rightTiles.join(' ');
  const accept = extra.accept ? [full, ...extra.accept] : [full];
  return {
    type: 'build',
    prompt,
    tiles,
    right: rightTiles,
    accept,
    qid: extra.qid || full,
    book: extra.book,
    why: extra.why,
    hint: extra.hint,
    show: extra.show || '',
    ru: extra.ru || '',
    audio: extra.audio || '',
    audioAfter: extra.audioAfter || '',
    pron: extra.pron || null,
    wb26Makeover: extra.wb26Makeover || null,
    wb26Wave: extra.wb26Wave || null,
    diagnose: extra.diagnose || null
  };
}

function wb26Text(prompt, acceptList, extra = {}) {
  return {
    type: 'text',
    prompt,
    accept: Array.isArray(acceptList) ? acceptList : [acceptList],
    qid: extra.qid || `${prompt} → ${Array.isArray(acceptList) ? acceptList[0] : acceptList}`,
    book: extra.book,
    why: extra.why,
    hint: extra.hint,
    show: extra.show || '',
    ru: extra.ru || '',
    audio: extra.audio || '',
    audioAfter: extra.audioAfter || '',
    pron: extra.pron || null,
    inputNote: extra.inputNote || 'Напиши слово по-английски.',
    diagnose: extra.diagnose || null
  };
}

function wb26Choice(optsObj) {
  return choice({
    ...optsObj,
    trapWhy: optsObj.trapWhy || {}
  });
}

const WB26_HERO_DATA = {
  batman: { name: 'Batman', badge: '1 герой = he', items: { 'super car': 1, cloak: 1, ring: 0, 'magic wand': 0, bow: 0 } },
  frodo: { name: 'Frodo', badge: '1 герой = he', items: { 'super car': 0, cloak: 1, ring: 1, 'magic wand': 0, bow: 0 } },
  harry: { name: 'Harry Potter', badge: '1 герой = he', items: { 'super car': 0, cloak: 1, ring: 0, 'magic wand': 1, bow: 0 } },
  robin: { name: 'Robin Hood', badge: '1 герой = he', items: { 'super car': 0, cloak: 1, ring: 0, 'magic wand': 0, bow: 1 } }
};

const WB26_HERO_ITEMS = [
  ['super car', '🚗 super car'],
  ['cloak', '🧥 cloak'],
  ['ring', '💍 ring'],
  ['magic wand', '🪄 magic wand'],
  ['bow', '🏹 bow']
];

function wb26HeroesTable(highlightCols = []) {
  const focusCols = highlightCols.length ? highlightCols : ['harry'];
  const orderedCols = focusCols.includes('robin') && focusCols.includes('batman')
    ? ['robin', 'batman']
    : focusCols;
  const heroes = orderedCols.map(k => ({ key: k, ...WB26_HERO_DATA[k] })).filter(h => h.name);
  const single = heroes.length === 1;
  const titleText = single ? heroes[0].name : heroes.map(h => h.name).join(' + ');
  const countPill = single ? '1 герой = he' : `${heroes.length} героя = they`;

  const focusRows = WB26_HERO_ITEMS.map(([key, label]) => {
    const anyYes = heroes.some(h => h.items[key]);
    const badges = heroes.map(h => {
      const ok = !!h.items[key];
      const who = single ? (ok ? 'Есть' : 'Нет') : `${h.name.split(' ')[0]}`;
      return `<span class="wb26-hf-mark ${ok ? 'yes' : 'no'}">${ok ? '✓' : '✗'} ${esc(who)}</span>`;
    }).join('');
    return `<div class="wb26-hf-row${anyYes ? ' has-yes' : ''}">
      <span class="wb26-hf-item" lang="en">${esc(label)}</span>
      <div class="wb26-hf-badges">${badges}</div>
    </div>`;
  }).join('');

  const hl = col => (highlightCols.includes(col) ? ' class="hl"' : '');
  const cell = (col, ok) => `<td${hl(col)}><span class="${ok ? 'yes' : 'no'}">${ok ? '✓' : '✗'}</span></td>`;
  const fullTable = `<details class="wb26-heroes-all">
    <summary><span>📋 Показать всю таблицу из РТ (4 героя)</span><span>▼</span></summary>
    <div class="wb26-tbl-wrap">
      <table class="wb26-tbl" aria-label="Таблица героев из РТ стр. 27">
        <thead>
          <tr>
            <th>Предмет</th>
            <th${hl('batman')}>Batman</th>
            <th${hl('frodo')}>Frodo</th>
            <th${hl('harry')}>Harry</th>
            <th${hl('robin')}>Robin</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>super car</td>${cell('batman', 1)}${cell('frodo', 0)}${cell('harry', 0)}${cell('robin', 0)}</tr>
          <tr><td>cloak</td>${cell('batman', 1)}${cell('frodo', 1)}${cell('harry', 1)}${cell('robin', 1)}</tr>
          <tr><td>ring</td>${cell('batman', 0)}${cell('frodo', 1)}${cell('harry', 0)}${cell('robin', 0)}</tr>
          <tr><td>magic wand</td>${cell('batman', 0)}${cell('frodo', 0)}${cell('harry', 1)}${cell('robin', 0)}</tr>
          <tr><td>bow</td>${cell('batman', 0)}${cell('frodo', 0)}${cell('harry', 0)}${cell('robin', 1)}</tr>
        </tbody>
      </table>
    </div>
  </details>`;

  return `<div class="wb26-hero-focus-wrap">
    <div class="wb26-hero-focus-card" aria-label="Карточка героя из РТ стр. 27">
      <div class="wb26-hf-head">
        <span class="wb26-hf-title">🦸 ${esc(titleText)}</span>
        <span class="wb26-hf-pill">${esc(countPill)}</span>
      </div>
      <div class="wb26-hf-rows">${focusRows}</div>
    </div>
    ${fullTable}
  </div>`;
}

function wb26Postcard(htmlText) {
  return `<div class="wb26-card">
    <div class="wb26-card-title">🌏 Открытка · Welcome to Wellington (стр. 26)</div>
    <div lang="en">${htmlText}</div>
  </div>`;
}

function wb26Cue(imgSrc, word, sub, far) {
  return `<div class="wb26-cue-box${far ? ' far' : ''}">
    <img src="${esc(imgSrc)}" alt="${esc(word)}">
    <div class="wb26-cue-meta">
      <div class="wb26-dist-pill">${far ? '🔍 Под лупой · далеко' : '👉 Без лупы · рядом'}</div>
      <div class="wb26-cue-word" lang="en">${esc(word)}</div>
      <div class="wb26-cue-sub">${esc(sub)}</div>
    </div>
  </div>`;
}

function wb26GapHtml(template) {
  let idx = 0;
  const html = esc(template).replace(/(?:\[\d+\]\s*)?___/g, () => {
    const id = idx++;
    return `<span class="wb26-slot" data-slot="${id}">___</span>`;
  });
  return `<div class="wb26-gap-card" lang="en">${html}</div>`;
}

function wb26MakeoverHtml(parts) {
  return `<div class="wb26-makeover">
    <div class="wb26-makeover-label">🔄 Было (один предмет / человек):</div>
    <div class="wb26-tokens" lang="en">${parts.map(([txt, mark]) =>
      `<span class="wb26-tok${mark ? ' hot' : ''}">${esc(txt)}</span>`).join('')}</div>
  </div>`;
}

function wb26BugHtml(items) {
  return `<div class="wb26-bug-card">
    <div class="wb26-bug-label">🐞 Поймай ошибку</div>
    <div class="wb26-bug-list" lang="en">${items.map(line =>
      `<div>${esc(line).replace(/\[([^\]]+)\]/g, '<span class="wb26-bug-word">$1</span>')}</div>`
    ).join('')}</div>
  </div>`;
}

function wb26PronHtml(items) {
  if (!items || !items.length) return '';
  return `<div class="wb26-pron-strip">
    ${items.map(([word, ruSay, src]) => `<button type="button" class="wb26-pron-chip" data-wb-audio="${esc(src)}">
      <span class="wb26-pron-ic">🔊</span>
      <span class="wb26-pron-en" lang="en">${esc(word)}</span>
      <span class="wb26-pron-ru">[${esc(ruSay)}]</span>
    </button>`).join('')}
  </div>`;
}

// ====== Интерактивные 2-шаговые разминки (Try-Before-You-Rule + Worked Example) ======
const WB26_WARMUPS = {
  'wb26-wellington': [
    {
      kind: 'tap-word',
      task: 'Шаг 1 · Найди подсказку! Нажми на название СТРАНЫ, столицей которой является Веллингтон:',
      tokens: ['Welcome', 'to', 'Wellington,', 'the', 'capital', 'city', 'of', 'New Zealand.'],
      acceptTokens: ['New Zealand.'],
      audio: wb26Audio('wellington-text'),
      pron: [
        ['Wellington', 'Ве́ллингтон', wb26Audio('wellington')],
        ['Zealanders', 'Зи́лэндэз', wb26Audio('zealanders')],
        ['souvenirs', 'сувени́рз', wb26Audio('souvenirs')]
      ],
      okText: 'Точно! Веллингтон — столица (capital city) Новой Зеландии (New Zealand). Нажми на слова ниже, чтобы услышать произношение!',
      nudge: 'Ищи два слова после «of» в самом конце предложения.'
    },
    {
      kind: 'fix-cat',
      task: 'Шаг 2 · Почини кота-путаника! Кот прочитал «People from New Zealand are unfriendly» и поставил TRUE. В чём ловушка?',
      catLine: 'В тексте: «New Zealanders are <b>warm and friendly</b>.» · Утверждение: «…are <span class="bad-word">un</span>friendly.»',
      opts: [
        { text: 'Это FALSE — приставка un- значит «НЕдружелюбные»', ok: true },
        { text: 'Кот прав, это TRUE', ok: false }
      ],
      okText: 'Молодец! Приставка un- меняет смысл на противоположный: friendly (дружелюбные) ≠ unfriendly (недружелюбные).',
      nudge: 'Обрати внимание на приставку un- перед словом friendly.'
    }
  ],
  'wb26-havegot': [
    {
      kind: 'tap-word',
      task: 'Шаг 1 · Найди подсказку! Нажми на ГЕРОЕВ в начале фразы, чтобы понять: здесь нужен have got или has got?',
      tokens: ['Robin Hood and Batman', '___', 'got', 'cloaks.'],
      acceptTokens: ['Robin Hood and Batman'],
      audio: wb26Audio('robin-batman'),
      okText: 'Верно! Robin Hood and Batman — их ДВОЕ (they), поэтому берём HAVE got!',
      nudge: 'Нажми на имена героев в начале предложения — их один или двое?'
    },
    {
      kind: 'fix-cat',
      task: 'Шаг 2 · Почини кота-путаника! Про одного Гарри Поттера кот написал «have got». Выбери верное исправление:',
      catLine: 'Кот-путаник: «Harry Potter <span class="bad-word">have got</span> a magic wand.»',
      audio: wb26Audio('harry-cloak'),
      opts: [
        { text: 'Harry Potter has got a magic wand.', ok: true },
        { text: 'Harry Potter is got a magic wand.', ok: false },
        { text: 'Harry Potter have got a magic wand.', ok: false }
      ],
      okText: 'Супер! Гарри один (he) → только has got (а «нет» → hasn’t got).',
      nudge: 'С одним человеком (he/she) всегда ставим has got, а не have или is.'
    }
  ],
  'wb26-plurals-this': [
    {
      kind: 'tap-word',
      task: 'Шаг 1 · Почувствуй расстояние! В упр. 5 картинки под лупой 🔍 находятся ДАЛЕКО. Нажми на подсказку расстояния:',
      tokens: ['🔍 Под лупой', '=', 'далеко:', 'That / Those'],
      acceptTokens: ['🔍 Под лупой', 'далеко:'],
      okText: 'Класс! Под лупой 🔍 = далеко (That для 1, Those для много). Без лупы 👉 = рядом (This для 1, These для много)!',
      nudge: 'Нажми на знак лупы «🔍 Под лупой» или слово «далеко:».'
    },
    {
      kind: 'fix-cat',
      task: 'Шаг 2 · Почини кота-путаника! Кот приделал -s ко всем словам подряд: «two childs and two leafs». Как правильно?',
      catLine: 'Кот-путаник: «two <span class="bad-word">childs</span> and two <span class="bad-word">leafs</span>»',
      audio: wb26Audio('leaves-many'),
      pron: [
        ['children', 'чи́лдрэн', 'audio/2b/child-p.mp3'],
        ['leaves', 'ливз', wb26Audio('leaves-many')]
      ],
      opts: [
        { text: 'two children and two leaves', ok: true },
        { text: 'two childrens and two leafs', ok: false },
        { text: 'two childs and two leaves', ok: false }
      ],
      okText: 'Отлично! child → children (без -s!), а буква f в leaf превращается в -ves → leaves!',
      nudge: 'У children никогда нет -s, а у leaf в конце f меняется на -ves.'
    }
  ],
  'wb26-rewrite': [
    {
      kind: 'tap-word',
      task: 'Шаг 1 · Найди секретную подсказку! Нажми на слова, которые говорят, что машина ДАЛЕКО:',
      tokens: ['This', 'is', 'a', 'new', 'car', 'over there!'],
      acceptTokens: ['over there!'],
      okText: 'В точку! «over there» = вон там (далеко). Значит, вместо This нужно поставить That!',
      nudge: 'Ищи два слова в конце: «вон там».'
    },
    {
      kind: 'fix-cat',
      task: 'Шаг 2 · Почини кота-путаника! Кот написал про Тома и Сьюзан: «are from Canadians». Где спряталась ошибка?',
      catLine: 'Кот-путаник: «Tom and Susan are from <span class="bad-word">Canadians</span>.»',
      audio: '../5m2a/audio/canada-w.mp3',
      pron: [
        ['women', 'уи́мин', 'audio/2b/woman-p.mp3'],
        ['scarves', 'скарвз', wb26Audio('scarves')]
      ],
      opts: [
        { text: 'are from Canada (после from — страна!)', ok: true },
        { text: 'is from Canadians', ok: false },
        { text: 'from Canadian', ok: false }
      ],
      okText: 'Молодец! Запомни правило упр. 8: после from всегда идёт СТРАНА (from Canada), а без from — национальность (are Canadians)!',
      nudge: 'После слова from ставим название страны (Canada), а не людей.'
    }
  ],
  'wb26-boss': [
    {
      kind: 'tap-word',
      task: 'Шаг 1 · Проверь артикль! Нажми на слово после «an», которое объясняет, почему здесь стоит именно AN:',
      tokens: ['I', 'have', 'got', 'an', 'Italian', 'scarf.'],
      acceptTokens: ['Italian'],
      audio: wb26Audio('hundred-italian'),
      okText: 'Верно! Слово Italian начинается с гласной буквы I — поэтому впереди ставим артикль an (и с большой буквы!).',
      nudge: 'Нажми на слово сразу после артикля an.'
    },
    {
      kind: 'fix-cat',
      task: 'Шаг 2 · Почини кота перед Боссом! Кот перевёл «Мне 10 лет. У меня 54 монеты» с двумя ошибками:',
      catLine: 'Кот-путаник: «I <span class="bad-word">have</span> 10 years old. I <span class="bad-word">has got</span> 54 coin.»',
      audio: wb26Audio('dima-story'),
      opts: [
        { text: 'I’m 10 years old. I have got 54 coins.', ok: true },
        { text: 'I have 10 years old. I have got 54 coin.', ok: false },
        { text: 'I’m 10 years old. I has got 54 coins.', ok: false }
      ],
      okText: 'Идеально! Возраст — через I’m (а не I have), с I всегда have got, и 54 coins с -s на конце!',
      nudge: 'Проверь две вещи: возраст = I’m … years old, и 54 монеты = coins во мн. числе.'
    }
  ]
};

// ====== Сворачиваемые шпаргалки прямо внутри вопросов (без спойлеров к тестам на ввод!) ======
const WB26_CHEATS = {
  'wb26-wellington': {
    rules: [
      '<b>5 слов упр. 2a:</b> <b>capital</b> (столица), <b>Zealanders</b> (новозеландцы), <b>camera</b> (фотоаппарат), <b>city</b> (город), <b>souvenirs</b> (сувениры).',
      '<b>Упр. 2b:</b> Washington ≠ Wellington! А приставка <b>un-</b> в <i>unfriendly</i> = «НЕдружелюбные».',
      '<b>Упр. 3:</b> Пиши о Петербурге: <i>Welcome to Saint Petersburg, a beautiful city in Russia.</i>'
    ],
    pron: [
      ['Wellington', 'Ве́ллингтон', wb26Audio('wellington')],
      ['capital', 'кэ́питал', wb26Audio('capital')],
      ['Zealanders', 'Зи́лэндэз', wb26Audio('zealanders')],
      ['souvenirs', 'сувени́рз', wb26Audio('souvenirs')]
    ]
  },
  'wb26-havegot': {
    rules: [
      '<b>1 герой (he / she / Harry / Frodo / friend / teacher):</b> <b>has got</b> / <b>hasn’t got</b>. Вопрос: <b>Has</b> … got?',
      '<b>I, you, we, they и 2 героя (Robin Hood and Batman, parents):</b> <b>have got</b> / <b>haven’t got</b>. Вопрос: <b>Have</b> … got?',
      'В таблице: <b>✓</b> — вещь ЕСТЬ, <b>✗</b> — вещи НЕТ.'
    ],
    pron: [
      ['parents', 'пэ́рэнтс', wb26Audio('have-parents')],
      ['teacher', 'ти́чэ', wb26Audio('has-teacher')]
    ]
  },
  'wb26-plurals-this': {
    rules: [
      '<b>Особые слова (БЕЗ -s!):</b> <i>man → men, tooth → teeth</i> (oo → ee!).',
      '<b>После -o, -sh, -ch, -x:</b> ставим <b>-es</b> (<i>tomatoes, brushes, foxes</i>).',
      '<b>Буква Y в конце:</b> согласная + y → <b>-ies</b> (<i>ladies</i>); гласная + y → просто <b>+s</b> (<i>toys</i>).',
      '<b>Упр. 5 (лупы):</b> 👉 без лупы (рядом): <b>This is</b> (1) / <b>These are</b> (много). 🔍 под лупой (далеко): <b>That is</b> (1) / <b>Those are</b> (много).'
    ],
    pron: [
      ['tomatoes', 'томэ́йтоуз', wb26Audio('tomatoes-es')],
      ['scarves', 'скарвз', wb26Audio('scarves')],
      ['teeth', 'тис', 'audio/2b/tooth-p.mp3']
    ]
  },
  'wb26-rewrite': {
    rules: [
      '<b>Упр. 6 (во мн. ч.):</b> артикль <b>a</b> исчезает! <b>This → These, That → Those, is → are, has → have</b>.',
      '<b>Особые формы:</b> <i>woman → women</i> [уи́мин], <i>man → men, mouse → mice, scarf → scarves, watch → watches</i>.',
      '<b>Упр. 7 (вопросы):</b> страна → <b>Where is … from?</b>; возраст → <b>How old is…?</b>; Yes/No с got → <b>Have/Has … got?</b>',
      '<b>Упр. 8 (ошибки):</b> <i>Peter hasn’t got · children have got · Those are · That … over there · from Canada</i>.'
    ],
    pron: [
      ['women', 'уи́мин', 'audio/2b/woman-p.mp3'],
      ['scarves', 'скарвз', wb26Audio('scarves')],
      ['watches', 'уо́чиз', wb26Audio('helmets-watches')]
    ]
  },
  'wb26-boss': {
    rules: [
      '<b>Упр. 9:</b> артикль <b>a / an</b> ставим <b>ПЕРЕД</b> цветом/словом (<i>a red bicycle</i>). Перед гласной — <b>an</b> (<i>an Italian scarf</i>).',
      '<b>Упр. 10:</b> Перед <b>USA</b> всегда <b>the</b> (<i>in the USA</i>). «Сколько стоит?» = <b>How much is it?</b>',
      '<b>Упр. 11 (Дима):</b> Возраст = <b>I’m 10 years old</b>. 54 монеты = <b>54 coins</b>, 22 страны = <b>22 countries</b> (y → ies).'
    ],
    pron: [
      ['Italian', 'итэ́лиэн', '../5m2a/audio/italian-w.mp3'],
      ['women', 'уи́мин', 'audio/2b/woman-p.mp3'],
      ['New Zealand', 'Нью Зи́лэнд', '../5m2a/audio/newzealand-w.mp3']
    ]
  }
};

// ====== Чек-лист «Готово для листа!» по итогам каждого уровня (точные ответы РТ 26–28) ======
const WB26_PAPER_GUIDE = {
  'wb26-wellington': {
    title: 'Стр. 26 · 2d Writing (Welcome to Wellington)',
    items: [
      { id: 'p26-1', label: 'Упр. 1', text: 'New Zealand' },
      { id: 'p26-2a', label: 'Упр. 2a (слова в пропуски)', text: '1) capital · 2) Zealanders · 3) camera · 4) city · 5) souvenirs' },
      { id: 'p26-2b', label: 'Упр. 2b (T / F)', text: '1) F (Wellington) · 2) F (friendly) · 3) T · 4) T' },
      { id: 'p26-3', label: 'Упр. 3 (4 фразы о нашем городе)', text: 'Welcome to Saint Petersburg, a beautiful city in Russia. People here are warm and friendly, so bring your camera! This city has got great places for shopping and buying souvenirs. Come and visit us soon!' }
    ]
  },
  'wb26-havegot': {
    title: 'Стр. 27 · Упр. 1–3 (Have / Has got)',
    items: [
      { id: 'p27-1', label: 'Упр. 1 (предложения 2–4)', text: '2) Harry Potter has got a cloak and a magic wand, but he hasn’t got a super car, a ring or a bow. · 3) Robin Hood and Batman have got cloaks, but they haven’t got a ring or a magic wand. · 4) Frodo has got a cloak and a ring, but he hasn’t got a super car, a magic wand or a bow.' },
      { id: 'p27-2', label: 'Упр. 2 (о себе и друге)', text: '1) I have got books and a pencil case. · 2) I have got a pen and a ruler. · 3) My friend has got a pen and a notebook.' },
      { id: 'p27-3', label: 'Упр. 3 (Have / Has + ответы)', text: '1) Have (Yes, I have / No, I haven’t) · 2) Have (Yes, they have / No, they haven’t) · 3) Have · 4) Has (No, she hasn’t) · 5) Has' }
    ]
  },
  'wb26-plurals-this': {
    title: 'Стр. 27 · Упр. 4–5 (Мн. число и лупы)',
    items: [
      { id: 'p27-4', label: 'Упр. 4 (1–10)', text: '1. children · 2. tomatoes · 3. brushes · 4. feet · 5. ladies · 6. toys · 7. foxes · 8. leaves · 9. teeth · 10. caps' },
      { id: 'p27-5a', label: 'Упр. 5 (👉 без лупы — рядом)', text: '1. This is a camera. · This is a cap. · This is a guitar. · These are helmets. · These are coins.' },
      { id: 'p27-5b', label: 'Упр. 5 (🔍 под лупой — далеко)', text: 'That is a mug. · That is a doll. · Those are books. · Those are stamps. · Those are trainers.' }
    ]
  },
  'wb26-rewrite': {
    title: 'Стр. 28 · Упр. 6–8 (Переделка, вопросы, ошибки)',
    items: [
      { id: 'p28-6a', label: 'Упр. 6 (2–5)', text: '2) Those women have got pink scarves. · 3) These buses are blue. · 4) Those men are doctors. · 5) My friends are Russian.' },
      { id: 'p28-6b', label: 'Упр. 6 (6–9)', text: '6) Superheroes have got special powers. · 7) We (I) have got toy mice. · 8) They (She) have got digital cameras. · 9) These are helmets and those are watches.' },
      { id: 'p28-7', label: 'Упр. 7 (вопросы 1–4)', text: '1) Where is Jim Carrey from? · 2) Have you got a teddy bear on your bed? · 3) How old is Nancy? · 4) Has Mary got a big collection?' },
      { id: 'p28-8', label: 'Упр. 8 (исправления 1–5)', text: '1) hasn’t got · 2) children have got · 3) Those are · 4) That is · 5) from Canada (или are Canadians)' }
    ]
  },
  'wb26-boss': {
    title: 'Стр. 28 · Translator’s Corner (упр. 9–11)',
    items: [
      { id: 'p28-9', label: 'Упр. 9 (фразы)', text: 'a red bicycle, a new basketball, a blue helmet, a digital camera, American children, speak French, two new bags, three women from Japan, new watches, a hundred stamps, an Italian scarf' },
      { id: 'p28-10a', label: 'Упр. 10 (1–6)', text: '1. I’m from Russia and John is from England. · 2. I have got many friends in the USA and Canada. · 3. Jane has got books, notebooks and a new pencil case in her school bag. · 4. Sveta and Sergey are in Class 6. They can read English. · 5. This is a cat. And that is a dog. · 6. These are footballs and those are basketballs.' },
      { id: 'p28-10b', label: 'Упр. 10 (7–12)', text: '7. Happy birthday, Jim! — Thank you! · 8. Where are you from? — I’m from Russia. · 9. What have you got in your school bag? — Many books and an English key ring. · 10. Who is your best friend? — You are. · 11. What can you do? — Sing. · 12. How much is it? — Two pounds.' },
      { id: 'p28-11', label: 'Упр. 11 (рассказ про Диму)', text: 'My name is Dima Simonov. I’m from Novosibirsk. I’m 10 years old. I have got a coin collection. I have got 54 coins from 22 countries of the world in my collection. My favourite coin is from New Zealand.' }
    ]
  }
};

// ====== Уровень 1: Welcome to Wellington (РТ с. 26 · упр. 1–3) ======
function wb26WellingtonQuestions() {
  return [
    wb26Choice({
      book: 'РТ с. 26 · упр. 1',
      qid: 'wellington-country',
      prompt: 'Which country is Wellington the capital of?',
      ru: 'Столицей какой страны является Веллингтон? Прочитай первую строчку.',
      audio: wb26Audio('wellington-text'),
      pron: [['Wellington', 'Ве́ллингтон', wb26Audio('wellington')]],
      show: wb26Postcard('Welcome to Wellington, the capital city of <mark>New Zealand</mark>. There’s something for everyone here.'),
      opts: ['New Zealand', 'Australia', 'the UK', 'Canada'],
      trapWhy: {
        Australia: 'Австралия рядом с Новой Зеландией на карте, но в первой строчке открытки написано <b>of New Zealand</b>.',
        'the UK': 'Столица Великобритании (the UK) — London, а в тексте про город в <b>New Zealand</b>.',
        Canada: 'Столица Канады — Ottawa, а здесь речь о <b>New Zealand</b>.'
      },
      why: 'В первой строчке прямо написано: «the capital city of <b>New Zealand</b>» (Новая Зеландия).',
      hint: 'Посмотри на выделенное название страны в конце первой строчки.'
    }),
    wb26Choice({
      book: 'РТ с. 26 · упр. 2a (1)',
      qid: 'wellington-gap-1',
      prompt: 'Вставь пропущенное слово (1):',
      audioAfter: wb26Audio('capital'),
      show: wb26Postcard('Welcome to Wellington, the <mark>1) ___</mark> city of New Zealand.'),
      opts: ['capital', 'city', 'camera', 'souvenirs'],
      trapWhy: {
        city: 'Слово <b>city</b> уже стоит сразу после пропуска («___ city»)! Получится масло масляное.',
        camera: '«Фотоаппарат-город» не подходит — нужно слово «столичный / главный».',
        souvenirs: '«Сувениры-город» не подходит по смыслу.'
      },
      why: '<b>The capital city</b> — «столица» (главный город страны).',
      hint: 'После пропуска уже есть слово city — нужно слово «столичный».'
    }),
    wb26Choice({
      book: 'РТ с. 26 · упр. 2a (2)',
      qid: 'wellington-gap-2',
      prompt: 'Вставь пропущенное слово (2):',
      audioAfter: wb26Audio('zealanders'),
      pron: [['Zealanders', 'Зи́лэндэз', wb26Audio('zealanders')]],
      show: wb26Postcard('New <mark>2) ___</mark> are warm and friendly...'),
      opts: ['Zealanders', 'capital', 'souvenirs', 'camera'],
      trapWhy: {
        capital: 'Столица не может быть дружелюбной (friendly) — тут нужны ЛЮДИ с большой буквы.',
        souvenirs: 'Сувениры не бывают warm and friendly — это про жителей страны.',
        camera: 'Фотоаппарат — не человек, а здесь глагол <b>are</b> (много людей).'
      },
      why: '<b>New Zealanders</b> — новозеландцы (жители Новой Зеландии). Перед словом уже стоит New!',
      hint: 'После слова New нужно название жителей страны с большой буквы.'
    }),
    wb26Choice({
      book: 'РТ с. 26 · упр. 2a (3)',
      qid: 'wellington-gap-3',
      prompt: 'Вставь пропущенное слово (3):',
      audioAfter: 'audio/2b/camera.mp3',
      show: wb26Postcard('...Wellington is beautiful, so bring your <mark>3) ___</mark>!'),
      opts: ['camera', 'city', 'capital', 'Zealanders'],
      trapWhy: {
        city: 'Нельзя привезти с собой целый город (bring your city).',
        capital: 'Нельзя привезти с собой столицу в сумке!',
        Zealanders: 'Жители уже живут там — турист везёт с собой вещь, чтобы делать фото.'
      },
      why: 'Город красивый, поэтому возьми с собой <b>camera</b> (фотоаппарат), чтобы фотографировать!',
      hint: 'Что туристы берут с собой, чтобы снимать красивый город?'
    }),
    wb26Choice({
      book: 'РТ с. 26 · упр. 2a (4)',
      qid: 'wellington-gap-4',
      prompt: 'Вставь пропущенное слово (4):',
      show: wb26Postcard('This <mark>4) ___</mark> has got great places for shopping...'),
      opts: ['city', 'souvenirs', 'camera', 'capital'],
      trapWhy: {
        souvenirs: 'После слова <b>This</b> (этот) нужен ОДИН предмет или место, а souvenirs — во множественном числе.',
        camera: 'В фотоаппарате нельзя гулять по магазинам (places for shopping).',
        capital: 'Слово capital без city здесь не ставят — нужен «этот город» (This city).'
      },
      why: '<b>This city</b> — «этот город» (has got great places for shopping).',
      hint: 'После слова This («этот») нужен один объект, в котором есть магазины.'
    }),
    wb26Choice({
      book: 'РТ с. 26 · упр. 2a (5)',
      qid: 'wellington-gap-5',
      prompt: 'Вставь пропущенное слово (5):',
      audioAfter: wb26Audio('souvenirs'),
      pron: [['souvenirs', 'сувени́рз', wb26Audio('souvenirs')]],
      show: wb26Postcard('...great places for shopping and buying <mark>5) ___</mark>.'),
      opts: ['souvenirs', 'capital', 'Zealanders', 'city'],
      trapWhy: {
        capital: 'Нельзя «покупать столицу» (buying capital).',
        Zealanders: 'Людей не покупают в магазине сувениров!',
        city: 'Слово city мы уже поставили в пропуск 4.'
      },
      why: '<b>buying souvenirs</b> — покупать сувениры на память!',
      hint: 'Что туристы обычно покупают в поездках?'
    }),
    wb26Choice({
      book: 'РТ с. 26 · упр. 2b (1)',
      qid: 'wellington-tf-1',
      prompt: 'True (верно) или False (неверно)?',
      show: wb26Postcard('Утверждение: <b>Washington is the capital city of New Zealand.</b>'),
      opts: ['False (Неверно)', 'True (Верно)'],
      trapWhy: {
        'True (Верно)': 'Ловушка похожих слов! <b>Washington</b> (Вашингтон) и <b>Wellington</b> (Веллингтон) оба на W, но в тексте город <b>Wellington</b>!'
      },
      why: 'Столица Новой Зеландии — <b>Wellington</b>, а Washington — столица США. Значит, 1 — <b>F</b>.',
      hint: 'Сравни первые буквы и середину: Wellington и Washington — разные города!'
    }),
    wb26Choice({
      book: 'РТ с. 26 · упр. 2b (2)',
      qid: 'wellington-tf-2',
      prompt: 'True (верно) или False (неверно)?',
      show: wb26Postcard('Утверждение: <b>People from New Zealand are unfriendly.</b>'),
      opts: ['False (Неверно)', 'True (Верно)'],
      trapWhy: {
        'True (Верно)': 'Слово похоже на friendly, но впереди приставка <b>un-</b> (= НЕ)! В тексте написано <i>warm and friendly</i>, а не <i>unfriendly</i>.'
      },
      why: 'Приставка <b>un-</b> означает «НЕ» (unfriendly = недружелюбные). А по тексту они добрые и дружелюбные! Значит, 2 — <b>F</b>.',
      hint: 'Посмотри на приставку un- в начале слова unfriendly.'
    }),
    wb26Choice({
      book: 'РТ с. 26 · упр. 2b (3–4)',
      qid: 'wellington-tf-3-4',
      prompt: 'Проверь предложения 3 и 4 в упр. 2b:',
      show: wb26Postcard('3) <b>Wellington is a beautiful place.</b><br>4) <b>Wellington is a good place to go shopping.</b>'),
      opts: ['True (оба верны)', 'False (оба неверны)', '3 — True, 4 — False'],
      trapWhy: {
        'False (оба неверны)': 'Оба факта есть прямо в открытке: <i>Wellington is beautiful</i> и <i>great places for shopping</i>!',
        '3 — True, 4 — False': 'Про шопинг тоже верно! В открытке есть слова <i>great places for shopping</i>.'
      },
      why: 'Оба утверждения подтверждаются текстом! В упр. 2b: 3 — <b>T</b>, 4 — <b>T</b>.',
      hint: 'В тексте про Веллингтон есть оба слова: beautiful и shopping.'
    }),
    wb26Build(
      'Собери первую фразу для упр. 3 о Санкт-Петербурге:',
      ['Welcome', 'to', 'Saint Petersburg,', 'a', 'beautiful', 'city', 'in', 'Russia.'],
      {
        book: 'РТ с. 26 · упр. 3',
        qid: 'wellington-write-spb',
        ru: 'Добро пожаловать в Санкт-Петербург, красивый город в России.',
        audioAfter: wb26Audio('spb-model'),
        hint: 'Начни с «Welcome to Saint Petersburg, …».',
        why: 'Отлично! На листе упр. 3 допиши по образцу ещё 3 фразы (весь текст покажем в «Готово для листа!» сразу после уровня).',
        diagnose: built => {
          if (built.includes('in Russia') && !built.startsWith('Welcome')) {
            return 'Начни приветствие словами <b>Welcome to Saint Petersburg,</b> — точно как в открытке «Welcome to Wellington»!';
          }
          if (built.includes('city beautiful')) {
            return 'В английском признак стоит ПЕРЕД словом: сначала <b>beautiful</b>, потом <b>city</b>!';
          }
          return '';
        }
      }
    )
  ];
}

// ====== Уровень 2: Герои и Have / Has got (РТ с. 27 · упр. 1–3) ======
function wb26HaveGotQuestions() {
  return [
    wb26Choice({
      book: 'РТ с. 27 · упр. 1 (2a)',
      qid: 'wb27-ex1-harry-verb',
      prompt: 'Выбери глаголы для Гарри Поттера (один герой = he):',
      wb26Gap: 'Harry Potter [1] ___ a cloak and a magic wand, but he [2] ___ a bow.',
      show: wb26HeroesTable(['harry']),
      audioAfter: wb26Audio('harry-cloak'),
      opts: [
        'has got … hasn’t got',
        'have got … haven’t got',
        'has got … haven’t got'
      ],
      trapWhy: {
        'have got … haven’t got': 'Гарри Поттер один (he), а <b>have / haven’t</b> ставится только для I, you, we, they или двоих героев.',
        'has got … haven’t got': 'В начале ты верно выбрала <b>has got</b> для he, значит во второй части для he тоже нужно <b>hasn’t got</b>, а не haven’t!'
      },
      why: 'Гарри один (he) → утверждение <b>has got</b>, отрицание <b>hasn’t got</b>.',
      hint: 'Harry = he (один человек). Что ставим с he?'
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 1 (2b)',
      qid: 'wb27-ex1-harry-items',
      prompt: 'Посмотри на ✓ в зелёном столбце Harry. Какие ДВА предмета у него есть?',
      show: wb26HeroesTable(['harry']),
      opts: [
        'a cloak and a magic wand',
        'a super car and a cloak',
        'a ring and a magic wand'
      ],
      trapWhy: {
        'a super car and a cloak': 'Посмотри на строчку super car у Harry — там крестик ✗! Super car есть только у Бэтмена.',
        'a ring and a magic wand': 'У Harry напротив ring стоит ✗ (кольцо у Фродо), а у Harry ✓ на cloak и magic wand.'
      },
      why: 'У Harry две галочки ✓: <b>a cloak</b> (плащ) и <b>a magic wand</b> (волшебная палочка).',
      hint: 'Найди две зелёные галочки ✓ в столбце Harry.'
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 1 (3)',
      qid: 'wb27-ex1-robin-batman',
      prompt: 'Robin Hood and Batman — их ДВОЕ! Заполни оба пропуска:',
      wb26Gap: 'Robin Hood and Batman [1] ___ cloaks, but [2] ___ a ring or a magic wand.',
      show: wb26HeroesTable(['batman', 'robin']),
      audioAfter: wb26Audio('robin-batman'),
      opts: [
        'have got … they haven’t got',
        'has got … he hasn’t got',
        'have got … he hasn’t got'
      ],
      trapWhy: {
        'has got … he hasn’t got': 'Здесь ДВА героя (Робин и Бэтмен = <b>they</b>), поэтому нужен <b>have got</b> и местоимение <b>they</b>!',
        'have got … he hasn’t got': 'Во второй части про двух героев нельзя сказать <b>he</b> (он) — нужно <b>they haven’t got</b> (у них нет).'
      },
      why: 'Двое героев = <b>they</b> → <b>have got / they haven’t got</b>.',
      hint: 'Их двое → «они» (they). Выбери вариант со словом they.'
    }),
    wb26Build(
      'Собери начало № 4 про Фродо (что у него ЕСТЬ по таблице):',
      ['Frodo', 'has', 'got', 'a', 'cloak', 'and', 'a', 'ring.'],
      {
        book: 'РТ с. 27 · упр. 1 (4)',
        qid: 'wb27-ex1-frodo',
        show: wb26HeroesTable(['frodo']),
        ru: 'У Фродо есть плащ и кольцо.',
        audioAfter: wb26Audio('frodo-cloak'),
        extraTiles: ['have'],
        hint: 'Frodo (один = he) → has got + два предмета с ✓.',
        why: 'Верно! Полную фразу для листа (с «but he hasn’t got…») покажем в чек-листе после уровня!',
        diagnose: built => {
          if (built.includes('have')) return 'Фродо один (he) — вместо <b>have</b> нужен <b>has</b>!';
          return '';
        }
      }
    ),
    wb26Build(
      'Упр. 2 (1): Ответь про свой портфель «What have you got in your school bag?»',
      ['I', 'have', 'got', 'books', 'and', 'a', 'pencil case.'],
      {
        book: 'РТ с. 27 · упр. 2 (1)',
        qid: 'wb27-ex2-bag',
        ru: 'У меня есть книги и пенал.',
        hint: 'Начни с «I have got …».',
        why: 'С <b>I</b> всегда <b>have got</b>! Это готовый ответ для № 1 в упр. 2.',
        diagnose: built => {
          if (built.includes('a books')) return 'Слово books во множественном числе — артикль <b>a</b> ставим только перед одним предметом (<b>a pencil case</b>)!';
          return '';
        }
      }
    ),
    wb26Choice({
      book: 'РТ с. 27 · упр. 2 (3)',
      qid: 'wb27-ex2-friend',
      prompt: 'Как ответить на вопрос № 3 про друга: «What has your friend got on his/her desk?»',
      wb26Gap: 'My friend ___ a pen and a notebook.',
      opts: ['has got', 'have got', 'is got'],
      trapWhy: {
        'have got': '<b>My friend</b> — один друг (he/she), а не много друзей! Поэтому нужно <b>has got</b>.',
        'is got': 'Осторожно! В конструкции «у кого-то есть» глагол <b>is</b> никогда не ставится перед <b>got</b>.'
      },
      why: 'Один друг (he/she) → <b>My friend has got</b>.',
      hint: 'Посмотри на слово в вопросе: What HAS your friend got?'
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 3 (1)',
      qid: 'wb27-ex3-1',
      prompt: 'Вставь Have или Has в вопрос:',
      wb26Gap: '___ you got a dictionary in your bag?',
      opts: ['Have', 'Has'],
      trapWhy: {
        Has: 'Слово <b>you</b> (ты/вы) всегда дружит с <b>Have</b>, а не Has!'
      },
      why: 'С местоимением <b>you</b> всегда <b>Have</b>. Краткий ответ: <i>Yes, I have. / No, I haven’t.</i>',
      hint: 'Посмотри на слово сразу после пропуска: you.'
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 3 (2)',
      qid: 'wb27-ex3-2',
      prompt: 'Осторожно, ловушка! Выбери слово для вопроса про родителей:',
      wb26Gap: '___ your parents got a car?',
      audioAfter: wb26Audio('have-parents'),
      opts: ['Have', 'Has'],
      trapWhy: {
        Has: 'Слово <b>your</b> обманчиво, но главное слово — <b>parents</b> (родители — мама И папа, их двое = <b>they</b>) → нужно <b>Have</b>!'
      },
      why: '<b>Parents</b> (родители, -s на конце) = <b>they</b>, поэтому <b>Have</b>! Ответ: <i>Yes, they have. / No, they haven’t.</i>',
      hint: 'Parents (с -s на конце) — один человек или двое (they)?'
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 3 (3)',
      qid: 'wb27-ex3-3',
      prompt: 'Вставь Have или Has в вопрос:',
      wb26Gap: '___ you got English friends?',
      opts: ['Have', 'Has'],
      trapWhy: {
        Has: 'С <b>you</b> всегда ставим <b>Have</b>!'
      },
      why: 'С <b>you</b> всегда <b>Have</b>: <i>Have you got English friends?</i>',
      hint: 'После пропуска снова стоит you.'
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 3 (4–5)',
      qid: 'wb27-ex3-4-5',
      prompt: 'А если один человек — «your teacher» (учитель) или «your friend» (друг)?',
      wb26Gap: '___ your teacher got a skateboard?',
      audioAfter: wb26Audio('has-teacher'),
      opts: ['Has', 'Have'],
      trapWhy: {
        Have: 'Учитель (<b>teacher</b>) и друг (<b>friend</b>) без -s — это ОДИН человек (he/she) → ставим <b>Has</b>!'
      },
      why: '<b>Your teacher</b> (№ 4) и <b>your friend</b> (№ 5) — по одному человеку (he/she), поэтому в ОБОИХ вопросах ставим <b>Has</b>!',
      hint: 'Teacher без -s в конце — значит один человек (he или she).'
    })
  ];
}

// ====== Уровень 3: Plurals + This / That / These / Those (РТ с. 27 · упр. 4–5) ======
function wb26PluralsThisQuestions() {
  return [
    wb26Text('child → (много)', ['children'], {
      book: 'РТ с. 27 · упр. 4 (1)',
      audio: 'audio/2b/child.mp3',
      audioAfter: 'audio/2b/child-p.mp3',
      show: pc2Visual(wb26Obj('child', 'Ребёнок'), 'object'),
      why: '<b>child → children</b> [чи́лдрэн]. Особое слово-исключение, запоминаем целиком!',
      hint: 'Начинается на child-, а заканчивается на три буквы -ren (без -s!).',
      inputNote: 'Напиши множественное число.',
      diagnose: raw => {
        const s = raw.toLowerCase();
        if (s === 'childs') return 'Слово <b>child</b> — исключение, обычное +s не работает: пишем <b>children</b>!';
        if (s === 'childrens') return 'Очень близко! В слове <b>children</b> уже «много детей», буква <b>-s</b> на конце не нужна!';
        return '';
      }
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 4 (2, 3, 7)',
      qid: 'wb27-ex4-es',
      prompt: 'Выбери строчку, где ВСЕ три слова (tomato, brush, fox) верно во множественном числе:',
      audioAfter: wb26Audio('tomatoes-es'),
      opts: [
        'tomatoes, brushes, foxes',
        'tomatos, brushs, foxs',
        'tomatoes, brushies, foxies'
      ],
      trapWhy: {
        'tomatos, brushs, foxs': 'После шипящих <b>-sh, -x</b> (и у <b>tomato</b> после -o) не получится выговорить просто -s — нужно <b>-es</b>!',
        'tomatoes, brushies, foxies': 'Окончание <b>-ies</b> бывает только у слов на букву <b>y</b>! А после -sh и -x пишем просто <b>-es</b>.'
      },
      why: 'После <b>-o, -sh, -x</b> добавляем <b>-es</b>: <b>tomatoes, brushes, foxes</b>!',
      hint: 'После шипящих sh, x и после o у tomato пишем -es.'
    }),
    wb26Text('foot → (много)', ['feet'], {
      book: 'РТ с. 27 · упр. 4 (4)',
      audio: 'audio/2b/foot.mp3',
      audioAfter: 'audio/2b/foot-p.mp3',
      show: pc2Visual(wb26Obj('foot', 'Ступня'), 'object'),
      why: '<b>foot → feet</b> (как и <b>tooth → teeth</b>: две буквы «oo» меняются на две «ee»!).',
      hint: 'Замени две буквы oo в середине на ee.',
      inputNote: 'Напиши множественное число.',
      diagnose: raw => {
        const s = raw.toLowerCase();
        if (s === 'foots') return '<b>foot</b> — исключение! Меняем две <b>oo</b> на две <b>ee</b> → <b>feet</b>.';
        if (s === 'feets') return 'Ты верно поменяла oo на ee, только лишняя <b>-s</b> в конце не нужна: просто <b>feet</b>!';
        return '';
      }
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 4 (5–6)',
      qid: 'wb27-ex4-y',
      prompt: 'Ловушка с буквой Y! Как правильно написать «много» от lady и toy?',
      audioAfter: wb26Audio('ladies-toys'),
      opts: [
        'ladies и toys',
        'ladys и toies',
        'ladies и toies'
      ],
      trapWhy: {
        'ladys и toies': 'Всё наоборот! В <b>lady</b> перед y согласная d → y меняется на <b>ies</b>. В <b>toy</b> перед y гласная o → y остаётся!',
        'ladies и toies': '<b>ladies</b> ты выбрала верно, а в <b>toy</b> перед y стоит гласная <b>o</b> — здесь y нельзя убирать: <b>toys</b>!'
      },
      why: 'Перед <b>y</b> согласная d → <b>ladies</b>. Перед <b>y</b> гласная o → просто +s: <b>toys</b>!',
      hint: 'Посмотри на букву перед y: d — согласная, o — гласная.'
    }),
    wb26Text('leaf → (много)', ['leaves'], {
      book: 'РТ с. 27 · упр. 4 (8)',
      audio: wb26Audio('leaf-one'),
      audioAfter: wb26Audio('leaves-many'),
      show: pc2Visual(wb26Obj('n/two-leaves', 'Два листа'), 'object'),
      why: 'У слов на <b>-f</b> буква f убегает и превращается в <b>-ves</b>: <b>leaf → leaves</b> [ливз]!',
      hint: 'Буква f в конце уходит, вместо неё пишем -ves.',
      inputNote: 'Напиши множественное число.',
      diagnose: raw => {
        const s = raw.toLowerCase();
        if (s === 'leafs' || s === 'leafes') return 'У слова <b>leaf</b> буква <b>f</b> в конце меняется на <b>v + es</b> → <b>leaves</b>!';
        if (s === 'leavs') return 'Очень близко! После <b>v</b> обязательно нужна буква <b>e</b>: <b>leaves</b>.';
        return '';
      }
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 4 (9–10)',
      qid: 'wb27-ex4-tooth-cap',
      prompt: 'Последние два слова упр. 4: tooth и cap во множественном числе:',
      audio: 'audio/2b/tooth.mp3',
      audioAfter: 'audio/2b/tooth-p.mp3',
      show: pc2Visual(wb26Obj('tooth', 'Зуб'), 'object'),
      opts: ['teeth и caps', 'tooths и capses', 'teethes и caps'],
      trapWhy: {
        'tooths и capses': 'Обе формы с ошибкой: <b>tooth</b> — исключение (как foot → feet), а <b>cap</b> — обычное слово (+s → caps).',
        'teethes и caps': 'С <b>caps</b> всё верно, но <b>teeth</b> уже само по себе множественное — окончание -es не нужно!'
      },
      why: '<b>tooth → teeth</b> (oo → ee), а <b>cap → caps</b> (обычное +s).',
      hint: 'Tooth меняется точно так же, как foot → feet!'
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 5 (без лупы)',
      qid: 'wb27-ex5-helmets',
      prompt: 'Составь предложение по картинке из упр. 5:',
      audio: 'audio/2b/helmet-p.mp3',
      show: wb26Cue('img/w/2b/helmet.webp', 'helmets', 'Шлемы — много, без лупы (рядом)', false),
      opts: ['These are helmets.', 'This is a helmet.', 'Those are helmets.', 'That is helmets.'],
      trapWhy: {
        'This is a helmet.': 'Смотри на слово <b>helmets</b> (с -s на конце) — их много! Поэтому вместо This is нужно <b>These are</b>.',
        'Those are helmets.': 'Картинка <b>БЕЗ лупы</b> (рядом 👉), а Those ставится под лупой (далеко).',
        'That is helmets.': 'С множественным числом нельзя ставить <b>is</b> и слово для одного предмета <b>That</b>.'
      },
      why: 'Без лупы = <b>рядом</b>; helmets (с -s) = <b>много</b> → <b>These are helmets.</b>',
      hint: 'Рядом + много → These are.'
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 5 (под лупой)',
      qid: 'wb27-ex5-doll',
      prompt: 'Составь предложение по картинке из упр. 5:',
      audio: 'audio/at-the-shop/doll.mp3',
      show: wb26Cue('img/at-the-shop/doll.webp', 'doll', 'Кукла — одна, под лупой (далеко)', true),
      opts: ['That is a doll.', 'This is a doll.', 'Those are dolls.', 'These are a doll.'],
      trapWhy: {
        'This is a doll.': 'Эта картинка <b>под лупой 🔍</b> (далеко)! Для далеко берём <b>That is</b>, а не This is.',
        'Those are dolls.': 'В задании написано <b>doll</b> (одна кукла, без -s), а Those are — для многих.',
        'These are a doll.': 'С одной куклой (a doll) нельзя ставить These are.'
      },
      why: 'Под лупой = <b>далеко</b>; doll = <b>одна</b> → <b>That is a doll.</b> (Точно так же: <i>That is a mug.</i>)',
      hint: 'Далеко (под лупой) + один предмет → That is a…'
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 5 (под лупой)',
      qid: 'wb27-ex5-trainers',
      prompt: 'Составь предложение по картинке из упр. 5:',
      audio: 'audio/2b/trainers-p.mp3',
      show: wb26Cue('img/w/2b/trainers.webp', 'trainers', 'Кроссовки — пара (много), под лупой (далеко)', true),
      opts: ['Those are trainers.', 'These are trainers.', 'That is trainers.', 'This is a trainers.'],
      trapWhy: {
        'These are trainers.': 'Кроссовки <b>под лупой 🔍</b> (далеко)! Для «далеко + много» выбираем <b>Those are</b>.',
        'That is trainers.': 'Кроссовки всегда пара (trainers с -s = много), поэтому нужен глагол <b>are</b> и слово <b>Those</b>!',
        'This is a trainers.': 'Артикль <b>a</b> и <b>This is</b> не ставятся со словом множественного числа.'
      },
      why: 'Под лупой = <b>далеко</b>; trainers = <b>много</b> → <b>Those are trainers.</b> (Так же: <i>Those are books / stamps.</i>)',
      hint: 'Далеко + много → Those are.'
    }),
    wb26Choice({
      book: 'РТ с. 27 · упр. 5 (без лупы)',
      qid: 'wb27-ex5-camera-cap',
      prompt: 'А как начинать для ОДНОГО предмета БЕЗ лупы (camera, cap, guitar)?',
      audio: 'audio/2b/camera.mp3',
      show: wb26Cue('img/w/2b/camera.webp', 'camera · cap · guitar', 'По одному предмету, без лупы (рядом)', false),
      opts: ['This is a …', 'That is a …', 'These are …', 'Those are …'],
      trapWhy: {
        'That is a …': 'That — когда картинка под лупой (далеко). Без лупы (рядом) → <b>This is a …</b>.',
        'These are …': 'These are нужно для НЕСКОЛЬКИХ предметов (coins, helmets), а здесь один предмет.',
        'Those are …': 'Those are — и далеко, и много. Здесь и рядом, и один!'
      },
      why: 'Рядом + один → <b>This is a camera / a cap / a guitar.</b> А coins без лупы (много) → <b>These are coins.</b>',
      hint: 'Рядом + один предмет → This is a…'
    })
  ];
}

// ====== Уровень 4: Переделка, вопросы и охота на ошибки (РТ с. 28 · упр. 6–8) ======
function wb26RewriteQuestions() {
  return [
    wb26Build(
      'Упр. 6 (2): Переделай во множественное число (артикль «a» исчезает!):',
      ['Those', 'women', 'have got', 'pink', 'scarves.'],
      {
        book: 'РТ с. 28 · упр. 6 (2)',
        qid: 'wb28-ex6-2',
        wb26Makeover: [['That', 1], ['woman', 1], ['has got', 1], ['a', 1], ['pink', 0], ['scarf.', 1]],
        wb26Wave: [['That', 'Those', 'change'], ['woman', 'women', 'change'], ['has got', 'have got', 'change'], ['a', '', 'drop'], ['pink', 'pink', 'keep'], ['scarf.', 'scarves.', 'change']],
        show: pc2Visual(wb26Obj('woman', 'Женщина'), 'object'),
        pron: [
          ['women', 'уи́мин', 'audio/2b/woman-p.mp3'],
          ['scarves', 'скарвз', wb26Audio('scarves')]
        ],
        audioAfter: wb26Audio('those-women'),
        extraTiles: ['That'],
        hint: 'That → Those, woman → women, has got → have got, scarf → scarves.',
        why: 'Блестяще! <b>Those women have got pink scarves.</b> Меняется сразу 4 слова, а артикль «a» исчезает!',
        diagnose: built => {
          if (built.includes('That')) return 'Вместо <b>That</b> нужно множественное число «те» — <b>Those</b>!';
          return '';
        }
      }
    ),
    wb26Build(
      'Упр. 6 (3): Переделай во множественное число: «This bus is blue.»',
      ['These', 'buses', 'are', 'blue.'],
      {
        book: 'РТ с. 28 · упр. 6 (3)',
        qid: 'wb28-ex6-3',
        wb26Makeover: [['This', 1], ['bus', 1], ['is', 1], ['blue.', 0]],
        wb26Wave: [['This', 'These', 'change'], ['bus', 'buses', 'change'], ['is', 'are', 'change'], ['blue.', 'blue.', 'keep']],
        extraTiles: ['This', 'is'],
        ru: 'Эти автобусы синие.',
        audioAfter: wb26Audio('these-buses'),
        hint: 'This → These, bus → buses, is → are.',
        why: 'Точно! <b>These buses are blue.</b>',
        diagnose: built => {
          if (built.includes('This')) return 'Автобусов стало много — <b>This</b> меняется на <b>These</b>!';
          if (built.includes('is')) return 'С множественным числом (buses) вместо <b>is</b> ставим <b>are</b>!';
          return '';
        }
      }
    ),
    wb26Choice({
      book: 'РТ с. 28 · упр. 6 (4)',
      qid: 'wb28-ex6-4',
      prompt: 'Переделай во множественное число: «That man is a doctor.»',
      wb26Gap: '[1] ___ [2] ___ are doctors.',
      wb26Makeover: [['That', 1], ['man', 1], ['is', 1], ['a', 1], ['doctor.', 1]],
      wb26Wave: [['That', 'Those', 'change'], ['man', 'men', 'change'], ['is', 'are', 'change'], ['a', '', 'drop'], ['doctor.', 'doctors.', 'change']],
      audioAfter: wb26Audio('those-men'),
      opts: ['Those … men', 'Those … mans', 'These … man'],
      trapWhy: {
        'Those … mans': '<b>man</b> — особое слово! Во множественном числе «a» меняется на «e» → <b>men</b> (без -s!).',
        'These … man': 'Обе части подвели: That меняется на <b>Those</b> (не These), а man меняется на <b>men</b>!'
      },
      why: 'That → <b>Those</b>, man → <b>men</b>, is → are, убираем a → <b>Those men are doctors.</b> (В № 5: <i>My friends are Russian.</i>)',
      hint: 'That переходит в Those, а особое слово от man — men.'
    }),
    wb26Choice({
      book: 'РТ с. 28 · упр. 6 (6)',
      qid: 'wb28-ex6-6',
      prompt: 'Переделай во множественное число: «A superhero has got special powers.»',
      wb26Gap: '[1] ___ [2] ___ special powers.',
      wb26Makeover: [['A', 1], ['superhero', 1], ['has got', 1], ['special powers.', 0]],
      wb26Wave: [['A', '', 'drop'], ['superhero', 'Superheroes', 'change'], ['has got', 'have got', 'change'], ['special powers.', 'special powers.', 'keep']],
      audioAfter: wb26Audio('superheroes'),
      opts: [
        'Superheroes … have got',
        'A superheroes … has got',
        'Superhero … have got'
      ],
      trapWhy: {
        'A superheroes … has got': 'Во множественном числе артикль <b>A</b> всегда исчезает, а вместо has got нужно <b>have got</b>!',
        'Superhero … have got': 'Не забудь добавить <b>-es</b> после -o: не Superhero, а <b>Superheroes</b>!'
      },
      why: 'Убираем <b>A</b>, после -o пишем -es (<b>Superheroes</b>), has → <b>have got</b>.',
      hint: 'Во множественном числе артикль «a» уходит, а после o пишем -es.'
    }),
    wb26Choice({
      book: 'РТ с. 28 · упр. 6 (7–8)',
      qid: 'wb28-ex6-7',
      prompt: 'Переделай конец фразы «I have got a toy mouse.» во множественное число:',
      wb26Gap: 'We (I) have got ___.',
      wb26Makeover: [['I', 1], ['have got', 0], ['a', 1], ['toy', 0], ['mouse.', 1]],
      wb26Wave: [['I', 'We (I)', 'change'], ['have got', 'have got', 'keep'], ['a', '', 'drop'], ['toy', 'toy', 'keep'], ['mouse.', 'mice.', 'change']],
      audioAfter: wb26Audio('toy-mice'),
      opts: ['toy mice', 'a toy mouses', 'toys mice'],
      trapWhy: {
        'a toy mouses': 'Тут сразу две ловушки: артикль <b>a</b> нужно убрать, а mouse — исключение → <b>mice</b>!',
        'toys mice': 'В паре <i>toy mouse</i> слово toy описывает мышь (какая? игрушечная) — <b>-s</b> к прилагательному не ставим!'
      },
      why: '<b>We (или I) have got toy mice.</b> (В № 8 так же убираем <i>a</i>: <i>They (She) have got digital cameras.</i>)',
      hint: 'Убери артикль «a» и вспомни особую форму от mouse.'
    }),
    wb26Choice({
      book: 'РТ с. 28 · упр. 6 (9)',
      qid: 'wb28-ex6-9',
      prompt: 'Переделай во множественное число: «This is a helmet and that is a watch.»',
      wb26Gap: '[1] ___ helmets and [2] ___ watches.',
      wb26Makeover: [['This is', 1], ['a helmet', 1], ['and', 0], ['that is', 1], ['a watch.', 1]],
      wb26Wave: [['This is', 'These are', 'change'], ['a', '', 'drop'], ['helmet', 'helmets', 'change'], ['and', 'and', 'keep'], ['that is', 'those are', 'change'], ['a', '', 'drop'], ['watch.', 'watches.', 'change']],
      audioAfter: wb26Audio('helmets-watches'),
      opts: [
        'These are … those are',
        'This are … that are',
        'These is … those is'
      ],
      trapWhy: {
        'This are … that are': 'Слово <b>This</b> и <b>that</b> — только для одного предмета! Для многих меняем на <b>These … those</b>.',
        'These is … those is': 'Ты верно поменяла These и those, но с многими предметами нужен глагол <b>are</b>, а не is!'
      },
      why: 'This is → <b>These are</b>, that is → <b>those are</b>, watch → <b>watches</b> (+es после ch)!',
      hint: 'Во множественном числе: This is → These are, that is → those are.'
    }),
    wb26Build(
      'Упр. 7 (1): Задай вопрос к ответу «Jim Carrey is from Canada.»',
      ['Where', 'is', 'Jim Carrey', 'from?'],
      {
        book: 'РТ с. 28 · упр. 7 (1)',
        qid: 'wb28-ex7-1',
        extraTiles: ['are', 'Who'],
        ru: 'Откуда Джим Керри?',
        audioAfter: wb26Audio('where-jim'),
        hint: 'Откуда? = Where … from? Глагол is ставим сразу после Where.',
        why: 'Отлично! <b>Where is Jim Carrey from?</b> — Canada.',
        diagnose: built => {
          if (built.includes('Who')) return 'Про страну спрашиваем словом <b>Where … from?</b> («Откуда?»), а не Who («Кто?»).';
          if (built.includes('are')) return 'Джим Керри один (he) — нужен глагол <b>is</b>, а не are!';
          if (built.includes('Jim Carrey is')) return 'В вопросе глагол <b>is</b> перепрыгивает ВПЕРЁД перед именем: <b>Where is Jim Carrey from?</b>';
          return '';
        }
      }
    ),
    wb26Choice({
      book: 'РТ с. 28 · упр. 7 (2)',
      qid: 'wb28-ex7-2',
      prompt: 'Какой вопрос подходит к ответу «No, I haven’t got a teddy bear on my bed.»?',
      wb26Gap: '___ got a teddy bear on your bed?',
      audioAfter: wb26Audio('have-teddy'),
      opts: ['Have you', 'Has you', 'Are you'],
      trapWhy: {
        'Has you': 'С местоимением <b>you</b> ставим <b>Have</b> (подсказка в ответе: <i>I haven’t</i>)!',
        'Are you': 'В вопросе есть слово <b>got</b> — с got дружат только Have/Has, а не Are.'
      },
      why: 'Ответ <b>No, I haven’t</b> → вопрос начинается с <b>Have you got…?</b>',
      hint: 'Слово got + you → начинаем с Have you.'
    }),
    wb26Choice({
      book: 'РТ с. 28 · упр. 7 (3–4)',
      qid: 'wb28-ex7-3-4',
      prompt: 'Выбери начало вопросов к № 3 (Nancy is 25 years old) и № 4 (Yes, Mary has got a big collection):',
      wb26Gap: '3) [1] ___ is Nancy? · 4) [2] ___ Mary got a big collection?',
      audioAfter: wb26Audio('has-mary'),
      opts: ['How old … Has', 'Where … Have', 'Who … Is'],
      trapWhy: {
        'Where … Have': 'Про возраст (25 years old) спрашиваем <b>How old…?</b> («Сколько лет?»), а Mary одна (she) → <b>Has</b>!',
        'Who … Is': '25 years old — это возраст (<b>How old</b>), а в № 4 есть слово <b>got</b> → нужен глагол <b>Has</b>.'
      },
      why: '№ 3: <b>How old is Nancy?</b> · № 4: <b>Has Mary got a big collection?</b>',
      hint: 'Возраст = How old…?, а Mary (she) + got → Has.'
    }),
    wb26Choice({
      book: 'РТ с. 28 · упр. 8 (1–2)',
      qid: 'wb28-ex8-1-2',
      prompt: 'Упр. 8 (1–2): Выбери правильные исправления вместо красных ошибок:',
      show: wb26BugHtml([
        '1) Peter [haven’t] got a red cap.',
        '2) The children[’s] got bicycles.'
      ]),
      opts: [
        '1) hasn’t … 2) have got',
        '1) haven’t … 2) has got',
        '1) isn’t … 2) are got'
      ],
      trapWhy: {
        '1) haven’t … 2) has got': 'Ровно наоборот! Peter один (he) → <b>hasn’t</b>; children (дети = они, много) → <b>have got</b>!',
        '1) isn’t … 2) are got': 'Осторожно: перед <b>got</b> никогда нельзя ставить isn’t / are!'
      },
      why: 'Peter (he) → <b>hasn’t got</b>. The children (много = they) → <b>have got</b> (нельзя ’s = has!).',
      hint: 'Peter — один (he), а children — дети (they, много).'
    }),
    wb26Choice({
      book: 'РТ с. 28 · упр. 8 (3–5)',
      qid: 'wb28-ex8-3-5',
      prompt: 'Упр. 8 (3–4): Исправь две ошибки с указательными словами:',
      show: wb26BugHtml([
        '3) [That] are digital cameras.',
        '4) [This] is a new car over there!'
      ]),
      opts: [
        '3) Those … 4) That',
        '3) This … 4) These',
        '3) That … 4) Those'
      ],
      trapWhy: {
        '3) This … 4) These': 'С глаголом <b>are</b> (много камер) нужно множественное слово <b>Those</b>, а в № 4 <i>over there</i> (далеко, 1 машина) = <b>That</b>!',
        '3) That … 4) Those': 'Ты их перепутала местами: с <b>are</b> берём <b>Those</b>, а с <b>is</b> (одна машина) берём <b>That</b>!'
      },
      why: '3) <b>Those</b> are digital cameras. · 4) <b>That</b> is a new car over there! (И в № 5: Tom and Susan are <b>from Canada</b>!)',
      hint: 'С are нужно слово для многих (Those), а с over there + is — слово для одного далеко (That).'
    })
  ];
}

// ====== Уровень 5 (Босс): Translator's Corner (РТ с. 28 · упр. 9–11) ======
function wb26BossQuestions() {
  return [
    wb26Choice({
      book: 'РТ с. 28 · упр. 9 (1)',
      qid: 'wb28-ex9-1',
      prompt: 'Переведи: «красный велосипед, синий шлем»',
      show: pc2Visual(wb26Obj('bicycle', 'Велосипед'), 'object'),
      audioAfter: 'audio/2b/bicycle.mp3',
      opts: [
        'a red bicycle, a blue helmet',
        'red a bicycle, blue a helmet',
        'a bicycle red, a helmet blue'
      ],
      trapWhy: {
        'red a bicycle, blue a helmet': 'Артикль <b>a</b> всегда стоит в самом НАЧАЛЕ перед цветом: <b>a</b> red bicycle!',
        'a bicycle red, a helmet blue': 'В английском цвет идёт ДО предмета (как в русском «красный велосипед»), а не после!'
      },
      why: 'В английском: <b>артикль a + цвет + предмет</b> (a red bicycle, a blue helmet, a digital camera).',
      hint: 'Порядок слов: сначала артикль «a», потом цвет, потом предмет.'
    }),
    wb26Build(
      'Упр. 9 (2): Переведи на английский «три женщины из Японии»:',
      ['three', 'women', 'from', 'Japan'],
      {
        book: 'РТ с. 28 · упр. 9 (2)',
        qid: 'wb28-ex9-2',
        extraTiles: ['woman', 'Japanese'],
        pron: [['women', 'уи́мин', 'audio/2b/woman-p.mp3']],
        audioAfter: wb26Audio('three-women'),
        ru: 'Вспомни особую форму слова «женщины» и страну после from!',
        hint: 'woman → women; после from нужна страна Japan.',
        why: 'Блестяще! <b>three women from Japan</b>.',
        diagnose: built => {
          if (built.includes('woman')) return 'Женщин три — нужна множественная форма <b>women</b> (с буквой e)!';
          if (built.includes('Japanese')) return 'После слова <b>from</b> ставим страну (<b>Japan</b>), а не национальность (Japanese)!';
          return '';
        }
      }
    ),
    wb26Choice({
      book: 'РТ с. 28 · упр. 9 (3)',
      qid: 'wb28-ex9-3',
      prompt: 'Переведи: «сто почтовых марок, итальянский шарф»',
      audioAfter: wb26Audio('hundred-italian'),
      opts: [
        'a hundred stamps, an Italian scarf',
        'a hundred stamp, a Italian scarf',
        'hundreds stamps, Italian a scarf'
      ],
      trapWhy: {
        'a hundred stamp, a Italian scarf': 'Две ловушки: 100 марок (много → <b>stamps</b> с -s!), а перед гласной I в Italian нужен артикль <b>an</b>!',
        'hundreds stamps, Italian a scarf': '«Сто» = <b>a hundred</b> (без -s), а артикль <b>an</b> всегда ставится в начале перед Italian.'
      },
      why: '<b>a hundred stamps, an Italian scarf</b> (перед гласной I ставим <b>an</b>, Italian с большой буквы!).',
      hint: 'Марок сто → stamps с -s; перед гласной (Italian) нужен артикль an.'
    }),
    wb26Choice({
      book: 'РТ с. 28 · упр. 10 (5–6)',
      qid: 'wb28-ex10-5-6',
      prompt: 'Переведи № 6: «Это футбольные мячи, а те — баскетбольные.»',
      wb26Gap: '[1] ___ footballs and [2] ___ basketballs.',
      opts: [
        'These are … those are',
        'Those are … these are',
        'This are … that are'
      ],
      trapWhy: {
        'Those are … these are': 'Ты поменяла местами! «Это» (рядом) = <b>These are</b>, а «те» (далеко) = <b>those are</b>.',
        'This are … that are': 'Мячей много (footballs с -s) — со словом are не ставим This / that, только <b>These / those</b>!'
      },
      why: 'Эти (близко, много) → <b>These are</b>; те (далеко, много) → <b>those are</b>! (В № 5 один предмет: <i>This is a cat. And that is a dog.</i>)',
      hint: 'Сначала «это (рядом, много)», потом «те (далеко, много)».'
    }),
    wb26Choice({
      book: 'РТ с. 28 · упр. 10 (2)',
      qid: 'wb28-ex10-2',
      prompt: 'Переведи № 2: «У меня много друзей в США и Канаде.»',
      wb26Gap: 'I [1] ___ many friends in [2] ___ USA and Canada.',
      opts: [
        'have got … the',
        'has got … the',
        'have got … (пусто)'
      ],
      trapWhy: {
        'has got … the': 'С местоимением <b>I</b> ставим <b>have got</b>, а не has got!',
        'have got … (пусто)': 'Перед аббревиатурой <b>USA</b> в английском всегда нужен артикль <b>the</b> (<i>in the USA</i>)!'
      },
      why: '<b>I have got many friends in the USA and Canada.</b>',
      hint: 'С I ставим have got, а перед USA обязательно нужен артикль the.'
    }),
    wb26Choice({
      book: 'РТ с. 28 · упр. 10 (9)',
      qid: 'wb28-ex10-9',
      prompt: 'Переведи № 9: «Что у тебя в портфеле? — Много книг и английский брелок.»',
      wb26Gap: '[1] ___ you got in your school bag? — Many books and [2] ___ English key ring.',
      opts: [
        'What have … an',
        'What has … a',
        'Where have … an'
      ],
      trapWhy: {
        'What has … a': 'Сразу две ловушки: с <b>you</b> нужен <b>have</b>, а перед гласной E (English) пишем артикль <b>an</b>!',
        'Where have … an': '<b>Where</b> значит «Где?», а в вопросе спрашивают «Что?» — <b>What</b>!'
      },
      why: '«Что?» = <b>What</b>, с you = <b>have</b>, перед гласной E (English) ставим <b>an</b>!',
      hint: '«Что?» = What, а перед словом на гласную (English) ставим an.'
    }),
    wb26Build(
      'Упр. 10 (12): Переведи вопрос «Сколько это стоит?» (Ответ: Two pounds.)',
      ['How', 'much', 'is', 'it?'],
      {
        book: 'РТ с. 28 · упр. 10 (12)',
        qid: 'wb28-ex10-12',
        extraTiles: ['many', 'are'],
        ru: 'Сколько это стоит? — 2 фунта.',
        audioAfter: wb26Audio('how-much'),
        hint: 'Цена одной вещи всегда: How much is it?',
        why: 'Точно! <b>How much is it? — Two pounds.</b>',
        diagnose: built => {
          if (built.includes('many')) return 'Про цену и деньги всегда спрашиваем <b>How much</b>, а не How many!';
          if (built.includes('are')) return 'Здесь предмет один (it) — нужен глагол <b>is</b>!';
          return '';
        }
      }
    ),
    wb26Choice({
      book: 'РТ с. 28 · упр. 11 (часть 1)',
      qid: 'wb28-ex11-1',
      prompt: 'Переведи начало рассказа про Диму: «Меня зовут Дима Симонов. Я из Новосибирска. Мне 10 лет.»',
      wb26Gap: 'My name is Dima Simonov. I’m [1] ___ Novosibirsk. I [2] ___ 10 years old.',
      opts: ['from … ’m', 'in … have', 'from … have'],
      trapWhy: {
        'in … have': 'Две частые ошибки: «из города» = <b>from</b>, а про возраст говорим <b>I’m</b> (а не I have)!',
        'from … have': '<b>from</b> ты выбрала верно, а возраст в английском говорим через <b>I’m</b> 10 years old (без have!).'
      },
      why: 'Я <b>из</b> города = <b>I’m from</b> … Про возраст всегда <b>I’m … years old</b>!',
      hint: 'Возраст в английском — «I’m 10 years old», а «из» = from.'
    }),
    wb26Choice({
      book: 'РТ с. 28 · упр. 11 (часть 2)',
      qid: 'wb28-ex11-2',
      prompt: 'Переведи середину рассказа: «В моей коллекции 54 монеты из 22 стран мира.»',
      wb26Gap: 'I have got 54 [1] ___ from 22 [2] ___ of the world in my collection.',
      opts: [
        'coins … countries',
        'coin … country',
        'coins … countrys'
      ],
      trapWhy: {
        'coin … country': 'Числа 54 и 22 — это много! Оба слова должны стоять во множественном числе: <b>coins</b> и <b>countries</b>.',
        'coins … countrys': 'В слове <b>country</b> перед y стоит согласная r — меняем y на <b>-ies</b>: <b>countries</b>!'
      },
      why: '54 <b>coins</b> и 22 <b>countries</b> (согласная r + y → -ies)!',
      hint: '54 и 22 — множественное число; country → countries (y → ies).'
    }),
    wb26Build(
      'Упр. 11 (финал): Собери последнюю фразу «Моя любимая монета из Новой Зеландии.»:',
      ['My', 'favourite', 'coin', 'is', 'from', 'New Zealand.'],
      {
        book: 'РТ с. 28 · упр. 11 (финал)',
        qid: 'wb28-ex11-3',
        extraTiles: ['are'],
        ru: 'Моя любимая монета из Новой Зеландии.',
        audioAfter: wb26Audio('dima-story'),
        hint: 'Монета одна (coin) → глагол is.',
        why: 'Победа! Все 3 страницы разобраны — ниже в чек-листе «Готово для листа!» собраны точные ответы для переписывания.',
        diagnose: built => {
          if (built.includes('are')) return 'Любимая монета (favourite coin) ОДНА — ставим <b>is</b>, а не are!';
          return '';
        }
      }
    )
  ];
}

// ====== 5 уровней (ID сохранены стабильными для Worker) ======
const wb26Levels = [
  {
    id: 'wb26-wellington',
    ic: 'globe',
    c: '#0f766e',
    cd: '#0a534d',
    name: 'Welcome to Wellington',
    sub: 'Стр. 26 · упр. 1–3 · текст и письмо',
    ref: 'Spotlight 5 Workbook · стр. 26 (упр. 1–3)',
    art: wb26Cat('globe', 'Кот с глобусом'),
    make: wb26WellingtonQuestions
  },
  {
    id: 'wb26-havegot',
    ic: 'bag',
    c: '#d97706',
    cd: '#92400e',
    name: 'Герои и Have / Has got',
    sub: 'Стр. 27 · упр. 1–3 · таблица и вопросы',
    ref: 'Spotlight 5 Workbook · стр. 27 (упр. 1–3)',
    art: wb26Cat('hi', 'Кот-помощник'),
    make: wb26HaveGotQuestions
  },
  {
    id: 'wb26-plurals-this',
    ic: 'rule',
    c: '#2563eb',
    cd: '#1d4ed8',
    name: 'Много вещей · This / That',
    sub: 'Стр. 27 · упр. 4–5 · мн. число и лупы',
    ref: 'Spotlight 5 Workbook · стр. 27 (упр. 4–5)',
    art: wb26Obj('n/two-ladies', 'Две леди'),
    make: wb26PluralsThisQuestions
  },
  {
    id: 'wb26-rewrite',
    ic: 'pen',
    c: '#7c3aed',
    cd: '#5b21b6',
    name: 'Переделка, вопросы и ошибки',
    sub: 'Стр. 28 · упр. 6–8 · грамматика',
    ref: 'Spotlight 5 Workbook · стр. 28 (упр. 6–8)',
    art: wb26Obj('woman', 'Женщина в розовом'),
    make: wb26RewriteQuestions
  },
  {
    id: 'wb26-boss',
    ic: 'boss',
    c: '#dc2626',
    cd: '#991b1b',
    boss: 1,
    name: 'Босс · Translator’s Corner',
    sub: 'Стр. 28 · упр. 9–11 · перевод',
    ref: 'Spotlight 5 Workbook · стр. 28 (упр. 9–11)',
    art: wb26Cat('win', 'Кот-победитель'),
    fly: 'Финальный рывок по стр. 28 — переведи и закрой всю рабочую тетрадь!',
    make: wb26BossQuestions
  }
].map(level => ({
  ...level,
  ch: WB26_CHAPTER,
  reportPrefix: 'РТ 26–28 · '
}));

UNITS.push(...wb26Levels);
CHS.unshift(WB26_CARD);
chapterRelease[WB26_CHAPTER] = WB26_RELEASE;

// ====== Хранение прогресса переписывания на лист A4 ======
function wb26PaperKey() {
  const pid = (typeof save !== 'undefined' && save.pupil?.id) ? save.pupil.id : 'guest';
  return 'wb26-paper-v1:' + pid;
}
function wb26GetPaperDone() {
  try {
    if (typeof localStorage === 'undefined') return {};
    return JSON.parse(localStorage.getItem(wb26PaperKey()) || '{}') || {};
  } catch {
    return {};
  }
}
function wb26SetPaperItem(id, checked) {
  try {
    if (typeof localStorage === 'undefined') return;
    const map = wb26GetPaperDone();
    if (checked) map[id] = true;
    else delete map[id];
    localStorage.setItem(wb26PaperKey(), JSON.stringify(map));
  } catch {}
}

// ====== Безопасная озвучка (mp3 без падений офлайн / в iOS Safari) ======
function wb26BindAudio(root = document) {
  root.querySelectorAll('[data-wb-audio]').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const src = btn.dataset.wbAudio;
      if (!src || typeof speak !== 'function') return;
      if (typeof sTap === 'function') sTap();
      speak(src, btn);
    };
  });
}

function wb26ChapterHeader() {
  const paperDone = wb26GetPaperDone();
  const allItems = Object.values(WB26_PAPER_GUIDE).flatMap(g => g.items);
  const donePaper = allItems.filter(it => paperDone[it.id]).length;
  const doneLvls = wb26Levels.filter(l => typeof levelStars === 'function' && levelStars(l.id)).length;
  return `<div class="wb26-hero">
    <span class="wb26-badge">🎯 Личная миссия · 5Б</span>
    <div class="wb26-hero-row">
      ${wb26Cat('hi', 'Кот-помощник')}
      <div>
        <h1>Spotlight 5 Workbook · стр. 26–28</h1>
        <p>Пройди 5 коротких шагов с озвучкой и подсказками — и заполнишь весь лист для Регины Александровны без ошибок!</p>
      </div>
    </div>
    <div class="wb26-paper-tip">
      📝 <b>План работы:</b> пройди шаг на телефоне → в конце открой «Готово для листа!» и перепиши ответы на лист A4.
      <div class="wb26-hero-stats">
        <span>⭐ Пройдено шагов: <b>${doneLvls} из ${wb26Levels.length}</b></span>
        <span>✍️ На листе A4: <b>${donePaper} из ${allItems.length}</b></span>
      </div>
    </div>
  </div>`;
}

// ====== Воспроизводимые анимированные грамматические сцены (Animated Grammar + FLIP) ======
function wb26AgSound(kind) {
  if (typeof tone !== 'function' || typeof slide !== 'function') return;
  if (kind === 'focus') tone([587], 0.08, 'sine', 0.08);
  else if (kind === 'lift') slide(440, 660, 0.22, 'triangle', 0.08);
  else if (kind === 'land') tone([659, 880], 0.11, 'triangle', 0.10);
  else if (kind === 'morph') tone([523, 659], 0.10, 'sine', 0.09);
  else if (kind === 'vanish') slide(620, 390, 0.18, 'sine', 0.06);
  else if (kind === 'done') tone([523, 659, 784], 0.11, 'triangle', 0.10);
}

const wb26AgTok = (id, text, cls = '', extra = '') =>
  `<span class="wb26-ag-tok${cls ? ' ' + cls : ''}" data-ag-tok="${esc(id)}"${extra}>${text}</span>`;

const wb26AgLetters = (word, states) =>
  `<div class="wb26-ag-letters" lang="en">${[...word].map((ch, i) =>
    `<span class="wb26-ag-letter${states[i] ? ' ' + states[i] : ''}">${esc(ch)}</span>`).join('')}</div>`;

const WB26_STAGES = {
  'wb26-wellington': {
    scenes: [
      {
        id: 'prefix',
        tab: '1. Ловушка un-',
        audio: wb26Audio('wellington-text'),
        audioLabel: 'Озвучка открытки',
        hasArc: true,
        beats: [
          {
            sound: 'focus',
            note: 'В открытке написано: новозеландцы тёплые и friendly (дружелюбные). Приставка un- («НЕ») ждёт наверху.',
            render: () => `
              <div class="wb26-ag-dock">${wb26AgTok('un', '🧲 un- («НЕ»)', 'magnet')}</div>
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('w1', 'New Zealanders', 'muted')}
                ${wb26AgTok('w2', 'are', 'muted')}
                ${wb26AgTok('w3', 'warm and', 'muted')}
                ${wb26AgTok('friendly', 'friendly')}
              </div>
              <div class="wb26-ag-mood"><span class="wb26-ag-mood-pill ok">😊 дружелюбные</span></div>`
          },
          {
            sound: 'focus',
            note: 'Слово friendly (дружелюбные) — это ПРАВДА в тексте. Но в задании 2b (2) на него летит красный магнит un-!',
            render: () => `
              <div class="wb26-ag-dock">${wb26AgTok('un', '🧲 un- («НЕ»)', 'magnet')}</div>
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('w1', 'New Zealanders', 'muted')}
                ${wb26AgTok('w2', 'are', 'muted')}
                ${wb26AgTok('w3', 'warm and', 'muted')}
                ${wb26AgTok('friendly', 'friendly', 'good')}
              </div>
              <div class="wb26-ag-mood"><span class="wb26-ag-mood-pill ok">😊 warm and friendly = дружелюбные</span></div>`
          },
          {
            sound: 'land',
            arcTarget: 'un',
            arcColor: 'red',
            note: 'Щёлк! Магнит un- встал спереди и перевернул смысл наоборот: unfriendly = НЕдружелюбные (→ FALSE)!',
            render: () => `
              <div class="wb26-ag-dock"><span class="wb26-ag-tok ghost">un- приклеилась</span></div>
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('w1', 'New Zealanders', 'muted')}
                ${wb26AgTok('w2', 'are', 'muted')}
                ${wb26AgTok('w3', 'warm and', 'muted')}
                <span class="wb26-ag-wordpair">${wb26AgTok('un', 'un-', 'magnet joined-left', ' data-ag-arc="over"')}${wb26AgTok('friendly', 'friendly', 'bad joined-right')}</span>
              </div>
              <div class="wb26-ag-mood"><span class="wb26-ag-mood-pill bad">🙅 НЕдружелюбные! (→ FALSE)</span></div>`
          }
        ]
      },
      {
        id: 'cities',
        tab: '2. Два города',
        audio: wb26Audio('wellington'),
        audioLabel: 'Озвучка: Wellington',
        beats: [
          {
            sound: 'focus',
            note: 'Оба слова похожи на вид: начинаются на W и заканчиваются на -ington. Сравни их по буквам!',
            render: () => `<div class="wb26-ag-compare">
              <div class="wb26-ag-cmp-row"><div class="wb26-ag-cmp-lbl">🇳🇿 В открытке (Новая Зеландия):</div>${wb26AgLetters('Wellington', [])}</div>
              <div class="wb26-ag-cmp-row"><div class="wb26-ag-cmp-lbl">🇺🇸 В задании 2b (ловушка):</div>${wb26AgLetters('Washington', [])}</div>
            </div>`
          },
          {
            sound: 'focus',
            note: 'Первая буква W и хвост -ington одинаковые — из-за них глаза легко ошибаются!',
            render: () => {
              const edges = ['same', '', '', '', 'same', 'same', 'same', 'same', 'same', 'same'];
              return `<div class="wb26-ag-compare">
                <div class="wb26-ag-cmp-row"><div class="wb26-ag-cmp-lbl">🇳🇿 В открытке:</div>${wb26AgLetters('Wellington', edges)}</div>
                <div class="wb26-ag-cmp-row"><div class="wb26-ag-cmp-lbl">🇺🇸 В задании 2b:</div>${wb26AgLetters('Washington', edges)}</div>
              </div>`;
            }
          },
          {
            sound: 'done',
            note: 'Смотри в середину: W-e-l-l-ington (в тексте ✅) ≠ W-a-s-h-ington (столица США ❌)! Поэтому 2b (1) = FALSE.',
            render: () => {
              const wel = ['same', 'ok', 'ok', 'ok', 'same', 'same', 'same', 'same', 'same', 'same'];
              const was = ['same', 'bad', 'bad', 'bad', 'same', 'same', 'same', 'same', 'same', 'same'];
              return `<div class="wb26-ag-compare">
                <div class="wb26-ag-cmp-row"><div class="wb26-ag-cmp-lbl">🇳🇿 В открытке ✅:</div>${wb26AgLetters('Wellington', wel)}</div>
                <div class="wb26-ag-cmp-row"><div class="wb26-ag-cmp-lbl">🇺🇸 Ловушка 2b ❌:</div>${wb26AgLetters('Washington', was)}</div>
              </div>`;
            }
          }
        ]
      }
    ]
  },
  'wb26-havegot': {
    scenes: [
      {
        id: 'heroes',
        tab: '1. 1 герой vs 2',
        audio: wb26Audio('robin-batman'),
        audioLabel: 'Озвучка про героев',
        beats: [
          {
            sound: 'focus',
            note: 'Сначала Гарри Поттер — один герой (1 = he). Какой глагол к нему подходит?',
            render: () => `
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('subj', '🧙‍♂️ Harry (1 = he)', 'blue')}
                ${wb26AgTok('verb', '___', 'hot')}
                ${wb26AgTok('obj', 'a magic wand.')}
              </div>
              <div class="wb26-ag-mood"><span class="wb26-ag-mood-pill">Один человек: he / she / it</span></div>`
          },
          {
            sound: 'morph',
            note: 'Гарри один (he) — к нему прищёлкивается has got (а «нет» = hasn’t got)!',
            render: () => `
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('subj', '🧙‍♂️ Harry (1 = he)', 'blue')}
                ${wb26AgTok('verb', 'has got', 'good')}
                ${wb26AgTok('obj', 'a magic wand.')}
              </div>
              <div class="wb26-ag-mood"><span class="wb26-ag-mood-pill ok">🔒 1 герой = he → has got</span></div>`
          },
          {
            sound: 'land',
            note: 'Теперь героев ДВОЕ: Robin Hood + Batman (= they). Сразу меняем has got → have got!',
            render: () => `
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('subj', '🦸‍♂️ Robin', 'purple')}
                ${wb26AgTok('subj2', '+ Batman (2 = they)', 'purple')}
                ${wb26AgTok('verb', 'have got', 'hot')}
                ${wb26AgTok('obj', 'cloaks.')}
              </div>
              <div class="wb26-ag-mood"><span class="wb26-ag-mood-pill ok">🔓 2 героя = they → have got</span></div>`
          }
        ]
      },
      {
        id: 'question',
        tab: '2. Вопрос-прыжок',
        audio: wb26Audio('have-parents'),
        audioLabel: 'Озвучка вопроса',
        hasArc: true,
        beats: [
          {
            sound: 'focus',
            note: 'Обычное предложение: «У твоих родителей есть машина.»',
            render: () => `
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('y', 'Your')}
                ${wb26AgTok('p', 'parents')}
                ${wb26AgTok('helper', 'have')}
                ${wb26AgTok('got', 'got')}
                ${wb26AgTok('a', 'a')}
                ${wb26AgTok('car', 'car')}
                ${wb26AgTok('punct', '.')}
              </div>`
          },
          {
            sound: 'focus',
            note: 'Parents с -s (мама И папа = they), поэтому берём have. Чтобы спросить, have готовится к прыжку!',
            render: () => `
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('y', 'Your')}
                ${wb26AgTok('p', 'parents (they)', 'blue')}
                ${wb26AgTok('helper', 'have', 'hot')}
                ${wb26AgTok('got', 'got')}
                ${wb26AgTok('a', 'a')}
                ${wb26AgTok('car', 'car')}
                ${wb26AgTok('punct', '.')}
              </div>`
          },
          {
            sound: 'lift',
            arcTarget: 'helper',
            note: 'Прыжок по дуге! Have перелетает вперёд перед your parents, а точка превращается в «?»!',
            render: () => `
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('helper', 'Have', 'hot', ' data-ag-arc="over"')}
                ${wb26AgTok('y', 'your')}
                ${wb26AgTok('p', 'parents', 'blue')}
                ${wb26AgTok('got', 'got')}
                ${wb26AgTok('a', 'a')}
                ${wb26AgTok('car', 'car')}
                ${wb26AgTok('punct', '?', 'good wb26-ag-flip-y')}
              </div>`
          }
        ]
      }
    ]
  },
  'wb26-plurals-this': {
    scenes: [
      {
        id: 'plurals',
        tab: '1. Живые окончания',
        audio: wb26Audio('ladies-toys'),
        audioLabel: 'Озвучка слов',
        subpills: [
          { label: 'y: lady / toy', beat: 0 },
          { label: 'f → ves', beat: 2 },
          { label: 'oo → ee', beat: 3 }
        ],
        beatAudio: b => (b === 2 ? wb26Audio('leaves-many') : b === 3 ? 'audio/2b/foot-p.mp3' : wb26Audio('ladies-toys')),
        extraAudios: [wb26Audio('leaves-many'), 'audio/2b/foot-p.mp3'],
        beats: [
          {
            sound: 'focus',
            note: 'Правило буквы Y! Перед y в слове lady стоит согласная d, а в слове toy — гласная o.',
            render: () => `<div class="wb26-ag-morph-grid">
              <div class="wb26-ag-morph-row">
                <div class="wb26-ag-morph-pic"><img src="img/w/2b/n/lady.webp" alt="Леди (одна)"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">d — согласная перед y</div>
                  <div class="wb26-ag-wordline" lang="en">
                    <span class="wb26-ag-part" data-ag-tok="l-stem">la</span>
                    <span class="wb26-ag-part hot" data-ag-tok="l-d">d</span>
                    <span class="wb26-ag-part" data-ag-tok="l-y">y</span>
                  </div>
                </div>
              </div>
              <div class="wb26-ag-morph-row">
                <div class="wb26-ag-morph-pic"><img src="img/w/2b/n/toy.webp" alt="Игрушка (одна)"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">o — гласная перед y</div>
                  <div class="wb26-ag-wordline" lang="en">
                    <span class="wb26-ag-part" data-ag-tok="t-stem">t</span>
                    <span class="wb26-ag-part blue" data-ag-tok="t-o">o</span>
                    <span class="wb26-ag-part" data-ag-tok="t-y">y</span>
                  </div>
                </div>
              </div>
            </div>`
          },
          {
            sound: 'morph',
            note: 'Согласная d отцепляет y и ставит -ies (ladies)! А гласная o защищает y щитом 🛡️ → просто +s (toys)!',
            render: () => `<div class="wb26-ag-morph-grid">
              <div class="wb26-ag-morph-row">
                <div class="wb26-ag-morph-pic"><img src="img/w/2b/n/two-ladies.webp" alt="Две леди"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">d + y → y уходит, -ies на место!</div>
                  <div class="wb26-ag-wordline" lang="en">
                    <span class="wb26-ag-part" data-ag-tok="l-stem">la</span>
                    <span class="wb26-ag-part hot" data-ag-tok="l-d">d</span>
                    <span class="wb26-ag-part drop" data-ag-tok="l-y">y</span>
                    <span class="wb26-ag-part good wb26-ag-flip-y" data-ag-tok="l-ies">-ies</span>
                  </div>
                </div>
              </div>
              <div class="wb26-ag-morph-row">
                <div class="wb26-ag-morph-pic"><img src="img/w/2b/n/two-toys.webp" alt="Две игрушки"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">🛡️ Гласная o защитила y → +s</div>
                  <div class="wb26-ag-wordline" lang="en">
                    <span class="wb26-ag-part" data-ag-tok="t-stem">t</span>
                    <span class="wb26-ag-part blue" data-ag-tok="t-o">🛡️o</span>
                    <span class="wb26-ag-part" data-ag-tok="t-y">y</span>
                    <span class="wb26-ag-part good" data-ag-tok="t-s">+s</span>
                  </div>
                </div>
              </div>
            </div>`
          },
          {
            sound: 'land',
            note: 'У слов на -f (leaf, scarf) буква f переворачивается в -ves: leaf → leaves!',
            render: () => `<div class="wb26-ag-morph-grid">
              <div class="wb26-ag-morph-row">
                <div class="wb26-ag-morph-pic"><img src="img/w/2b/n/leaf.webp" alt="Один лист"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">Было (1 лист):</div>
                  <div class="wb26-ag-wordline" lang="en">
                    <span class="wb26-ag-part">lea</span>
                    <span class="wb26-ag-part hot">f</span>
                  </div>
                </div>
              </div>
              <div class="wb26-ag-morph-row">
                <div class="wb26-ag-morph-pic"><img src="img/w/2b/n/two-leaves.webp" alt="Два листа"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">f → -ves (leaves):</div>
                  <div class="wb26-ag-wordline" lang="en">
                    <span class="wb26-ag-part">lea</span>
                    <span class="wb26-ag-part drop">f</span>
                    <span class="wb26-ag-part good wb26-ag-flip-y">-ves</span>
                  </div>
                </div>
              </div>
            </div>`
          },
          {
            sound: 'done',
            note: 'Особые слова foot и tooth: меняем две буквы oo в середине на ee (без -s в конце!): feet, teeth!',
            render: () => `<div class="wb26-ag-morph-grid">
              <div class="wb26-ag-morph-row">
                <div class="wb26-ag-morph-pic"><img src="img/w/2b/foot.webp" alt="Одна ступня"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">Было (1 ступня):</div>
                  <div class="wb26-ag-wordline" lang="en">
                    <span class="wb26-ag-part">f</span>
                    <span class="wb26-ag-part hot">oo</span>
                    <span class="wb26-ag-part">t</span>
                  </div>
                </div>
              </div>
              <div class="wb26-ag-morph-row">
                <div class="wb26-ag-morph-pic"><img src="img/w/2b/n/two-feet.webp" alt="Две ступни"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">oo → ee (без -s!):</div>
                  <div class="wb26-ag-wordline" lang="en">
                    <span class="wb26-ag-part">f</span>
                    <span class="wb26-ag-part good wb26-ag-flip-y">ee</span>
                    <span class="wb26-ag-part">t</span>
                  </div>
                </div>
              </div>
            </div>`
          }
        ]
      },
      {
        id: 'distance',
        tab: '2. Лупа: рядом / далеко',
        audio: 'audio/at-the-shop/doll.mp3',
        audioLabel: 'Озвучка: doll / trainers',
        beatAudio: b => (b === 1 ? 'audio/2b/trainers-p.mp3' : 'audio/at-the-shop/doll.mp3'),
        extraAudios: ['audio/2b/trainers-p.mp3'],
        interactiveDistance: true,
        beats: [
          {
            sound: 'focus',
            note: 'Двигай ползунок! 👉 Без лупы (рядом): один предмет — This is, много — These are.',
            render: () => wb26DistanceStageHtml(false)
          },
          {
            sound: 'morph',
            note: '🔍 Под лупой (далеко): один предмет — That is, много — Those are!',
            render: () => wb26DistanceStageHtml(true)
          }
        ]
      }
    ]
  },
  'wb26-rewrite': {
    scenes: [
      {
        id: 'wave',
        tab: 'Волна мн. числа (упр. 6)',
        audio: wb26Audio('those-women'),
        audioLabel: 'Озвучка готового предложения',
        beats: [
          {
            sound: 'focus',
            note: 'Упр. 6 (2): Было про ОДНУ женщину. Запустим волну слева направо и переделаем все 5 частей!',
            render: () => wb26RewriteStageHtml(0)
          },
          {
            sound: 'morph',
            note: '1️⃣ Волна пошла: That («та») превращается в Those («те»)!',
            render: () => wb26RewriteStageHtml(1)
          },
          {
            sound: 'morph',
            note: '2️⃣ Особое слово: woman → women [уи́мин] (буква a меняется на e)!',
            render: () => wb26RewriteStageHtml(2)
          },
          {
            sound: 'morph',
            note: '3️⃣ Женщин стало много (they) → has got меняется на have got!',
            render: () => wb26RewriteStageHtml(3)
          },
          {
            sound: 'vanish',
            note: '4️⃣ Артикль «a» значит «один» — для многого он лопается и исчезает (∅)!',
            render: () => wb26RewriteStageHtml(4)
          },
          {
            sound: 'done',
            note: '5️⃣ Цвет pink не меняется, а scarf → scarves (f → -ves)! Готово: Those women have got pink scarves.',
            render: () => wb26RewriteStageHtml(5)
          }
        ]
      }
    ]
  },
  'wb26-boss': {
    scenes: [
      {
        id: 'magnet',
        tab: '1. Магнит a → an',
        audio: wb26Audio('hundred-italian'),
        audioLabel: 'Озвучка: an Italian scarf',
        hasArc: true,
        beats: [
          {
            sound: 'focus',
            note: 'Упр. 9: порядок всегда 1) артикль a, 2) цвет/признак red, 3) предмет bicycle.',
            render: () => `
              <div class="wb26-ag-morph-row" style="margin-bottom:10px">
                <div class="wb26-ag-morph-pic"><img src="img/w/2b/bicycle.webp" alt="Велосипед"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">Порядок: 1. Артикль → 2. Цвет → 3. Предмет</div>
                  <div class="wb26-ag-sentence" style="justify-content:flex-start" lang="en">
                    ${wb26AgTok('art', 'a', 'hot')}
                    ${wb26AgTok('adj', 'red', 'purple')}
                    ${wb26AgTok('noun', 'bicycle')}
                  </div>
                </div>
              </div>`
          },
          {
            sound: 'focus',
            note: 'Артикль a никогда не прячется в середину после цвета — он всегда на 1-м месте!',
            render: () => `
              <div class="wb26-ag-slots">
                <div class="wb26-ag-pillar active"><div class="wb26-ag-pillar-lbl">1. Артикль</div>${wb26AgTok('art', 'a', 'hot')}</div>
                <div class="wb26-ag-pillar"><div class="wb26-ag-pillar-lbl">2. Признак</div>${wb26AgTok('adj', 'red', 'purple')}</div>
                <div class="wb26-ag-pillar"><div class="wb26-ag-pillar-lbl">3. Предмет</div>${wb26AgTok('noun', 'bicycle')}</div>
              </div>`
          },
          {
            sound: 'morph',
            note: 'Меняем на «итальянский шарф»! Слово Italian начинается с гласной буквы I — она тянет букву n!',
            render: () => `
              <div class="wb26-ag-dock">${wb26AgTok('n-mag', '🧲 +n от гласной I', 'magnet-blue')}</div>
              <div class="wb26-ag-morph-row">
                <div class="wb26-ag-morph-pic"><img src="img/at-the-shop/scarf.webp" alt="Шарф"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">Перед гласной I артиклю «a» нужна помощь:</div>
                  <div class="wb26-ag-sentence" style="justify-content:flex-start" lang="en">
                    ${wb26AgTok('art', 'a', 'hot')}
                    ${wb26AgTok('adj', '<span class="wb26-ag-vowel">I</span>talian', 'blue')}
                    ${wb26AgTok('noun', 'scarf')}
                  </div>
                </div>
              </div>`
          },
          {
            sound: 'land',
            arcTarget: 'n-mag',
            arcColor: 'blue',
            note: 'Магнит притянул букву n: получается an Italian scarf! (И Italian с большой буквы!)',
            render: () => `
              <div class="wb26-ag-dock"><span class="wb26-ag-tok ghost">гласная I → a стало an</span></div>
              <div class="wb26-ag-morph-row">
                <div class="wb26-ag-morph-pic"><img src="img/at-the-shop/scarf.webp" alt="Шарф"></div>
                <div class="wb26-ag-morph-body">
                  <div class="wb26-ag-morph-tag">✅ Гласная I → an</div>
                  <div class="wb26-ag-sentence" style="justify-content:flex-start" lang="en">
                    ${wb26AgTok('n-mag', 'an', 'magnet-blue', ' data-ag-arc="over"')}
                    ${wb26AgTok('adj', '<span class="wb26-ag-vowel">I</span>talian', 'blue')}
                    ${wb26AgTok('noun', 'scarf', 'good')}
                  </div>
                </div>
              </div>`
          }
        ]
      },
      {
        id: 'age',
        tab: '2. Возраст без have',
        audio: wb26Audio('dima-story'),
        audioLabel: 'Озвучка рассказа Димы',
        hasArc: true,
        beats: [
          {
            sound: 'focus',
            note: 'Ловушка упр. 11: по-русски «Мне 10 лет», но переводить словом have — ошибка!',
            render: () => `
              <div class="wb26-ag-dock"><span class="wb26-ag-tok ghost">🇷🇺 «Мне 10 лет.»</span></div>
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('i', 'I')}
                ${wb26AgTok('agev', 'have ❌', 'bad')}
                ${wb26AgTok('n10', '10')}
                ${wb26AgTok('yrs', 'years old.')}
              </div>`
          },
          {
            sound: 'vanish',
            note: 'Убираем have! Про возраст по-английски всегда говорим «я есть 10 лет» — с ’m!',
            render: () => `
              <div class="wb26-ag-dock">${wb26AgTok('am', '✨ ’m', 'good')}</div>
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('i', 'I')}
                ${wb26AgTok('agev', 'have', 'drop')}
                ${wb26AgTok('n10', '10')}
                ${wb26AgTok('yrs', 'years old.')}
              </div>`
          },
          {
            sound: 'done',
            arcTarget: 'am',
            note: 'Готово: I’m 10 years old! А 54 монеты из 22 стран = 54 coins from 22 countries.',
            render: () => `
              <div class="wb26-ag-dock"><span class="wb26-ag-tok ghost">возраст всегда через am / ’m</span></div>
              <div class="wb26-ag-sentence" lang="en">
                ${wb26AgTok('i', 'I', 'good joined-left')}
                ${wb26AgTok('am', '’m', 'good joined-right', ' data-ag-arc="over"')}
                ${wb26AgTok('n10', '10')}
                ${wb26AgTok('yrs', 'years old.')}
              </div>
              <div class="wb26-ag-mood"><span class="wb26-ag-mood-pill ok">✅ I’m 10 years old.</span></div>`
          }
        ]
      }
    ]
  }
};

function wb26DistanceStageHtml(isFar) {
  const cls = isFar ? ' far' : '';
  const p1 = isFar ? 'That' : 'This';
  const p2 = isFar ? 'Those' : 'These';
  const badge = isFar ? '<span class="wb26-dist-loupe-tag" aria-hidden="true">🔍</span>' : '';
  return `<div class="wb26-dist-controls">
    <div class="wb26-dist-labels">
      <button type="button" class="wb26-dist-end near${!isFar ? ' active' : ''}" data-dist-val="0">👉 Рядом</button>
      <button type="button" class="wb26-dist-end far${isFar ? ' active' : ''}" data-dist-val="1">🔍 Далеко</button>
    </div>
    <div class="wb26-dist-track-wrap">
      <input type="range" min="0" max="1" step="1" value="${isFar ? 1 : 0}" class="wb26-dist-range${cls}" aria-label="Расстояние: рядом или под лупой далеко">
    </div>
  </div>
  <div class="wb26-dist-cards">
    <div class="wb26-dist-row${cls}">
      <div class="wb26-dist-pic"><img src="img/at-the-shop/doll.webp" alt="Одна кукла">${badge}</div>
      <div class="wb26-ag-sentence" style="justify-content:flex-start" lang="en">
        ${wb26AgTok('p1', p1, isFar ? 'blue' : 'good')}
        ${wb26AgTok('s1', 'is a doll.')}
      </div>
    </div>
    <div class="wb26-dist-row${cls}">
      <div class="wb26-dist-pic"><img src="img/w/2b/n/two-trainers.webp" alt="Кроссовки">${badge}</div>
      <div class="wb26-ag-sentence" style="justify-content:flex-start" lang="en">
        ${wb26AgTok('p2', p2, isFar ? 'blue' : 'good')}
        ${wb26AgTok('s2', 'are trainers.')}
      </div>
    </div>
  </div>`;
}

function wb26RewriteStageHtml(beat) {
  const picSrc = beat >= 2 ? 'img/w/2b/n/two-women.webp' : 'img/w/2b/woman.webp';
  const picAlt = beat >= 2 ? 'Женщины' : 'Женщина';
  const t0 = beat >= 1 ? wb26AgTok('w0', 'Those', 'good') : wb26AgTok('w0', 'That');
  const t1 = beat >= 2 ? wb26AgTok('w1', 'women', 'good') : wb26AgTok('w1', 'woman');
  const t2 = beat >= 3 ? wb26AgTok('w2', 'have got', 'good') : wb26AgTok('w2', 'has got');
  const t3 = beat < 4
    ? wb26AgTok('w3', 'a', 'hot')
    : beat === 4
      ? wb26AgTok('w3', 'a ✨ ∅', 'drop')
      : '';
  const t4 = beat >= 5 ? wb26AgTok('w4', 'pink ✓', 'blue') : wb26AgTok('w4', 'pink');
  const t5 = beat >= 5 ? wb26AgTok('w5', 'scarves.', 'good') : wb26AgTok('w5', 'scarf.');

  return `<div class="wb26-ag-morph-row">
    <div class="wb26-ag-morph-pic"><img src="${picSrc}" alt="${picAlt}"></div>
    <div class="wb26-ag-morph-body">
      <div class="wb26-ag-morph-tag">${beat === 0 ? 'Было (одна женщина):' : beat < 5 ? `Волна изменений (${beat} / 5):` : '✅ Всё во множественном числе!'}</div>
      <div class="wb26-ag-sentence" style="justify-content:flex-start" lang="en">
        ${t0}${t1}${t2}${t3}${t4}${t5}
      </div>
    </div>
  </div>`;
}

function wb26MountStage(hostEl, unitId) {
  const stage = WB26_STAGES[unitId];
  if (!hostEl || !stage || !stage.scenes?.length) return null;

  let sceneIdx = 0;
  let beatIdx = 0;
  let playing = false;
  let slow = false;
  let timerId = null;
  let destroyed = false;

  const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const beatDelay = () => (slow ? 2400 : 1250);

  function stopPlayback() {
    playing = false;
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
  }

  function currentScene() {
    return stage.scenes[sceneIdx];
  }

  function renderShell() {
    const sc = currentScene();
    const tabsHtml = stage.scenes.length > 1
      ? `<div class="wb26-ag-tabs" role="tablist">
          ${stage.scenes.map((s, idx) => `<button type="button" class="wb26-ag-tab${idx === sceneIdx ? ' active' : ''}" data-ag-scene="${idx}" role="tab" aria-selected="${idx === sceneIdx}">${esc(s.tab)}</button>`).join('')}
        </div>`
      : '';

    const subHtml = sc.subpills
      ? `<div class="wb26-ag-subpills">
          ${sc.subpills.map(p => `<button type="button" class="wb26-ag-subpill" data-ag-jump="${p.beat}">${esc(p.label)}</button>`).join('')}
        </div>`
      : '';

    hostEl.innerHTML = `
      <div class="wb26-ag-head">
        <span class="wb26-ag-badge">🎬 Живое правило</span>
        <span class="wb26-ag-beat-count" id="wb26-ag-cnt"></span>
      </div>
      ${tabsHtml}
      ${subHtml}
      <div class="wb26-ag-canvas${sc.hasArc ? ' has-arc' : ''}" id="wb26-ag-canvas"></div>
      <div class="wb26-ag-note" id="wb26-ag-note" role="status"></div>
      <div class="wb26-ag-dots" id="wb26-ag-dots"></div>
      <div class="wb26-ag-controls">
        <button type="button" class="wb26-ag-btn primary" id="wb26-ag-play">▶ Показать движение</button>
        <button type="button" class="wb26-ag-btn step" id="wb26-ag-step">👣 По шагам</button>
        <button type="button" class="wb26-ag-btn" id="wb26-ag-replay">↻ Повторить</button>
        <button type="button" class="wb26-ag-btn${slow ? ' on' : ''}" id="wb26-ag-slow" aria-pressed="${slow}">🐢 Медленно (0.5×)</button>
        <button type="button" class="wb26-ag-btn" id="wb26-ag-audio">🔊 Озвучка</button>
      </div>`;

    hostEl.querySelectorAll('[data-ag-scene]').forEach(btn => {
      btn.onclick = () => {
        if (typeof sTap === 'function') sTap();
        stopPlayback();
        sceneIdx = +btn.dataset.agScene;
        beatIdx = 0;
        renderShell();
        renderBeat(false);
      };
    });

    hostEl.querySelectorAll('[data-ag-jump]').forEach(btn => {
      btn.onclick = () => {
        if (typeof sTap === 'function') sTap();
        stopPlayback();
        const target = +btn.dataset.agJump;
        beatIdx = target;
        renderBeat(true);
        if (target === 0 && currentScene().beats.length > 1) {
          scheduleNext(true);
        }
      };
    });

    document.getElementById('wb26-ag-play').onclick = () => {
      if (playing) {
        stopPlayback();
        updateControls();
        return;
      }
      if (beatIdx >= currentScene().beats.length - 1) {
        beatIdx = 0;
        renderBeat(false);
      }
      playing = true;
      updateControls();
      scheduleNext(false);
    };

    document.getElementById('wb26-ag-step').onclick = () => {
      stopPlayback();
      const total = currentScene().beats.length;
      beatIdx = (beatIdx + 1) % total;
      renderBeat(true);
    };

    document.getElementById('wb26-ag-replay').onclick = () => {
      stopPlayback();
      beatIdx = 0;
      renderBeat(false);
      if (!reducedMotion()) {
        playing = true;
        updateControls();
        timerId = setTimeout(() => stepForward(), slow ? 550 : 320);
      } else {
        beatIdx = currentScene().beats.length - 1;
        renderBeat(false);
      }
    };

    document.getElementById('wb26-ag-slow').onclick = () => {
      if (typeof sTap === 'function') sTap();
      slow = !slow;
      updateControls();
    };

    document.getElementById('wb26-ag-audio').onclick = e => {
      const scNow = currentScene();
      const src = typeof scNow.beatAudio === 'function' ? scNow.beatAudio(beatIdx) : scNow.audio;
      if (!src || typeof speak !== 'function') return;
      if (typeof sTap === 'function') sTap();
      speak(src, e.currentTarget);
    };
  }

  function updateControls() {
    const sc = currentScene();
    const total = sc.beats.length;
    const playBtn = document.getElementById('wb26-ag-play');
    const stepBtn = document.getElementById('wb26-ag-step');
    const slowBtn = document.getElementById('wb26-ag-slow');
    const cnt = document.getElementById('wb26-ag-cnt');
    const dots = document.getElementById('wb26-ag-dots');

    if (playBtn) {
      playBtn.classList.toggle('playing', playing);
      playBtn.textContent = playing ? '⏸ Пауза' : (beatIdx >= total - 1 ? '▶ Показать ещё раз' : '▶ Показать движение');
    }
    if (stepBtn) {
      stepBtn.textContent = `👣 По шагам (${beatIdx + 1}/${total})`;
    }
    if (slowBtn) {
      slowBtn.classList.toggle('on', slow);
      slowBtn.setAttribute('aria-pressed', String(slow));
    }
    if (cnt) {
      cnt.textContent = `Шаг ${beatIdx + 1} из ${total}`;
    }
    if (dots) {
      dots.innerHTML = sc.beats.map((_, i) =>
        `<button type="button" class="wb26-ag-dot ${i < beatIdx ? 'done' : i === beatIdx ? 'now' : ''}" data-ag-dot="${i}" aria-label="Шаг ${i + 1}"></button>`).join('');
      dots.querySelectorAll('[data-ag-dot]').forEach(dot => {
        dot.onclick = () => {
          stopPlayback();
          beatIdx = +dot.dataset.agDot;
          renderBeat(true);
        };
      });
    }
    hostEl.querySelectorAll('[data-ag-jump]').forEach((btn, i) => {
      const j = +btn.dataset.agJump;
      const isAct = (i === 0 && beatIdx <= 1) || beatIdx === j;
      btn.classList.toggle('active', isAct);
    });
  }

  function renderBeat(animateMove) {
    if (destroyed || !hostEl.isConnected) return;
    const sc = currentScene();
    const beat = sc.beats[beatIdx];
    const canvasEl = document.getElementById('wb26-ag-canvas');
    const noteEl = document.getElementById('wb26-ag-note');
    if (!canvasEl || !noteEl) return;

    const prevRects = new Map();
    if (animateMove) {
      canvasEl.querySelectorAll('[data-ag-tok]').forEach(el => {
        prevRects.set(el.dataset.agTok, {
          rect: el.getBoundingClientRect(),
          text: el.textContent
        });
      });
    }

    canvasEl.innerHTML = beat.render();
    noteEl.textContent = beat.note;
    updateControls();

    if (animateMove && beat.sound) {
      wb26AgSound(beat.sound);
    }

    if (sc.interactiveDistance) {
      const range = canvasEl.querySelector('.wb26-dist-range');
      if (range) {
        range.oninput = () => {
          stopPlayback();
          const next = +range.value;
          if (next !== beatIdx) {
            beatIdx = next;
            renderBeat(true);
          }
        };
      }
      canvasEl.querySelectorAll('[data-dist-val]').forEach(btn => {
        btn.onclick = () => {
          stopPlayback();
          const next = +btn.dataset.distVal;
          if (next !== beatIdx) {
            beatIdx = next;
            renderBeat(true);
          }
        };
      });
    }

    if (animateMove && !reducedMotion() && prevRects.size && typeof canvasEl.animate === 'function') {
      const speedMul = slow ? 1.85 : 1;
      const box = canvasEl.getBoundingClientRect();

      canvasEl.querySelectorAll('[data-ag-tok]').forEach(el => {
        const before = prevRects.get(el.dataset.agTok);
        const after = el.getBoundingClientRect();
        if (before) {
          const dx = before.rect.left - after.left;
          const dy = before.rect.top - after.top;
          if (el.dataset.agArc === 'over') {
            el.animate([
              { transform: `translate(${dx}px, ${dy}px) scale(1.04)`, opacity: 0.92 },
              { transform: `translate(${(dx * 0.45).toFixed(1)}px, ${(Math.min(dy, 0) - 30).toFixed(1)}px) scale(1.08)`, opacity: 1, offset: 0.48 },
              { transform: 'none', opacity: 1 }
            ], { duration: Math.round(580 * speedMul), easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
          } else if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 || before.text !== el.textContent) {
            el.animate([
              { transform: `translate(${dx}px, ${dy}px)`, opacity: before.text === el.textContent ? 1 : 0.45 },
              { transform: 'none', opacity: 1 }
            ], { duration: Math.round(420 * speedMul), easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
          }
        } else {
          el.animate([
            { transform: 'scale(0.92) translateY(6px)', opacity: 0 },
            { transform: 'none', opacity: 1 }
          ], { duration: Math.round(300 * speedMul), easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
        }
      });

      if (beat.arcTarget && box.width > 10) {
        const before = prevRects.get(beat.arcTarget);
        const afterEl = canvasEl.querySelector(`[data-ag-tok="${beat.arcTarget}"]`);
        if (before && afterEl) {
          const after = afterEl.getBoundingClientRect();
          const x1 = before.rect.left - box.left + before.rect.width / 2;
          const y1 = before.rect.top - box.top + before.rect.height / 2;
          const x2 = after.left - box.left + after.width / 2;
          const y2 = after.top - box.top + after.height / 2;
          const cx = (x1 + x2) / 2;
          const cy = Math.max(8, Math.min(y1, y2) - 34);
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.setAttribute('class', `wb26-ag-arc${beat.arcColor ? ' ' + beat.arcColor : ''}`);
          svg.setAttribute('viewBox', `0 0 ${Math.round(box.width)} ${Math.round(box.height)}`);
          svg.setAttribute('aria-hidden', 'true');
          const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          p.setAttribute('d', `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
          svg.appendChild(p);
          canvasEl.appendChild(svg);
          svg.animate([{ opacity: 0 }, { opacity: 0.9, offset: 0.3 }, { opacity: 0 }], { duration: Math.round(760 * speedMul), fill: 'forwards' });
        }
      }
    }
  }

  function stepForward() {
    if (destroyed || !hostEl.isConnected || !playing) return;
    const total = currentScene().beats.length;
    if (beatIdx < total - 1) {
      beatIdx++;
      renderBeat(true);
      if (beatIdx < total - 1) {
        timerId = setTimeout(stepForward, beatDelay());
      } else {
        playing = false;
        updateControls();
      }
    } else {
      playing = false;
      updateControls();
    }
  }

  function scheduleNext(oneStepOnly) {
    if (reducedMotion()) {
      playing = false;
      beatIdx = currentScene().beats.length - 1;
      renderBeat(false);
      return;
    }
    if (oneStepOnly) return;
    timerId = setTimeout(stepForward, slow ? 650 : 380);
  }

  renderShell();
  renderBeat(false);

  return {
    destroy() {
      destroyed = true;
      stopPlayback();
    }
  };
}

// ====== Мини-волна для обратной связи в упр. 6 ======
function wb26MiniWaveHtml(wave) {
  if (!wave || !wave.length) return '';
  return `<div class="wb26-mini-wave">
    <div class="wb26-mini-wave-head">
      <span class="wb26-mini-wave-title">🌊 Волна превращения во мн. число:</span>
      <button type="button" class="wb26-mini-wave-replay" id="wb26-mw-replay">↻ Волна ещё раз</button>
    </div>
    <div class="wb26-mini-wave-row" lang="en" id="wb26-mw-row">
      ${wave.map(([before, , kind], i) => `<span class="wb26-mw-tok" data-mw="${i}" data-kind="${esc(kind)}">${esc(before)}</span>`).join('')}
    </div>
  </div>`;
}

function wb26RunMiniWave(container, wave) {
  if (!container || !wave || !wave.length) return;
  const row = container.querySelector('#wb26-mw-row');
  if (!row) return;
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const timers = [];

  const applyStep = (el, [, after, kind]) => {
    if (kind === 'drop') {
      el.textContent = '∅';
      el.className = 'wb26-mw-tok dropped';
    } else if (kind === 'change') {
      el.textContent = after;
      el.className = 'wb26-mw-tok changed';
    } else {
      el.textContent = after;
      el.className = 'wb26-mw-tok';
    }
  };

  const play = () => {
    timers.splice(0).forEach(clearTimeout);
    const chips = [...row.querySelectorAll('.wb26-mw-tok')];
    if (reduced) {
      chips.forEach((el, i) => applyStep(el, wave[i]));
      return;
    }
    chips.forEach((el, i) => {
      el.textContent = wave[i][0];
      el.className = 'wb26-mw-tok';
    });
    wave.forEach((item, i) => {
      const tid = setTimeout(() => {
        if (!row.isConnected) return;
        applyStep(chips[i], item);
        if (typeof chips[i].animate === 'function') {
          chips[i].animate([{ transform: 'scale(0.92)' }, { transform: 'scale(1.06)', offset: 0.5 }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
        }
      }, 160 + i * 240);
      timers.push(tid);
    });
  };

  const btn = container.querySelector('#wb26-mw-replay');
  if (btn) btn.onclick = () => { if (typeof sTap === 'function') sTap(); play(); };
  play();
}

// ====== Разминка-введение (живая сцена правила + 2 интерактивных шага) ======
function wb26Intro(index) {
  if (window._wb26StopStage) window._wb26StopStage();
  const unit = UNITS[index];
  const steps = WB26_WARMUPS[unit.id] || [];
  let stepIdx = 0;
  const solved = steps.map(() => false);

  app.innerHTML = `<div class="wrap">
    <div class="lbar"><button class="iconbtn" id="x" aria-label="Назад на карту">${IC.close}</button></div>
    ${TEST ? '<div class="testbar"><button id="tSkip">⏭ Пропустить разминку</button></div>' : ''}
    <main class="intro wb26-intro">
      <div class="wb26-intro-hero">
        <div class="wb26-intro-art">${unit.art || wb26Cat('hi', 'Кот')}</div>
        <div>
          <h1>${esc(unit.name)}</h1>
          <p class="pc2-reference">${esc(unit.ref)}</p>
        </div>
      </div>
      <section id="wb26-stage-host" class="wb26-ag-stage" aria-label="Анимированное правило"></section>
      <section id="wb26-warmup-host"></section>
    </main>
  </div>
  <div class="bottom"><div class="wrap">
    <button class="btn" id="go" style="background:${unit.c};box-shadow:0 4px 0 ${unit.cd}" disabled>Выполни шаг разминки</button>
  </div></div>`;

  const stageCtrl = wb26MountStage(document.getElementById('wb26-stage-host'), unit.id);
  window._wb26StopStage = () => {
    stageCtrl?.destroy();
    window._wb26StopStage = null;
  };

  document.getElementById('x').onclick = () => { window._wb26StopStage?.(); home(); };
  if (TEST) {
    const sk = document.getElementById('tSkip');
    if (sk) sk.onclick = () => { sTap(); window._wb26StopStage?.(); lesson(index); };
  }

  function renderWarmup() {
    const host = document.getElementById('wb26-warmup-host');
    const goBtn = document.getElementById('go');
    if (!host || !goBtn) return;

    const st = steps[stepIdx];
    const allDone = solved.every(Boolean);
    const stepDone = solved[stepIdx];

    let interactive = '';
    if (st.kind === 'tap-word') {
      interactive = `<div class="wb26-sentence-box"><div class="wb26-word-chips" lang="en">
        ${st.tokens.map((tok, i) => `<button type="button" class="wb26-wchip${stepDone && st.acceptTokens.includes(tok) ? ' right' : ''}" data-tok="${i}">${esc(tok)}</button>`).join('')}
      </div></div>`;
    } else {
      interactive = `<div class="wb26-cat-mistake">${st.catLine}</div>
        <div class="wb26-fix-opts">
          ${st.opts.map((o, i) => `<button type="button" class="wb26-fix-btn${stepDone && o.ok ? ' right' : ''}" data-fix="${i}">${esc(o.text)}</button>`).join('')}
        </div>`;
    }

    host.innerHTML = `<div class="wb26-warmup-card">
      <div class="wb26-warmup-head">
        <span class="wb26-step-pill">⚡ Разминка · шаг ${stepIdx + 1} из ${steps.length}</span>
        <div class="wb26-step-dots">${steps.map((_, i) => `<span class="wb26-step-dot ${solved[i] ? 'done' : i === stepIdx ? 'now' : ''}"></span>`).join('')}</div>
      </div>
      <p class="wb26-warmup-task">${esc(st.task)}</p>
      ${interactive}
      <div id="wb26-wfb">${stepDone ? `<div class="wb26-warmup-fb ok">✅ ${esc(st.okText)}</div>` : ''}</div>
      ${st.pron ? wb26PronHtml(st.pron) : ''}
      ${st.audio ? `<button type="button" class="wb26-audio-pill" data-wb-audio="${esc(st.audio)}">${IC.waveic} Послушать фразу</button>` : ''}
    </div>`;

    wb26BindAudio(host);

    goBtn.disabled = !stepDone;
    goBtn.textContent = allDone
      ? (unit.boss ? 'В финальный бой! 🚀' : 'К заданиям! →')
      : (stepDone ? `Шаг ${stepIdx + 2} из ${steps.length} →` : 'Выполни шаг разминки');

    if (stepDone && !allDone) {
      goBtn.onclick = () => { sTap(); stepIdx = Math.min(stepIdx + 1, steps.length - 1); renderWarmup(); };
    } else if (allDone) {
      goBtn.onclick = () => { sTap(); window._wb26StopStage?.(); lesson(index); };
    }

    const fb = document.getElementById('wb26-wfb');
    if (st.kind === 'tap-word') {
      host.querySelectorAll('.wb26-wchip').forEach(btn => {
        btn.onclick = () => {
          if (solved[stepIdx]) return;
          const tok = st.tokens[+btn.dataset.tok];
          if (st.acceptTokens.includes(tok)) {
            solved[stepIdx] = true;
            sGood();
            renderWarmup();
            document.getElementById('wb26-wfb')?.scrollIntoView({ block: 'nearest' });
          } else {
            sTap();
            btn.classList.remove('wrong');
            void btn.offsetWidth;
            btn.classList.add('wrong');
            fb.innerHTML = `<div class="wb26-warmup-fb nudge">💡 ${esc(st.nudge)}</div>`;
            fb.scrollIntoView({ block: 'nearest' });
          }
        };
      });
    } else {
      host.querySelectorAll('.wb26-fix-btn').forEach(btn => {
        btn.onclick = () => {
          if (solved[stepIdx]) return;
          const opt = st.opts[+btn.dataset.fix];
          if (opt.ok) {
            solved[stepIdx] = true;
            sGood();
            renderWarmup();
            document.getElementById('wb26-wfb')?.scrollIntoView({ block: 'nearest' });
          } else {
            sTap();
            btn.classList.remove('wrong');
            void btn.offsetWidth;
            btn.classList.add('wrong');
            fb.innerHTML = `<div class="wb26-warmup-fb nudge">💡 ${esc(st.nudge)}</div>`;
            fb.scrollIntoView({ block: 'nearest' });
          }
        };
      });
    }
  }

  renderWarmup();
  window.scrollTo(0, 0);
}

// ====== Сворачиваемая «📌 Шпаргалка» внутри вопроса ======
function wb26CheatDrawer(levelId, q) {
  const cheat = WB26_CHEATS[levelId];
  if (!cheat) return '';
  return `<details class="wb26-cheat">
    <summary><span>📌 Шпаргалка · правило и слова</span><span class="wb26-cheat-arrow">▼</span></summary>
    <div class="wb26-cheat-body">
      ${q.hint ? `<div class="wb26-cheat-tip"><b>💡 Подсказка к номеру:</b> ${esc(q.hint)}</div>` : ''}
      <ul class="wb26-rule-list">${cheat.rules.map(r => `<li>${r}</li>`).join('')}</ul>
      ${cheat.pron ? `<div class="wb26-cheat-pron-label">🔊 Послушать трудные слова:</div>${wb26PronHtml(cheat.pron)}` : ''}
    </div>
  </details>`;
}

// ====== Диагностика конкретной ошибки (Duolingo Explain My Answer) ======
function wb26DiagnoseWrong(q, rawInput) {
  if (q.type === 'choice' && L.ans !== null && q.trapWhy) {
    const chosen = q.opts[L.ans];
    if (q.trapWhy[chosen]) return q.trapWhy[chosen];
  }
  if (q.type === 'build' && typeof q.diagnose === 'function') {
    const built = L.ans.map(k => q.tiles[k]).join(' ');
    return q.diagnose(built) || '';
  }
  if (q.type === 'text' && typeof q.diagnose === 'function') {
    return q.diagnose(String(rawInput || '').trim()) || '';
  }
  return '';
}

// ====== Экран вопроса для миссии Леры ======
function wb26Ask() {
  if (window._wb26StopStage) window._wb26StopStage();
  if (player) player.pause();
  if (!L.queue.length) return wb26Finish();
  const q = L.q = L.queue[0];
  L.ans = q.type === 'build' ? [] : null;
  L.hintShown = false;
  L.locked = false;

  const pct = Math.round(L.ok / Math.max(L.total, 1) * 100);
  let body = '';
  const tag = q.book ? `<span class="tag">из учебника · ${esc(q.book)}</span>` : '';

  if (q.audio) {
    body += `<div class="wb26-listen-row">
      <button type="button" class="wb26-audio-pill main" id="pl" data-wb-audio="${esc(q.audio)}">${IC.waveic} Послушать</button>
    </div>`;
  }
  body += `<p class="prompt">${fmt(q.prompt)}</p>`;
  if (q.pron) body += wb26PronHtml(q.pron);
  if (q.wb26Makeover) body += wb26MakeoverHtml(q.wb26Makeover);
  if (q.wb26Gap) body += wb26GapHtml(q.wb26Gap);
  if (q.show) body += q.show;
  if (q.ru) body += `<p class="ru">${esc(q.ru)}</p>`;

  if (q.type === 'choice') {
    body += `<div class="opts">${q.opts.map((o, k) => `<button type="button" class="opt wb26-opt" data-o="${k}"><span class="n">${k + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  } else if (q.type === 'build') {
    body += `<div class="lineup empty" id="line"></div>
      <div class="bank">${q.tiles.map((t, k) => `<button type="button" class="tile wb26-tile" data-t="${k}">${esc(t)}</button>`).join('')}</div>`;
  } else {
    body += `<input class="tin" id="tin" aria-label="${esc(q.inputNote || 'Напиши ответ')}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="напиши слово">
      <p class="tinhelp">${esc(q.inputNote || 'Большие буквы не важны.')}</p>`;
  }

  body += wb26CheatDrawer(L.u.id, q);

  app.innerHTML = `<div class="wrap">
    <div class="lbar">
      <button class="iconbtn" id="x" aria-label="Выйти">${IC.close}</button>
      <div class="prog" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(pct, 3)}%"></i></div>
      ${L.hearts !== null ? `<div class="hearts">${IC.heart}${L.hearts}</div>` : ''}
    </div>
    <div class="combo"><span class="${L.combo >= 3 ? 'fire' : ''}">${L.combo >= 3 ? `${L.combo} подряд — огонь! 🔥` : ''}</span></div>
    ${TEST ? '<div class="testbar"><button id="tOk">✓ Верно</button><button id="tBad">✗ Ошибка</button><button id="tWin">⏭ Весь уровень</button></div>' : ''}
    <div class="qbody wb26-qbody" id="qb">${tag ? '<div>' + tag + '</div>' : ''}${body}</div>
  </div>
  <div class="bottom" id="bt"><div class="wrap"><button class="btn" id="chk" disabled>Проверить</button></div></div>
  <div class="sheet" id="sh"></div>`;

  document.getElementById('x').onclick = () => yesNo('Выйти из уровня?', 'Выйти', home);
  wb26BindAudio(app);

  function updateSlots(selectedText) {
    const slots = [...app.querySelectorAll('.wb26-slot')];
    if (!slots.length) return;
    if (!selectedText) {
      slots.forEach(s => { s.textContent = '___'; s.classList.remove('filled'); });
      return;
    }
    const parts = selectedText.split(' … ');
    slots.forEach((s, idx) => {
      const val = parts[idx] ?? parts[0] ?? '___';
      s.textContent = val;
      s.classList.add('filled');
    });
  }

  function submit(forceRight) {
    if (L.locked) return;
    if (typeof forceRight === 'boolean') {
      if (q.type === 'choice') L.ans = forceRight ? q.correct : (q.correct + 1) % q.opts.length;
      else if (q.type === 'text') L.ans = forceRight ? q.accept[0] : 'zzz';
      else if (forceRight) {
        const used = new Set();
        L.ans = (q.right || q.accept[0].split(' ')).map(t => {
          const k = q.tiles.findIndex((x, i) => x === t && !used.has(i));
          used.add(k);
          return k;
        });
      } else {
        L.ans = q.tiles.map((_, k) => k);
      }
    }

    if (player) player.pause();
    const rawInput = q.type === 'text' ? String(L.ans || '').trim() : '';
    const good = isRight();
    L.locked = true;
    L.queue.shift();
    if (!L.seen.has(q)) { L.seen.add(q); if (!good && q.qid) L.wrong.push(q.qid); }

    let face = good ? 'yes' : 'oops';
    let fcls = good ? 'jump' : 'wobble';
    let joke = '';
    const trapHtml = good ? '' : wb26DiagnoseWrong(q, rawInput);

    if (good) {
      L.ok++;
      L.combo++;
      L.bad = 0;
      L.best = Math.max(L.best, L.combo);
      updateSlots(q.type === 'choice' ? q.opts[q.correct] : '');
      if (L.combo === 6 || L.combo === 7) {
        s67();
        face = 'six7';
        fcls = 'six7';
        joke = 'Сикс-севен подряд! 🤷 Засчитано.';
      } else if (L.combo >= 3) sCombo(L.combo);
      else sGood();
    } else {
      L.mist++;
      L.combo = 0;
      L.bad++;
      sBad();
      if (L.hearts !== null) L.hearts--;
      L.queue.push(q);
      document.getElementById('qb').classList.add('shake');
      updateSlots(q.type === 'choice' ? q.opts[q.correct] : '');
      joke = L.bad >= 2
        ? 'Спокойно! Открой 📌 Шпаргалку в задании — это задание вернётся в конце, и ты его закроешь!'
        : 'Ничего страшного — задание вернётся в конце уровня!';
    }

    const praise = pick(['Отлично!', 'Верно!', 'Супер!', 'Точно!', 'Красота!']);
    const afterClip = q.audioAfter || q.audio;
    const waveBlock = q.wb26Wave ? wb26MiniWaveHtml(q.wb26Wave) : '';
    const rt = rightText();
    const rtDot = /[.!?]$/.test(rt) ? '' : '.';
    const whyBlock = good
      ? `${waveBlock}${q.why}`
      : `${trapHtml ? `<div class="wb26-trap-why">🎯 ${trapHtml}</div>` : ''}${waveBlock}Правильно: <b>${rt}</b>${rtDot}<br>${q.why}`;

    const sh = document.getElementById('sh');
    sh.className = 'sheet wb26-sheet ' + (good ? 'ok' : 'bad');
    sh.innerHTML = `<div class="wrap"><div class="row">${pic(face, fcls)}<div style="flex:1">
      <h3>${good ? IC.check + praise : IC.cross + 'Почти!'}</h3>
      ${joke ? `<p class="joke">${joke}</p>` : ''}
      <div class="why">${whyBlock}</div>
      ${afterClip ? `<button type="button" class="again" id="ag2">${IC.waveic} послушать ответ</button>` : ''}
    </div></div><button class="btn" id="nx">${!good && L.hearts === 0 ? 'Ой…' : 'Дальше'}</button></div>`;

    if (q.wb26Wave) wb26RunMiniWave(sh, q.wb26Wave);

    document.getElementById('bt').style.visibility = 'hidden';
    requestAnimationFrame(() => sh.classList.add('show'));
    const p = app.querySelector('.prog i');
    if (p) p.style.width = Math.max(Math.round(L.ok / Math.max(L.total, 1) * 100), 3) + '%';
    const h = app.querySelector('.hearts');
    if (h) h.innerHTML = IC.heart + L.hearts;

    const a2 = document.getElementById('ag2');
    if (a2 && afterClip) a2.onclick = () => speak(afterClip, a2);
    document.getElementById('nx').onclick = () => {
      L.locked = false;
      if (L.hearts === 0) return wb26Lost();
      wb26Ask();
    };
    document.getElementById('nx').focus({ preventScroll: true });
  }

  document.getElementById('chk').onclick = () => submit();
  window._wb26Submit = () => submit();
  if (TEST) {
    document.getElementById('tOk').onclick = () => submit(true);
    document.getElementById('tBad').onclick = () => submit(false);
    document.getElementById('tWin').onclick = () => { L.queue = [L.queue[0]]; L.total = L.ok + 1; submit(true); };
  }

  if (q.type === 'choice') {
    app.querySelectorAll('.opt').forEach(b => {
      b.onclick = () => {
        if (L.locked) return;
        sTap();
        L.ans = +b.dataset.o;
        app.querySelectorAll('.opt').forEach(o => o.classList.toggle('sel', o === b));
        updateSlots(q.opts[L.ans]);
        ready();
      };
    });
  } else if (q.type === 'build') {
    const redrawBuild = () => {
      const line = document.getElementById('line');
      line.classList.toggle('empty', !L.ans.length);
      line.innerHTML = L.ans.map((k, p) => `<button type="button" class="tile wb26-tile" data-p="${p}">${esc(q.tiles[k])}</button>`).join('');
      line.querySelectorAll('.tile').forEach(b => {
        b.onclick = () => {
          const k = L.ans.splice(+b.dataset.p, 1)[0];
          app.querySelector(`.bank .tile[data-t="${k}"]`).classList.remove('used');
          redrawBuild();
        };
      });
      ready();
    };
    app.querySelectorAll('.bank .tile').forEach(b => {
      b.onclick = () => {
        if (L.locked) return;
        sTap();
        L.ans.push(+b.dataset.t);
        b.classList.add('used');
        redrawBuild();
      };
    });
  } else {
    const t = document.getElementById('tin');
    t.oninput = () => { L.ans = t.value; ready(); };
    t.onkeydown = e => {
      if (e.key === 'Enter' && !document.getElementById('chk').disabled) {
        e.preventDefault();
        t.blur();
        submit();
      }
    };
  }
  window.scrollTo(0, 0);
}

function wb26Lost() {
  app.innerHTML = `<div class="wrap"><div class="done-screen wb26-done-screen">${pic('oops')}
    <h1 style="color:var(--red)">Сердечки кончились</h1>
    <p>Ничего страшного! Босс хитрый, но ты уже вспомнила большую часть слов. Отдышись и попробуй ещё раз!</p>
  </div></div>
  <div class="bottom"><div class="wrap" style="display:flex;flex-direction:column;gap:12px">
    <button class="btn red" id="again">Попробовать ещё раз</button>
    <button class="btn ghost" id="hm">На карту миссии</button>
  </div></div>`;
  document.getElementById('again').onclick = () => lesson(L.i);
  document.getElementById('hm').onclick = home;
  window.scrollTo(0, 0);
}

// ====== Экран победы + «✍️ Готово для листа!» ======
function wb26Finish() {
  const first = L.total;
  const acc = Math.round(first / Math.max(first + L.mist, 1) * 100);
  const stars = L.mist === 0 ? 3 : L.mist <= 2 ? 2 : 1;
  const xp = 10 + first + (L.u.boss ? 20 : 0) + (stars === 3 ? 5 : 0);
  const sec = Math.round((Date.now() - L.t0) / 1000);
  save.xp += xp;
  save.u[L.u.id] = Math.max(save.u[L.u.id] || 0, stars);
  save.t = save.t || {};
  save.t[L.u.id] = Date.now();
  store();
  queueResult({
    pupil: save.pupil,
    level: L.u.id,
    levelName: (L.u.reportPrefix || '') + L.u.name,
    stars,
    sec,
    mist: L.mist,
    wrong: L.wrong,
    at: new Date().toISOString()
  });

  const guide = WB26_PAPER_GUIDE[L.u.id];
  const paperDone = wb26GetPaperDone();
  const guideHtml = guide ? `<section class="wb26-paper-card" aria-label="Готово для листа A4">
    <div class="wb26-paper-head">
      <span class="wb26-paper-badge">✍️ Готово для листа!</span>
      <span class="wb26-paper-count" id="wb26-paper-cnt"></span>
    </div>
    <p class="wb26-paper-sub"><b>${esc(guide.title)}</b> — отмечай галочкой, когда перепишешь на свой печатный лист A4:</p>
    <div class="wb26-paper-list">
      ${guide.items.map(it => `<label class="wb26-paper-item${paperDone[it.id] ? ' checked' : ''}">
        <input type="checkbox" data-paper-id="${esc(it.id)}" ${paperDone[it.id] ? 'checked' : ''}>
        <div><b>${esc(it.label)}:</b> <span lang="en">${esc(it.text)}</span></div>
      </label>`).join('')}
    </div>
  </section>` : '';

  app.innerHTML = `<div class="wrap"><div class="done-screen wb26-done-screen">
    ${pic('win')}
    <h1>${L.u.boss ? 'Вся рабочая тетрадь готова! 🏆' : 'Уровень пройден!'}</h1>
    <p>${stars === 3 ? 'Ни одной ошибки — идеально!' : L.mist ? `Ошибок: ${L.mist}. Все трудные места уже проработаны!` : ''}</p>
    <div class="bigstars">${[1, 2, 3].map(k => `<span class="pop" style="color:${k <= stars ? 'var(--gold)' : 'var(--line)'};animation-delay:${k * .15}s">${IC.star.replace('class="ic"', '')}</span>`).join('')}</div>
    <div class="res">
      <div style="--c:var(--gold)"><b>Очки</b><span>${IC.bolt}+${xp}</span></div>
      <div style="--c:var(--green)"><b>Точность</b><span>${acc}%</span></div>
      <div style="--c:var(--blue)"><b>Время</b><span>${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}</span></div>
    </div>
    ${L.best >= 3 ? `<p>Лучшая серия: ${L.best} подряд! 🔥</p>` : ''}
    ${guideHtml}
    ${L.u.boss ? '<div class="cher">' + pic('cherLunch', 'ph') + '<span>Черемша гордится тобой! Осталось переписать на лист A4 и сдать Регине Александровне!</span></div>' : ''}
  </div></div>
  <div class="bottom"><div class="wrap" style="display:flex;flex-direction:column;gap:12px">
    ${L.u.boss ? '<button class="btn blue" id="mn">Мой результат для учителя</button>' : ''}
    <button class="btn" id="hm">На карту миссии</button>
  </div></div>`;

  const updateCnt = () => {
    if (!guide) return;
    const cur = wb26GetPaperDone();
    const n = guide.items.filter(it => cur[it.id]).length;
    const el = document.getElementById('wb26-paper-cnt');
    if (el) el.textContent = `${n} из ${guide.items.length} на листе`;
  };
  app.querySelectorAll('input[data-paper-id]').forEach(cb => {
    cb.onchange = () => {
      wb26SetPaperItem(cb.dataset.paperId, cb.checked);
      cb.closest('.wb26-paper-item')?.classList.toggle('checked', cb.checked);
      if (cb.checked) sTap();
      updateCnt();
    };
  });
  updateCnt();

  document.getElementById('hm').onclick = home;
  const mn = document.getElementById('mn');
  if (mn) mn.onclick = mine;
  if (L.u.boss) { sSong(); confetti(); setTimeout(confetti, 1600); }
  else { sWin(); confetti(); }
  window.scrollTo(0, 0);
}

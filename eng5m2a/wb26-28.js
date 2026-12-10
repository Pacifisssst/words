// ====== Личная миссия Леры · Spotlight 5 Workbook (стр. 26–28) ======
// Видна только по коду Леры (valeri / FWUK) и в режиме учителя (?test).
const WB26_CHAPTER = 'wb26-28';
const WB26_RELEASE = '2026-12-10-wb26';
const WB26_TITLE = 'Моя миссия · РТ с. 26–28';

const WB26_CARD = {
  id: WB26_CHAPTER,
  label: '26–28',
  title: WB26_TITLE,
  sub: 'Личный тренажёр по Spotlight 5 Workbook · 5 шагов с подсказками',
  c: '#0f766e',
  cd: '#0a534d',
  release: WB26_RELEASE,
  onlyFor: ['valeri']
};

const wb26Img = (src, alt = '') => `<img src="${esc(src)}" alt="${esc(alt)}">`;
const wb26Obj = (name, alt = '') => wb26Img('img/w/2b/' + name + '.webp', alt);
const wb26Cat = (name, alt = '') => wb26Img('img/w/cat-' + name + '.webp', alt);
const wb26Duck = (dist, num) => wb26Img(
  `img/lesson-2b/duck-${dist}-${num}.webp`,
  (num === 'one' ? 'Одна утка' : 'Две утки') + (dist === 'near' ? ' рядом.' : ' далеко.')
);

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
    ru: extra.ru || ''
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
    inputNote: extra.inputNote || 'Напиши слово по-английски.'
  };
}

function wb26HeroesTable(highlightCols = []) {
  const hl = col => (highlightCols.includes(col) ? ' class="hl"' : '');
  const cell = (col, ok) => `<td${hl(col)}><span class="${ok ? 'yes' : 'no'}">${ok ? '✓' : '✗'}</span></td>`;
  return `<div class="wb26-tbl-wrap">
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

function wb26Bug(sentence) {
  return `<div class="wb26-bug-card">
    <div class="wb26-bug-label">🐞 Найди и исправь ошибку</div>
    <div class="wb26-bug-text" lang="en">${esc(sentence)}</div>
  </div>`;
}

// ====== Уровень 1: Welcome to Wellington (РТ с. 26 · упр. 1–3) ======
function wb26WellingtonQuestions() {
  return [
    choice({
      book: 'РТ с. 26 · упр. 1',
      qid: 'wellington-country',
      prompt: 'Which country is Wellington the capital of?',
      ru: 'Столицей какой страны является Веллингтон? Прочитай первую строчку.',
      show: wb26Postcard('Welcome to Wellington, the capital city of <mark>New Zealand</mark>. There’s something for everyone here.'),
      opts: ['New Zealand', 'Australia', 'the UK', 'Canada'],
      why: 'В первой строчке прямо написано: «the capital city of <b>New Zealand</b>» (Новая Зеландия).',
      hint: 'Посмотри на выделенное название страны в первой строчке.'
    }),
    choice({
      book: 'РТ с. 26 · упр. 2a (1)',
      qid: 'wellington-gap-1',
      prompt: 'Вставь пропущенное слово (1):',
      show: wb26Postcard('Welcome to Wellington, the <mark>1) ___</mark> city of New Zealand.'),
      opts: ['capital', 'city', 'camera', 'souvenirs'],
      why: '<b>The capital city</b> — «столица» (главный город страны).',
      hint: 'Какое слово означает «столичный / столица»?'
    }),
    choice({
      book: 'РТ с. 26 · упр. 2a (2)',
      qid: 'wellington-gap-2',
      prompt: 'Вставь пропущенное слово (2):',
      show: wb26Postcard('New <mark>2) ___</mark> are warm and friendly...'),
      opts: ['Zealanders', 'capital', 'souvenirs', 'camera'],
      why: '<b>New Zealanders</b> — новозеландцы (жители Новой Зеландии). Перед словом уже стоит New!',
      hint: 'После слова New нужно название жителей страны с большой буквы.'
    }),
    choice({
      book: 'РТ с. 26 · упр. 2a (3)',
      qid: 'wellington-gap-3',
      prompt: 'Вставь пропущенное слово (3):',
      show: wb26Postcard('...Wellington is beautiful, so bring your <mark>3) ___</mark>!'),
      opts: ['camera', 'city', 'capital', 'Zealanders'],
      why: 'Город красивый, поэтому возьми с собой <b>camera</b> (фотоаппарат), чтобы фотографировать!',
      hint: 'Что берут с собой, чтобы фотографировать красивый город?'
    }),
    choice({
      book: 'РТ с. 26 · упр. 2a (4–5)',
      qid: 'wellington-gap-4-5',
      prompt: 'Какие два слова закрывают пропуски (4) и (5)?',
      show: wb26Postcard('This <mark>4) ___</mark> has got great places for shopping and buying <mark>5) ___</mark>.'),
      opts: ['city … souvenirs', 'souvenirs … city', 'camera … capital', 'capital … Zealanders'],
      why: 'This <b>city</b> (этот город) has got great places for buying <b>souvenirs</b> (покупать сувениры).',
      hint: 'После This нужен один предмет/место (город), а после buying — что покупают туристы.'
    }),
    choice({
      book: 'РТ с. 26 · упр. 2b (1)',
      qid: 'wellington-tf-1',
      prompt: 'True (верно) или False (неверно)?',
      show: wb26Postcard('Утверждение: <b>Washington is the capital city of New Zealand.</b>'),
      opts: ['False (Неверно)', 'True (Верно)'],
      why: 'Ловушка похожих названий! Столица Новой Зеландии — <b>Wellington</b>, а не Washington.',
      hint: 'Сравни два слова: Wellington и Washington — это разные города!'
    }),
    choice({
      book: 'РТ с. 26 · упр. 2b (2)',
      qid: 'wellington-tf-2',
      prompt: 'True (верно) или False (неверно)?',
      show: wb26Postcard('Утверждение: <b>People from New Zealand are unfriendly.</b>'),
      opts: ['False (Неверно)', 'True (Верно)'],
      why: 'Приставка <b>un-</b> означает «НЕ» (unfriendly = недружелюбные). А в тексте они <b>warm and friendly</b>!',
      hint: 'Обрати внимание на приставку un- в слове unfriendly.'
    }),
    choice({
      book: 'РТ с. 26 · упр. 2b (3–4)',
      qid: 'wellington-tf-3-4',
      prompt: 'Wellington is a beautiful place. Wellington is a good place to go shopping. Оба предложения…',
      opts: ['True (оба верны)', 'False (оба неверны)', 'Первое True, второе False'],
      why: 'В тексте: «Wellington is <b>beautiful</b>» и «has got <b>great places for shopping</b>». Значит, в упр. 2b: 3 — <b>T</b>, 4 — <b>T</b>!',
      hint: 'В тексте про Веллингтон есть слова beautiful и great places for shopping.'
    }),
    wb26Build(
      'Собери первую фразу для упр. 3 о нашем городе:',
      ['Welcome', 'to', 'Saint Petersburg,', 'a', 'beautiful', 'city', 'in', 'Russia.'],
      {
        book: 'РТ с. 26 · упр. 3',
        qid: 'wellington-write-spb',
        ru: 'Добро пожаловать в Санкт-Петербург, красивый город в России.',
        hint: 'Начни с «Welcome to Saint Petersburg, …».',
        why: 'Отличный старт! На бумаге допиши ещё 3 фразы по образцу: <i>People here are warm and friendly, so bring your camera! This city has got great places for shopping and buying souvenirs. Come and visit us soon!</i>'
      }
    )
  ];
}

// ====== Уровень 2: Герои и Have / Has got (РТ с. 27 · упр. 1–3) ======
function wb26HaveGotQuestions() {
  return [
    choice({
      book: 'РТ с. 27 · упр. 1 (2)',
      qid: 'wb27-ex1-harry',
      prompt: 'Посмотри на столбик Harry Potter. Какое предложение верно?',
      show: wb26HeroesTable(['harry']),
      opts: [
        'Harry Potter has got a cloak and a magic wand, but he hasn’t got a super car, a ring or a bow.',
        'Harry Potter have got a cloak and a magic wand, but he haven’t got a bow.',
        'Harry Potter has got a ring and a cloak, but he hasn’t got a magic wand.'
      ],
      why: 'Harry Potter — один (he), поэтому <b>has got / hasn’t got</b>. У него галочки у <b>cloak</b> и <b>magic wand</b>.',
      hint: 'Найди две зелёные галочки ✓ в столбце Harry и вспомни: с he нужен has.'
    }),
    choice({
      book: 'РТ с. 27 · упр. 1 (3)',
      qid: 'wb27-ex1-robin-batman',
      prompt: 'Robin Hood and Batman — их ДВОЕ! Выбери правильное продолжение:',
      show: wb26HeroesTable(['batman', 'robin']),
      opts: [
        'have got cloaks, but they haven’t got a ring or a magic wand.',
        'has got cloaks, but he hasn’t got a ring or a magic wand.',
        'have got rings, but they haven’t got cloaks.'
      ],
      why: 'Два героя = <b>they</b> → <b>have got / haven’t got</b>. У обоих есть плащи (cloaks), и нет кольца и палочки.',
      hint: 'Их двое (they). С they ставим have или has?'
    }),
    wb26Build(
      'Собери начало предложения № 4 про Фродо (что у него ЕСТЬ):',
      ['Frodo', 'has', 'got', 'a', 'cloak', 'and', 'a', 'ring.'],
      {
        book: 'РТ с. 27 · упр. 1 (4)',
        qid: 'wb27-ex1-frodo',
        show: wb26HeroesTable(['frodo']),
        ru: 'У Фродо есть плащ и кольцо. (На бумаге допиши: but he hasn’t got a super car, a magic wand or a bow.)',
        hint: 'Frodo (he) → has got + два предмета с галочкой ✓.',
        why: 'Верно! Полная фраза в тетрадь: <b>Frodo has got a cloak and a ring, but he hasn’t got a super car, a magic wand or a bow.</b>'
      }
    ),
    wb26Build(
      'Ответь на вопрос упр. 2: What have you got in your school bag?',
      ['I', 'have', 'got', 'books', 'and', 'a', 'pencil case.'],
      {
        book: 'РТ с. 27 · упр. 2',
        qid: 'wb27-ex2-bag',
        ru: 'У меня есть книги и пенал. (Можешь написать это в упр. 2 на листе!)',
        hint: 'Начни с «I have got …».',
        why: 'С <b>I</b> всегда <b>have got</b>! Для вопроса 3 про друга (he/she) используй <b>has got</b>: <i>My friend has got a pen and a notebook on his/her desk.</i>'
      }
    ),
    choice({
      book: 'РТ с. 27 · упр. 3 (1)',
      qid: 'wb27-ex3-1',
      prompt: '___ you got a dictionary in your bag?',
      opts: ['Have', 'Has'],
      why: 'С местоимением <b>you</b> всегда <b>Have</b>. Ответ: <i>Yes, I have. / No, I haven’t.</i>',
      hint: 'Посмотри на слово сразу после пропуска: you.'
    }),
    choice({
      book: 'РТ с. 27 · упр. 3 (2)',
      qid: 'wb27-ex3-2',
      prompt: '___ your parents got a car?',
      opts: ['Have', 'Has'],
      why: 'Ловушка! <b>Parents</b> (родители) — их двое (<b>they</b>), поэтому <b>Have</b>! Ответ: <i>Yes, they have. / No, they haven’t.</i>',
      hint: 'Parents — это один человек или двое (they)?'
    }),
    choice({
      book: 'РТ с. 27 · упр. 3 (3)',
      qid: 'wb27-ex3-3',
      prompt: '___ you got English friends?',
      opts: ['Have', 'Has'],
      why: 'С <b>you</b> всегда <b>Have</b>: <i>Have you got English friends?</i>',
      hint: 'После пропуска снова стоит you.'
    }),
    choice({
      book: 'РТ с. 27 · упр. 3 (4)',
      qid: 'wb27-ex3-4',
      prompt: '___ your teacher got a skateboard?',
      opts: ['Has', 'Have'],
      why: '<b>Your teacher</b> — один человек (<b>he/she</b>), поэтому <b>Has</b>! Ответ: <i>No, she hasn’t.</i>',
      hint: 'Teacher без -s в конце — значит один человек (he или she).'
    }),
    choice({
      book: 'РТ с. 27 · упр. 3 (5)',
      qid: 'wb27-ex3-5',
      prompt: '___ your friend got a bicycle?',
      opts: ['Has', 'Have'],
      why: '<b>Your friend</b> — один друг (<b>he/she</b>), поэтому <b>Has</b>! Ответ: <i>Yes, he/she has. / No, he/she hasn’t.</i>',
      hint: 'Friend в единственном числе (один друг).'
    })
  ];
}

// ====== Уровень 3: Plurals + This / That / These / Those (РТ с. 27 · упр. 4–5) ======
function wb26PluralsThisQuestions() {
  return [
    wb26Text('child → (много)', ['children'], {
      book: 'РТ с. 27 · упр. 4 (1)',
      show: pc2Visual(wb26Obj('child', 'Ребёнок'), 'object'),
      why: '<b>child → children</b>. Особая форма, запоминаем целиком!',
      hint: 'Это слово-исключение: начинается на child- и заканчивается на -ren.',
      inputNote: 'Напиши множественное число.'
    }),
    choice({
      book: 'РТ с. 27 · упр. 4 (2, 3, 7)',
      qid: 'wb27-ex4-es',
      prompt: 'Выбери строчку, где ВСЕ три слова (tomato, brush, fox) верно стоят во множественном числе:',
      opts: [
        'tomatoes, brushes, foxes',
        'tomatos, brushs, foxs',
        'tomatoes, brushies, foxies'
      ],
      why: 'После <b>-o, -sh, -x</b> добавляем <b>-es</b>: <b>tomatoes, brushes, foxes</b>!',
      hint: 'После шипящих sh, x и после o у tomato пишем -es.'
    }),
    wb26Text('foot → (много)', ['feet'], {
      book: 'РТ с. 27 · упр. 4 (4)',
      show: pc2Visual(wb26Obj('foot', 'Ступня'), 'object'),
      why: '<b>foot → feet</b> (как и <b>tooth → teeth</b>: две «oo» меняются на две «ee»!).',
      hint: 'Поменяй две буквы oo в середине на ee.',
      inputNote: 'Напиши множественное число.'
    }),
    choice({
      book: 'РТ с. 27 · упр. 4 (5–6)',
      qid: 'wb27-ex4-y',
      prompt: 'Ловушка с буквой Y! Как правильно написать «много» от lady и toy?',
      opts: [
        'ladies и toys',
        'ladys и toies',
        'ladies и toies'
      ],
      why: 'В <b>lady</b> перед y согласная d → <b>ladies</b>. В <b>toy</b> перед y гласная o → просто +s: <b>toys</b>!',
      hint: 'Посмотри на букву перед y: d — согласная, o — гласная.'
    }),
    wb26Text('leaf → (много)', ['leaves'], {
      book: 'РТ с. 27 · упр. 4 (8)',
      show: pc2Visual(wb26Obj('n/two-leaves', 'Два листа'), 'object'),
      why: 'У слов на <b>-f</b> меняем f на <b>-ves</b>: <b>leaf → leaves</b> (а у № 9 <b>tooth → teeth</b>, № 10 <b>cap → caps</b>).',
      hint: 'Буква f уходит, вместо неё пишем -ves.',
      inputNote: 'Напиши множественное число.'
    }),
    choice({
      book: 'РТ с. 27 · упр. 4 (9–10)',
      qid: 'wb27-ex4-tooth-cap',
      prompt: 'Последние два слова из упр. 4: tooth и cap во множественном числе:',
      show: pc2Visual(wb26Obj('tooth', 'Зуб'), 'object'),
      opts: ['teeth и caps', 'tooths и capses', 'teethes и caps'],
      why: '<b>tooth → teeth</b> (особое слово, oo → ee), а <b>cap → caps</b> (обычное +s).',
      hint: 'Tooth меняется точно так же, как foot → feet!'
    }),
    choice({
      book: 'РТ с. 27 · упр. 5 (без лупы)',
      qid: 'wb27-ex5-helmets',
      prompt: 'Составь предложение по картинке из упр. 5:',
      show: wb26Cue('img/w/2b/helmet.webp', 'helmets', 'Шлемы — много, без лупы (рядом)', false),
      opts: ['These are helmets.', 'This is a helmet.', 'Those are helmets.', 'That is helmets.'],
      why: 'Без лупы = <b>рядом</b>; helmets (с -s) = <b>много</b> → <b>These are helmets.</b>',
      hint: 'Рядом + много → These are.'
    }),
    choice({
      book: 'РТ с. 27 · упр. 5 (под лупой)',
      qid: 'wb27-ex5-doll',
      prompt: 'Составь предложение по картинке из упр. 5:',
      show: wb26Cue('img/at-the-shop/doll.webp', 'doll', 'Кукла — одна, под лупой (далеко)', true),
      opts: ['That is a doll.', 'This is a doll.', 'Those are dolls.', 'These are a doll.'],
      why: 'Под лупой = <b>далеко</b>; doll = <b>одна</b> → <b>That is a doll.</b> (Точно так же для кружки: <i>That is a mug.</i>)',
      hint: 'Далеко + один предмет → That is a…'
    }),
    choice({
      book: 'РТ с. 27 · упр. 5 (под лупой)',
      qid: 'wb27-ex5-trainers',
      prompt: 'Составь предложение по картинке из упр. 5:',
      show: wb26Cue('img/w/2b/trainers.webp', 'trainers', 'Кроссовки — пара (много), под лупой (далеко)', true),
      opts: ['Those are trainers.', 'These are trainers.', 'That is trainers.', 'This is a trainers.'],
      why: 'Под лупой = <b>далеко</b>; trainers = <b>много</b> → <b>Those are trainers.</b> (Так же: <i>Those are books / stamps.</i>)',
      hint: 'Далеко + много → Those are.'
    }),
    choice({
      book: 'РТ с. 27 · упр. 5 (без лупы)',
      qid: 'wb27-ex5-camera-cap',
      prompt: 'А предметы БЕЗ лупы в единственном числе (camera, cap, guitar) — как начинаем?',
      show: wb26Cue('img/w/2b/camera.webp', 'camera · cap · guitar', 'По одному предмету, без лупы (рядом)', false),
      opts: ['This is a …', 'That is a …', 'These are …', 'Those are …'],
      why: 'Рядом + один → <b>This is a camera / a cap / a guitar.</b> А coins без лупы (много) → <b>These are coins.</b>',
      hint: 'Рядом + один предмет → This is a…'
    })
  ];
}

// ====== Уровень 4: Переделка, вопросы и охота на ошибки (РТ с. 28 · упр. 6–8) ======
function wb26RewriteQuestions() {
  return [
    choice({
      book: 'РТ с. 28 · упр. 6 (2)',
      qid: 'wb28-ex6-2',
      prompt: 'Переделай ВСЁ предложение во множественное число: «That woman has got a pink scarf.»',
      show: pc2Visual(wb26Obj('woman', 'Женщина'), 'object'),
      opts: [
        'Those women have got pink scarves.',
        'That women has got pink scarfs.',
        'Those womans have got a pink scarves.'
      ],
      why: 'Меняем всё: That → <b>Those</b>, woman → <b>women</b>, has → <b>have</b>, убираем <b>a</b>, scarf → <b>scarves</b>!',
      hint: 'Во множественном числе артикль «a» исчезает, а woman → women, scarf → scarves.'
    }),
    wb26Build(
      'Переделай во множественное число: «This bus is blue.»',
      ['These', 'buses', 'are', 'blue.'],
      {
        book: 'РТ с. 28 · упр. 6 (3)',
        qid: 'wb28-ex6-3',
        extraTiles: ['This', 'is'],
        ru: 'Эти автобусы синие.',
        hint: 'This → These, bus → buses, is → are.',
        why: 'Точно! <b>These buses are blue.</b> (В № 4 так же: <i>That man is a doctor → Those men are doctors.</i>)'
      }
    ),
    choice({
      book: 'РТ с. 28 · упр. 6 (4–6)',
      qid: 'wb28-ex6-4-6',
      prompt: 'Как будет во множественном числе «That man is a doctor» и «A superhero has got special powers»?',
      opts: [
        'Those men are doctors. / Superheroes have got special powers.',
        'Those mans is doctors. / A superheroes has got special powers.',
        'These men are a doctors. / Superhero have got special powers.'
      ],
      why: 'man → <b>men</b>, is → <b>are</b>, убираем <b>a</b>! И <b>Superheroes have got special powers.</b> (В № 5: <i>My friends are Russian.</i>)',
      hint: 'Особая форма от man — men, и во множественном числе артикля «a» нет.'
    }),
    choice({
      book: 'РТ с. 28 · упр. 6 (7–9)',
      qid: 'wb28-ex6-7-9',
      prompt: 'Переделай во множественное число: «This is a helmet and that is a watch.»',
      opts: [
        'These are helmets and those are watches.',
        'This are helmets and that are watchs.',
        'These is helmets and those is watches.'
      ],
      why: 'This is → <b>These are</b>, that is → <b>those are</b>, watch → <b>watches</b> (+es после ch)! В № 7: <i>We have got toy mice</i>, № 8: <i>They have got digital cameras</i>.',
      hint: 'После ch в слове watch добавляем -es.'
    }),
    wb26Build(
      'Задай вопрос к ответу: «Jim Carrey is from Canada.»',
      ['Where', 'is', 'Jim Carrey', 'from?'],
      {
        book: 'РТ с. 28 · упр. 7 (1)',
        qid: 'wb28-ex7-1',
        extraTiles: ['are', 'Who'],
        ru: 'Откуда Джим Керри?',
        hint: 'Откуда? = Where … from? Глагол is ставим перед именем.',
        why: 'Отлично! <b>Where is Jim Carrey from?</b> — Canada.'
      }
    ),
    choice({
      book: 'РТ с. 28 · упр. 7 (2–3)',
      qid: 'wb28-ex7-2-3',
      prompt: 'Какой вопрос подходит к ответу «No, I haven’t got a teddy bear on my bed.»?',
      opts: [
        'Have you got a teddy bear on your bed?',
        'Has you got a teddy bear on your bed?',
        'Where is your teddy bear?'
      ],
      why: 'Ответ начинается с <b>No, I haven’t</b> — значит, вопрос начинается с <b>Have you got…?</b> (В № 3 к «Nancy is 25 years old» вопрос: <b>How old is Nancy?</b>)',
      hint: 'На вопросы «Yes/No» всегда спрашивают глаголом Have/Has.'
    }),
    choice({
      book: 'РТ с. 28 · упр. 7 (4)',
      qid: 'wb28-ex7-4',
      prompt: 'Какой вопрос подходит к ответу «Yes, Mary has got a big collection.»?',
      opts: [
        'Has Mary got a big collection?',
        'Have Mary got a big collection?',
        'How old is Mary?'
      ],
      why: 'В ответе <b>Mary has got</b> — выносим <b>Has</b> вперёд: <b>Has Mary got a big collection?</b>',
      hint: 'Вынеси глагол has в начало предложения.'
    }),
    choice({
      book: 'РТ с. 28 · упр. 8 (1–2)',
      qid: 'wb28-ex8-1-2',
      prompt: 'Как правильно исправить ОБЕ ошибки из упр. 8?',
      show: wb26Bug('1) Peter haven’t got a red cap.   2) The children’s got bicycles.'),
      opts: [
        '1) Peter hasn’t got…  2) The children have got…',
        '1) Peter haven’t got…  2) The children has got…',
        '1) Peter isn’t got…  2) The children are got…'
      ],
      why: 'Peter (he) → <b>hasn’t got</b>. The children (много = they) → <b>have got</b> (нельзя ’s = has!).',
      hint: 'Peter — один (he), а children — дети (they, много).'
    }),
    choice({
      book: 'РТ с. 28 · упр. 8 (3–4)',
      qid: 'wb28-ex8-3-4',
      prompt: 'Исправь ошибки с указательными словами:',
      show: wb26Bug('3) That are digital cameras.   4) This is a new car over there!'),
      opts: [
        '3) Those are…  4) That is a new car over there!',
        '3) This are…  4) These is a new car over there!',
        '3) That is…  4) Those is a new car over there!'
      ],
      why: 'С <b>are</b> (cameras — много) нужно <b>Those</b>. А <b>over there</b> (вон там = далеко) требует <b>That</b>!',
      hint: 'Over there = вон там (далеко). С are нужно слово множественного числа.'
    }),
    choice({
      book: 'РТ с. 28 · упр. 8 (5)',
      qid: 'wb28-ex8-5',
      prompt: 'Исправь ошибку в последнем предложении упр. 8:',
      show: wb26Bug('Tom and Susan are from Canadians.'),
      opts: [
        'Tom and Susan are from Canada. (или: are Canadians.)',
        'Tom and Susan is from Canadians.',
        'Tom and Susan has got Canada.'
      ],
      why: 'После <b>from</b> всегда ставим <b>СТРАНУ</b> (from <b>Canada</b>), а без from — национальность (are <b>Canadians</b>)!',
      hint: 'From + страна, а не национальность.'
    })
  ];
}

// ====== Уровень 5 (Босс): Translator's Corner (РТ с. 28 · упр. 9–11) ======
function wb26BossQuestions() {
  return [
    choice({
      book: 'РТ с. 28 · упр. 9',
      qid: 'wb28-ex9-1',
      prompt: 'Как по-английски: «красный велосипед, синий шлем, цифровой фотоаппарат»?',
      show: pc2Visual(wb26Obj('bicycle', 'Велосипед'), 'object'),
      opts: [
        'a red bicycle, a blue helmet, a digital camera',
        'red a bicycle, blue a helmet, digital a camera',
        'a bicycle red, a helmet blue, a camera digital'
      ],
      why: 'В английском: <b>артикль a + цвет/признак + предмет</b> (a red bicycle, a blue helmet, a digital camera).',
      hint: 'Сначала артикль «a», потом цвет, потом предмет.'
    }),
    wb26Build(
      'Переведи на английский: «три женщины из Японии»',
      ['three', 'women', 'from', 'Japan'],
      {
        book: 'РТ с. 28 · упр. 9',
        qid: 'wb28-ex9-2',
        extraTiles: ['woman', 'Japanese'],
        ru: 'Вспомни особую форму слова «женщины» и название страны после from!',
        hint: 'woman → women; после from нужна страна Japan.',
        why: 'Блестяще! <b>three women from Japan</b>. Ещё из упр. 9: <i>two new bags, new watches, a hundred stamps, an Italian scarf</i>.'
      }
    ),
    choice({
      book: 'РТ с. 28 · упр. 9',
      qid: 'wb28-ex9-3',
      prompt: 'Как по-английски: «сто почтовых марок, итальянский шарф»?',
      opts: [
        'a hundred stamps, an Italian scarf',
        'a hundred stamp, a Italian scarf',
        'hundreds stamps, Italian a scarf'
      ],
      why: '<b>a hundred stamps</b> (марок много → +s) и <b>an Italian scarf</b> (перед гласной I ставим <b>an</b>, Italian с большой буквы!).',
      hint: 'Перед словом на гласную (Italian) нужен артикль an.'
    }),
    choice({
      book: 'РТ с. 28 · упр. 10 (5–6)',
      qid: 'wb28-ex10-5-6',
      prompt: 'Переведи: «Это кошка. А то — собака.» и «Это футбольные мячи, а те — баскетбольные.»',
      opts: [
        'This is a cat. And that is a dog. / These are footballs and those are basketballs.',
        'That is a cat. And this is a dog. / Those are footballs and these are basketballs.',
        'This is cat. And that is dog. / This are footballs and that are basketballs.'
      ],
      why: 'Это (близко, 1) → <b>This is</b>; то (далеко, 1) → <b>that is</b>. Эти (близко, много) → <b>These are</b>; те (далеко, много) → <b>those are</b>!',
      hint: 'Сначала близко (This / These), потом далеко (that / those).'
    }),
    choice({
      book: 'РТ с. 28 · упр. 10 (1–4)',
      qid: 'wb28-ex10-1-4',
      prompt: 'Переведи № 2: «У меня много друзей в США и Канаде.»',
      opts: [
        'I have got many friends in the USA and Canada.',
        'I has got many friend in USA and Canada.',
        'I am got many friends in the USA and Canada.'
      ],
      why: '<b>I have got many friends in the USA and Canada.</b> (Перед USA ставим <b>the</b>! В № 1: <i>I’m from Russia and John is from England.</i>)',
      hint: 'С I ставим have got, а перед USA нужен артикль the.'
    }),
    choice({
      book: 'РТ с. 28 · упр. 10 (9)',
      qid: 'wb28-ex10-9',
      prompt: 'Переведи: «Что у тебя в портфеле? — Много книг и английский брелок.»',
      opts: [
        'What have you got in your school bag? — Many books and an English key ring.',
        'What has you got in your school bag? — Many book and a English key ring.',
        'Where have you got in your school bag? — Many books and English key ring.'
      ],
      why: '«Что?» = <b>What</b>, с you = <b>have you got</b>, перед <b>English</b> ставим <b>an</b>!',
      hint: 'Перед словом English (гласная E) нужен артикль an.'
    }),
    wb26Build(
      'Переведи вопрос № 12: «Сколько это стоит?» (Ответ: Two pounds.)',
      ['How', 'much', 'is', 'it?'],
      {
        book: 'РТ с. 28 · упр. 10 (12)',
        qid: 'wb28-ex10-12',
        extraTiles: ['many', 'are'],
        ru: 'Сколько это стоит? — 2 фунта.',
        hint: 'Цена одной вещи всегда: How much is it?',
        why: 'Точно! <b>How much is it? — Two pounds.</b>'
      }
    ),
    choice({
      book: 'РТ с. 28 · упр. 11 (часть 1)',
      qid: 'wb28-ex11-1',
      prompt: 'Переведи начало рассказа про Диму: «Меня зовут Дима Симонов. Я из Новосибирска. Мне 10 лет.»',
      opts: [
        'My name is Dima Simonov. I’m from Novosibirsk. I’m 10 years old.',
        'My name are Dima Simonov. I from Novosibirsk. I have 10 years old.',
        'I name is Dima Simonov. I’m Novosibirsk. Me is 10 years old.'
      ],
      why: 'Про возраст в английском говорим через <b>I’m … years old</b> (а не I have!).',
      hint: 'Помни: «Мне 10 лет» = I’m 10 years old.'
    }),
    choice({
      book: 'РТ с. 28 · упр. 11 (финал)',
      qid: 'wb28-ex11-2',
      prompt: 'Переведи финал рассказа: «У меня есть коллекция монет. В моей коллекции 54 монеты из 22 стран мира. Моя любимая монета из Новой Зеландии.»',
      opts: [
        'I have got a coin collection. I have got 54 coins from 22 countries in my collection. My favourite coin is from New Zealand.',
        'I has got coin collection. I got 54 coin from 22 country. My favourite coin are from New Zealand.',
        'I am got a coin collection. There is 54 coins from 22 countries. My favourite coin from New Zealand.'
      ],
      why: 'Победа! Ты разобрала ВСЕ задания на стр. 26–28! Теперь можно спокойно записать их на свой печатный лист и сдать Регине Александровне!',
      hint: 'Проверь: I have got, 54 coins (во мн. числе), 22 countries (y → ies), is from New Zealand.'
    })
  ];
}

// ====== 5 уровней с анимированными правилами ======
const wb26Levels = [
  {
    id: 'wb26-wellington',
    ic: 'globe',
    c: '#0f766e',
    cd: '#0a534d',
    name: 'Welcome to Wellington',
    sub: 'Стр. 26 · упр. 1–3 · текст и письмо',
    ref: 'Spotlight 5 Workbook · стр. 26 (упр. 1–3)',
    make: wb26WellingtonQuestions,
    frames: [
      pc2Frame(
        '5 слов из упр. 2a: capital (столица), Zealanders (новозеландцы), camera (фотоаппарат), city (город), souvenirs (сувениры).',
        [['k1', 'capital', 1], ['k2', 'city'], ['k3', 'camera'], ['k4', 'souvenirs', 1]],
        { art: wb26Cat('globe', 'Кот с глобусом') }
      ),
      pc2Frame(
        'В упр. 2b ищи две ловушки: Washington ≠ Wellington, а приставка un- в unfriendly означает «НЕдружелюбные» (в тексте они friendly!).',
        [['a', 'Wellington', 1], ['b', '≠'], ['c', 'Washington']],
        { art: wb26Cat('think', 'Кот думает') }
      ),
      pc2Frame(
        'В упр. 3 напиши 4 предложения о нашем городе по образцу: Welcome to Saint Petersburg, a beautiful city in Russia!',
        [['w', 'Welcome to', 1], ['c', 'Saint Petersburg', 1], ['r', 'in Russia!']],
        { art: wb26Cat('write', 'Кот пишет') }
      )
    ]
  },
  {
    id: 'wb26-havegot',
    ic: 'bag',
    c: '#d97706',
    cd: '#92400e',
    name: 'Герои и Have / Has got',
    sub: 'Стр. 27 · упр. 1–3 · таблица и вопросы',
    ref: 'Spotlight 5 Workbook · стр. 27 (упр. 1–3)',
    make: wb26HaveGotQuestions,
    frames: [
      pc2Frame(
        'С I, you, we, they и двумя героями (Robin Hood and Batman) ставим HAVE got. С одним героем (he/she/Harry/Frodo) — HAS got.',
        [['who', 'Harry Potter'], ['helper', 'has got', 1], ['thing', 'a magic wand.']],
        { art: wb26Cat('hi', 'Кот-помощник') }
      ),
      pc2Frame(
        'Если чего-то нет (✗ в таблице), пишем hasn’t got (для одного) или haven’t got (для двоих).',
        [['who', 'He'], ['helper', 'hasn’t got', 1], ['thing', 'a ring or a bow.']],
        { art: wb26Cat('think', 'Кот объясняет') }
      ),
      pc2Frame(
        'Чтобы задать вопрос в упр. 3, выносим Have или Has на первое место! Внимание: parents (родители) = двое (they) → Have!',
        [['helper', 'Have', 1], ['who', 'your parents'], ['got', 'got'], ['thing', 'a car?']],
        { art: wb26Cat('bag', 'Кот с рюкзаком'), moveHelper: true }
      )
    ]
  },
  {
    id: 'wb26-plurals-this',
    ic: 'rule',
    c: '#2563eb',
    cd: '#1d4ed8',
    name: 'Много вещей · This / That',
    sub: 'Стр. 27 · упр. 4–5 · мн. число и лупы',
    ref: 'Spotlight 5 Workbook · стр. 27 (упр. 4–5)',
    make: wb26PluralsThisQuestions,
    frames: [
      pc2Frame(
        'Запомни 3 особых слова из упр. 4: child → children, foot → feet, tooth → teeth. И -f → -ves: leaf → leaves!',
        [['s', 'child →'], ['p', 'children', 1], ['s2', '· foot →'], ['p2', 'feet', 1]],
        { art: wb26Obj('child', 'Ребёнок') }
      ),
      pc2Frame(
        'После o, sh, x пишем -es (tomatoes, brushes, foxes). Перед y согласная → -ies (ladies), гласная → +s (toys).',
        [['a', 'lad'], ['e', 'ies', 1], ['sep', ' · '], ['b', 'toy'], ['e2', 's', 1]],
        { art: wb26Obj('n/two-ladies', 'Две леди'), joined: true }
      ),
      pc2Frame(
        'В упр. 5 без лупы = РЯДОМ: This is (1 предмет) / These are (много).',
        [['ptr', 'This is', 1], ['obj', 'a camera.'], ['sep', '·'], ['ptr2', 'These are', 1], ['obj2', 'helmets.']],
        { art: wb26Duck('near', 'one'), distance: 'near' }
      ),
      pc2Frame(
        'Под лупой 🔍 = ДАЛЕКО: That is (1 предмет) / Those are (много).',
        [['ptr', 'That is', 1], ['obj', 'a mug.'], ['sep', '·'], ['ptr2', 'Those are', 1], ['obj2', 'trainers.']],
        { art: wb26Duck('far', 'two'), distance: 'far' }
      )
    ]
  },
  {
    id: 'wb26-rewrite',
    ic: 'pen',
    c: '#7c3aed',
    cd: '#5b21b6',
    name: 'Переделка, вопросы и ошибки',
    sub: 'Стр. 28 · упр. 6–8 · грамматика',
    ref: 'Spotlight 5 Workbook · стр. 28 (упр. 6–8)',
    make: wb26RewriteQuestions,
    frames: [
      pc2Frame(
        'В упр. 6 переделываем КАЖДОЕ слово во множественное число и убираем артикль «a»: That woman has got a scarf → Those women have got scarves!',
        [['p', 'Those', 1], ['n', 'women', 1], ['v', 'have got', 1], ['o', 'pink scarves.']],
        { art: wb26Obj('woman', 'Женщина') }
      ),
      pc2Frame(
        'В упр. 7 смотрим на ответ: «from Canada» → Where is … from? «25 years old» → How old is …? «Yes/No» → Have/Has … got?',
        [['q', 'Where is', 1], ['who', 'Jim Carrey'], ['end', 'from?', 1]],
        { art: wb26Cat('think', 'Кот задаёт вопрос') }
      ),
      pc2Frame(
        'В упр. 8 ищем 5 частых ошибок: hasn’t (для Peter), children have got, Those are, That (с over there), from Canada (страна!).',
        [['ok1', 'Peter hasn’t', 1], ['sep', '·'], ['ok2', 'from Canada', 1]],
        { art: wb26Cat('yes', 'Кот проверяет') }
      )
    ]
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
    fly: 'Финальный рывок по стр. 28 — переведи и закрой всю рабочую тетрадь!',
    make: wb26BossQuestions,
    frames: [
      pc2Frame(
        'В упр. 9 и 10: артикль a/an ставим ПЕРЕД цветом (a red bicycle, an Italian scarf). Перед гласной — an!',
        [['a', 'an', 1], ['adj', 'Italian', 1], ['n', 'scarf']],
        { art: wb26Obj('scarf', 'Шарф') }
      ),
      pc2Frame(
        'В упр. 11 про Диму Симонова помни: «Мне 10 лет» = I’m 10 years old, «54 монеты из 22 стран» = 54 coins from 22 countries.',
        [['a', 'I’m 10 years old.', 1], ['b', '54 coins from 22 countries.']],
        { art: wb26Cat('win', 'Кот-победитель') }
      )
    ]
  }
].map(level => ({
  ...level,
  ch: WB26_CHAPTER,
  reportPrefix: 'РТ 26–28 · '
}));

UNITS.push(...wb26Levels);
CHS.unshift(WB26_CARD);
chapterRelease[WB26_CHAPTER] = WB26_RELEASE;

function wb26ChapterHeader() {
  return `<div class="wb26-hero">
    <span class="wb26-badge">🎯 Личная миссия · 5Б</span>
    <div class="wb26-hero-row">
      ${wb26Cat('hi', 'Кот-помощник')}
      <div>
        <h1>Spotlight 5 Workbook · стр. 26–28</h1>
        <p>Пройди 5 коротких шагов с подсказками — и заполнишь весь лист для Регины Александровны без ошибок!</p>
      </div>
    </div>
    <div class="wb26-paper-tip">📝 Совет: сначала пройди шаг здесь на телефоне, а потом сразу запиши ответы на свой печатный лист A4.</div>
  </div>`;
}

function wb26Intro(index) {
  const unit = UNITS[index];
  const frames = unit.frames;
  let step = 0;
  app.innerHTML = `<div class="wrap">
    <div class="lbar"><button class="iconbtn" id="x" aria-label="Назад на карту">${IC.close}</button></div>
    <main class="intro pc2-intro" style="--pc2-accent:${unit.cd}">
      <h1>${unit.name}</h1>
      <p class="pc2-reference">${esc(unit.ref)}</p>
      <div id="pc2-example">
        <div class="pc2-demo-art"></div>
        ${frames.some(f => f.distance) ? '<div class="pc2-distance" aria-hidden="true" hidden><span>Рядом</span><div><i></i></div><span>Далеко</span></div>' : ''}
        <div class="pc2-steps" role="status">
          <div class="pc2-tokens" lang="en"></div>
          <p class="pc2-note"></p>
        </div>
      </div>
      <div class="pc2-controls">
        <button class="again" type="button" id="pc2-replay">↺ Сначала</button>
        <span class="pc2-step-count"></span>
      </div>
      <button class="btn ghost" type="button" id="pc2-step">Дальше в правиле</button>
    </main>
  </div>
  <div class="bottom"><div class="wrap"><button class="btn" id="go" style="background:${unit.c};box-shadow:0 4px 0 ${unit.cd}">${unit.boss ? 'В финальный бой!' : 'К заданиям'}</button></div></div>`;

  const art = app.querySelector('.pc2-demo-art');
  const distance = app.querySelector('.pc2-distance');
  const tokens = app.querySelector('.pc2-tokens');
  const note = app.querySelector('.pc2-note');
  const count = app.querySelector('.pc2-step-count');
  const replay = document.getElementById('pc2-replay');
  const next = document.getElementById('pc2-step');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let currentArt = '';

  function showFrame() {
    const frame = frames[step];
    if (distance) {
      distance.hidden = !frame.distance;
      distance.toggleAttribute('data-far', frame.distance === 'far');
    }
    const oldTokens = new Map([...tokens.children].map(token => [token.dataset.token, {
      rect: token.getBoundingClientRect(),
      text: token.textContent
    }]));
    const newArt = frame.art || wb26Cat('hi', 'Кот');
    if (currentArt !== newArt) {
      art.innerHTML = newArt;
      if (currentArt && !reducedMotion.matches && art.firstElementChild) {
        art.firstElementChild.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
      }
      currentArt = newArt;
    }
    tokens.classList.toggle('pc2-joined', !!frame.joined);
    tokens.innerHTML = frame.tokens.map(([key, text, accent]) =>
      `<span data-token="${key}" class="${accent ? 'pc2-focus' : ''}">${esc(text)}</span>`
    ).join('');
    if (!reducedMotion.matches && oldTokens.size) {
      for (const token of tokens.children) {
        const before = oldTokens.get(token.dataset.token);
        const after = token.getBoundingClientRect();
        const x = before ? before.rect.x - after.x : 0;
        const y = before ? before.rect.y - after.y : 9;
        const move = [{ transform: `translate(${x}px,${y}px)`, opacity: before?.text === token.textContent ? 1 : 0.4 }];
        if (frame.moveHelper && token.dataset.token === 'helper') {
          move.push({ transform: `translate(${x * 0.55}px,${y - 24}px)`, opacity: 1, offset: 0.4 });
        }
        move.push({ transform: 'none', opacity: 1 });
        token.animate(move, { duration: 390, easing: 'cubic-bezier(.16,1,.3,1)' });
      }
    }
    note.textContent = frame.note;
    count.textContent = `${step + 1} / ${frames.length}`;
    replay.disabled = step === 0;
    next.textContent = step === frames.length - 1 ? 'Повторить правило' : 'Дальше в правиле';
  }

  replay.onclick = () => { step = 0; showFrame(); next.focus({ preventScroll: true }); };
  next.onclick = () => { sTap(); step = (step + 1) % frames.length; showFrame(); };
  document.getElementById('x').onclick = home;
  document.getElementById('go').onclick = () => { sTap(); lesson(index); };
  showFrame();
  window.scrollTo(0, 0);
}

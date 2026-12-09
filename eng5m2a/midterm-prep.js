// ====== Глава «Готовимся к срезу · 10.12» (Meow English · 5Б) ======
const MIDTERM_CHAPTER = 'midterm-prep';
const MIDTERM_RELEASE = '2026-12-10-midterm';
const MIDTERM_TITLE = 'Готовимся к срезу';
const MIDTERM_IMG = 'img/midterm-prep/';
const MIDTERM_AUDIO = 'audio/midterm-prep/';

const MIDTERM_CARD = {
  id: MIDTERM_CHAPTER,
  label: '10.12',
  title: MIDTERM_TITLE,
  sub: '10 декабря · 6 разделов + Пробный срез · все ловушки',
  c: '#1f4fa3',
  cd: '#143673',
  release: MIDTERM_RELEASE
};

chapterRelease[MIDTERM_CHAPTER] = MIDTERM_RELEASE;

const mpImgSrc = name => MIDTERM_IMG + name + '.webp';
const mpAudioSrc = clip => MIDTERM_AUDIO + clip + '.mp3';
const mpPhoto = (name, alt = '') => `<img src="${esc(mpImgSrc(name))}" alt="${esc(alt)}">`;

// ====== Истории для раздела 1 «Детектив чтения» (0 спойлеров к тесту) ======
const MP_STORIES = {
  max: {
    title: 'Max’s key ring club',
    audio: 'r1-story',
    sentences: [
      'My name is Max.',
      'On Wednesday our class has a collection club in the music room.',
      'I’ve got eighteen key rings at home, but today I bring six to school.',
      'My favourite key ring is from Scotland, and it is a present from my grandad.',
      'My friend Kate collects colourful badges, and her favourite badge is green.'
    ]
  },
  sam: {
    title: 'Saturday market stall',
    audio: 'r2-story',
    sentences: [
      'It’s Saturday and our class has a small gift stall in the school hall.',
      'My name is Sam and I bring seven painted mugs.',
      'My best mug is from Italy, so that one stays on my desk at home.',
      'My friend Anna brings paper planes, and my little sister likes a yellow plane.',
      'Anna gives the yellow plane to my sister for free.'
    ]
  },
  dan: {
    title: 'Dan’s comic swap',
    audio: 'r3-boss',
    sentences: [
      'My name is Dan.',
      'I’ve got fourteen comics at home, but today I bring five in my school bag.',
      'My favourite comic is from Spain.'
    ]
  }
};

// ====== Шпаргалки (сворачиваемый блок со Снежным барсом Snowmei) ======
const MP_CHEATS = {
  'mp-reading': [
    '<b>Не верь первому числу!</b> Сравни «at home» (дома) и «bring to school / to the stall» (принёс с собой).',
    '<b>Сравни, кто кому:</b> grandad ≠ uncle, sister ≠ brother, green ≠ blue.',
    'Если в тексте «stays at home» (остаётся дома), значит вещь <b>НЕ</b> принесли в школу.'
  ],
  'mp-verbs': [
    '<b>Есть слово <code>got</code>?</b> Выбирай только <b>have / has / haven’t / hasn’t</b>.',
    '<b>Нет слова <code>got</code>?</b> Выбирай только <b>am / is / are</b>.',
    '<b>I</b> → am / have · <b>he / she / it / 1 предмет</b> → is / has · <b>you / we / they / много</b> → are / have.',
    'В коротком ответе после <b>No</b> повторяем глагол из вопроса + <b>n’t</b>: Has she…? — No, she <b>hasn’t</b>.'
  ],
  'mp-forms': [
    '<b>a / an:</b> перед гласным звуком (<b>a, e, i, o, u</b>) ставим <b>an</b> (an old stamp), перед согласным — <b>a</b> (a yellow ruler).',
    '<b>Близко (here in my hand):</b> один — <b>This</b>, много — <b>These</b>.',
    '<b>Далеко (over there):</b> один — <b>That</b>, много — <b>Those</b>.',
    '<b>Множественное число:</b> после <b>-s, -sh, -ch, -x</b> добавляем <b>-es</b> (brushes, buses). Особые формы: <b>man → men, woman → women, child → children, mouse → mice</b>.'
  ],
  'mp-words': [
    '<b>Национальности</b> в английском ВСЕГДА пишутся с <b>Большой буквы</b>: <b>French, British, Australian, Spanish</b>.',
    '<b>Двузначные числа</b> пишутся через <b>дефис</b>: <b>forty-six, sixty-seven, fifty-eight</b>.',
    'Ловушка: пишется <b>forty</b> (БЕЗ буквы u!), а не «fourty».'
  ],
  'mp-school': [
    '<b>How do you spell…?</b> → буквы по очереди (M-A-X), а не возраст.',
    '<b>Are you and Sam…?</b> («ты и Сэм») → в ответе «мы»: <b>Yes, we are.</b>',
    '<b>Какой глагол в вопросе — такой и в ответе:</b> Can…? → Yes, I <b>can</b>. Have…? → Yes, I <b>have</b>. Is…? → Yes, she <b>is</b>.'
  ],
  'mp-shop': [
    '<b>How can I help you? / What would you like?</b> → покупатель говорит, что хочет купить.',
    '<b>Which colour…? / red or blue?</b> → ответ с цветом (<b>The blue one, please.</b>).',
    '<b>Where is … from?</b> → страна (<b>It’s from Italy.</b>).',
    '<b>How much…?</b> → цена за одну вещь. <b>Can I have two / both…?</b> → «Sure. That’s … pounds» (сумма за всё!).'
  ],
  'mp-boss': [
    'Проверь себя перед ответом: есть ли <b>got</b>? Близко или далеко? Нужна ли <b>Большая буква</b> или <b>дефис</b>?',
    'В чтении проверь ловушку «at home / in bag». В магазине посчитай сумму в фунтах.'
  ]
};

// ====== Интерактивные 2-шаговые разминки (невозможно просто пролистать) ======
const MP_WARMUPS = {
  'mp-reading': [
    {
      kind: 'tap-word',
      task: 'Утверждение: «Tom brings twelve stickers to school.» Найди и нажми на слова-улики в тексте, которые доказывают, что это НЕВЕРНО (False):',
      tokens: ['Tom', 'has', 'got', 'twelve', 'stickers', 'at home,', 'but', 'today', 'he', 'has', 'only', 'got', 'three', 'in', 'his', 'bag.'],
      acceptTokens: ['at home,', 'three'],
      audio: 'r-warm1',
      okText: 'Бинго! 12 наклеек — дома (at home), а в рюкзаке только 3 (three). Значит, утверждение — False!',
      nudge: 'Посмотри, где лежат 12 наклеек (at home) и сколько он реально взял с собой (three).'
    },
    {
      kind: 'fix-cat',
      task: 'Кот прочитал: «Mia buys a green key ring for her cousin» и выбрал TRUE для фразы «Mia buys a key ring for her sister». Исправь кота!',
      catLine: 'Кот-путаник: «Cousin — это же почти sister, пишу True!»',
      audio: 'r-warm2',
      opts: [
        { text: 'Нет! Это FALSE — она купила для cousin, а не для sister.', ok: true },
        { text: 'Кот прав, это TRUE.', ok: false }
      ],
      okText: 'Точно! На срезе любят подменять родственников и цвета — читай до конца предложения!',
      nudge: 'Сравни два слова: cousin (двоюродный брат/сестра) и sister (родная сестра).'
    }
  ],
  'mp-verbs': [
    {
      kind: 'tap-word',
      task: 'В предложении «My cousin ___ got a green helmet» нажми на слово-сигнал, которое сразу подскажет: брать have/has или am/is/are?',
      tokens: ['My', 'cousin', '___', 'got', 'a', 'green', 'helmet.'],
      acceptTokens: ['got'],
      audio: 'v-warm1',
      okText: 'Ура! Увидел слово «got» → выбирай have / has / haven’t / hasn’t! Здесь один cousin → has.',
      nudge: 'Ищи маленькое слово из 3 букв сразу после пропуска!'
    },
    {
      kind: 'fix-cat',
      task: 'Кот-путаник перепутал глаголы и написал: «My sister am got a scarf.» Почини предложение!',
      catLine: 'Кот-путаник: «My sister <span class="bad-word">am</span> got a scarf.»',
      audio: 'v-warm2',
      opts: [
        { text: 'My sister has got a scarf.', ok: true },
        { text: 'My sister is got a scarf.', ok: false },
        { text: 'My sister have got a scarf.', ok: false }
      ],
      okText: 'Красота! Есть got + одна сестра (she) → только has!',
      nudge: 'Помни: с got нельзя ставить am/is/are, а для she нужен глагол has.'
    }
  ],
  'mp-forms': [
    {
      kind: 'tap-word',
      task: 'Нажми на подсказку расстояния в предложении «Look over there! ___ red bus is big.» — она покажет, что автобус ДАЛЕКО:',
      tokens: ['Look', 'over there!', '___', 'red', 'bus', 'is', 'big.'],
      acceptTokens: ['over there!'],
      audio: 'f-warm1',
      okText: 'В точку! «over there» = вон там (далеко). Автобус один → That! (Если много далеко → Those).',
      nudge: 'Какие два слова означают «вон там»?'
    },
    {
      kind: 'fix-cat',
      task: 'Кот-путаник добавил -s ко всем словам подряд: «two childs» и «two womans». Выбери настоящую пару исключений!',
      catLine: 'Кот-путаник: «two <span class="bad-word">childs</span> and two <span class="bad-word">womans</span>»',
      audio: 'f-warm2',
      opts: [
        { text: 'two children and two women', ok: true },
        { text: 'two childrens and two womans', ok: false },
        { text: 'two childs and two womens', ok: false }
      ],
      okText: 'Отлично! Эти исключения обожают вставлять в срез: child → children, woman → women, man → men, mouse → mice.',
      nudge: 'У исключений НЕ бывает -s в конце: children и women.'
    }
  ],
  'mp-words': [
    {
      kind: 'fix-cat',
      task: 'Кот-путаник написал число 46 как «fourty-six». Найди и нажми на правильное написание!',
      catLine: 'Кот-путаник: «I’ve got <span class="bad-word">fourty-six</span> stickers.»',
      audio: 'w-08',
      opts: [
        { text: 'forty-six', ok: true },
        { text: 'fourty-six', ok: false },
        { text: 'forty six', ok: false }
      ],
      okText: 'Стоп-кран! В слове <b>forty</b> буква <b>u</b> сбежала на перемену! 🏃‍♂️ И не забудь дефис: <b>forty-six</b>.',
      nudge: 'Две проверки сразу: в forty нет буквы u, а между десятками и единицами нужен дефис!'
    },
    {
      kind: 'fix-cat',
      task: 'Кот-путаник написал национальность с маленькой буквы: «Emma is british.» Как правильно?',
      catLine: 'Кот-путаник: «Emma is from the UK. She’s <span class="bad-word">british</span>.»',
      audio: 'w-06',
      opts: [
        { text: 'British (с большой буквы!)', ok: true },
        { text: 'british (можно с маленькой)', ok: false }
      ],
      okText: 'Верно! В английском страны И национальности ВСЕГДА пишутся с Большой буквы.',
      nudge: 'Национальность в английском всегда начинается с заглавной буквы!'
    }
  ],
  'mp-school': [
    {
      kind: 'fix-cat',
      task: 'Ловушка глагола! На вопрос «Can you speak Spanish?» кот ответил «Yes, I have.» Исправь кота!',
      catLine: 'Вопрос: «<b>Can</b> you speak Spanish?» · Кот: «Yes, I <span class="bad-word">have</span>.»',
      opts: [
        { text: 'Yes, I can.', ok: true },
        { text: 'Yes, I am.', ok: false },
        { text: 'Yes, I have.', ok: false }
      ],
      okText: 'Точно! Какой глагол стоит в начале вопроса (Can), такой возвращается в короткий ответ (can)!',
      nudge: 'Посмотри на первое слово вопроса: Can…'
    },
    {
      kind: 'fix-cat',
      task: 'Ловушка «мы / они»! Учитель спрашивает тебя и Сэма: «Are you and Sam in Year 5?» Что вы ответите?',
      catLine: 'Вопрос: «Are <b>you and Sam</b> in Year 5?»',
      audio: 's-03',
      opts: [
        { text: 'Yes, we are.', ok: true },
        { text: 'Yes, they are.', ok: false },
        { text: 'Yes, I am.', ok: false }
      ],
      okText: 'Супер! Когда спрашивают про «ты и твой друг», вы отвечаете про себя вместе — <b>we (мы)</b>!',
      nudge: '«Ты и Сэм» — это вы вдвоём. Как по-английски «мы»?'
    }
  ],
  'mp-shop': [
    {
      kind: 'fix-cat',
      task: 'Покупатель спрашивает: «How much is this cap?» Какой ответ подходит?',
      catLine: 'Подсказка: <b>How much…?</b> = «Сколько стоит…?»',
      opts: [
        { text: 'It’s four pounds.', ok: true },
        { text: 'It’s from Scotland.', ok: false },
        { text: 'The blue one, please.', ok: false }
      ],
      okText: 'Отлично! How much → цена в фунтах. Where … from? → страна. Which colour? → цвет.',
      nudge: 'Ищи ответ, в котором названа цена (pounds).'
    },
    {
      kind: 'fix-cat',
      task: 'Быстрая математика лавки! Одна кепка стоит £3. Покупатель просит: «Can I have two, please?» Сколько за две?',
      catLine: '1 cap = £3 · 2 caps = ?',
      sixSeven: true,
      opts: [
        { text: 'Sure. That’s £6 for two.', ok: true },
        { text: 'Sure. That’s £3 for two.', ok: false },
        { text: 'Sure. That’s £5 for two.', ok: false }
      ],
      okText: 'Сикс-севен! 🤷 Ответ засчитан! £3 + £3 = £6 — на срезе тоже придётся сложить цену за две вещи!',
      nudge: 'Сложи £3 + £3!'
    }
  ]
};

// ====== Генераторы заданий по 7 уровням ======
function mpReadingQ(storyKey, statement, isTrue, proofIdx, why, hint, sixSeven = false) {
  return {
    mpCustom: 'reading',
    type: 'choice',
    storyKey,
    prompt: statement,
    opts: ['T · Верно', 'F · Неверно'],
    correct: isTrue ? 0 : 1,
    proofIdx,
    why,
    hint,
    sixSeven,
    qid: 'read:' + statement.slice(0, 32)
  };
}

function mpReadingQuestions() {
  return [
    mpReadingQ('max', 'Max’s class has a collection club on Wednesday.', true, 1,
      'В тексте прямо сказано: «On Wednesday our class has a collection club».',
      'Посмотри на день недели во втором предложении.'),
    mpReadingQ('max', 'Max brings eighteen key rings to school today.', false, 2,
      'Ловушка поймана! 18 брелоков лежат дома (at home), а в школу он принёс только 6 (six).',
      'Сравни «at home» и «bring to school».', true),
    mpReadingQ('max', 'Max’s favourite key ring is a present from his grandad.', true, 3,
      'Верно: «it is a present from my grandad».',
      'Проверь четвёртое предложение — от кого этот подарок?'),
    mpReadingQ('max', 'Kate’s favourite badge is blue.', false, 4,
      'Неверно! В тексте цвет зелёный: «her favourite badge is green».',
      'Прочитай самое последнее слово рассказа.'),
    mpReadingQ('sam', 'The class has a gift stall in the school hall.', true, 0,
      'Верно: «our class has a small gift stall in the school hall».',
      'Посмотри на первое предложение — где стоит прилавок?'),
    mpReadingQ('sam', 'Sam takes his favourite mug from Italy to the stall.', false, 2,
      'Ловушка! Кружка из Италии остаётся дома: «that one stays on my desk at home».',
      'Найди слово «stays» в третьем предложении.'),
    mpReadingQ('sam', 'Sam’s little sister likes a yellow paper plane.', true, 3,
      'Верно: «my little sister likes a yellow plane».',
      'Посмотри на четвёртое предложение — какой самолётик ей нравится?'),
    mpReadingQ('sam', 'Sam buys the yellow plane for five pounds.', false, 4,
      'Неверно! Анна дарит самолётик бесплатно: «gives the yellow plane … for free».',
      'Прочитай последние два слова текста: «for free».')
  ];
}

const MP_VERB_BANK = ['am', 'is', 'are', 'have', 'has', 'haven’t', 'hasn’t'];

function mpBankQ(gap, answer, audio, why, hint, capStart = false) {
  return {
    mpCustom: 'bank',
    type: 'choice',
    gap,
    opts: [...MP_VERB_BANK],
    correct: MP_VERB_BANK.indexOf(answer.toLowerCase().replace("'", '’')),
    capStart,
    audio: mpAudioSrc(audio),
    why,
    hint,
    qid: 'verb:' + gap.slice(0, 32)
  };
}

function mpVerbQuestions() {
  return [
    mpBankQ('I ___ in Year 5 at this school.', 'am', 'v-01',
      'Слова got нет → нужен глагол to be. С «I» всегда ставим <b>am</b>.',
      'Есть ли слово got? Нет! Какой глагол дружит с I?'),
    mpBankQ('My skateboard ___ in the hall.', 'is', 'v-02',
      'Слова got нет. Скейтборд один (it) → ставим <b>is</b>.',
      'Один предмет без слова got → is.'),
    mpBankQ('Our new badges ___ on the table.', 'are', 'v-03',
      'Badges — много значков (they), слова got нет → ставим <b>are</b>.',
      'Посмотри на окончание -s у слова badges — их много!'),
    mpBankQ('___ your cousins got a blue camera?', 'have', 'v-04',
      'Есть слово got! Cousins — во множественном числе (they) → в начале вопроса ставим <b>Have</b>.',
      'Увидел got? А cousins — один или много?', true),
    mpBankQ('___ your sister got a red scarf?', 'has', 'v-05',
      'Есть слово got! Sister — одна сестра (she) → в начале вопроса ставим <b>Has</b>.',
      'Есть слово got, и сестра одна (she).', true),
    mpBankQ('My uncle ___ got a cool collection of coins.', 'has', 'v-06',
      'Есть слово got! My uncle — один человек (he) → <b>has</b>.',
      'Замени my uncle на he. Есть ли got?'),
    mpBankQ('Tom and I ___ got new trainers for PE.', 'have', 'v-07',
      'Tom and I — это «мы» (we), и есть слово got → <b>have</b>.',
      'Tom and I = we (два человека).'),
    mpBankQ('Has your friend got a bike? — No, he ___.', 'hasn’t', 'v-08',
      'Вопрос начинался с Has, ответ No → короткий отрицательный ответ <b>hasn’t</b>.',
      'После No нужен отрицательный глагол с n’t (как в вопросе Has).'),
    mpBankQ('Have the boys got their helmets? — No, they ___.', 'haven’t', 'v-09',
      'Вопрос начинался с Have, ответ No → <b>haven’t</b>.',
      'В вопросе Have, в ответе No → haven’t.'),
    mpBankQ('My friends ___ in the art room.', 'are', 'v-10',
      'Слова got нет, friends — много друзей (they) → <b>are</b>.',
      'Есть ли got? Нет. Друзей много → are.')
  ];
}

function mpChoiceQ(prompt, opts, audio, why, hint, extra = {}) {
  const q = choice({ prompt, opts, audio: audio ? mpAudioSrc(audio) : '', why, hint, qid: extra.qid || ('ch:' + prompt.slice(0, 32)), ...extra });
  q.mpCustom = 'choice';
  return q;
}

function mpTextQ(prompt, accept, audio, why, hint, extra = {}) {
  return {
    mpCustom: 'text',
    type: 'text',
    prompt,
    accept: Array.isArray(accept) ? accept : [accept],
    audio: audio ? mpAudioSrc(audio) : '',
    why,
    hint,
    qid: extra.qid || ('tx:' + (Array.isArray(accept) ? accept[0] : accept)),
    ...extra
  };
}

function mpFormQuestions() {
  return [
    mpChoiceQ('I’ve got ___ old stamp from Greece.', ['an', 'a'], 'f-01',
      'Слово <b>old</b> начинается с гласного звука /əʊ/ → ставим <b>an</b>.',
      'Посмотри на первую букву слова после пропуска: old.', { clue: 'Артикль a / an' }),
    mpChoiceQ('Can I have ___ yellow ruler, please?', ['a', 'an'], 'f-02',
      'Слово <b>yellow</b> начинается с согласного звука /j/ → ставим <b>a</b>.',
      'С какого звука начинается yellow — с гласного или согласного?', { clue: 'Артикль a / an' }),
    mpChoiceQ('___ badge here in my hand is for you.', ['This', 'That'], 'f-03',
      '«here in my hand» = здесь в руке (близко), значок один → <b>This</b>.',
      'Найди слова «here in my hand» — близко или далеко?', { clue: 'Близко или далеко?' }),
    mpChoiceQ('Look over there! ___ shop sells great comics.', ['That', 'This'], 'f-04',
      '«over there» = вон там (далеко), магазин один → <b>That</b>.',
      'Слова «over there» всегда показывают, что предмет далеко.', { clue: 'Близко или далеко?' }),
    mpChoiceQ('___ postcards here on my desk are from Italy.', ['These', 'Those'], 'f-05',
      '«here on my desk» = близко, postcards — много открыток → <b>These</b>.',
      'Открыток много и они прямо здесь (here).', { clue: 'Близко или далеко?' }),
    mpChoiceQ('Look over there! ___ boys play football in the park.', ['Those', 'These'], 'f-06',
      '«over there» = далеко, boys — много мальчиков → <b>Those</b>.',
      'Мальчиков много, и они вон там (over there).', { clue: 'Близко или далеко?' }),
    mpTextQ('The shop has got five ___ on the shelf. (brush)', ['brushes'], 'f-07',
      'Слово <b>brush</b> оканчивается на <b>-sh</b> → добавляем <b>-es</b>: <b>brushes</b>.',
      'После -sh, -ch, -x, -s добавляем -es.', { clue: 'Напиши во множественном числе', inputNote: 'Напиши слово во множественном числе.' }),
    mpTextQ('There are three red ___ at the stop. (bus)', ['buses'], 'f-08',
      'Слово <b>bus</b> оканчивается на <b>-s</b> → добавляем <b>-es</b>: <b>buses</b>.',
      'После -s нельзя просто дописать ещё одну s — добавляем -es!', { clue: 'Напиши во множественном числе', inputNote: 'Напиши слово во множественном числе.' }),
    mpTextQ('The two ___ in the park are my uncles. (man)', ['men'], 'f-09',
      '<b>man → men</b> — особая форма! Меняем букву a на e (как в woman → women).',
      'Это исключение! Меняется одна гласная в середине.', { clue: 'Особая форма (исключение!)', inputNote: 'Напиши особую форму множественного числа.' }),
    mpTextQ('Three funny ___ are under the table. (mouse)', ['mice'], 'f-10',
      '<b>mouse → mice</b> — особая форма, её нужно запомнить целиком!',
      'Одна мышка — mouse, а три мышки — ... (4 буквы, начинается на m).', { clue: 'Особая форма (исключение!)', inputNote: 'Напиши особую форму множественного числа.' })
  ];
}

function mpWordsQuestions() {
  return [
    mpChoiceQ('We sing songs and play instruments in this lesson.', ['music', 'science'], 'w-01',
      'Песни и музыкальные инструменты — это урок музыки (<b>music</b>).',
      'Sing songs = петь песни.', { clue: 'Угадай предмет' }),
    mpChoiceQ('I use it to rub out pencil mistakes.', ['a rubber', 'a sharpener'], 'w-02',
      'Стирать карандаш — <b>a rubber</b> (ластик). Sharpener — это точилка.',
      'Rub out = стирать.', { clue: 'Школьная вещь' }),
    mpChoiceQ('I wear it round my neck when it is cold.', ['a scarf', 'a cap'], 'w-03',
      'На шею в холод надевают шарф — <b>a scarf</b>.',
      'Round my neck = вокруг шеи.', { clue: 'Одежда' }),
    mpChoiceQ('I wear them on my hands in winter.', ['gloves', 'trainers'], 'w-04',
      'На руки зимой надевают перчатки — <b>gloves</b> (а trainers — кроссовки на ноги).',
      'On my hands = на руках.', { clue: 'Одежда' }),
    mpTextQ('Leo is from France. He’s ___.', ['French'], 'w-05',
      '<b>France → French</b>. Пишем с Большой буквы!',
      'Из Франции → French (не забудь Большую букву!).',
      { matchCase: true, capCheck: true, clue: 'Национальность (с Большой буквы!)', inputNote: 'Напиши национальность с Большой буквы.' }),
    mpTextQ('Emma is from the UK. She’s ___.', ['British'], 'w-06',
      '<b>the UK → British</b>. Пишем с Большой буквы!',
      'Вспомни Great Britain → заканчивается на -ish.',
      { matchCase: true, capCheck: true, clue: 'Национальность (с Большой буквы!)', inputNote: 'Напиши национальность с Большой буквы.' }),
    mpTextQ('Mia is from Australia. She’s ___.', ['Australian'], 'w-07',
      '<b>Australia + n → Australian</b>. Пишем с Большой буквы!',
      'Добавь всего одну букву в конец слова Australia.',
      { matchCase: true, capCheck: true, clue: 'Национальность (с Большой буквы!)', inputNote: 'Напиши национальность с Большой буквы.' }),
    mpTextQ('I’ve got ___ stickers in my album.', ['forty-six'], 'w-08',
      '<b>forty-six</b>: в слове <b>forty</b> НЕТ буквы u, а между словами ставим дефис!',
      '40 (без буквы u!) + дефис + 6.',
      { numBadge: '46', fortyCheck: true, hyphenCheck: true, clue: 'Число словами (с дефисом)', inputNote: 'Напиши число 46 словами через дефис.' }),
    mpTextQ('My grandad has got ___ old coins.', ['sixty-seven'], 'w-09',
      '<b>sixty-seven</b>: sixty + дефис + seven. И это легендарное 6–7! 🤷',
      '60 + дефис + 7.',
      { numBadge: '67', sixSeven: true, hyphenCheck: true, clue: 'Число словами (с дефисом)', inputNote: 'Напиши число 67 словами через дефис.' }),
    mpTextQ('There are ___ pages in this comic.', ['fifty-eight'], 'w-10',
      '<b>fifty-eight</b>: fifty + дефис + eight (не потеряй gh в eight!).',
      '50 (fifty) + дефис + 8 (eight).',
      { numBadge: '58', hyphenCheck: true, clue: 'Число словами (с дефисом)', inputNote: 'Напиши число 58 словами через дефис.' })
  ];
}

function mpSchoolQuestions() {
  return [
    mpChoiceQ('Hi! How do you spell your name?', ['M-A-X.', 'I’m eleven.'], 's-01',
      '<b>How do you spell…?</b> = «Как пишется по буквам?» → отвечаем буквами: <b>M-A-X.</b>',
      'Spell = диктовать по буквам.', { clue: 'Знакомство' }),
    mpChoiceQ('I’m from Italy. Where are you from?', ['I’m from Russia.', 'I’m twelve.'], 's-02',
      '<b>Where are you from?</b> спрашивает страну, а не возраст.',
      'Where … from? = Откуда?', { clue: 'Знакомство' }),
    mpChoiceQ('Are you and Sam in the same class?', ['Yes, we are.', 'Yes, they are.'], 's-03',
      '«You and Sam» — это «ты и Сэм», поэтому отвечаем от лица «мы»: <b>Yes, we are.</b>',
      'Ты и Сэм вместе — это we (мы) или they (они)?', { clue: 'Ловушка we / they' }),
    mpChoiceQ('What’s your favourite school subject?', ['It’s PE.', 'It’s on Tuesday.'], 's-04',
      '<b>Subject</b> = школьный предмет (PE — физкультура), а «on Tuesday» отвечает на вопрос «Когда?».',
      'Subject — это школьный предмет, а не день недели.', { clue: 'Школа' }),
    mpChoiceQ('Can your brother ride a bike?', ['Yes, he can.', 'Yes, he is.'], 's-05',
      'В вопросе глагол <b>Can</b> → в коротком ответе повторяем <b>can</b>: Yes, he can.',
      'Посмотри на первое слово вопроса: Can…', { clue: 'Ловушка глагола' }),
    mpChoiceQ('Is your sister in Year 6?', ['Yes, she is.', 'Yes, I am.'], 's-06',
      'Спрашивают про сестру (<b>she</b>), значит отвечаем <b>Yes, she is.</b>',
      'Про кого вопрос — про тебя или про сестру?', { clue: 'Ловушка местоимения' }),
    mpChoiceQ('I’m ten. How old are you?', ['I’m eleven.', 'I’m from France.'], 's-07',
      '<b>How old are you?</b> = «Сколько тебе лет?» → называем возраст.',
      'Old = лет (возраст).', { clue: 'Знакомство' }),
    mpChoiceQ('Have you got a pet cat?', ['Yes, I have.', 'Yes, I am.'], 's-08',
      'Вопрос начинается с <b>Have</b> → в ответе тоже <b>have</b>: Yes, I have.',
      'Какой глагол в начале вопроса?', { clue: 'Ловушка глагола' })
  ];
}

function mpShopQuestions() {
  return [
    {
      mpCustom: 'shop-match',
      type: 'match',
      title: 'Лавка 1 · Покупаем брелоки (£4 за штуку)',
      lead: 'Нажми на реплику слева (1–5), а потом на подходящий ответ справа (A–E). Каждая буква используется 1 раз!',
      pairs: [
        { n: 1, prompt: 'Hello! How can I help you?', audio: 'sh-11', letter: 'D', reply: 'I’d like a key ring, please.', clue: 'Продавец предлагает помощь → покупатель говорит, что хочет купить.' },
        { n: 2, prompt: 'Which colour would you like?', audio: 'sh-12', letter: 'B', reply: 'The green one, please.', clue: 'Which colour? = Какой цвет? Ищи ответ с цветом.' },
        { n: 3, prompt: 'Where is this key ring from?', audio: 'sh-13', letter: 'E', reply: 'It’s from Scotland.', clue: 'Where … from? ждёт название страны!' },
        { n: 4, prompt: 'How much is one key ring?', audio: 'sh-14', letter: 'A', reply: 'It’s four pounds.', clue: 'How much is ONE? ждёт цену за 1 штуку.' },
        { n: 5, prompt: 'Can I have two key rings, please?', audio: 'sh-15', letter: 'C', reply: 'Sure. That’s eight pounds for two.', clue: 'Просят две штуки (£4 × 2 = £8) → «Sure. That’s eight pounds for two.»' }
      ],
      why: 'Все 5 пар магазина собраны точно как в разделе 6 завтрашнего среза!',
      qid: 'shop-board-1'
    },
    {
      mpCustom: 'shop-match',
      type: 'match',
      title: 'Лавка 2 · Шарф (£5) + значок (£2)',
      lead: 'Новая покупка! Нажми на реплику слева (1–5), затем на букву ответа справа (A–E). Посчитай сумму в № 5!',
      pairs: [
        { n: 1, prompt: 'What would you like today?', audio: 'sh-21', letter: 'B', reply: 'A scarf for my mum, please.', clue: 'What would you like? → «Что бы вы хотели?»' },
        { n: 2, prompt: 'Would you like the red scarf or the blue one?', audio: 'sh-22', letter: 'C', reply: 'The blue one, please.', clue: 'Предлагают выбор из двух цветов (red or blue).' },
        { n: 3, prompt: 'Where is this scarf from?', audio: 'sh-23', letter: 'A', reply: 'It’s from Italy.', clue: 'Where … from? → страна.' },
        { n: 4, prompt: 'How much is this blue scarf?', audio: 'sh-24', letter: 'D', reply: 'It’s five pounds.', clue: 'How much? → цена одного шарфа.' },
        { n: 5, prompt: 'Can I have the scarf and this £2 badge, please?', audio: 'sh-25', letter: 'E', reply: 'Sure. That’s seven pounds for both.', clue: '£5 + £2 = £7 за оба предмета (for both)!', sixSeven: true }
      ],
      why: 'Шарф £5 + значок £2 = £7 (сикс-севен! 🤷). Ты полностью готов к разделу 6!',
      qid: 'shop-board-2'
    }
  ];
}

function mpBossQuestions() {
  return [
    // 2 Reading (Dan's comic swap)
    mpReadingQ('dan', 'Dan brings fourteen comics in his school bag.', false, 1,
      'Ловушка! 14 комиксов дома (at home), а в рюкзаке сегодня только 5 (five).',
      'Проверь, сколько комиксов дома, а сколько в рюкзаке.'),
    mpReadingQ('dan', 'Dan’s favourite comic is from Spain.', true, 2,
      'Верно: «My favourite comic is from Spain».',
      'Прочитай третье предложение.'),
    // 2 Verbs
    mpBankQ('My cousins ___ got a big dog.', 'have', 'v-04',
      'Есть got, cousins — много (they) → <b>have</b>.',
      'Cousins = they, плюс есть got.'),
    mpBankQ('Has Tom got a ruler? — No, he ___.', 'hasn’t', 'v-08',
      'В вопросе Has, в ответе No → <b>hasn’t</b>.',
      'Повтори глагол из вопроса + n’t.'),
    // 2 Forms & Plurals
    mpChoiceQ('Look over there! ___ birds are huge!', ['Those', 'These'], 'f-06',
      '«over there» = далеко, birds — много → <b>Those</b>.',
      'Далеко + много = Those.', { clue: 'Раздел 3 · Формы' }),
    mpTextQ('I’ve got two ___ for lunch. (sandwich)', ['sandwiches'], '',
      'После <b>-ch</b> добавляем <b>-es</b>: <b>sandwiches</b> (как watch → watches!).',
      'Посмотри на две последние буквы: -ch → добавь -es.',
      { clue: 'Раздел 3 · Множественное число', inputNote: 'Напиши слово во множественном числе.' }),
    // 2 Words: Nationality + Number
    mpTextQ('Pablo is from Spain. He’s ___.', ['Spanish'], 'b-01',
      '<b>Spain → Spanish</b>. Обязательно с Большой буквы!',
      'Из Испании → Spanish (Большая буква!).',
      { matchCase: true, capCheck: true, clue: 'Раздел 4 · Национальность', inputNote: 'Напиши национальность с Большой буквы.' }),
    mpTextQ('I’ve got ___ badges in my box.', ['forty-two'], 'b-02',
      '<b>forty-two</b>: без буквы u в forty и с дефисом!',
      '40 (без u!) + дефис + 2.',
      { numBadge: '42', fortyCheck: true, hyphenCheck: true, clue: 'Раздел 4 · Число словами', inputNote: 'Напиши число 42 словами через дефис.' }),
    // 2 School Replies
    mpChoiceQ('Are you and Leo from Russia?', ['Yes, we are.', 'Yes, they are.'], 's-03',
      '«Ты и Лео» — это «мы» → <b>Yes, we are.</b>',
      'Отвечаем про себя и друга вместе: we.', { clue: 'Раздел 5 · Школа' }),
    mpChoiceQ('Can you speak English?', ['Yes, I can.', 'Yes, I have.'], 's-05',
      'В вопросе Can → в ответе тоже <b>can</b>!',
      'Посмотри на первое слово вопроса.', { clue: 'Раздел 5 · Школа' }),
    // 2 Shop Replies
    mpChoiceQ('How much is this teddy bear?', ['It’s six pounds.', 'It’s from Canada.'], 'b-03',
      'How much? = «Сколько стоит?» → <b>It’s six pounds.</b>',
      'Здесь спрашивают цену!', { clue: 'Раздел 6 · Магазин', sixSeven: true }),
    mpChoiceQ('Where is this doll from?', ['It’s from Russia.', 'The red one, please.'], 'sh-13',
      'Where … from? = «Откуда?» → называем страну!',
      'Where … from? спрашивает страну.', { clue: 'Раздел 6 · Магазин' })
  ];
}

// ====== 7 уровней главы ======
const MIDTERM_LEVELS = [
  {
    id: 'mp-reading', ic: 'globe', c: '#1f4fa3', cd: '#143673',
    name: 'Детектив чтения', sub: 'Раздел 1 · True / False + улики',
    art: 's1-reading', lead: 'Поймай 2 хитрые ловушки в разминке — и раскрой два новых рассказа!',
    make: mpReadingQuestions
  },
  {
    id: 'mp-verbs', ic: 'gap', c: '#0f7c6b', cd: '#0a574b',
    name: 'Глаголы-детективы', sub: 'Раздел 2 · 7 глаголов из рамки',
    art: 's2-verbs', lead: 'Научись мгновенно отличать am/is/are от have/has got.',
    make: mpVerbQuestions
  },
  {
    id: 'mp-forms', ic: 'pair', c: '#6e45b8', cd: '#4c2c87',
    name: 'Формы и много', sub: 'Раздел 3 · a/an, this/that, plurals',
    art: 's3-forms', lead: 'Близко или далеко? И пишем множественное число без ошибок!',
    make: mpFormQuestions
  },
  {
    id: 'mp-words', ic: 'flag', c: '#c45b18', cd: '#8f3f0c',
    name: 'Слова, страны и числа', sub: 'Раздел 4 · загадки, флаги и дефисы',
    art: 's4-words', lead: 'Загадки, национальности с Большой буквы и числа с дефисом!',
    make: mpWordsQuestions
  },
  {
    id: 'mp-school', ic: 'tiles', c: '#2375b8', cd: '#165285',
    name: 'Ответный радар', sub: 'Раздел 5 · знакомство и школа',
    art: 's5-school', lead: 'Выбирай точный ответ и не попадись на we/they и Can/Have!',
    make: mpSchoolQuestions
  },
  {
    id: 'mp-shop', ic: 'gift', c: '#a6366d', cd: '#75214a',
    name: 'Сувенирная лавка', sub: 'Раздел 6 · соедини пары A–E',
    art: 's6-shop', lead: 'Две полноценные доски соответствий A–E как в тесте + счёт в фунтах!',
    make: mpShopQuestions
  },
  {
    id: 'mp-boss', ic: 'web', c: '#2b2470', cd: '#1a154a',
    name: 'Пробный срез', sub: 'Босс · все 6 разделов · 3 сердечка',
    art: 's7-boss', lead: 'Финальная репетиция! По 2 свежих задания из каждого раздела.',
    boss: 1,
    fly: 'Внимание! Бомбардиро Крокодило и Тун-тун-сахур не смогли сдать этот срез… А ты сможешь! 🚀',
    make: mpBossQuestions
  }
].map(u => ({ ...u, ch: MIDTERM_CHAPTER, reportPrefix: '10.12 · ' }));

UNITS.push(...MIDTERM_LEVELS);
CHS.unshift(MIDTERM_CARD);

// ====== Шапка карты главы ======
function midtermChapterHeader() {
  return `<h1 class="mp-path-title">${MIDTERM_TITLE} · 10.12</h1>
    <div class="mp-path-art">${mpPhoto('cover-midterm', 'Кот-детектив готовится к промежуточному срезу.')}</div>`;
}

// ====== Интерактивная 2-шаговая разминка (Intro) ======
function midtermIntro(index) {
  const u = UNITS[index];
  app.toggleAttribute('data-midterm', true);

  if (u.boss) {
    app.innerHTML = `<div class="wrap">
      <div class="lbar"><button class="iconbtn" id="x" aria-label="Назад на карту">${IC.close}</button></div>
      <main class="intro mp-intro">
        <div class="mp-boss-banner">
          ${mpPhoto(u.art, u.name)}
          <h1 style="color:#fff;margin:0 0 6px">${esc(u.name)}</h1>
          <p style="margin:0;color:#e5ecff;font-weight:750">12 свежих заданий из всех 6 разделов · 3 сердечка ❤️</p>
          <div class="mp-boss-flyby">✈️ ${esc(u.fly)}</div>
        </div>
        <div class="mp-warmup-card">
          <p class="mp-warmup-task" style="margin-top:0">Чек-лист чемпиона перед стартом:</p>
          <ul class="mp-rule-list">
            <li><b>Чтение:</b> проверь «at home» против «in bag».</li>
            <li><b>Глаголы:</b> есть <b>got</b> → have/has; нет → am/is/are.</li>
            <li><b>Формы:</b> over there → That/Those; -ch → -es.</li>
            <li><b>Слова:</b> национальность с Большой буквы; <b>forty</b> без u + дефис.</li>
            <li><b>Диалоги и лавка:</b> слушай вопрос целиком!</li>
          </ul>
        </div>
      </main>
    </div>
    <div class="bottom"><div class="wrap"><button class="btn" id="go" style="background:${u.c};box-shadow:0 4px 0 ${u.cd}">В бой! 🚀</button></div></div>`;
    document.getElementById('x').onclick = home;
    document.getElementById('go').onclick = () => { sTap(); lesson(index); };
    window.scrollTo(0, 0);
    return;
  }

  const steps = MP_WARMUPS[u.id] || [];
  let stepIdx = 0;
  let solved = [false, false];

  function renderWarmup() {
    const st = steps[stepIdx];
    const allDone = solved.every(Boolean);
    const stepDone = solved[stepIdx];

    let interactive = '';
    if (st.kind === 'tap-word') {
      interactive = `<div class="mp-sentence-box"><div class="mp-word-chips" lang="en">
        ${st.tokens.map((tok, i) => `<button type="button" class="mp-wchip${stepDone && st.acceptTokens.includes(tok) ? ' right' : ''}" data-tok="${i}">${esc(tok)}</button>`).join('')}
      </div></div>`;
    } else {
      interactive = `<div class="mp-cat-mistake">${st.catLine}</div>
        <div class="mp-fix-opts">
          ${st.opts.map((o, i) => `<button type="button" class="mp-fix-btn${stepDone && o.ok ? ' right' : ''}" data-fix="${i}">${esc(o.text)}</button>`).join('')}
        </div>`;
    }

    app.innerHTML = `<div class="wrap">
      <div class="lbar"><button class="iconbtn" id="x" aria-label="Назад на карту">${IC.close}</button></div>
      ${TEST ? '<div class="testbar"><button id="tSkip">⏭ Пропустить разминку</button></div>' : ''}
      <main class="intro mp-intro">
        <div class="mp-intro-hero">
          ${mpPhoto(u.art, u.name)}
          <div>
            <h1>${esc(u.name)}</h1>
            <p>${esc(u.lead)}</p>
          </div>
        </div>
        <div class="mp-warmup-card">
          <div class="mp-warmup-head">
            <span class="mp-step-pill">⚡ Разминка · шаг ${stepIdx + 1} из ${steps.length}</span>
            <div class="mp-step-dots">${steps.map((_, i) => `<span class="mp-step-dot ${solved[i] ? 'done' : i === stepIdx ? 'now' : ''}"></span>`).join('')}</div>
          </div>
          <p class="mp-warmup-task">${esc(st.task)}</p>
          ${interactive}
          ${st.audio ? `<button type="button" class="again mp-warmup-audio" id="mp-wa">${IC.waveic} Послушать фразу</button>` : ''}
          <div id="mp-wfb">${stepDone ? `<div class="mp-warmup-fb ok">✅ ${st.okText}</div>` : ''}</div>
        </div>
      </main>
    </div>
    <div class="bottom"><div class="wrap">
      <button class="btn" id="go" style="background:${u.c};box-shadow:0 4px 0 ${u.cd}" ${allDone ? '' : 'disabled'}>
        ${allDone ? 'К заданиям! →' : (stepDone ? 'Шаг 2 из 2 →' : 'Выполни шаг разминки')}
      </button>
    </div></div>`;

    document.getElementById('x').onclick = home;
    const goBtn = document.getElementById('go');
    if (stepDone && !allDone) {
      goBtn.disabled = false;
      goBtn.onclick = () => { sTap(); stepIdx = 1; renderWarmup(); };
    } else if (allDone) {
      goBtn.onclick = () => { sTap(); lesson(index); };
    }

    if (TEST) {
      const sk = document.getElementById('tSkip');
      if (sk) sk.onclick = () => { sTap(); lesson(index); };
    }

    const wa = document.getElementById('mp-wa');
    if (wa && st.audio) wa.onclick = () => speak(mpAudioSrc(st.audio), wa);

    const fb = document.getElementById('mp-wfb');

    if (st.kind === 'tap-word') {
      app.querySelectorAll('.mp-wchip').forEach(btn => {
        btn.onclick = () => {
          if (solved[stepIdx]) return;
          const tok = st.tokens[+btn.dataset.tok];
          if (st.acceptTokens.includes(tok)) {
            solved[stepIdx] = true;
            sGood();
            if (st.audio) speak(mpAudioSrc(st.audio));
            renderWarmup();
          } else {
            sBad();
            btn.classList.remove('wrong');
            void btn.offsetWidth;
            btn.classList.add('wrong');
            fb.innerHTML = `<div class="mp-warmup-fb nudge">💡 ${esc(st.nudge)}</div>`;
          }
        };
      });
    } else {
      app.querySelectorAll('.mp-fix-btn').forEach(btn => {
        btn.onclick = () => {
          if (solved[stepIdx]) return;
          const opt = st.opts[+btn.dataset.fix];
          if (opt.ok) {
            solved[stepIdx] = true;
            if (st.sixSeven) s67(); else sGood();
            if (st.audio) speak(mpAudioSrc(st.audio));
            renderWarmup();
          } else {
            sBad();
            btn.classList.remove('wrong');
            void btn.offsetWidth;
            btn.classList.add('wrong');
            fb.innerHTML = `<div class="mp-warmup-fb nudge">💡 ${esc(st.nudge)}</div>`;
          }
        };
      });
    }
    window.scrollTo(0, 0);
  }

  renderWarmup();
}

// ====== Общие элементы для кастомных заданий главы ======
function mpShellTop(pct) {
  return `<div class="lbar">
    <button class="iconbtn" id="x" aria-label="Выйти">${IC.close}</button>
    <div class="prog" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(pct, 3)}%"></i></div>
    ${L.hearts !== null ? `<div class="hearts">${IC.heart}${L.hearts}</div>` : ''}
  </div>
  <div class="combo"><span class="${L.combo >= 3 ? 'fire' : ''}">${L.combo >= 3 ? `${L.combo} подряд — огонь!` : ''}</span></div>
  ${TEST ? '<div class="testbar"><button id="tOk">✓ Верно</button><button id="tBad">✗ Ошибка</button><button id="tWin">⏭ Весь уровень</button></div>' : ''}`;
}

function mpCheatDrawer(levelId, questionHint) {
  const rules = MP_CHEATS[levelId] || [];
  return `<details class="mp-cheat">
    <summary><span>💡 Подсказка-правило от Барса</span><span>▼</span></summary>
    <div class="mp-cheat-body">
      <div class="mp-snowmei-row">
        ${mpPhoto('snowmei', 'Снежный барс Snowmei')}
        <p><b>Snowmei:</b> «Можно ещё один вопросик? 🐾»${questionHint ? `<br><span>Подсказка к заданию: ${esc(questionHint)}</span>` : ''}</p>
      </div>
      <ul class="mp-rule-list">${rules.map(r => `<li>${r}</li>`).join('')}</ul>
    </div>
  </details>`;
}

// ====== Умная проверка и обратная связь с мемами ======
function mpResolveFeedback({ q, good, userText = '', rightLabel, extraWhy = '' }) {
  let joke = '';
  let memeHtml = '';
  let face = good ? 'yes' : 'oops';
  let fcls = good ? 'jump' : 'wobble';

  if (good) {
    L.ok++;
    L.combo++;
    L.bad = 0;
    L.best = Math.max(L.best, L.combo);
    if (q.sixSeven || L.combo === 6 || L.combo === 7) {
      s67();
      face = 'six7';
      fcls = 'six7';
      joke = 'Сикс-севен! 🤷 Ответ засчитан!';
    } else if (L.combo >= 3) {
      sCombo(L.combo);
      const cherKey = L.combo % 2 === 0 ? 'cherLunch' : 'cherStudent';
      memeHtml = `<div class="mp-meme-pill">${pic(cherKey, 'ph')}<span>Черемша одобряет! Серия ×${L.combo} 🔥</span></div>`;
    } else {
      sGood();
    }
  } else {
    L.mist++;
    L.combo = 0;
    L.bad++;
    sBad();
    if (L.hearts !== null) L.hearts--;
    if (q.mpCustom !== 'shop-match') L.queue.push(q);
    const qb = document.getElementById('qb');
    if (qb) qb.classList.add('shake');

    const raw = String(userText || '').trim();
    const low = raw.toLowerCase();
    if (q.fortyCheck && low.includes('fourty')) {
      joke = 'Стоп-кран! В слове <b>forty</b> буква <b>u</b> сбежала на перемену! 🏃‍♂️';
    } else if (q.capCheck && raw && raw.toLowerCase() === q.accept[0].toLowerCase() && raw !== q.accept[0]) {
      joke = `Слово верное, но национальность ВСЕГДА пишется с Большой буквы: <b>${esc(q.accept[0])}</b>!`;
    } else if (q.hyphenCheck && raw && raw.toLowerCase().replace(/\s+/g, '-') === q.accept[0].toLowerCase() && !raw.includes('-')) {
      joke = `Почти! Между десятками и единицами ставим дефис: <b>${esc(q.accept[0])}</b>!`;
    } else if (L.bad >= 3) {
      joke = 'Не переживай, это всего лишь двойка будет, если ты не соберёшься 😼';
    } else {
      joke = 'Ничего страшного — это задание вернётся в конце, и ты его добьёшь!';
    }
  }

  const sh = document.getElementById('sh');
  const praise = pick(['Отлично!', 'Верно!', 'Супер!', 'Точно!', 'Красота!']);
  const whyHtml = (good ? q.why : `Правильно: <b>${esc(rightLabel)}</b>.<br>${q.why}`) + (extraWhy ? `<br>${extraWhy}` : '');

  sh.className = 'sheet ' + (good ? 'ok' : 'bad');
  sh.innerHTML = `<div class="wrap"><div class="row">${pic(face, fcls)}<div style="flex:1">
    <h3>${good ? IC.check + praise : IC.cross + 'Почти!'}</h3>
    ${joke ? `<p class="joke">${joke}</p>` : ''}
    ${memeHtml}
    <p class="why">${whyHtml}</p>
    ${q.audio ? `<button class="again" id="ag2">${IC.waveic} послушать фразу</button>` : ''}
  </div></div><button class="btn" id="nx">${!good && L.hearts === 0 ? 'Ой…' : 'Дальше'}</button></div>`;

  const bt = document.getElementById('bt');
  if (bt) bt.style.visibility = 'hidden';
  requestAnimationFrame(() => sh.classList.add('show'));

  const p = app.querySelector('.prog i');
  if (p) p.style.width = Math.max(Math.round(L.ok / Math.max(L.total, 1) * 100), 3) + '%';
  const h = app.querySelector('.hearts');
  if (h) h.innerHTML = IC.heart + L.hearts;

  const a2 = document.getElementById('ag2');
  if (a2 && q.audio) a2.onclick = () => speak(q.audio, a2);
  document.getElementById('nx').onclick = () => {
    L.locked = false;
    if (L.hearts === 0) return midtermLost();
    ask();
  };
  document.getElementById('nx').focus({ preventScroll: true });
}

// ====== Главный рендер всех заданий главы ======
function renderMidtermCustom(q) {
  app.toggleAttribute('data-midterm', true);
  if (q.mpCustom === 'reading') return renderMpReading(q);
  if (q.mpCustom === 'bank') return renderMpBank(q);
  if (q.mpCustom === 'shop-match') return renderMpShopMatch(q);
  if (q.mpCustom === 'choice') return renderMpChoice(q);
  if (q.mpCustom === 'text') return renderMpText(q);
}

// 1. Reading Detective (Story + Audio + T/F + Proof Highlight)
function renderMpReading(q) {
  L.ans = null;
  L.locked = false;
  const story = MP_STORIES[q.storyKey];
  const pct = Math.round(L.ok / Math.max(L.total, 1) * 100);

  app.innerHTML = `<div class="wrap">
    ${mpShellTop(pct)}
    <div class="qbody" id="qb">
      <div class="mp-story-card">
        <div class="mp-story-top">
          <p class="mp-story-title" lang="en">📖 ${esc(story.title)}</p>
          <button type="button" class="mp-story-play" id="mp-story-audio">${IC.sound} Послушать рассказ</button>
        </div>
        <p class="mp-story-text" lang="en">${story.sentences.map((s, i) => `<span class="mp-sent" data-si="${i}">${esc(s)}</span>`).join(' ')}</p>
      </div>
      <div class="mp-statement" lang="en">${esc(q.prompt)}</div>
      <div class="mp-tf-grid">
        <button type="button" class="mp-tf-btn opt" data-o="0"><span>T</span><small>Верно (True)</small></button>
        <button type="button" class="mp-tf-btn opt" data-o="1"><span>F</span><small>Неверно (False)</small></button>
      </div>
      ${mpCheatDrawer(L.u.id, q.hint)}
    </div>
  </div>
  <div class="bottom" id="bt"><div class="wrap"><button class="btn" id="chk" disabled>Проверить</button></div></div>
  <div class="sheet" id="sh"></div>`;

  document.getElementById('x').onclick = () => yesNo('Выйти из уровня?', 'Выйти', home);
  const storyBtn = document.getElementById('mp-story-audio');
  storyBtn.onclick = () => speak(mpAudioSrc(story.audio), storyBtn);

  app.querySelectorAll('.mp-tf-btn').forEach(b => {
    b.onclick = () => {
      if (L.locked) return;
      sTap();
      L.ans = +b.dataset.o;
      app.querySelectorAll('.mp-tf-btn').forEach(o => o.classList.toggle('sel', o === b));
      document.getElementById('chk').disabled = false;
    };
  });

  function submit(forceRight) {
    if (L.locked) return;
    if (typeof forceRight === 'boolean') L.ans = forceRight ? q.correct : (q.correct + 1) % 2;
    L.locked = true;
    L.queue.shift();
    const good = L.ans === q.correct;
    if (!L.seen.has(q)) { L.seen.add(q); if (!good && q.qid) L.wrong.push(q.qid); }
    const proofEl = app.querySelector(`.mp-sent[data-si="${q.proofIdx}"]`);
    if (proofEl) proofEl.classList.add('proof');
    mpResolveFeedback({
      q, good,
      rightLabel: q.opts[q.correct],
      extraWhy: `🔎 Улика в тексте: <i>«${esc(story.sentences[q.proofIdx])}»</i>`
    });
  }

  document.getElementById('chk').onclick = () => submit();
  if (TEST) {
    document.getElementById('tOk').onclick = () => submit(true);
    document.getElementById('tBad').onclick = () => submit(false);
    document.getElementById('tWin').onclick = () => { L.queue = [L.queue[0]]; L.total = L.ok + 1; submit(true); };
  }
  window.scrollTo(0, 0);
}

// 2. Real 7-Word Verb Bank
function renderMpBank(q) {
  L.ans = null;
  L.locked = false;
  const pct = Math.round(L.ok / Math.max(L.total, 1) * 100);
  const formatChoice = word => q.capStart ? word[0].toUpperCase() + word.slice(1) : word;
  const gapHtml = esc(q.gap).replace('___', '<span class="mp-blank-slot" id="mp-slot">…</span>');

  app.innerHTML = `<div class="wrap">
    ${mpShellTop(pct)}
    <div class="qbody" id="qb">
      <span class="mp-clue-pill">Раздел 2 · Выбери слово из рамки</span>
      <div class="mp-gap-card" lang="en">${gapHtml}</div>
      <div class="mp-verb-bank" lang="en">
        ${q.opts.map((w, i) => `<button type="button" class="mp-vbtn opt" data-o="${i}">${esc(formatChoice(w))}</button>`).join('')}
      </div>
      ${mpCheatDrawer(L.u.id, q.hint)}
    </div>
  </div>
  <div class="bottom" id="bt"><div class="wrap"><button class="btn" id="chk" disabled>Проверить</button></div></div>
  <div class="sheet" id="sh"></div>`;

  document.getElementById('x').onclick = () => yesNo('Выйти из уровня?', 'Выйти', home);
  const slot = document.getElementById('mp-slot');

  app.querySelectorAll('.mp-vbtn').forEach(b => {
    b.onclick = () => {
      if (L.locked) return;
      sTap();
      L.ans = +b.dataset.o;
      const picked = formatChoice(q.opts[L.ans]);
      slot.textContent = picked;
      slot.classList.add('filled');
      app.querySelectorAll('.mp-vbtn').forEach(o => o.classList.toggle('sel', o === b));
      document.getElementById('chk').disabled = false;
    };
  });

  function submit(forceRight) {
    if (L.locked) return;
    if (typeof forceRight === 'boolean') L.ans = forceRight ? q.correct : (q.correct + 1) % q.opts.length;
    L.locked = true;
    L.queue.shift();
    const good = L.ans === q.correct;
    if (!L.seen.has(q)) { L.seen.add(q); if (!good && q.qid) L.wrong.push(q.qid); }
    const rightWord = formatChoice(q.opts[q.correct]);
    slot.textContent = rightWord;
    slot.classList.add('filled');
    if (good && q.audio) speak(q.audio);
    mpResolveFeedback({ q, good, rightLabel: rightWord });
  }

  document.getElementById('chk').onclick = () => submit();
  if (TEST) {
    document.getElementById('tOk').onclick = () => submit(true);
    document.getElementById('tBad').onclick = () => submit(false);
    document.getElementById('tWin').onclick = () => { L.queue = [L.queue[0]]; L.total = L.ok + 1; submit(true); };
  }
  window.scrollTo(0, 0);
}

// 3. Choice with Audio + Snowmei Cheat Drawer
function renderMpChoice(q) {
  L.ans = null;
  L.locked = false;
  const pct = Math.round(L.ok / Math.max(L.total, 1) * 100);

  app.innerHTML = `<div class="wrap">
    ${mpShellTop(pct)}
    <div class="qbody" id="qb">
      ${q.clue ? `<span class="mp-clue-pill">${esc(q.clue)}</span>` : ''}
      ${q.audio ? `<div class="listen"><button class="play" id="pl" aria-label="Слушать">${IC.playic}</button>
        <button class="again" id="ag">${IC.waveic} послушать ещё раз</button></div>` : ''}
      <p class="prompt" lang="en">${fmt(q.prompt)}</p>
      <div class="opts" lang="en">
        ${q.opts.map((o, k) => `<button type="button" class="opt" data-o="${k}"><span class="n">${k + 1}</span><span>${esc(o)}</span></button>`).join('')}
      </div>
      ${mpCheatDrawer(L.u.id, q.hint)}
    </div>
  </div>
  <div class="bottom" id="bt"><div class="wrap"><button class="btn" id="chk" disabled>Проверить</button></div></div>
  <div class="sheet" id="sh"></div>`;

  document.getElementById('x').onclick = () => yesNo('Выйти из уровня?', 'Выйти', home);
  if (q.audio) {
    const pl = document.getElementById('pl');
    const go = () => { sTap(); speak(q.audio, pl); };
    pl.onclick = go;
    document.getElementById('ag').onclick = go;
  }

  app.querySelectorAll('.opt').forEach(b => {
    b.onclick = () => {
      if (L.locked) return;
      sTap();
      L.ans = +b.dataset.o;
      app.querySelectorAll('.opt').forEach(o => o.classList.toggle('sel', o === b));
      document.getElementById('chk').disabled = false;
    };
  });

  function submit(forceRight) {
    if (L.locked) return;
    if (typeof forceRight === 'boolean') L.ans = forceRight ? q.correct : (q.correct + 1) % q.opts.length;
    L.locked = true;
    L.queue.shift();
    const good = L.ans === q.correct;
    if (!L.seen.has(q)) { L.seen.add(q); if (!good && q.qid) L.wrong.push(q.qid); }
    mpResolveFeedback({ q, good, rightLabel: q.opts[q.correct] });
  }

  document.getElementById('chk').onclick = () => submit();
  if (TEST) {
    document.getElementById('tOk').onclick = () => submit(true);
    document.getElementById('tBad').onclick = () => submit(false);
    document.getElementById('tWin').onclick = () => { L.queue = [L.queue[0]]; L.total = L.ok + 1; submit(true); };
  }
  window.scrollTo(0, 0);
}

// 4. Typed Spelling (Plurals, Nationalities, Hyphen Numbers) with smart trap detectors
function renderMpText(q) {
  L.ans = '';
  L.locked = false;
  const pct = Math.round(L.ok / Math.max(L.total, 1) * 100);

  app.innerHTML = `<div class="wrap">
    ${mpShellTop(pct)}
    <div class="qbody" id="qb">
      ${q.clue ? `<span class="mp-clue-pill">${esc(q.clue)}</span>` : ''}
      ${q.audio ? `<div class="listen"><button class="play" id="pl" aria-label="Слушать">${IC.playic}</button>
        <button class="again" id="ag">${IC.waveic} послушать произношение</button></div>` : ''}
      <p class="prompt" lang="en">${fmt(q.prompt)}${q.numBadge ? `<span class="mp-num-badge">${esc(q.numBadge)}</span>` : ''}</p>
      <input class="tin" id="tin" aria-label="${esc(q.inputNote || 'Напиши ответ')}"
        autocapitalize="${q.matchCase ? 'words' : 'off'}" autocomplete="off" autocorrect="off" spellcheck="false"
        placeholder="Напиши ответ по-английски">
      <p class="tinhelp">${esc(q.inputNote || 'Напиши слово целиком.')}</p>
      ${mpCheatDrawer(L.u.id, q.hint)}
    </div>
  </div>
  <div class="bottom" id="bt"><div class="wrap"><button class="btn" id="chk" disabled>Проверить</button></div></div>
  <div class="sheet" id="sh"></div>`;

  document.getElementById('x').onclick = () => yesNo('Выйти из уровня?', 'Выйти', home);
  if (q.audio) {
    const pl = document.getElementById('pl');
    const go = () => { sTap(); speak(q.audio, pl); };
    pl.onclick = go;
    document.getElementById('ag').onclick = go;
  }

  const tin = document.getElementById('tin');
  tin.oninput = () => {
    L.ans = tin.value;
    document.getElementById('chk').disabled = !String(L.ans || '').trim().length;
  };
  tin.onkeydown = e => {
    if (e.key === 'Enter' && !document.getElementById('chk').disabled) {
      e.preventDefault();
      tin.blur();
      submit();
    }
  };

  function submit(forceRight) {
    if (L.locked) return;
    if (typeof forceRight === 'boolean') L.ans = forceRight ? q.accept[0] : (q.fortyCheck ? 'fourty-six' : 'zzz');
    L.locked = true;
    L.queue.shift();
    const raw = String(L.ans || '').trim();
    const good = q.matchCase
      ? q.accept.some(a => a === raw)
      : q.accept.some(a => norm(a) === norm(raw));
    if (!L.seen.has(q)) { L.seen.add(q); if (!good && q.qid) L.wrong.push(q.qid); }
    mpResolveFeedback({ q, good, userText: raw, rightLabel: q.accept[0] });
  }

  document.getElementById('chk').onclick = () => submit();
  if (TEST) {
    document.getElementById('tOk').onclick = () => submit(true);
    document.getElementById('tBad').onclick = () => submit(false);
    document.getElementById('tWin').onclick = () => { L.queue = [L.queue[0]]; L.total = L.ok + 1; submit(true); };
  }
  window.scrollTo(0, 0);
}

// 5. Interactive 5-Pair A–E Souvenir Shop Matching Board (Section 6 exact format!)
function renderMpShopMatch(q) {
  L.locked = false;
  const pct = Math.round(L.ok / Math.max(L.total, 1) * 100);
  const rightOrder = [...q.pairs].sort((a, b) => a.letter.localeCompare(b.letter));
  let selLeft = null;
  let selRight = null;
  const matched = new Set();
  let boardErrors = 0;
  let statusMsg = 'Нажми на реплику слева (1–5), а потом на букву ответа справа (A–E).';
  let statusKind = '';

  function draw() {
    app.innerHTML = `<div class="wrap">
      ${mpShellTop(pct)}
      <div class="qbody" id="qb">
        <span class="mp-clue-pill">${esc(q.title)}</span>
        <div class="mp-shop-wrap">
          <div class="mp-shop-status ${statusKind}">${esc(statusMsg)}</div>
          <div class="mp-shop-cols">
            <div class="mp-shop-col">
              <div class="mp-shop-col-title">Реплики (1–5)</div>
              ${q.pairs.map(p => {
                const isDone = matched.has(p.n);
                return `<div style="display:flex;gap:6px;align-items:center">
                  <button type="button" class="mp-match-listen" data-sa="${esc(p.audio)}" aria-label="Слушать реплику ${p.n}">${IC.sound}</button>
                  <button type="button" class="mp-match-card ${isDone ? 'matched' : selLeft === p.n ? 'sel' : ''}" data-left="${p.n}" ${isDone ? 'disabled' : ''}>
                    <span class="mp-match-key">${isDone ? `${p.n}→${p.letter}` : p.n}</span>
                    <span lang="en">${esc(p.prompt)}</span>
                  </button>
                </div>`;
              }).join('')}
            </div>
            <div class="mp-shop-col">
              <div class="mp-shop-col-title">Ответы (A–E)</div>
              ${rightOrder.map(p => {
                const isDone = matched.has(p.n);
                return `<button type="button" class="mp-match-card ${isDone ? 'matched' : selRight === p.letter ? 'sel' : ''}" data-right="${p.letter}" ${isDone ? 'disabled' : ''}>
                  <span class="mp-match-key">${p.letter}</span>
                  <span lang="en">${esc(p.reply)}</span>
                </button>`;
              }).join('')}
            </div>
          </div>
        </div>
        ${mpCheatDrawer(L.u.id, 'Каждая буква A–E используется ровно один раз!')}
      </div>
    </div>
    <div class="sheet" id="sh"></div>`;

    document.getElementById('x').onclick = () => yesNo('Выйти из уровня?', 'Выйти', home);
    app.querySelectorAll('[data-sa]').forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); speak(mpAudioSrc(btn.dataset.sa), btn); };
    });

    app.querySelectorAll('[data-left]').forEach(btn => {
      btn.onclick = () => {
        if (L.locked) return;
        sTap();
        selLeft = +btn.dataset.left;
        tryMatch();
      };
    });

    app.querySelectorAll('[data-right]').forEach(btn => {
      btn.onclick = () => {
        if (L.locked) return;
        sTap();
        selRight = btn.dataset.right;
        tryMatch();
      };
    });

    if (TEST) {
      document.getElementById('tOk').onclick = () => {
        q.pairs.forEach(p => matched.add(p.n));
        completeBoard(true);
      };
      document.getElementById('tBad').onclick = () => {
        boardErrors++;
        L.mist++;
        L.combo = 0;
        L.bad++;
        if (!L.seen.has(q)) { L.seen.add(q); if (q.qid) L.wrong.push(q.qid); }
        q.pairs.forEach(p => matched.add(p.n));
        completeBoard(false);
      };
      document.getElementById('tWin').onclick = () => {
        L.queue = [L.queue[0]];
        L.total = L.ok + 1;
        q.pairs.forEach(p => matched.add(p.n));
        completeBoard(true);
      };
    }
  }

  function tryMatch() {
    if (selLeft === null || selRight === null) return draw();
    const pair = q.pairs.find(p => p.n === selLeft);
    if (pair && pair.letter === selRight) {
      matched.add(pair.n);
      selLeft = null;
      selRight = null;
      if (pair.sixSeven) {
        s67();
        statusMsg = `Сикс-севен! 🤷 Пара ${pair.n} → ${pair.letter} засчитана!`;
      } else {
        sGood();
        statusMsg = `✅ Верно! Пара ${pair.n} → ${pair.letter} на месте (${matched.size} из 5).`;
      }
      statusKind = 'ok';
      if (matched.size === q.pairs.length) {
        draw();
        completeBoard(boardErrors === 0);
      } else {
        draw();
      }
    } else {
      boardErrors++;
      L.mist++;
      L.combo = 0;
      L.bad++;
      sBad();
      if (!L.seen.has(q)) { L.seen.add(q); if (q.qid) L.wrong.push(q.qid); }
      statusMsg = L.bad >= 3
        ? 'Не переживай, это всего лишь двойка будет, если ты не соберёшься 😼 Подсказка: ' + (pair ? pair.clue : '')
        : 'Не та пара! Подсказка: ' + (pair ? pair.clue : 'попробуй другой ответ.');
      statusKind = 'warn';
      selLeft = null;
      selRight = null;
      draw();
    }
  }

  function completeBoard(cleanRun) {
    L.locked = true;
    L.queue.shift();
    L.ok++;
    if (cleanRun) { L.combo++; L.bad = 0; L.best = Math.max(L.best, L.combo); }
    const summary = q.pairs.map(p => `${p.n}→${p.letter}`).join(' · ');
    const sh = document.getElementById('sh');
    sh.className = 'sheet ok';
    sh.innerHTML = `<div class="wrap"><div class="row">${pic('yes', 'jump')}<div style="flex:1">
      <h3>${IC.check}Доска собрана!</h3>
      <p class="why"><b>Ключ:</b> ${esc(summary)}<br>${esc(q.why)}</p>
    </div></div><button class="btn" id="nx">Дальше</button></div>`;
    requestAnimationFrame(() => sh.classList.add('show'));
    const p = app.querySelector('.prog i');
    if (p) p.style.width = Math.max(Math.round(L.ok / Math.max(L.total, 1) * 100), 3) + '%';
    document.getElementById('nx').onclick = () => { L.locked = false; ask(); };
    document.getElementById('nx').focus({ preventScroll: true });
  }

  draw();
  window.scrollTo(0, 0);
}

// ====== Экран проигрыша в Боссе и экран победы с Snowmei ======
function midtermLost() {
  app.innerHTML = `<div class="wrap"><div class="done-screen">${pic('oops')}
    <h1 style="color:var(--red)">Сердечки кончились!</h1>
    <p>Пробный срез оказался хитрым, но завтра настоящий будет легче! Посмотри ошибки и попробуй снова.</p>
    <div class="mp-snowmei-finish">
      ${mpPhoto('snowmei', 'Snowmei')}
      <div><b>Snowmei подсказывает:</b><span>«Можно ещё одну попытку? 🐾»</span></div>
    </div>
  </div></div>
  <div class="bottom"><div class="wrap" style="display:flex;flex-direction:column;gap:12px">
    <button class="btn red" id="again">Попробовать ещё раз</button>
    <button class="btn ghost" id="hm">На карту среза</button>
  </div></div>`;
  document.getElementById('again').onclick = () => lesson(L.i);
  document.getElementById('hm').onclick = home;
  window.scrollTo(0, 0);
}

function midtermFinish() {
  const first = L.total;
  const acc = Math.round(first / Math.max(first + L.mist, 1) * 100);
  const stars = L.mist === 0 ? 3 : L.mist <= 2 ? 2 : 1;
  const xp = 12 + first + (L.u.boss ? 25 : 0) + (stars === 3 ? 5 : 0);
  const sec = Math.round((Date.now() - L.t0) / 1000);
  save.xp += xp;
  save.u[L.u.id] = Math.max(save.u[L.u.id] || 0, stars);
  save.t = save.t || {};
  save.t[L.u.id] = Date.now();
  store();
  queueResult({
    pupil: save.pupil,
    level: L.u.id,
    levelName: L.u.reportPrefix + L.u.name,
    stars,
    sec,
    mist: L.mist,
    wrong: L.wrong,
    at: new Date().toISOString()
  });

  app.innerHTML = `<div class="wrap"><div class="done-screen">
    ${pic('win')}
    <h1>${L.u.boss ? 'Пробный срез сдан! 🏆' : 'Раздел пройден!'}</h1>
    <p>${stars === 3 ? 'Ни одной ошибки — чистая пятёрка!' : `Ошибок: ${L.mist}. Все трудные места ты уже отработал(а).`}</p>
    <div class="bigstars">${[1, 2, 3].map(k => `<span class="pop" style="color:${k <= stars ? 'var(--gold)' : 'var(--line)'};animation-delay:${k * .15}s">${IC.star.replace('class="ic"', '')}</span>`).join('')}</div>
    <div class="res">
      <div style="--c:var(--gold)"><b>Очки</b><span>${IC.bolt}+${xp}</span></div>
      <div style="--c:var(--green)"><b>Точность</b><span>${acc}%</span></div>
      <div style="--c:var(--blue)"><b>Время</b><span>${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}</span></div>
    </div>
    ${L.best >= 3 ? `<p>Лучшая серия: ${L.best} подряд! 🔥</p>` : ''}
    ${L.u.boss ? `<div class="cher">${pic('cherLunch', 'ph')}<span>Черемша в восторге! Бомбардиро Крокодило сдался, а ты готов(а) к срезу!</span></div>` : ''}
    <div class="mp-snowmei-finish">
      ${mpPhoto('snowmei', 'Snowmei')}
      <div><b>Snowmei:</b><span>«Пятёрка завтра почти в лапках! 🐾»</span></div>
    </div>
  </div></div>
  <div class="bottom"><div class="wrap" style="display:flex;flex-direction:column;gap:12px">
    ${L.u.boss ? '<button class="btn blue" id="mn">Мой результат для учителя</button>' : ''}
    <button class="btn" id="hm">На карту среза</button>
  </div></div>`;

  document.getElementById('hm').onclick = home;
  const mn = document.getElementById('mn');
  if (mn) mn.onclick = mine;
  if (L.u.boss) { sSong(); confetti(); setTimeout(confetti, 1500); }
  else { sWin(); confetti(); }
  window.scrollTo(0, 0);
}

// ====== Поддержка обзора заданий учителя (?test&teacher=1&review=1) ======
function midtermReviewUnit(unit) {
  const qs = unit.make();
  const warmups = MP_WARMUPS[unit.id] || [];
  const warmHtml = warmups.length ? `<h2>Интерактивная разминка (2 шага)</h2><ol>${warmups.map(w =>
    `<li>${esc(w.task)}<div class="review-answer" hidden><b>Правило:</b> ${w.okText}</div></li>`).join('')}</ol>` : '';
  const listHtml = qs.map(q => {
    if (q.mpCustom === 'shop-match') {
      return `<li><b>${esc(q.title)}</b><ol>${q.pairs.map(p =>
        `<li lang="en">${esc(p.prompt)} ${reviewAudio(mpAudioSrc(p.audio))}<div class="review-answer" hidden><b>${p.letter})</b> ${esc(p.reply)}</div></li>`
      ).join('')}</ol></li>`;
    }
    const story = q.storyKey ? MP_STORIES[q.storyKey] : null;
    const ans = q.opts ? q.opts[q.correct] : (q.accept || []).join(' / ');
    return `<li>${story ? `<p><b lang="en">${esc(story.title)}</b> ${reviewAudio(mpAudioSrc(story.audio))}</p>` : ''}
      <b lang="en">${esc(q.gap || q.prompt)}${q.numBadge ? ' (' + esc(q.numBadge) + ')' : ''}</b>
      ${reviewAudio(q.audio)}
      <p class="review-answer" hidden><b>Ответ:</b> ${esc(ans)}<br>${q.why}</p></li>`;
  }).join('');
  return `<p class="review-intro">Подготовка к промежуточному срезу · 10.12 · 5Б (свежие параллельные задания без спойлеров).</p>
    ${warmHtml}<h2>Задания уровня (${qs.length})</h2><ol class="review-questions">${listHtml}</ol>`;
}

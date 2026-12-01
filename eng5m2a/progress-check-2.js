const PC2_CHAPTER = 'progress-check-2';
const PC2_RELEASE = '2026-12-02-pc2';
const PC2_TITLE = 'Progress Check 2';
const PC2_ART = 'img/progress-check-2/';
const PC2_CARD = {
  id:PC2_CHAPTER, label:'44', title:PC2_TITLE, release:PC2_RELEASE,
  sub:'Готовимся к тесту · страница 44 · все 7 заданий', c:'#7650c4', cd:'#50328f'
};

const pc2Picture = (src, alt = '') => `<img src="${esc(src)}" alt="${esc(alt)}">`;
const pc2Scene = (name, alt = '') => pc2Picture(PC2_ART + name + '.webp', alt);
const pc2Object = (name, alt = '') => pc2Picture('img/w/2b/' + name + '.webp', alt);
const pc2Shop = name => pc2Picture('img/at-the-shop/' + name + '.webp');
const pc2Prop = (position, alt) => `<div class="pc2-sprite pc2-sprite-${position}">${pc2Scene('word-pictures',alt)}</div>`;
const pc2Visual = (art, kind = 'scene') => `<div class="pc2-question-art pc2-${kind}">${art}</div>`;

const pc2Book = (exercise, item) => `с. 44 · упр. ${exercise}.${item}`;
const pc2Text = (prompt, answer, meta) => ({type:'text', prompt, accept:[answer], ...meta});

function pc2WordPattern(pattern) {
  const parts = [...pattern];
  const description = parts.map(letter => letter==='_' ? 'пропуск' : letter).join(', ');
  return `<span class="pc2-pattern" role="img" aria-label="${esc(description)}">
    ${parts.map(letter => letter==='_' ? '<span class="pc2-blank" aria-hidden="true"></span>' :
      `<span aria-hidden="true">${letter}</span>`).join('')}
  </span>`;
}

const pc2Words = [
  ['basketball','b____t____','Баскетбольный мяч. Соедини basket и ball.','Два коротких слова в одном.',pc2Prop('tl','Баскетбольный мяч')],
  ['handbag','h_____g','Сумочка. Соедини hand и bag.','Начало такое же, как в hand (рука).',pc2Object('handbag','Сумочка')],
  ['gloves','g___e_','Перчатки. Одна — glove, две — gloves.','На картинке пара. В конце нужно -s.',pc2Prop('tr','Пара перчаток')],
  ['trainers','t_______','Кроссовки. В начале — tr, в конце — -ers.','Нужное слово начинается на tr.',pc2Object('trainers','Кроссовки')],
  ['watch','w___h','Наручные часы. Последние две буквы — ch.','В конце такой же звук, как в much.',pc2Object('n/watch','Наручные часы')],
  ['scarf','s__r_','Шарф. Напиши sc + ar + f.','В слове есть сочетание ar.',pc2Object('scarf','Шарф')],
  ['helmet','h_____','Шлем. Запомни по частям: hel + met.','Первые три буквы — hel.',pc2Object('helmet','Шлем')],
  ['bicycle','b__y___','Велосипед. Напиши bi + cycle. Здесь нужно слово из семи букв.','В слове семь букв. Начало — bi-.',pc2Object('bicycle','Велосипед')],
  ['cap','c__','Кепка. Три буквы: c + a + p.','В середине гласная a.',pc2Prop('bl','Кепка')],
  ['guitar','g___a_','Гитара. Сначала gui, затем tar.','После g идут две гласные.',pc2Prop('br','Акустическая гитара')]
];
function pc2WordQuestions() {
  return pc2Words.map(([word,pattern,why,hint,art],index) => pc2Text(pattern,word,{
    qid:word, book:pc2Book(1,index+1), why, hint, show:pc2Visual(art,'object'),
    inputNote:'Напиши слово целиком.', letterPattern:true
  }));
}

const pc2Nationalities = [
  ['russia','Russian','Russia + n.','Добавь одну букву к названию страны.'],
  ['france','French','France → French. У этой пары особая форма.','У этой пары меняется середина слова. Конец — ch.'],
  ['japan','Japanese','Japan + ese.','В конце три буквы: -ese.'],
  ['theusa','American','the USA → American. В ответе одно слово.','Начало слова такое же, как у America.'],
  ['theuk','British','the UK → British. У этой пары особая форма.','Вспомни Great Britain. В конце — -ish.'],
  ['canada','Canadian','Canada → Canadian. В конце — -ian.','В конце — -ian.'],
  ['australia','Australian','Australia + n.','Добавь одну букву к названию страны.']
];
function pc2NationalityQuestions() {
  return pc2Nationalities.map(([key,answer,reason,hint],index) => {
    const country = WK[key].en;
    return pc2Text(country,answer,{
      qid:country+' → '+answer, book:pc2Book(2,index+1), hint, matchCase:true,
      why:reason+' Напиши с большой буквы.',
      show:pc2Visual(pc2Picture(wimg(key)),'country'),
      inputNote:'Напиши национальность с большой буквы.'
    });
  });
}

const pc2Numbers = [
  [99,'ninety','nine'], [32,'thirty','two'], [48,'forty','eight'], [60,'sixty'], [43,'forty','three']
];
function pc2NumberQuestions() {
  return pc2Numbers.map(([number,tens,ones],index) => {
    const answer = ones ? tens+'-'+ones : tens;
    const spelling = tens==='forty' ? ' Запомни написание: <b>forty</b>.' : '';
    return pc2Text(String(number),answer,{
      qid:answer, book:pc2Book(3,index+1),
      why:(ones ? `<b>${tens}</b> + <b>${ones}</b>. Между десятками и единицами ставим дефис.` :
        'Это круглое число. Пишем одно слово.' )+spelling,
      hint:'Сначала назови десятки. Если есть единицы, добавь их через дефис.',
      show:pc2Visual(pc2Scene('numbers'),'banner'),
      inputNote:'Напиши число словами.'
    });
  });
}

const pc2Have = [
  [1,'___ they got a computer?','Have','С they выбираем have. В вопросе ставим Have первым.','Посмотри на слово they.'],
  [1,'Yes, they ___.','have','В коротком ответе повторяем have из вопроса: Yes, they have.','Ответ Yes. Нужна утвердительная форма.'],
  [2,'___ he got a sister or a brother?','Has','С he выбираем has. В вопросе ставим Has первым.','Посмотри на слово he.'],
  [2,'He ___ got a brother.','has','У него есть брат. С he в утверждении пишем has got.','Нужно сказать, что у него есть брат.','У него есть брат.'],
  [3,'___ Tom got a pen in his school bag?','Has','Tom — имя одного мальчика, его можно заменить на he. Поэтому Has.','Замени Tom на he.'],
  [3,'Yes, he ___.','has','Повторяем has из вопроса: Yes, he has.','Вопрос начинался с Has.'],
  [4,'___ you got a computer?','Have','С you выбираем have. В вопросе Have стоит перед you.','Посмотри на слово you.'],
  [4,'No, I ___.','haven’t','В ответе от себя говорим I. С I используем have. После No нужна форма haven’t.','В ответе No. С I нужно have + not.']
];
function pc2HaveQuestions() {
  return pc2Have.map(([item,prompt,answer,why,hint,ru],index) => {
    const forms = ['have','has','haven’t','hasn’t'].map(form => index%2===0 ? form[0].toUpperCase()+form.slice(1) : form);
    return choice({prompt, qid:prompt, book:pc2Book(4,item), why, hint, ru,
      opts:[answer,...forms.filter(form => form!==answer)]});
  });
}

const pc2Pointers = [
  ['___ boy over there is John.',['That','This'],'Over there значит «вон там». Мальчик один и далеко, поэтому that.','Найди подсказку over there.'],
  ['___ books are Tony’s.',['These','This'],'Books — несколько книг. Из этих двух слов только these подходит к нескольким предметам.','Посчитай предметы. Books заканчивается на -s.'],
  ['___ is our friend, Pete.',['This','These'],'Мы представляем одного друга. Говорим This is our friend, Pete.','Мы представляем одного человека.'],
  ['___ gloves are from my mum.',['Those','This'],'Gloves — перчатки, их несколько. Из этих двух слов подходит those.','Перчаток несколько. Какое слово дружит с are?']
];
function pc2PointerQuestions() {
  return pc2Pointers.map(([prompt,opts,why,hint],index) => choice({
    qid:prompt, prompt, opts, why, hint, book:pc2Book(5,index+1),
    show:index===3?pc2Visual(pc2Prop('tr','Пара перчаток'),'object'):''
  }));
}

const pc2Plurals = [
  ['child','two-children','Дети — children. Это особая форма, её нужно запомнить.','У этого слова особая форма.'],
  ['man','two-men','Меняем a на e: man → men. Это особая форма.','В середине меняется одна буква.'],
  ['box','two-boxes','После x добавляем -es: box → boxes.','Посмотри на последнюю букву.'],
  ['leaf','two-leaves','У слова leaf меняем f на -ves: one leaf → two leaves.','У этого слова при переходе к форме «много» меняется f.'],
  ['watch','two-watches','После ch добавляем -es: watch → watches.','Посмотри на две последние буквы.'],
  ['boy','','Перед y стоит гласная o. Буква y остаётся, добавляем -s.','Что стоит перед y: гласная или согласная?'],
  ['party','two-parties','Перед y стоит согласная t. Меняем -y на -ies: party → parties.','Перед последней y стоит t.']
];
function pc2PluralQuestions() {
  return pc2Plurals.map(([key,image,why,hint],index) => {
    const word = W2K[key];
    return pc2Text(word.en,word.pl,{
      qid:word.en+' → '+word.pl, book:pc2Book(6,index+1), why, hint,
      show:image?pc2Visual(pc2Object('n/'+image),'object'):'',
      inputNote:'Напиши форму «много».'
    });
  });
}

const pc2Exchanges = [
  ['How about this key ring?','That’s a good idea.','How about …? — предложение. «Хорошая идея» подходит к предложению.','Здесь предлагают сувенир.','key-ring'],
  ['Can I have two, please?','Sure. That’s £4.','Покупатель просит две штуки. Продавец соглашается и называет общую цену.','Покупатель просит две штуки.','two-request'],
  ['How can I help you?','I want to buy a doll.','Продавец предлагает помощь. Покупатель говорит, что хочет купить куклу.','Это вопрос продавца в начале разговора.','cover'],
  ['How much is it?','It’s £2.','How much? — «Сколько стоит?» В ответе нужна цена за одну вещь.','Здесь спрашивают цену.','question'],
  ['Is this your new scarf?','Yes, it is.','Вопрос начинается с Is. В коротком ответе повторяем is: Yes, it is.','Ответь на вопрос «да» или «нет».','scarf']
];
function pc2ShopQuestions() {
  return pc2Exchanges.map(([prompt,answer,why,hint,art],index) => choice({
    qid:prompt, prompt, why, hint, book:pc2Book(7,index+1), show:pc2Visual(pc2Shop(art),'banner'),
    opts:[answer,...pc2Exchanges.map(([,reply]) => reply).filter(reply => reply!==answer)]
  }));
}

const pc2Frame = (note, tokens, extra) => ({note,tokens,...extra});
const pc2Ducks = (distance, number) => pc2Picture(`img/lesson-2b/duck-${distance}-${number}.webp`,
  (number==='one'?'Одна утка':'Две утки') + (distance==='near'?' рядом.':' далеко.'));
const pc2Levels = [
  {
    id:'pc2-words', ic:'pen', c:'#7650c4', cd:'#50328f', name:'Допиши слово', sub:'Картинки и буквы',
    art:'spelling', make:pc2WordQuestions,
    frames:[
      pc2Frame('Узнай предмет на картинке. Подчёркивания показывают, сколько букв пропущено.',
        [['first','c'],['a','_'],['m','_'],['e','_'],['last','r'],['end','_']]),
      pc2Frame('Проверь буквы, которые уже даны. В ответ запиши всё слово: camera.',
        [['first','c'],['a','a',1],['m','m',1],['e','e',1],['last','r'],['end','a',1]])
    ],
    model:pc2Object('camera','Фотоаппарат')
  },
  {
    id:'pc2-nationalities', ic:'flag', c:'#168970', cd:'#10644f', name:'Страны и национальности', sub:'Откуда ты?',
    art:'nationalities', make:pc2NationalityQuestions,
    frames:[
      pc2Frame('Сначала прочитай название страны. Как сказать по-английски «я из Франции»?',
        [['from','I’m from'],['country','France',1]]),
      pc2Frame('Национальность отвечает на вопрос «кто я?». France → French. Оба слова пишем с большой буквы.',
        [['from','I’m'],['country','French',1]],{audio:wsay('french')}),
      pc2Frame('У некоторых слов можно узнать окончание. К Japan прибавляем -ese.',
        [['country','Japan'],['suffix','ese',1]],{audio:wsay('japanese')})
    ]
  },
  {
    id:'pc2-numbers', ic:'tiles', c:'#247dbc', cd:'#195c8b', name:'Числа словами', sub:'Десятки и единицы',
    art:'numbers', make:pc2NumberQuestions,
    frames:[
      pc2Frame('Прочитай число 26. Первая цифра показывает десятки, вторая — единицы.',
        [['tens','2',1],['ones','6']]),
      pc2Frame('Два десятка — twenty. Шесть единиц — six.',
        [['tens','twenty',1],['dash','+'],['ones','six']]),
      pc2Frame('Соедини два слова дефисом: twenty-six. Круглые числа, например sixty, пишем одним словом.',
        [['tens','twenty'],['dash','-',1],['ones','six']],{joined:true})
    ]
  },
  {
    id:'pc2-have', ic:'bag', c:'#a85717', cd:'#7e3e10', name:'Have got и has got', sub:'Вопросы и короткие ответы',
    art:'possession', make:pc2HaveQuestions,
    frames:[
      pc2Frame('I, you, we, they → have. С he, she, it и одним именем, например Luna, берём has.',
        [['who','Luna'],['helper','has',1],['got','got'],['thing','a helmet.']]),
      pc2Frame('Чтобы задать вопрос, передвинь has в начало. Остальные слова сохраняют свой порядок.',
        [['helper','Has',1],['who','Luna'],['got','got'],['thing','a helmet?']],{moveHelper:true}),
      pc2Frame('После Yes повтори has. В коротком ответе got и название предмета уже не нужны.',
        [['no','Yes,'],['who','she'],['helper','has.',1]]),
      pc2Frame('После No добавь not. Has not можно сократить до hasn’t. С I, you, we, they получается haven’t.',
        [['no','No,'],['who','she'],['helper','hasn’t.',1]])
    ]
  },
  {
    id:'pc2-pointers', ic:'pair', c:'#7650c4', cd:'#50328f', name:'This, that, these, those', sub:'Близко или далеко?',
    make:pc2PointerQuestions,
    frames:[
      pc2Frame('Одна утка рядом. Для одного предмета рядом выбираем this и ставим is.',
        [['pointer','This',1],['be','is'],['thing','a duck.']],{art:pc2Ducks('near','one'),distance:'near'}),
      pc2Frame('Утка всё ещё одна, теперь она далеко. Меняем this на that.',
        [['pointer','That',1],['be','is'],['thing','a duck.']],{art:pc2Ducks('far','one'),distance:'far'}),
      pc2Frame('Две утки далеко. Теперь предметов несколько: those + are.',
        [['pointer','Those',1],['be','are',1],['thing','ducks.']],{art:pc2Ducks('far','two'),distance:'far'}),
      pc2Frame('Две утки рядом. Для нескольких предметов рядом берём these + are.',
        [['pointer','These',1],['be','are'],['thing','ducks.']],{art:pc2Ducks('near','two'),distance:'near'})
    ]
  },
  {
    id:'pc2-plurals', ic:'rule', c:'#168970', cd:'#10644f', name:'Один и много', sub:'Множественное число',
    make:pc2PluralQuestions,
    frames:[
      pc2Frame('Посмотри на последнюю букву. После x, ch, sh, s часто прибавляем -es.',
        [['noun','box']],{art:pc2Object('n/box','Одна коробка.')}),
      pc2Frame('Box + es → boxes. Это две коробки.',
        [['noun','box'],['ending','es',1]],{art:pc2Object('n/two-boxes','Две коробки.'),joined:true}),
      pc2Frame('Если перед y согласная, как d в lady, меняем y на -ies. Если гласная, как o в boy, добавляем -s.',
        [['noun','lad'],['ending','ies',1]],{art:pc2Object('n/two-ladies','Две женщины.'),joined:true}),
      pc2Frame('В некоторых словах f меняется на -ves: leaf → leaves. Особые формы запоминаем целиком: man → men, child → children.',
        [['noun','leaf'],['arrow','→'],['ending','leaves',1]],{art:pc2Object('n/two-leaves','Два листа.')})
    ]
  },
  {
    id:'pc2-shop', ic:'gift', c:'#247dbc', cd:'#195c8b', name:'Ответь в магазине', sub:'Реплика и ответ',
    make:pc2ShopQuestions,
    frames:[
      pc2Frame('Прочитай вопрос. How much значит «сколько стоит?». Значит, дальше прозвучит цена.',
        [['keyword','How much',1],['phrase','is it?']],{art:pc2Shop('question'),audio:SHOP_AUDIO+'ask-price.mp3'}),
      pc2Frame('It’s four pounds. — Четыре фунта. Нашли пару «вопрос о цене → цена».',
        [['phrase','It’s'],['keyword','four pounds.',1]],{art:pc2Shop('key-ring'),audio:SHOP_AUDIO+'four-pounds.mp3'}),
      pc2Frame('Can I have two, please? — «Можно мне два, пожалуйста?» После просьбы продавец может согласиться и назвать цену за всё.',
        [['keyword','Can I have',1],['phrase','two, please?']],{art:pc2Shop('two-request'),audio:SHOP_AUDIO+'request-two.mp3'})
    ]
  }
].map((level,i) => ({
  ...level, ch:PC2_CHAPTER, reportPrefix:'02.12 · ', exercise:i+1
}));

UNITS.push(...pc2Levels);
CHS.unshift(PC2_CARD);
chapterRelease[PC2_CHAPTER] = PC2_RELEASE;

function pc2ChapterHeader() {
  return `<h1 class="pc2-title" lang="en">${PC2_TITLE}</h1>
    <div class="pc2-cover">${pc2Scene('spelling','Кот ловит баскетбольный мяч на космической станции.')}</div>
    <p class="pc2-lead">Готовимся к тесту по странице 44. Посмотри пример, затем попробуй сам.</p>`;
}

function pc2Intro(index) {
  const unit = UNITS[index];
  const frames = unit.frames;
  let step = 0;
  app.innerHTML = `<div class="wrap">
    <div class="lbar"><button class="iconbtn" id="x" aria-label="Назад на карту">${IC.close}</button></div>
    <main class="intro pc2-intro" style="--pc2-accent:${unit.cd}">
      <h1>${unit.name}</h1>
      <p class="pc2-reference">Страница 44 · упражнение ${unit.exercise}</p>
      <div id="pc2-example">
        <div class="pc2-demo-art"></div>
        ${frames[0].distance ? '<div class="pc2-distance" aria-hidden="true"><span>Рядом</span><div><i></i></div><span>Далеко</span></div>' : ''}
        <div class="pc2-steps" role="status">
          <div class="pc2-tokens" lang="en"></div>
          <p class="pc2-note"></p>
        </div>
      </div>
      <div class="pc2-controls">
        <button class="again" type="button" id="pc2-replay">↺ Сначала</button>
        <button class="again" type="button" id="pc2-sound" hidden>${IC.waveic} Слушать</button>
        <span class="pc2-step-count"></span>
      </div>
      <button class="btn ghost" type="button" id="pc2-step">Дальше в примере</button>
    </main>
  </div>
  <div class="bottom"><div class="wrap"><button class="btn" id="go" style="background:${unit.c};box-shadow:0 4px 0 ${unit.cd}">К заданиям</button></div></div>`;
  const art = app.querySelector('.pc2-demo-art');
  const distance = app.querySelector('.pc2-distance');
  const tokens = app.querySelector('.pc2-tokens');
  const note = app.querySelector('.pc2-note');
  const count = app.querySelector('.pc2-step-count');
  const replay = document.getElementById('pc2-replay');
  const sound = document.getElementById('pc2-sound');
  const next = document.getElementById('pc2-step');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let currentArt = '';
  function showFrame() {
    player?.pause();
    const frame = frames[step];
    distance?.toggleAttribute('data-far',frame.distance==='far');
    const oldTokens = new Map([...tokens.children].map(token => [token.dataset.token, {
      rect:token.getBoundingClientRect(), text:token.textContent
    }]));
    const newArt = frame.art || unit.model || pc2Scene(unit.art);
    if (currentArt!==newArt) {
      art.innerHTML = newArt;
      if (currentArt && !reducedMotion.matches) {
        art.firstElementChild.animate([{opacity:.4},{opacity:1}],{duration:240,easing:'ease-out'});
      }
      currentArt = newArt;
    }
    tokens.classList.toggle('pc2-joined',!!frame.joined);
    tokens.innerHTML = frame.tokens.map(([key,text,accent]) => `<span data-token="${key}" class="${accent?'pc2-focus':''}">${esc(text)}</span>`).join('');
    if (!reducedMotion.matches && oldTokens.size) {
      for (const token of tokens.children) {
        const before = oldTokens.get(token.dataset.token);
        const after = token.getBoundingClientRect();
        const x = before ? before.rect.x-after.x : 0;
        const y = before ? before.rect.y-after.y : 9;
        const move = [{transform:`translate(${x}px,${y}px)`,opacity:before?.text===token.textContent?1:.4}];
        if (frame.moveHelper && token.dataset.token==='helper') {
          move.push({transform:`translate(${x*.55}px,${y-24}px)`,opacity:1,offset:.4});
        }
        move.push({transform:'none',opacity:1});
        token.animate(move,{duration:390,easing:'cubic-bezier(.16,1,.3,1)'});
      }
    }
    note.textContent = frame.note;
    count.textContent = `${step+1} / ${frames.length}`;
    replay.disabled = step===0;
    sound.hidden = !frame.audio;
    next.textContent = step===frames.length-1 ? 'Повторить пример' : 'Дальше в примере';
  }
  replay.onclick = () => {step=0; showFrame(); next.focus({preventScroll:true});};
  next.onclick = () => {sTap(); step=(step+1)%frames.length; showFrame();};
  sound.onclick = () => speak(frames[step].audio,sound);
  document.getElementById('x').onclick = home;
  document.getElementById('go').onclick = () => {sTap(); lesson(index);};
  showFrame();
  window.scrollTo(0,0);
}

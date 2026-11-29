const SHOP_ID = 'at-the-shop';
const SHOP_CHAPTER = '2d-26nov';
const SHOP_RELEASE = '2026-11-26-shop';
chapterRelease[SHOP_CHAPTER] = SHOP_RELEASE;
const SHOP_ACTIVE = KEY + '-shop-active';
const SHOP_IMAGE = 'img/at-the-shop/';
const SHOP_AUDIO = 'audio/at-the-shop/';
const SHOP_TITLE = 'At the Shop';
const SHOP_CARD = {
  id:SHOP_CHAPTER, label:'2d+', title:SHOP_TITLE, sub:'26 ноября · с. 42 · слова, фразы и покупки',
  c:'#173a3b', cd:'#0e2729', release:SHOP_RELEASE
};
const SHOP_KEY_RING = {id:'key-ring', name:'key ring', ru:'брелок'};
const SHOP_BELL = {id:'bell', name:'bell', plural:'bells', ru:'колокольчик', price:6};
const SHOP_STOCK = [
  {id:'doll', name:'doll', plural:'dolls', ru:'кукла', price:6},
  {id:'scarf', name:'scarf', plural:'scarves', ru:'шарф', price:8},
  {id:'teddy-bear', name:'teddy bear', plural:'teddy bears', ru:'плюшевый медведь', price:4}
];
const SHOP_NUMBERS = {
  1:'one', 2:'two', 3:'three', 4:'four', 6:'six', 8:'eight',
  12:'twelve', 16:'sixteen', 18:'eighteen', 24:'twenty-four'
};
const SHOP_MODEL = [
  ['Good afternoon. How can I help you?', 'Добрый день. Чем могу помочь?'],
  ['Good afternoon. I want to buy a souvenir.', 'Добрый день. Я хочу купить сувенир.'],
  ['How about this key ring?', 'Как насчёт этого брелока?'],
  ['That’s a good idea. How much is it?', 'Хорошая идея. Сколько он стоит?'],
  ['It’s four pounds.', 'Четыре фунта.'],
  ['Can I have two, please?', 'Можно мне два, пожалуйста?'],
  ['Sure. That’s eight pounds.', 'Конечно. С вас восемь фунтов.'],
  ['Here you are.', 'Вот, пожалуйста.']
];
const SHOP_WORDS = [
  SHOP_KEY_RING, SHOP_BELL, ...SHOP_STOCK
].map(({id,name,ru}) => ({image:id, clip:id, name, ru}));
const SHOP_PHRASES = [
  {image:'cover', clip:'can-i-help', name:'How can I help you?', ru:'Чем могу помочь?'},
  {image:'question', clip:'ask-price', name:'How much is it?', ru:'Сколько это стоит?'},
  {image:'key-ring', clip:'four-pounds', name:'It’s four pounds.', ru:'Четыре фунта.', tag:'£4'},
  {image:'two-request', clip:'request-two', name:'Can I have two, please?', ru:'Можно мне два, пожалуйста?'},
  {image:'bag', clip:'eight-total', name:'Sure. That’s eight pounds.', ru:'Конечно. С вас восемь фунтов.', tag:'£8'},
  {image:'success', clip:'here-you-are', name:'Here you are.', ru:'Вот, пожалуйста.'}
];
const SHOP_LEVELS = [
  {"id":"shop-words","name":"Слова урока","topic":"Рассмотри сувениры, послушай и повтори"},
  {"id":"shop-recall","name":"Вспомни слова","topic":"Выбирай картинки на слух и слова по картинке"},
  {"id":"shop-phrases","name":"Фразы в магазине","topic":"Послушай и выбери подходящую реплику"},
  {"id":"shop-dialogue","name":"Диалог Марты","topic":"Послушай покупку и ответь на вопросы"},
  {"id":"at-the-shop","name":"Купи сувенир","topic":"Собери диалог и поговори с Грогу"}
];

function shopWordQuestions() {
  return SHOP_WORDS.map((card, i) => {
    const others = shuf(SHOP_WORDS.filter(word => word !== card)).slice(0, 2);
    const byEar = i % 2 === 0;
    return choice({
      qid:'Shop word · ' + card.name,
      prompt:byEar ? 'Послушай и выбери картинку.' : 'Как называется этот сувенир?',
      audio:byEar ? SHOP_AUDIO + card.clip + '.mp3' : null,
      img:byEar ? null : SHOP_IMAGE + card.image + '.webp',
      shopPictures:byEar,
      opts:[card, ...others].map(word => word.name),
      why:esc(card.name + ' — ' + card.ru),
      hint:byEar ? 'Послушай слово ещё раз.' : 'Вспомни, как звучало слово на карточке.'
    });
  });
}

function shopRecall() {
  const card = pick(SHOP_WORDS);
  return [...shopWordQuestions(), {
    type:'text', qid:'Shop recall · ' + card.name,
    prompt:'Посмотри на картинку и напиши слово по-английски.',
    img:SHOP_IMAGE + card.image + '.webp', accept:[card.name],
    why:esc(card.name + ' — ' + card.ru),
    hint:'Произнеси слово про себя, а потом запиши его.'
  }];
}

function shopPhraseQuestions() {
  const scenes = [
    [1,'Ты хочешь узнать цену. Что скажешь?',3,5],
    [3,'Ты решил купить два сувенира. Что скажешь?',0,1],
    [4,'За два брелока нужно заплатить £8. Что скажет продавец?',2,5]
  ];
  return scenes.map(([answer,prompt,...other]) => {
    const card = SHOP_PHRASES[answer];
    return choice({qid:'Shop phrase · ' + card.clip, prompt,
      img:SHOP_IMAGE + card.image + '.webp',
      opts:[answer,...other].map(index => SHOP_PHRASES[index].name),
      why:esc(card.ru), hint:'Вспомни, что хочет сказать покупатель или продавец.'});
  });
}

function shopDialogueQuestions() {
  return [
    ['Что покупает Марта?', ['Key rings','A scarf','A doll'], 'Продавец предлагает брелок.'],
    ['Сколько стоит один сувенир?', ['£4','£6','£8'], 'It’s four pounds.'],
    ['Сколько сувениров просит Марта?', ['Two','One','Three'], 'Can I have two, please?'],
    ['Сколько Марта заплатит за всю покупку?', ['£8','£4','£12'], 'Sure. That’s eight pounds.']
  ].map(([prompt,opts,why]) => choice({qid:'Marta · ' + prompt, prompt, opts, why,
    audio:SHOP_AUDIO + 'model.mp3', hint:'Послушай диалог ещё раз. Цена за штуку и итог звучат в разных репликах.'}));
}

const shopUnits = [
  {ic:'gift', c:'#159b84', cd:'#0c7564', make:() => [
    ...SHOP_WORDS.map(card => ({type:'discover', shopCard:card})),
    ...shopWordQuestions().slice(0, 1)
  ]},
  {ic:'ear', c:'#2d91d1', cd:'#1d6eac', make:shopRecall},
  {ic:'pair', c:'#8a55e6', cd:'#6638bb', make:() => [
    ...SHOP_PHRASES.map(card => ({type:'discover', shopCard:card})),
    ...shopPhraseQuestions()
  ]},
  {ic:'sound', c:'#e38a1d', cd:'#a95c0a', make:shopDialogueQuestions},
  {ic:'bag', c:'#34734a', cd:'#275438', make:() => []}
];
UNITS.push(...SHOP_LEVELS.map(({id,name,topic}, i) => ({
  ...shopUnits[i], id, name, sub:topic, ch:SHOP_CHAPTER, reportPrefix:'26.11 · '
})));
CHS.unshift(SHOP_CARD);

function shopProgress() {
  return save.pupil && save.shopPractice?.[save.pupil.id];
}

function markShopActive(active) {
  try {
    if (active) sessionStorage.setItem(SHOP_ACTIVE, '1');
    else sessionStorage.removeItem(SHOP_ACTIVE);
  } catch {}
}

function resumeShop() {
  try {
    const progress = shopProgress();
    if (progress && sessionStorage.getItem(SHOP_ACTIVE) === '1') {
      if (!progress.run?.stage) {
        progress.run = newShopRun();
        store();
      }
      CH = SHOP_CHAPTER;
      return true;
    }
  } catch {}
  return false;
}

function newShopRun() {
  const pool = shuf([1,2,3,4,5]);
  if (pool.every((line,index) => line===index+1)) pool.push(pool.shift());
  return {stage:'order', order:[], pool, started:Date.now(), mistakes:0};
}

function openShop({restart = false} = {}) {
  const open = () => {
    const progress = shopProgress() || {};
    save.shopPractice ||= {};
    const run = restart || !progress.run?.stage ? newShopRun() : progress.run;
    save.shopPractice[save.pupil.id] = {...progress, run};
    CH = SHOP_CHAPTER;
    markShopActive(true);
    store();
    saveSeenLesson(SHOP_RELEASE);
    if (syncingLessons) resyncAfterOpen = true;
    renderShop();
    syncLessonState();
    window.scrollTo(0, 0);
    app.querySelector('h1')?.focus({preventScroll:true});
  };
  if (!save.pupil || (!TEST && navigator.onLine && save.lessonSession?.id !== save.pupil.id)) return askName(open);
  open();
}

function shopPhoto(id, alt = '') {
  return `<img src="${SHOP_IMAGE}${id}.webp" alt="${esc(alt)}">`;
}

function shopScene(id, alt = '') {
  return `<span class="shop-scene shop-scene-${id}">
    ${shopPhoto(id, alt)}
    <span class="shop-clerk">${shopPhoto('grogu')}</span>
    </span>`;
}

function shopGroguLine(text) {
  return `<div class="shop-price-line">
    ${shopPhoto('grogu')}
    <div><small>Грогу</small>${text ? `<strong lang="en">${esc(text)}</strong>` : ''}</div>
    </div>`;
}

function shopAudio(id, text) {
  return `<button type="button" class="btn ghost shop-audio" data-shop-audio="${id}">${IC.sound} ${text}</button>`;
}

function shopAction(text, id = 'shop-next') {
  return `<button class="btn shop-primary" id="${id}">${text}</button>`;
}

function shopHints(lines, label = 'Показать реплики') {
  return `<details class="shop-hints"><summary>${label}</summary>
    <ol>${lines.map(([english, russian]) =>
      `<li lang="en">${collectionHelp(english, russian)}</li>`).join('')}</ol>
    <p>Нажми на реплику, чтобы увидеть перевод.</p></details>`;
}

function shopStudyArt(card) {
  return ['cover','success'].includes(card.image)
    ? shopScene(card.image) : shopPhoto(card.image);
}

function shopDiscover({shopCard:card}) {
  const moreCards = L.queue[1]?.type === 'discover';
  app.innerHTML = `<main class="wrap shop-study">
    <button class="chback" id="study-back">← К уровням</button>
    <p>Послушай и повтори вслух.</p>
    <figure class="shop-study-picture">${shopStudyArt(card)}${card.tag ? `<span>${card.tag}</span>` : ''}</figure>
    <h1 lang="en">${esc(card.name)}</h1><p>${esc(card.ru)}</p>
    ${shopAudio(card.clip, 'Послушать')}
    <p id="study-status" role="status"></p>
    <button class="btn shop-primary" id="study-next" disabled>${moreCards?'Дальше':'Проверить себя'}</button>
    ${TEST?'<div class="testbar"><button id="tOk">Следующая карточка</button><button id="tWin">⏭ Весь уровень</button></div>':''}
    </main>`;
  const next = () => { L.queue.shift(); ask(); };
  app.querySelector('#study-back').onclick = home;
  app.querySelector('#study-next').onclick = next;
  app.querySelector('[data-shop-audio]').onclick = async event => {
    const button = event.currentTarget;
    try {
      const playback = speak(SHOP_AUDIO + card.clip + '.mp3',button);
      if (!playback) throw new Error('Audio did not start.');
      await playback;
      if (!button.isConnected) return;
      app.querySelector('#study-next').disabled = false;
      app.querySelector('#study-status').textContent = '';
    } catch {
      if (button.isConnected) app.querySelector('#study-status').textContent = 'Нажми «Послушать» ещё раз.';
    }
  };
  if (TEST) {
    app.querySelector('#tOk').onclick = next;
    app.querySelector('#tWin').onclick = () => { L.queue = []; finish(); };
  }
  window.scrollTo(0,0);
}

const SHOP_PRICE_AUDIO = {4:'four-pounds',6:'bell-price',8:'price-8'};
const SHOP_TOTAL_AUDIO = {4:'total-4',6:'total-6',8:'eight-total',12:'total-12',16:'total-16',18:'total-18',24:'total-24'};

function shopOrder(run) {
  const available = run.pool.filter(index => !run.order.includes(index));
  const lines = [0,...run.order];
  return `<h1>Собери диалог</h1>
    <p class="shop-lead">Грогу уже начал разговор. Нажимай на реплики по порядку.</p>
    ${shopItem(SHOP_KEY_RING)}
    <ol class="shop-bubbles">${lines.map((index, position) => `<li>
      <span>${position % 2 ? 'Покупатель' : 'Грогу'}</span>
      <b lang="en">${esc(SHOP_PHRASES[index].name)}</b></li>`).join('')}</ol>
    <p class="shop-feedback" role="status">${esc(run.orderFeedback || '')}</p>
    ${available.length ? `<div class="shop-ask-options">${available.map(index =>
      `<button type="button" class="btn ghost" lang="en" data-order-line="${index}">${esc(SHOP_PHRASES[index].name)}</button>`).join('')}</div>` : ''}
    ${run.order.length ? '<button type="button" class="btn ghost" id="shop-undo">Убрать последнюю реплику</button>' : ''}
    <button type="button" class="btn shop-primary" id="shop-check-order" ${available.length ? 'disabled' : ''}>Проверить порядок</button>`;
}

function shopReplay() {
  return `<h1>Послушай собранный диалог</h1>
    ${shopAudio('order-replay', 'Послушать диалог')}
    <ol class="shop-bubbles">${SHOP_PHRASES.map((line, index) => `<li>
      <span>${index % 2 ? 'Покупатель' : 'Грогу'}</span><b lang="en">${esc(line.name)}</b></li>`).join('')}</ol>
    ${shopAction('Купить другой сувенир', 'shop-to-stock')}`;
}

function shopChooseGift() {
  return `<h1>Выбери сувенир</h1>
    <p class="shop-lead">Теперь ты покупатель. Выбери, что хочешь купить у Грогу.</p>
    <div class="shop-stock" role="group" aria-label="Сувениры">
      ${SHOP_STOCK.map(item => `<button type="button" data-gift="${item.id}">${shopPhoto(item.id)}<b lang="en">${item.name}</b></button>`).join('')}
    </div>`;
}

function shopItem(item, quantity) {
  const name = quantity > 1 ? item.plural : item.name;
  return `<div class="shop-item">${shopPhoto(item.id)}
    <div><b lang="en">${quantity ? quantity + ' ' : ''}${esc(name)}</b><small>${esc(item.ru)}</small></div></div>`;
}

function shopAsk(run, item) {
  return `<h1>Спроси цену</h1>${shopItem(item)}
    ${run.questionChosen
      ? `<p class="shop-lead">Теперь задай вопрос Грогу вслух.</p>
        <p class="shop-phrase" lang="en">${esc(SHOP_PHRASES[1].name)}</p>
        ${shopAudio('ask-price', 'Послушать вопрос')}${shopAction('Я спросил(а)', 'shop-said-question')}`
      : `<p class="shop-lead">Как спросить, сколько это стоит?</p>
        <div class="shop-ask-options">${[3,1,5].map(index => `<button type="button" class="btn ghost" lang="en" data-price-question="${index}">${esc(SHOP_PHRASES[index].name)}</button>`).join('')}</div>
        <p class="shop-feedback" role="status">${run.questionRetry ? 'Попробуй ещё раз. Тебе нужно узнать цену.' : ''}</p>`}`;
}

function shopPriceTurn(run, item) {
  const english = `It’s ${SHOP_NUMBERS[item.price]} pounds.`;
  return `<h1>Послушай Грогу</h1>${shopItem(item)}
    ${run.heardPrice ? `<div class="shop-panel">${shopGroguLine(english)}<strong>£${item.price} за штуку</strong></div>`
      : `<div class="shop-panel">${shopGroguLine()}<p>Послушай, сколько стоит один сувенир.</p></div>`}
    ${shopAudio(SHOP_PRICE_AUDIO[item.price], run.heardPrice ? 'Послушать ещё раз' : 'Послушать Грогу')}
    <p class="shop-feedback" id="shop-audio-status" role="status"></p>
    ${run.heardPrice ? shopAction('Выбрать количество', 'shop-to-quantity')
      : '<button type="button" class="btn ghost" id="shop-price-fallback" hidden>Прочитать ответ Грогу</button>'}`;
}

function shopQuantityTurn(_run, item) {
  return `<h1>Сколько возьмёшь?</h1>${shopItem(item)}
    <p class="shop-lead">Выбери количество.</p>
    <div class="shop-choices" role="group" aria-label="Количество">
    ${[1,2,3].map(number => `<button type="button" data-quantity="${number}">${number}</button>`).join('')}
    </div>`;
}

function shopHint(line) {
  return `<details class="shop-hints"><summary>Подсказка</summary>
    <p class="shop-phrase" lang="en">${esc(line)}</p></details>`;
}

function shopRequest(run, item) {
  const request = `Can I have ${SHOP_NUMBERS[run.quantity]}, please?`;
  return `<h1>Назови количество</h1>${shopItem(item, run.quantity)}
    <p class="shop-lead">Скажи Грогу по-английски, сколько тебе нужно.</p>
    ${shopHint(request)}${shopAction('Я попросил(а)', 'shop-said-request')}`;
}

function shopAmounts(item, quantity) {
  const total = item.price * quantity;
  const distractors = quantity === 1 ? [item.price + 2, item.price * 2] : [item.price, total + 2];
  const options = [total, ...distractors].sort((a,b) => a-b);
  return quantity % 2 ? options.reverse() : options;
}

function shopTotalTurn(run, item) {
  return `<h1>Посчитай итог</h1>${shopItem(item, run.quantity)}
    <p class="shop-lead">Сколько нужно заплатить за всю покупку?</p>
    <div class="shop-panel shop-till">
      <h2>${run.quantity} × £${item.price}</h2>
      <div class="shop-choices" role="group" aria-label="Сумма покупки">
        ${shopAmounts(item, run.quantity).map(amount => `<button type="button" data-amount="${amount}">£${amount}</button>`).join('')}
      </div>
      <p class="shop-feedback" role="status">${run.totalRetry ? 'Попробуй ещё раз. Умножь цену на количество.' : ''}</p>
    </div>`;
}

function shopPay(run, item) {
  const total = item.price * run.quantity;
  const english = `Sure. That’s ${SHOP_NUMBERS[total]} pounds.`;
  return `<h1>Расплатись</h1>
    <div class="shop-panel">${shopGroguLine(english)}<strong>Всего £${total}</strong></div>
    ${shopAudio(SHOP_TOTAL_AUDIO[total], 'Послушать итог')}
    <p class="shop-lead">Передай деньги и закончи разговор по-английски.</p>
    ${shopHint(SHOP_PHRASES[5].name)}${shopAction('Я закончил(а)', 'shop-finish')}`;
}

function shopDialogue(item, quantity) {
  const total = item.price * quantity;
  return [
    [SHOP_PHRASES[0].name, SHOP_PHRASES[0].ru],
    [SHOP_PHRASES[1].name, SHOP_PHRASES[1].ru],
    [`It’s ${SHOP_NUMBERS[item.price]} pounds.`, `Цена за один сувенир — £${item.price}.`],
    [`Can I have ${SHOP_NUMBERS[quantity]}, please?`, 'Можно мне столько, пожалуйста?'],
    [`Sure. That’s ${SHOP_NUMBERS[total]} pounds.`, `Конечно. С вас £${total}.`],
    [SHOP_PHRASES[5].name, SHOP_PHRASES[5].ru]
  ];
}

function shopDone(run, item) {
  return `<h1>Покупка удалась!</h1>
    <figure class="shop-hero">${shopScene('success', 'Марта расплачивается с Грогу.')}</figure>
    ${shopHints(shopDialogue(item, run.quantity), 'Посмотреть весь разговор')}
    ${shopAction('К уровням', 'shop-map')}
    <button type="button" class="btn ghost" id="shop-repeat">Повторить уровень</button>`;
}

const SHOP_TURNS = {
  order:shopOrder, replay:shopReplay, stock:shopChooseGift, ask:shopAsk, price:shopPriceTurn,
  quantity:shopQuantityTurn, request:shopRequest, total:shopTotalTurn, pay:shopPay, done:shopDone
};

function finishShop(run) {
  if (run.stage !== 'pay') return;
  run.stage = 'done';
  const progress = shopProgress();
  const stars = run.mistakes === 0 ? 3 : run.mistakes <= 2 ? 2 : 1;
  if (!progress.completed || stars > progress.completed.stars) {
    progress.completed = {stars, at:Date.now()};
    queueResult({pupil:save.pupil, level:SHOP_ID, levelName:'26.11 · Купи сувенир', stars,
      sec:Math.round((Date.now() - run.started) / 1000), mist:run.mistakes, wrong:[], at:new Date().toISOString()});
  }
  sWin();
  updateShop();
}

function updateShop(focus = 'h1') {
  store();
  renderShop();
  (app.querySelector(focus) || app.querySelector('h1'))?.focus({preventScroll:true});
}

function shopGo(run, stage) {
  player?.pause();
  run.stage = stage;
  updateShop();
  window.scrollTo(0,0);
}

function checkShopOrder(run) {
  if (run.order.length !== SHOP_PHRASES.length - 1) return;
  const wrong = run.order.findIndex((line,index) => line !== index + 1);
  if (wrong < 0) {
    sGood();
    return shopGo(run,'replay');
  }
  run.mistakes++;
  run.order = run.order.slice(0,wrong);
  run.orderFeedback = `Реплика ${wrong + 2} пока не на месте. Выбери, что должно звучать дальше.`;
  sBad();
  updateShop('[data-order-line]');
}

function playShopPrice(run, item, button) {
  const showPrice = () => {
    if (run.stage !== 'price' || run.heardPrice) return;
    run.heardPrice = true;
    updateShop('#shop-to-quantity');
  };
  const unavailable = () => {
    if (!button.isConnected) return;
    button.disabled = false;
    app.querySelector('#shop-audio-status').textContent = 'Не удалось включить запись. Повтори или прочитай ответ.';
    app.querySelector('#shop-price-fallback').hidden = false;
  };
  button.disabled = true;
  const audio = speak(SHOP_AUDIO + SHOP_PRICE_AUDIO[item.price] + '.mp3', button);
  if (!audio) return unavailable();
  player.addEventListener('ended', () => { if (button.isConnected) showPrice(); }, {once:true});
  audio.catch(unavailable);
}

function chooseShopAmount(run, item, amount) {
  const total = item.price * run.quantity;
  if (amount !== total) {
    run.mistakes++;
    run.totalRetry = true;
    sBad();
    updateShop(`[data-amount="${amount}"]`);
    return;
  }
  shopGo(run,'pay');
  speak(SHOP_AUDIO + SHOP_TOTAL_AUDIO[total] + '.mp3',app.querySelector('[data-shop-audio]'));
}

function renderShop() {
  const {run, completed} = shopProgress();
  const item = SHOP_STOCK.find(gift => gift.id === run.gift);
  const inOrder = run.stage === 'order' || run.stage === 'replay';
  const canFail = run.stage==='order' || run.stage==='total' || (run.stage==='ask' && !run.questionChosen);
  app.setAttribute('data-shop','');
  app.innerHTML = `${topbar(completed ? 1 : 0, 1)}
    <main class="wrap shop-wrap">
      <button class="chback" id="shop-back">← К уровням</button>
      <div class="shop-meta"><b lang="en">${SHOP_TITLE}</b>
        <span>${run.stage==='done' ? 'Пройдено' : inOrder ? 'Часть 1 из 2' : '2 из 2 · Поговори с Грогу'}</span></div>
      ${TEST && run.stage!=='done' ? `<div class="testbar"><button id="tOk">✓ Верно</button><button id="tBad" ${canFail?'':'disabled'}>✗ Ошибка</button><button id="tWin">⏭ Весь уровень</button></div>` : ''}
      <div class="shop-content">${SHOP_TURNS[run.stage](run,item)}</div>
    </main>`;
  app.querySelector('h1').tabIndex = -1;
  topEvents(renderShop);
  const on = (id,action) => {
    const button = app.querySelector('#'+id);
    if (button) button.onclick = action;
  };
  const choose = (attribute, action) => app.querySelectorAll(`[data-${attribute}]`).forEach(button => {
    button.onclick = () => action(button.getAttribute(`data-${attribute}`));
  });

  on('shop-back', home);
  on('shop-map', home);
  on('shop-repeat', () => { shopProgress().run = newShopRun(); updateShop(); window.scrollTo(0,0); });
  on('shop-undo', () => { run.order.pop(); run.orderFeedback=''; updateShop('[data-order-line]'); });
  on('shop-check-order', () => checkShopOrder(run));
  on('shop-to-stock', () => shopGo(run,'stock'));
  on('shop-said-question', () => {
    shopGo(run,'price');
    playShopPrice(run,item,app.querySelector('[data-shop-audio]'));
  });
  on('shop-price-fallback', () => { run.heardPrice=true; updateShop('#shop-to-quantity'); });
  on('shop-to-quantity', () => shopGo(run,'quantity'));
  on('shop-said-request', () => shopGo(run,'total'));
  on('shop-finish', () => finishShop(run));

  choose('order-line', index => {
    run.order.push(Number(index));
    run.orderFeedback='';
    updateShop(run.order.length===5 ? '#shop-check-order' : '[data-order-line]');
  });
  choose('gift', gift => { run.gift=gift; shopGo(run,'ask'); });
  choose('price-question', index => {
    if (Number(index) === 1) {
      run.questionChosen=true;
      sGood();
      updateShop('#shop-said-question');
    } else {
      run.mistakes++;
      run.questionRetry=true;
      sBad();
      updateShop(`[data-price-question="${index}"]`);
    }
  });
  choose('quantity', quantity => { run.quantity=Number(quantity); shopGo(run,'request'); });
  choose('amount', amount => chooseShopAmount(run,item,Number(amount)));

  app.querySelectorAll('[data-shop-audio]').forEach(button => {
    button.onclick = () => {
      if (run.stage==='price' && !run.heardPrice) return playShopPrice(run,item,button);
      return speak(SHOP_AUDIO + button.dataset.shopAudio + '.mp3', button);
    };
  });
  if (TEST) {
    on('tOk', () => testShopAnswer(run,item,true));
    on('tBad', () => testShopAnswer(run,item,false));
    on('tWin', () => {
      Object.assign(run,{stage:'pay', gift:run.gift || 'teddy-bear', quantity:run.quantity || 2});
      finishShop(run);
    });
  }
}

function testShopAnswer(run,item,correct) {
  const click = selector => app.querySelector(selector)?.click();
  if (run.stage==='order') {
    run.order = correct ? [1,2,3,4,5] : [1,3,2,4,5];
    return checkShopOrder(run);
  }
  if (run.stage==='ask') {
    return click(run.questionChosen ? '#shop-said-question' : `[data-price-question="${correct ? 1 : 3}"]`);
  }
  if (run.stage==='total') {
    const total = item.price * run.quantity;
    return chooseShopAmount(run,item,correct ? total : shopAmounts(item,run.quantity).find(amount => amount !== total));
  }
  if (run.stage==='price') {
    run.heardPrice = true;
    return shopGo(run,'quantity');
  }
  const next = {
    replay:'#shop-to-stock', stock:'[data-gift="teddy-bear"]', quantity:'[data-quantity="2"]',
    request:'#shop-said-request', pay:'#shop-finish'
  };
  if (next[run.stage]) click(next[run.stage]);
}

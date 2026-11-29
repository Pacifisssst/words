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
  {id:'key-ring', name:'key ring', ru:'брелок'}, SHOP_BELL, ...SHOP_STOCK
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
  {"id":"at-the-shop","name":"Купи сувенир","topic":"Спроси цену, выбери количество и посчитай итог"}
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
    if (shopProgress() && sessionStorage.getItem(SHOP_ACTIVE) === '1') {
      CH = SHOP_CHAPTER;
      return true;
    }
  } catch {}
  return false;
}

function newShopRun() {
  return {step:2, started:Date.now(), mistakes:0};
}

function openShop({restart = false} = {}) {
  const open = () => {
    const progress = shopProgress() || {};
    save.shopPractice ||= {};
    const run = restart || !progress.run || progress.run.step===1 ? newShopRun() : progress.run;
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

function shopPrice(item) {
  return `<div class="shop-price-line">
    ${shopPhoto('grogu')}
    <div><small>Грогу</small><strong lang="en">It’s ${SHOP_NUMBERS[item.price]} pounds.</strong></div>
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

function shopQuantity(selected) {
  return `<div class="shop-choices" role="group" aria-label="Количество">
    ${[1,2,3].map(number => `<button type="button" data-quantity="${number}" aria-pressed="${number === selected}">
      <span>${number}</span><small lang="en">${SHOP_NUMBERS[number]}</small></button>`).join('')}
    </div>`;
}

function shopAsk(run) {
  const request = run.quantity ? `Can I have ${SHOP_NUMBERS[run.quantity]}, please?` : 'Can I have …, please?';
  return `<h1>Спроси цену</h1>
    <div class="shop-item">${shopPhoto('bell')}
      <div><b lang="en">Bell</b><small>Колокольчик</small></div></div>
    ${run.priceHeard ? `<div class="shop-panel" id="shop-price" tabindex="-1">
      ${shopPrice(SHOP_BELL)}
      ${shopAudio('ask-price', 'Повторить вопрос')}
      ${shopAudio('bell-price', 'Повторить цену')}
      <h2>Сколько возьмёшь?</h2>
      ${shopQuantity(run.quantity)}
      <p class="shop-phrase" lang="en">${collectionHelp(request, 'Можно мне столько, пожалуйста?')}</p>
      ${shopAudio('request-two', 'Послушать пример с two')}
      </div>
      <button class="btn shop-primary" id="shop-next" ${run.quantity ? '' : 'disabled'}>Скажи реплику и продолжи</button>`
      : `<p class="shop-lead">Выбери, как спросить цену колокольчика.</p>
      <div class="shop-ask-options">${[3,1,5].map(i =>
        `<button class="btn ghost" lang="en" data-price-question="${i}">${esc(SHOP_PHRASES[i].name)}</button>`).join('')}</div>
      <p class="shop-feedback" id="shop-question-feedback" role="status"></p>`}`;
}

function shopTotal(item, quantity, answer = null, failed = false) {
  const total = item.price * quantity;
  const distractors = quantity === 1 ? [item.price + 2, item.price * 2] : [item.price, total + 2];
  const correct = answer === total;
  const options = [total, ...distractors].sort((a,b) => a - b);
  if (quantity % 2) options.reverse();
  return `<div class="shop-panel shop-till">
    <h2>${quantity} × £${item.price}</h2>
    <div class="shop-choices" role="group" aria-label="Сумма покупки">
      ${options.map(amount => `<button type="button" data-amount="${amount}" aria-pressed="${answer === amount}" ${correct ? 'disabled' : ''}>£${amount}</button>`).join('')}
    </div>
    <p class="shop-feedback" id="shop-feedback" role="status">${correct ? 'Верно. Скажи сумму за продавца.' :
      failed ? `Попробуй ещё раз. Умножь £${item.price} на ${quantity}.` : ''}</p>
    ${correct ? `<p class="shop-phrase" lang="en">${collectionHelp(`That’s ${SHOP_NUMBERS[total]} pounds.`, `С вас £${total}.`)}</p>` : ''}
    </div>`;
}

function shopCount(run) {
  return `<h1>Посчитай итог</h1>
    <p class="shop-lead">Теперь ты продавец. Сколько стоит вся покупка?</p>
    ${shopTotal(SHOP_BELL, run.quantity, run.guidedTotal, run.guidedRetry)}
    ${run.guidedTotal ? shopAction('Новая покупка') : ''}`;
}

function shopDialogue(item, quantity) {
  const total = item.price * quantity;
  return [
    ['Good afternoon. How can I help you?', 'Добрый день. Чем могу помочь?'],
    [`I’d like a ${item.name}. How much is it?`, `Я хочу купить этот сувенир (${item.ru}). Сколько он стоит?`],
    [`It’s ${SHOP_NUMBERS[item.price]} pounds.`, `Цена за один сувенир — £${item.price}.`],
    [`Can I have ${SHOP_NUMBERS[quantity]}, please?`, 'Можно мне столько, пожалуйста?'],
    [`Sure. That’s ${SHOP_NUMBERS[total]} pounds.`, `Конечно. С вас £${total}.`],
    ['Here you are. Thank you.', 'Вот, пожалуйста. Спасибо.']
  ];
}

function shopFinal(run) {
  const item = SHOP_STOCK.find(gift => gift.id === run.gift);
  if (run.finalTotal && item) {
    const count = run.finalQuantity;
    const name = count === 1 ? item.name : item.plural;
    return `<h1>Разыграй диалог</h1>
      <div class="shop-item">${shopPhoto(item.id)}
        <div><b lang="en">${count} ${name}</b><small>£${item.price} за штуку · £${run.finalTotal} всего</small></div></div>
      <p class="shop-lead">Сыграй обе роли вслух. Поздоровайся, спроси цену, назови количество и скажи итог.</p>
      ${shopHints(shopDialogue(item, count))}
      ${shopAction('Я разыграл(а) диалог', 'shop-finish')}`;
  }
  return `<h1>Купи другой сувенир</h1>
    <p class="shop-lead">${item ? 'Спроси цену вслух.' : 'Выбери сувенир и спроси его цену.'}</p>
    <div class="shop-stock" role="group" aria-label="Сувениры">
      ${SHOP_STOCK.map(gift => `<button data-gift="${gift.id}" aria-pressed="${gift.id === run.gift}">
        ${shopPhoto(gift.id)}<b lang="en">${gift.name}</b></button>`).join('')}
    </div>
    ${item && !run.finalPriceHeard ? `<details class="shop-hints"><summary>Подсказка</summary>
      <p class="shop-phrase" lang="en">How much is it?</p></details>
      ${shopAction('Я спросил(а) · узнать цену', 'shop-final-reveal')}` : ''}
    ${run.finalPriceHeard ? `<div class="shop-panel" id="shop-final-price" tabindex="-1">
      ${shopPrice(item)}
      <h2>Сколько возьмёшь?</h2>
      ${shopQuantity(run.finalQuantity)}
      ${run.finalQuantity ? `<p class="shop-phrase" lang="en">${collectionHelp(`Can I have ${SHOP_NUMBERS[run.finalQuantity]}, please?`, 'Назови выбранное количество.')}</p>` : ''}
    </div>` : ''}
    ${run.finalQuantity ? shopTotal(item, run.finalQuantity, null, run.finalRetry) : ''}`;
}

function shopDone() {
  return `<h1>Покупка удалась!</h1>
    <p class="shop-lead">Ты спросил цену, назвал количество и посчитал итог.</p>
    <figure class="shop-hero">${shopScene('success', 'Марта расплачивается с Грогу.')}</figure>
    ${shopAction('К уровням', 'shop-map')}
    ${shopAction('Повторить', 'shop-repeat')}`;
}

function finishShop() {
  const progress = shopProgress();
  const {run} = progress;
  if (run.step !== 4 || !run.finalTotal) return;
  run.step = 5;
  const stars = run.mistakes === 0 ? 3 : run.mistakes <= 2 ? 2 : 1;
  const report = !progress.completed || stars > progress.completed.stars;
  if (report) {
    progress.completed = {stars, at:Date.now()};
    store();
    queueResult({pupil:save.pupil, level:SHOP_ID, levelName:'26.11 · Купи сувенир', stars,
      sec:Math.round((Date.now() - run.started) / 1000), mist:run.mistakes, wrong:[], at:new Date().toISOString()});
  }
  sWin();
  updateShop();
}

function updateShop(focus = 'h1') {
  store();
  renderShop();
  app.querySelector(focus)?.focus();
}

function renderShop() {
  const {run, completed} = shopProgress();
  if (run.step===1) run.step=2;
  const section = [shopAsk,shopCount,shopFinal,shopDone][run.step - 2];
  app.setAttribute('data-shop', '');
  app.innerHTML = `${topbar(completed ? 1 : 0, 1)}
    <main class="wrap shop-wrap">
      <button class="chback" id="shop-back">← К уровням</button>
      <div class="shop-meta"><b lang="en">${SHOP_TITLE}</b>
        <span>${run.step < 5 ? `Покупка · ${run.step - 1} из 3` : 'Пройдено'}</span></div>
      ${TEST&&run.step<5?'<div class="testbar"><button id="tOk">✓ Верно</button><button id="tBad">✗ Ошибка</button><button id="tWin">⏭ Весь уровень</button></div>':''}
      <div class="shop-content">${section(run)}</div>
    </main>`;
  app.querySelector('h1').tabIndex = -1;
  topEvents(renderShop);
  const on = (id, action) => {
    const button = app.querySelector('#' + id);
    if (button) button.onclick = action;
  };
  on('shop-back', home);
  on('shop-map', home);
  on('shop-next', () => { player?.pause(); run.step++; updateShop(); });
  app.querySelectorAll('[data-price-question]').forEach(button => {
    button.onclick = () => {
      if (+button.dataset.priceQuestion !== 1) {
        run.mistakes++;
        store();
        sBad();
        app.querySelector('#shop-question-feedback').textContent = 'Попробуй ещё раз. Тебе нужно узнать цену.';
        return;
      }
      run.priceHeard = true;
      updateShop('#shop-price');
      speak(SHOP_AUDIO + 'bell-price.mp3', app.querySelector('[data-shop-audio="bell-price"]'));
    };
  });
  on('shop-final-reveal', () => {
    run.finalPriceHeard = true;
    updateShop('#shop-final-price');
  });
  on('shop-finish', finishShop);
  on('shop-repeat', () => {
    shopProgress().run = newShopRun();
    updateShop();
  });
  app.querySelectorAll('[data-shop-audio]').forEach(button => {
    button.onclick = () => speak(SHOP_AUDIO + button.dataset.shopAudio + '.mp3', button);
  });
  app.querySelectorAll('[data-gift]').forEach(button => {
    button.onclick = () => {
      const gift = button.dataset.gift;
      if (run.gift === gift) return;
      Object.assign(run, {gift, finalPriceHeard:false, finalQuantity:null, finalRetry:false});
      updateShop(`[data-gift="${gift}"]`);
    };
  });
  app.querySelectorAll('[data-quantity]').forEach(button => {
    button.onclick = () => {
      const quantity = +button.dataset.quantity;
      if (run.step === 2) run.quantity = quantity;
      else Object.assign(run, {finalQuantity:quantity, finalRetry:false});
      updateShop(`[data-quantity="${quantity}"]`);
    };
  });
  app.querySelectorAll('[data-amount]').forEach(button => {
    button.onclick = () => {
      const guided = run.step === 3;
      const quantity = guided ? run.quantity : run.finalQuantity;
      const item = guided ? SHOP_BELL : SHOP_STOCK.find(gift => gift.id === run.gift);
      const amount = +button.dataset.amount;
      if (amount === item.price * quantity) {
        if (guided) run.guidedTotal = amount;
        else run.finalTotal = amount;
        sGood();
        updateShop(guided ? '#shop-next' : 'h1');
      } else {
        run.mistakes++;
        if (guided) run.guidedRetry = true;
        else run.finalRetry = true;
        store();
        sBad();
        app.querySelector('#shop-feedback').textContent = `Попробуй ещё раз. Умножь £${item.price} на ${quantity}.`;
      }
    };
  });
  if (TEST) {
    on('tOk', () => testShopAnswer(run,true));
    on('tBad', () => testShopAnswer(run,false));
    on('tWin', () => {
      Object.assign(run, {step:4, gift:'teddy-bear', finalQuantity:2, finalTotal:8});
      finishShop();
    });
  }
}

function testShopAnswer(run, correct) {
  const click = selector => app.querySelector(selector)?.click();
  if (run.step===2) {
    if (!run.priceHeard) return click(`[data-price-question="${correct?1:3}"]`);
    if (correct) {
      if (!run.quantity) click('[data-quantity="2"]');
      click('#shop-next');
    }
    return;
  }
  if (run.step===3 && run.guidedTotal) return correct && click('#shop-next');
  if (run.finalTotal) return correct && click('#shop-finish');
  if (run.step===4) {
    if (!run.gift) click('[data-gift="teddy-bear"]');
    if (!run.finalPriceHeard) click('#shop-final-reveal');
    if (!run.finalQuantity) click('[data-quantity="2"]');
  }
  const item = run.step===3 ? SHOP_BELL : SHOP_STOCK.find(gift => gift.id===run.gift);
  const total = item.price * (run.step===3 ? run.quantity : run.finalQuantity);
  const answer = [...app.querySelectorAll('[data-amount]')].find(button => (+button.dataset.amount===total)===correct);
  answer?.click();
}

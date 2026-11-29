const SHOP_ID = 'at-the-shop';
const SHOP_RELEASE = '2026-11-26-shop';
chapterRelease[SHOP_ID] = SHOP_RELEASE;
const SHOP_ACTIVE = KEY + '-shop-active';
const SHOP_IMAGE = 'img/at-the-shop/';
const SHOP_AUDIO = 'audio/at-the-shop/';
const SHOP_TITLE = 'At the Shop';
const SHOP_CARD = {
  label:'2d+', title:SHOP_TITLE, sub:'26 ноября · с. 42 · цена, количество и итог',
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
const SHOP_STUDY = [...SHOP_WORDS, ...SHOP_PHRASES];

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
    if (shopProgress() && sessionStorage.getItem(SHOP_ACTIVE) === '1') CH = SHOP_ID;
  } catch {}
}

function newShopRun() {
  return {step:1, study:0, heard:[], started:Date.now(), mistakes:0};
}

function openShop({restart = false} = {}) {
  const open = () => {
    const progress = shopProgress() || {};
    save.shopPractice ||= {};
    const run = restart ? newShopRun() : progress.run || newShopRun();
    save.shopPractice[save.pupil.id] = {...progress, run};
    CH = SHOP_ID;
    markShopActive(true);
    store();
    saveSeenLesson(SHOP_RELEASE);
    if (syncingLessons) resyncAfterOpen = true;
    home();
    syncLessonState();
    window.scrollTo(0, 0);
    app.querySelector('h1')?.focus({preventScroll:true});
  };
  if (!save.pupil || (!TEST && navigator.onLine && save.lessonSession?.id !== save.pupil.id)) return askName(open);
  open();
}

function shopCard() {
  const progress = shopProgress();
  return chapterCard(SHOP_CARD, Number(Boolean(progress?.completed)), 1,
    {id:'open-shop', started:Boolean(progress)});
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

function shopStudy(run) {
  const card = SHOP_STUDY[run.study];
  const words = run.study < SHOP_WORDS.length;
  const position = words ? run.study + 1 : run.study - SHOP_WORDS.length + 1;
  const title = words ? 'Слова' : 'Фразы';
  const illustration = ['cover','success'].includes(card.image)
    ? shopScene(card.image) : shopPhoto(card.image);
  const next = run.study === SHOP_WORDS.length - 1 ? 'К фразам'
    : run.study === SHOP_STUDY.length - 1 ? 'К диалогу' : 'Дальше';
  return `<h1>${title}</h1>
    <p class="shop-lead">Послушай и повтори вслух. ${position} из ${words ? SHOP_WORDS.length : SHOP_PHRASES.length}</p>
    <figure class="shop-study-picture">${illustration}${card.tag ? `<span>${card.tag}</span>` : ''}</figure>
    <p class="shop-phrase" lang="en">${esc(card.name)}</p>
    <p class="shop-study-translation">${esc(card.ru)}</p>
    ${shopAudio(card.clip, 'Послушать')}
    <p id="study-status" class="shop-feedback" role="status"></p>
    <div class="shop-study-nav">
      ${run.study ? '<button class="btn ghost" id="study-back">Назад</button>' : ''}
      <button class="btn shop-primary" id="study-next" ${run.heard.includes(run.study) ? '' : 'disabled'}>${next}</button>
    </div>`;
}

function shopModel() {
  return `<h1>Послушай Марту</h1>
    <p class="shop-lead">Сколько брелоков она купит и сколько заплатит?</p>
    <figure class="shop-hero">${shopScene('cover', 'Грогу и Марта у прилавка космической лавки.')}</figure>
    ${shopAudio('model', 'Послушать диалог')}
    ${shopHints(SHOP_MODEL)}
    ${shopAction('К прилавку')}`;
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
    <p class="shop-phrase" lang="en">${collectionHelp('How much is it?', 'Сколько он стоит?')}</p>
    ${shopAudio('ask-price', 'Послушать вопрос')}
    ${run.priceHeard ? `<div class="shop-panel" id="shop-price" tabindex="-1">
      ${shopPrice(SHOP_BELL)}
      ${shopAudio('bell-price', 'Повторить цену')}
      <h2>Сколько возьмёшь?</h2>
      ${shopQuantity(run.quantity)}
      <p class="shop-phrase" lang="en">${collectionHelp(request, 'Можно мне столько, пожалуйста?')}</p>
      ${shopAudio('request-two', 'Послушать пример с two')}
      </div>
      <button class="btn shop-primary" id="shop-next" ${run.quantity ? '' : 'disabled'}>Скажи реплику и продолжи</button>`
      : shopAction('Я спросил(а) · услышать цену', 'shop-reveal-price')}`;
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
    ${item && !run.finalPriceHeard ? `<p class="shop-phrase" lang="en">${collectionHelp('How much is it?', 'Сколько он стоит?')}</p>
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
    queueResult({pupil:save.pupil, level:SHOP_ID, levelName:SHOP_TITLE, stars,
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
  if (run.step === 1 && run.study === undefined) Object.assign(run, {study:0, heard:[]});
  const studying = run.step === 1 && run.study < SHOP_STUDY.length;
  const section = studying ? shopStudy : [shopModel,shopAsk,shopCount,shopFinal,shopDone][run.step - 1];
  app.setAttribute('data-shop', '');
  app.innerHTML = `${topbar(completed ? 1 : 0, 1)}
    <main class="wrap shop-wrap">
      <button class="chback" id="shop-back">← Все главы</button>
      <div class="shop-meta"><b lang="en">${SHOP_TITLE}</b>
        <span>${studying ? 'Слова и фразы' : run.step < 5 ? `Диалог · ${run.step} из 4` : 'Пройдено'}</span></div>
      <div class="shop-content">${section(run)}</div>
    </main>`;
  app.querySelector('h1').tabIndex = -1;
  topEvents();
  const on = (id, action) => {
    const button = app.querySelector('#' + id);
    if (button) button.onclick = action;
  };
  on('shop-back', () => { CH = null; home(); });
  on('study-back', () => { player?.pause(); run.study--; updateShop(); });
  on('study-next', () => { player?.pause(); run.study++; updateShop(); });
  on('shop-next', () => { player?.pause(); run.step++; updateShop(); });
  on('shop-reveal-price', () => {
    run.priceHeard = true;
    updateShop('#shop-price');
    speak(SHOP_AUDIO + 'bell-price.mp3', app.querySelector('[data-shop-audio="bell-price"]'));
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
    button.onclick = async () => {
      const position = run.study;
      const playback = speak(SHOP_AUDIO + button.dataset.shopAudio + '.mp3', button);
      if (!studying || run.heard.includes(position)) return;
      try {
        if (!playback) throw new Error('Audio did not start.');
        await playback;
        if (!button.isConnected || position !== run.study) return;
        if (!run.heard.includes(position)) run.heard.push(position);
        app.querySelector('#study-next').disabled = false;
        app.querySelector('#study-status').textContent = '';
        store();
      } catch {
        if (button.isConnected) app.querySelector('#study-status').textContent = 'Запись не загрузилась. Нажми «Послушать» ещё раз.';
      }
    };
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
}

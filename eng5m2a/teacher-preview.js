function openTeacherPreview() {
  save.pupil = {id:'test:teacher', name:'Тест учителя'};
  const params = new URLSearchParams(location.search);
  const id = params.get('level');
  const index = UNITS.findIndex(unit => unit.id === id);
  if (params.get('review') === '1' && (id === SHOP_ID || index >= 0)) {
    return renderTeacherReview(id === SHOP_ID ? null : UNITS[index]);
  }
  if (id === SHOP_ID) return openShop({restart:true});
  if (index < 0) return home();
  CH = UNITS[index].ch;
  if (CH === MARKET_CHAPTER) return marketIntro(index);
  intro(index);
}

function reviewAudio(src) {
  return src ? `<audio controls preload="none" src="${esc(src)}" aria-label="Прослушать запись"></audio>` : '';
}

function reviewStudyCard(name, translation, image, audio) {
  return `<li class="review-study-item">${image}<div><b lang="en">${esc(name)}</b>
    <p>${esc(translation || '')}</p>${reviewAudio(audio)}</div></li>`;
}

function reviewShop() {
  const group = cards => cards.map(card => reviewStudyCard(card.name, card.ru,
    ['cover','success'].includes(card.image) ? shopScene(card.image) : shopPhoto(card.image),
    SHOP_AUDIO + card.clip + '.mp3')).join('');
  return `<h2>Слова</h2><ul class="review-study">${group(SHOP_WORDS)}</ul>
    <h2>Фразы</h2><ul class="review-study">${group(SHOP_PHRASES)}</ul>
    <h2>Диалог и практика</h2>
    <ol class="review-questions">
    <li><b>Послушай Марту</b><p>Сколько брелоков она купит и сколько заплатит?</p>
      ${reviewAudio(SHOP_AUDIO + 'model.mp3')}
      <details><summary>Текст диалога</summary><ol>${SHOP_MODEL.map(([line]) => `<li lang="en">${esc(line)}</li>`).join('')}</ol></details>
      <p class="review-answer" hidden>Два брелока по £4. Всего £8.</p></li>
    <li><b>Спроси цену и выбери количество</b><p>Цена колокольчика — £6. Можно выбрать 1, 2 или 3.</p>
      <p class="review-answer" lang="en" hidden>How much is it? Can I have two, please?</p></li>
    <li><b>Посчитай итог</b><p>Умножь цену одного колокольчика на количество.</p>
      <p class="review-answer" hidden>1 — £6, 2 — £12, 3 — £18.</p></li>
    <li><b>Купи другой сувенир и разыграй диалог</b>
      <p>${SHOP_STOCK.map(item => esc(item.name) + ' · £' + item.price).join(' / ')}</p>
      <p class="review-answer" hidden>Спроси цену, назови количество и общую сумму.</p></li>
    </ol>`;
}

function reviewOption(question, value) {
  if (question.pics) return WK[value].en;
  if (question.emo) return W2K[value].en;
  return value;
}

function reviewOptionArt(question, value) {
  if (question.marketPictures) return marketPicture(marketSouvenirs.find(word => word.en === value));
  if (question.visualOptions) return collectionArt(collectionWord(value));
  if (question.pics) return `<img src="${wimg(value)}" alt="">`;
  if (question.emo) return wp(value);
  return '';
}

function reviewQuestion(question) {
  const prompt = fmt(question.gap || question.prompt || '');
  const options = question.opts || question.tiles;
  const audio = question.audio || question.media || (question.say && marketClip(question.say));
  const answer = question.opts
    ? reviewOption(question, question.opts[question.correct])
    : (question.accept || []).join(' / ');
  return `<li><b>${prompt}</b>
    ${question.promptRu ? `<p>${esc(question.promptRu)}</p>` : ''}
    ${question.show || ''}${question.img ? `<img class="review-inline-img" src="${esc(question.img)}" alt="">` : ''}
    ${reviewAudio(audio)}
    ${options ? `<div class="review-options">${options.map(item =>
      `<div>${reviewOptionArt(question,item)}<span>${esc(reviewOption(question,item))}</span></div>`).join('')}</div>` : ''}
    ${answer ? `<p class="review-answer" hidden><b>Ответ:</b> ${esc(answer)}</p>` : ''}</li>`;
}

function reviewUnit(unit) {
  if (unit.id === 'c17-write') return `<p>Задание: составь рассказ о своей коллекции на 40–50 слов.</p>
    <p>Нажмите «Пройти как ученик», чтобы открыть конструктор рассказа и проверить все шаги.</p>`;
  const questions = unit.make();
  const words = questions.filter(q => q.type === 'discover');
  const study = words.map(({word}) => reviewStudyCard(word.en, word.ru,
    unit.ch === MARKET_CHAPTER ? marketPicture(word) : collectionArt(word),
    unit.ch === MARKET_CHAPTER ? marketClip(word) : collectionAudio(word.id))).join('');
  return `<p class="review-intro">Один вариант уровня. При новом запуске некоторые задания могут меняться.</p>
    ${study ? `<h2>Слова</h2><ul class="review-study">${study}</ul>` : ''}
    <ol class="review-questions">${questions.filter(q => q.type !== 'discover').map(reviewQuestion).join('')}</ol>
    ${unit.id === MARKET_PORTFOLIO ? '<p>В конце уровня ученики составляют две реплики о своих остановках на карте.</p>' : ''}`;
}

function renderTeacherReview(unit) {
  app.setAttribute('data-teacher-review','');
  app.innerHTML = `<main class="review-wrap">${unit?.id !== 'c17-write' ? '<button type="button" id="review-answers" aria-pressed="false">Показать ответы</button>' : ''}
    ${unit ? reviewUnit(unit) : reviewShop()}</main>`;
  const button = app.querySelector('#review-answers');
  if (button) button.onclick = () => {
    const show = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed',String(show));
    button.textContent = show ? 'Скрыть ответы' : 'Показать ответы';
    app.querySelectorAll('.review-answer').forEach(row => { row.hidden = !show; });
  };
}

function openTeacherPreview() {
  save.pupil = {id:'test:teacher', name:'Тест учителя'};
  const params = new URLSearchParams(location.search);
  const id = params.get('level');
  const index = UNITS.findIndex(unit => unit.id === id);
  if (params.get('review') === '1' && (id === SHOP_ID || id === AT_HOME_STORY_ID || index >= 0)) {
    return renderTeacherReview(id === SHOP_ID ? null : UNITS[index]);
  }
  if (id === SHOP_ID) return openShop({restart:true});
  if (id === AT_HOME_STORY_ID) return openAtHomeStory({restart:true});
  if (index < 0) {
    const chapter = params.get('chapter');
    if (CHS.some(item => item.id === chapter)) CH = chapter;
    return home();
  }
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
  const teddy = SHOP_STOCK.find(item => item.id==='teddy-bear');
  const lines = entries => entries.map(line => `<li lang="en">${esc(line)}</li>`).join('');
  return `<h2>1. Собери диалог</h2>
    <p>Грогу начинает покупку брелока. Ученик выбирает пять следующих реплик по порядку.</p>
    <p lang="en">${esc(SHOP_PHRASES[0].name)}</p>
    <ul>${lines([3,1,5,4,2].map(index => SHOP_PHRASES[index].name))}</ul>
    <div class="review-answer" hidden><ol>${lines(SHOP_PHRASES.map(phrase => phrase.name))}</ol>
      ${reviewAudio(SHOP_AUDIO + 'order-replay.mp3')}</div>
    <h2>2. Поговори с Грогу</h2>
    <p>Ученик выбирает новый сувенир, спрашивает цену вслух, слушает Грогу и просит нужное количество. Затем он выбирает итог и расплачивается.</p>
    <p>${SHOP_STOCK.map(item => esc(item.name) + ' · £' + item.price).join(' / ')}</p>
    <div class="review-answer" hidden><b>Пример покупки двух медведей</b>
      <ol>${lines(shopDialogue(teddy,2).map(([line])=>line))}</ol></div>`;
}

function reviewOption(question, value) {
  if (question.pics) return WK[value].en;
  if (question.emo) return W2K[value].en;
  return value;
}

function reviewAtHomeStory() {
  const sample = atHomeBuildStoryText({
    kind: 'flat', floor: 'fourth', houseFloors: 'two',
    rooms: 'r5', special: 'lift-balcony', fav: 'bedroom'
  });
  return `<h2>1. Собери 3 предложения-образца</h2>
    <p>Ученик собирает из плиток три предложения о квартире.</p>
    <ol>${AT_HOME_PART1.map(item => `<li>${esc(item.ru)}<div class="review-answer" hidden><b lang="en">${esc(item.tokens.join(' '))}</b></div></li>`).join('')}</ol>
    <h2>2. Конструктор рассказа о своём доме (с. 47, упр. 8)</h2>
    <p>Ученик выбирает квартиру или дом, этаж, комнаты, особенность и любимую комнату. В финале получает готовый текст для переписывания в тетрадь.</p>
    ${reviewAudio(atHomeAudioSrc('s10-studio-model'))}
    <div class="review-answer" hidden><b>Пример готового рассказа</b>
      <p lang="en">${esc(sample.en)}</p><p>${esc(sample.ru)}</p></div>`;
}

function reviewOptionArt(question, value) {
  if (question.atHomePictures) return atHomeRoomArt(atHomeRoomByName(value));
  if (question.shopPictures) return shopStudyArt(SHOP_WORDS.find(word => word.name===value));
  if (question.marketPictures) return marketPicture(marketSouvenirs.find(word => word.en === value));
  if (question.visualOptions) return collectionArt(collectionWord(value));
  if (question.pics) return `<img src="${wimg(value)}" alt="">`;
  if (question.emo) return wp(value);
  return '';
}

function reviewQuestion(question, explain) {
  const prompt = question.letterPattern ? pc2WordPattern(question.prompt) : fmt(question.gap || question.prompt || '');
  const options = question.opts || question.tiles || question.bank || question.buttons || (question.items && question.items.map(it => it.en));
  const audio = question.audio || question.media || (question.say && marketClip(question.say));
  const imgSrc = question.atHomeCustom && question.img ? atHomeImgSrc(question.img) : question.img;
  const answer = question.opts
    ? reviewOption(question, question.opts[question.correct])
    : (question.accept || []).join(' / ');
  return `<li><b>${prompt}</b>
    ${question.promptRu ? `<p>${esc(question.promptRu)}</p>` : ''}
    ${question.show || ''}${imgSrc ? `<img class="review-inline-img" src="${esc(imgSrc)}" alt="">` : ''}
    ${reviewAudio(audio)}
    ${options ? `<div class="review-options">${options.map(item =>
      `<div>${reviewOptionArt(question,item)}<span>${esc(reviewOption(question,item))}</span></div>`).join('')}</div>` : ''}
    ${answer ? `<p class="review-answer" hidden><b>Ответ:</b> ${esc(answer)}${explain ? '<br>'+question.why : ''}</p>` : ''}</li>`;
}

function reviewUnit(unit) {
  if (unit.ch === MIDTERM_CHAPTER) return midtermReviewUnit(unit);
  if (unit.id === AT_HOME_STORY_ID) return reviewAtHomeStory();
  if (unit.id === 'c17-write') return `<p>Задание: составь рассказ о своей коллекции на 40–50 слов.</p>
    <p>Нажмите «Пройти как ученик», чтобы открыть конструктор рассказа и проверить все шаги.</p>`;
  const questions = unit.make();
  const words = questions.filter(q => q.type === 'discover');
  const study = words.map(({word,shopCard,atHomeCard}) => atHomeCard
    ? reviewStudyCard(atHomeCard.en,atHomeCard.ru,atHomeRoomArt(atHomeCard),atHomeAudioSrc(atHomeCard.clip))
    : shopCard
    ? reviewStudyCard(shopCard.name,shopCard.ru,shopStudyArt(shopCard),SHOP_AUDIO + shopCard.clip + '.mp3')
    : reviewStudyCard(word.en,word.ru,unit.ch === MARKET_CHAPTER ? marketPicture(word) : collectionArt(word),
      unit.ch === MARKET_CHAPTER ? marketClip(word) : collectionAudio(word.id))).join('');
  const pc2 = unit.ch === PC2_CHAPTER;
  const ah = unit.ch === AT_HOME_CHAPTER;
  const wb26 = typeof WB26_CHAPTER !== 'undefined' && unit.ch === WB26_CHAPTER;
  return `<p class="review-intro">${pc2 ? 'Страница 44 · упражнение '+unit.exercise : ah ? 'Module 3a · At home · с. 46–47' : wb26 ? esc(unit.ref) : 'Один вариант уровня. При новом запуске некоторые задания могут меняться.'}</p>
    ${study ? `<h2>${unit.id==='shop-phrases'?'Фразы':'Слова'}</h2><ul class="review-study">${study}</ul>` : ''}
    <ol class="review-questions">${questions.filter(q => q.type !== 'discover').map(question => reviewQuestion(question,pc2 || ah || wb26)).join('')}</ol>
    ${unit.id==='shop-dialogue' ? `<details><summary>Текст диалога</summary><ol>${SHOP_MODEL.map(([line]) => `<li lang="en">${esc(line)}</li>`).join('')}</ol></details>` : ''}
    ${unit.id==='3a-tower' ? `<details><summary>Отрывки Live High Up!</summary><ol>${AT_HOME_TOWER_STATEMENTS.map(s => `<li lang="en">${esc(s.quoteEn)}</li>`).join('')}</ol></details>` : ''}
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

function openTeacherPreview() {
  save.pupil = {id:'test:teacher', name:'Тест учителя'};
  const id = new URLSearchParams(location.search).get('level');
  if (id === SHOP_ID) return openShop({restart:true});
  const index = UNITS.findIndex(unit => unit.id === id);
  if (index < 0) return home();
  CH = UNITS[index].ch;
  if (CH === MARKET_CHAPTER) return marketIntro(index);
  intro(index);
}

/* زرار رجوع ثابت على الشاشة (بيفضل ظاهر مع النزول والطلوع) في كل الأقسام ما عدا الرئيسية */
(function () {
  'use strict';
  const btn = document.createElement('button');
  btn.id = 'nbBack'; btn.type = 'button';
  document.body.appendChild(btn);
  const label = { ar: 'رجوع', en: 'Back', fr: 'Retour', de: 'Zurück' };
  const activeView = () => { const v = document.querySelector('.view.active'); return v ? v.id.replace('view-', '') : 'home'; };
  const readerOpen = () => { const r = document.getElementById('story-reader'); return r && r.style.display !== 'none' && activeView() === 'stories'; };
  function paint() {
    const ar = state.lang === 'ar';
    btn.textContent = ar ? '➜' : '⬅';           // السهم بيشاور ناحية "ورا" حسب اتجاه اللغة
    btn.setAttribute('aria-label', label[state.lang] || label.en);
    btn.title = label[state.lang] || label.en;
    btn.classList.toggle('rtl', ar);
    btn.classList.toggle('show', activeView() !== 'home');
  }
  btn.addEventListener('click', () => {
    if (readerOpen()) { document.getElementById('backToLibrary').click(); }   // من جوه القصة ← لقائمة الفصول
    else switchView('home');                                                   // من أي قسم ← الرئيسية
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(paint, 50);
  });
  const prevSwitch = switchView;
  switchView = function () { const r = prevSwitch.apply(this, arguments); setTimeout(paint, 0); return r; };
  const prevApply = applyLanguage;
  applyLanguage = function () { const r = prevApply.apply(this, arguments); paint(); return r; };
  paint();
})();

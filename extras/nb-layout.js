/* على الموبايل/التابلت بالعرض: أزرار التشغيل تتنقل تحت النص عشان الصورة تاخد مساحتها كاملة */
(function () {
  'use strict';
  const mq = matchMedia('(orientation: landscape) and (pointer: coarse)');
  const stage = document.querySelector('.stage-panel'), ctr = document.querySelector('.audio-controls'), text = document.getElementById('storyTextPanel');
  if (!stage || !ctr || !text) return;
  const col = document.createElement('div'); col.className = 'text-col';
  text.parentNode.insertBefore(col, text); col.appendChild(text);
  function topSpace() {
    // المساحة اللي فوق منطقة القراءة (الشريط العلوي + عنوان الفصل) عشان الصورة والنص يملوا باقي الشاشة بالظبط
    // الشريط العلوي بيطلع لفوق مع النزول، فبنحسب عنوان الفصل بس
    const rt = document.querySelector('.reader-topbar');
    const h = (rt ? rt.getBoundingClientRect().height + 8 : 52) + 18;
    document.documentElement.style.setProperty('--rdTop', Math.round(h) + 'px');
  }
  function place() {
    if (mq.matches) { if (ctr.parentNode !== col) col.appendChild(ctr); }
    else if (ctr.parentNode !== stage) stage.appendChild(ctr);
    topSpace();
  }
  (mq.addEventListener ? mq.addEventListener('change', place) : mq.addListener(place));
  addEventListener('resize', topSpace);
  place();
  // لما فصل يتفتح بالعرض: نزّل الصفحة لحد عنوان الفصل عشان منطقة القراءة تبان كلها
  const prevOpen = openChapter;
  openChapter = function () {
    const r = prevOpen.apply(this, arguments);
    if (mq.matches) setTimeout(() => { topSpace(); const rt = document.querySelector('.reader-topbar');
      if (rt) window.scrollTo({ top: rt.getBoundingClientRect().top + scrollY - 6, behavior: 'smooth' }); }, 80);
    return r;
  };
})();

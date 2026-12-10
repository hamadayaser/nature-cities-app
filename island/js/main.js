/* ===== التشغيل ===== */
(function () {
  'use strict';
  const A = window.App;
  A.applyLang();
  A.$('#langbar').addEventListener('click', (e) => { const b = e.target.closest('.lang'); if (b) { SFX.click(); A.setLang(b.dataset.l); } });
  A.$('#btnBack').addEventListener('click', () => { SFX.click(); A.back(); });
  A.$('#btnHome').addEventListener('click', () => { SFX.click(); A.stack = []; A.go('home', null, false); });
  const sb = A.$('#btnSfx');
  const sfxIcon = () => { sb.textContent = A.SV.sfx ? '🔔' : '🔕'; };
  sfxIcon();
  sb.addEventListener('click', () => { A.SV.sfx = !A.SV.sfx; A.save(); sfxIcon(); A.toast(A.t(A.SV.sfx ? 'sfxOn' : 'sfxOff'), 'info'); });
  A.$('#rotGo').addEventListener('click', () => document.body.classList.add('portrait-ok'));
  document.addEventListener('pointerdown', () => SFX.unlock(), { once: true });
  // ما ينطقش أي كلمة لما اللغة تتغير — بس يعيد رسم الشاشة
  A.onLang = () => { SFX.stopSpeak(); A.refresh(); };
  A.go('intro', null, false);
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();

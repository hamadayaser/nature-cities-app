/* ===== الإنترو: الكتاب السحري + الرئيسية (الكتاب مفتوح) ===== */
(function () {
  'use strict';
  const A = window.App;

  function sparkles(cv, getCenter) {
    const c = cv.getContext('2d'); let W, H, dpr, raf; const P = [];
    const rs = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); };
    rs(); window.addEventListener('resize', rs);
    const stars = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + .3, p: Math.random() * 6 }));
    let burst = 0;
    function spawn(n, fast) {
      const ctr = getCenter();
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, d = (fast ? 20 : 60) + Math.random() * (fast ? 40 : 160);
        P.push({ x: ctr.x + Math.cos(a) * d, y: ctr.y + Math.sin(a) * d * .8, vx: Math.cos(a) * (fast ? 4 + Math.random() * 6 : .2), vy: (fast ? Math.sin(a) * (4 + Math.random() * 6) : -.3 - Math.random() * .6), life: 1, s: 2 + Math.random() * 4, h: 38 + Math.random() * 20 });
      }
    }
    function frame(t) {
      c.clearRect(0, 0, W, H);
      stars.forEach((s) => { c.globalAlpha = .35 + .35 * Math.sin(t / 700 + s.p); c.fillStyle = '#fff'; c.beginPath(); c.arc(s.x * W, s.y * H, s.r, 0, 7); c.fill(); });
      if (Math.random() < .5) spawn(1);
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]; p.x += p.vx; p.y += p.vy; p.vx *= .98; p.vy *= .98; p.life -= burst ? .012 : .008;
        if (p.life <= 0) { P.splice(i, 1); continue; }
        c.globalAlpha = Math.max(0, p.life); c.fillStyle = `hsl(${p.h},100%,70%)`;
        const s = p.s * p.life; c.save(); c.translate(p.x, p.y); c.rotate(t / 400 + i);
        c.beginPath(); for (let k = 0; k < 4; k++) { c.lineTo(0, -s * 2); c.rotate(Math.PI / 4); c.lineTo(0, -s * .5); c.rotate(Math.PI / 4); } c.closePath(); c.fill(); c.restore();
      }
      c.globalAlpha = 1; raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return { burst() { burst = 1; spawn(160, true); }, stop() { cancelAnimationFrame(raf); window.removeEventListener('resize', rs); } };
  }

  A.route('intro', (view) => {
    view.innerHTML = `<div class="intro"><div class="sky"></div><canvas></canvas>
      <div class="book3d"><div class="glow"></div><div class="pages"><div style="position:absolute;inset:8%;border-radius:10px;background:url(img/ch/c01_19.webp) center/cover;opacity:.9"></div></div>
        <div class="cover"><div class="ttl">${A.esc(A.t('appShort'))}<br>${A.esc(A.t('appShort2'))}</div>
          <div class="art" style="background-image:url(img/ch/c01_10.webp)"></div>
          <div class="auth"><img src="img/ui/ilh_logo.png" alt="">${A.esc(A.t('author'))}</div></div></div>
      <div class="tap-hint">${A.esc(A.t('tapBook'))}</div>
      <div class="credit" style="top:2vh;bottom:auto" id="introLang"></div>
      <div class="credit"><img src="img/ui/ilh_logo.png" alt="">${A.esc(A.t('pub'))}</div></div>`;
    const book = A.$('.book3d', view), cv = A.$('canvas', view);
    const fx = sparkles(cv, () => { const r = book.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    // اختيار اللغة في الإنترو كمان
    const il = A.$('#introLang', view);
    il.innerHTML = A.$('#langbar').innerHTML; il.style.gap = '6px';
    il.addEventListener('click', (e) => { const b = e.target.closest('.lang'); if (b) A.setLang(b.dataset.l); });
    let opened = false;
    book.addEventListener('click', () => {
      if (opened) return; opened = true; SFX.unlock(); SFX.fx('magic');
      book.style.animation = 'none'; book.classList.add('open'); fx.burst();
      A.$('.tap-hint', view).style.opacity = 0;
      setTimeout(() => { A.SV.intro = 1; A.save(); A.go('home', null, false); }, 1500);
    });
    return () => fx.stop();
  });

  A.route('home', (view) => {
    const P = A.progress();
    const m = (k, ic, im, c, p) => `<button class="mbtn" data-go="${k}" style="--c:${c};background-image:url(img/ch/${im}.webp)"><span class="ic">${ic}</span><b>${A.esc(A.t(k))}</b><small>${A.esc(A.t(k + 'S'))}</small><span class="bar" style="--p:${Math.round(p * 100)}%"><i></i></span></button>`;
    view.innerHTML = `<div class="home"><div class="spread">
      <div class="page ${A.lang === 'ar' ? 'r' : 'l'}"><div class="welcome">
        <div class="art" style="background-image:url(img/ch/c01_22.webp)"><img src="img/ui/younes_look.webp" alt=""></div>
        <h1>${A.esc(A.t('appName'))}</h1>
        <p>${A.esc(A.t('welcome'))} — ${A.esc(A.t('welcomeP'))}</p>
        <div class="pub"><img src="img/ui/ilh_logo.png" alt=""><span>${A.esc(A.t('pub'))}<br>${A.esc(A.t('author'))}</span></div>
      </div></div>
      <div class="page ${A.lang === 'ar' ? 'l' : 'r'}"><div class="menu">
        ${m('stories', '📖', 'c01_19', '#3a59d1', P.pS)}${m('games', '🎮', 'c11_02', '#e0503f', P.pG)}
        ${m('words', '🔤', 'c03_17', '#14a090', P.pW)}${m('honor', '🏆', 'c15_22', '#d98a00', P.total / 100)}
      </div></div></div></div>`;
    A.$$('.mbtn', view).forEach((b) => b.addEventListener('click', () => { SFX.click(); A.go(b.dataset.go); }));
  });
})();

/* ===== الإنترو: «فين الشبح؟» — الأوضة ضلمة، والطفل يحرّك نور الكشاف لحد ما يلاقي الشبح. الأوضة نفسها هي الشاشة الرئيسية ===== */
(function () {
  'use strict';
  const A = window.App;
  const SEC = [['stories', '#ffd76a'], ['words', '#8fd3ff'], ['games', '#ffb0c8'], ['honor', '#b9f0c0']];
  let ac;
  const au = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; } } if (ac && ac.state === 'suspended') ac.resume(); return ac; };
  function tone(f, t, d, v = .12, type = 'sine', f2) {
    if (A.SV.sfx === false || !au()) return; const T = ac.currentTime + t, o = ac.createOscillator(), g = ac.createGain(); o.type = type;
    o.frequency.setValueAtTime(f, T); if (f2) o.frequency.exponentialRampToValueAtTime(f2, T + d);
    g.gain.setValueAtTime(.0001, T); g.gain.exponentialRampToValueAtTime(v, T + .02); g.gain.exponentialRampToValueAtTime(.0001, T + d);
    o.connect(g).connect(ac.destination); o.start(T); o.stop(T + d + .05);
  }
  const giggle = (v = 1) => [0, .11, .2, .31, .4].forEach((t, i) => tone([880, 988, 1108, 988, 1244][i], t, .1, .07 * v, 'triangle', [990, 1100, 1240, 1100, 1480][i]));
  const swoosh = () => { tone(420, 0, .5, .08, 'sine', 1500); tone(1500, .4, .4, .05, 'sine', 700); };
  const melody = () => [[523, 0], [659, .18], [784, .36], [1046, .54], [880, .8], [1046, .98], [1318, 1.2]].forEach(([f, t]) => { tone(f, t, .7, .1, 'triangle'); tone(f * 2, t, .4, .03); });
  const HINT = ['حرّك النور ودوّر على الشبح 🔦', 'Move the light and find the ghost 🔦', 'Bouge la lumière et trouve le fantôme 🔦', 'Beweg das Licht und finde den Geist 🔦'];
  const SKIP = ['تخطَّ', 'Skip', 'Passer', 'Überspringen'];
  const HI = [
    ['بخ! لقيتني! 😄', 'Boo! You found me! 😄', 'Bouh ! Tu m’as trouvé ! 😄', 'Buh! Du hast mich gefunden! 😄'],
    ['تحب نقرا قصة سوا؟ 📖', 'Shall we read a story together? 📖', 'On lit une histoire ensemble ? 📖', 'Lesen wir zusammen eine Geschichte? 📖'],
    ['أنا شبح لطيف خالص! 👻', 'I’m a very friendly ghost! 👻', 'Je suis un gentil fantôme ! 👻', 'Ich bin ein ganz lieber Geist! 👻'],
    ['ششش... كريم نايم 😴', 'Shh... Karim is sleeping 😴', 'Chut... Karim dort 😴', 'Pst... Karim schläft 😴'],
  ];
  // أماكن الاستخباء: [اليسار٪، تحت٪] من الشاشة، والشبح طالع من ورا حاجة
  const SPOTS = [{ k: 'win' }, { k: 'low' }, { k: 'side' }];
  let lastSpot = -1;

  function screen(view, animate) {
    const P = A.progress(), pr = { stories: P.pS, words: P.pW, games: P.pG, honor: P.total / 100 };
    let si = Math.floor(Math.random() * 3); if (si === lastSpot) si = (si + 1) % 3; if (animate) lastSpot = si; const spot = SPOTS[si].k;
    view.innerHTML = `<div class="fl ${animate ? 'dark' : 'lit home'}" lang="${A.lang}">
      <div class="fl-room"><img src="img/ui/room.webp" alt=""><div class="fl-hide win ${spot === 'win' ? 'use' : ''}"><img src="img/ui/ghost_shy.webp" alt=""></div><i class="fl-moon"></i><i class="fl-star"></i></div>
      <div class="fl-hide low ${spot === 'low' ? 'use' : ''}"><img src="img/ui/ghost_giggle.webp" alt=""></div>
      <div class="fl-hide side ${spot === 'side' ? 'use' : ''}"><img src="img/ui/ghost_think.webp" alt=""></div>
      <div class="fl-dark"></div><div class="fl-dust">${'<i></i>'.repeat(14)}</div>
      <h1 class="fl-title">${A.esc(A.t('appName'))}</h1>
      <div class="fl-doors">${SEC.map(([k, c], i) => `<button class="fl-door" data-go="${k}" style="--c:${c};--d:${i}"><span class="lamp"><img src="img/ui/med_${k}.webp" alt=""></span><b>${A.esc(A.t(k))}</b><span class="bar"><i style="width:${Math.round(pr[k] * 100)}%"></i></span></button>`).join('')}</div>
      <button class="fl-ghost" aria-label="ghost"><span class="say"></span><img src="img/ui/ghost_happy.webp" alt=""></button>
      <p class="fl-hint">${A.esc(A.tr(HINT))}</p>
      <button class="fl-skip">${A.esc(A.tr(SKIP))}</button><div class="fl-langs"></div>
      <footer class="fl-sign"><span>${A.esc(A.t('author'))}</span><i></i><span class="logo"><img src="img/ui/ilh_logo.png" alt="">${A.esc(A.t('pub'))}</span></footer>
      <button class="fl-replay" aria-label="replay">🔦</button></div>`;
    const el = A.$('.fl', view), dark = A.$('.fl-dark', view), gh = A.$('.fl-ghost', view), gi = A.$('img', gh), sayB = A.$('.say', gh);
    const il = A.$('.fl-langs', view); il.innerHTML = A.$('#langbar').innerHTML;
    il.addEventListener('click', (e) => { const b = e.target.closest('.lang'); if (b) { SFX.click(); A.setLang(b.dataset.l); } });
    let done = !animate, raf = 0, hold = 0, last = 0, moved = false; const T = [];
    const later = (f, ms) => T.push(setTimeout(f, ms));
    const pos = { x: innerWidth * .5, y: innerHeight * .42 }, to = { ...pos };
    const hidden = A.$('.fl-hide.use', view);
    const target = () => { const r = A.$('img', hidden).getBoundingClientRect(); const c = hidden.getBoundingClientRect(); const l = Math.max(r.left, c.left), rr = Math.min(r.right, c.right), t = Math.max(r.top, c.top), b = Math.min(r.bottom, c.bottom); return [(l + rr) / 2, (t + b) / 2]; };
    function tick(t) {
      if (done) return; const dt = Math.min(50, t - last || 16); last = t;
      if (!moved) { to.x = innerWidth * (.5 + .16 * Math.sin(t / 900)); to.y = innerHeight * (.4 + .06 * Math.cos(t / 700)); }
      pos.x += (to.x - pos.x) * .22; pos.y += (to.y - pos.y) * .22;
      dark.style.setProperty('--x', pos.x + 'px'); dark.style.setProperty('--y', pos.y + 'px');
      const R = Math.min(innerWidth, innerHeight) * .24, [gx, gy] = target(), d = Math.hypot(gx - pos.x, gy - pos.y);
      hidden.classList.toggle('near', d < R * 1.5);
      if (moved && d < R * .85) { hold += dt; if (hold > 260) { found(gx, gy); return; } } else hold = 0;
      raf = requestAnimationFrame(tick);
    }
    function mv(e) { if (done) return; moved = true; to.x = e.clientX; to.y = e.clientY; el.classList.add('moved'); }
    if (animate) {
      raf = requestAnimationFrame(tick);
      el.addEventListener('pointermove', mv); el.addEventListener('pointerdown', (e) => { SFX.unlock(); au(); mv(e); });
      // تلميح: ضحكة ونور صغير عند مكانه لو الطفل اتأخر
      const nudge = () => { if (done) return; const [wx, wy] = target(); const wk = document.createElement('i'); wk.className = 'fl-wink'; wk.textContent = '✨'; wk.style.cssText = `left:${wx}px;top:${wy}px`; el.append(wk); setTimeout(() => wk.remove(), 1500); if (ac) giggle(.6); later(nudge, 3200); };
      later(nudge, 3500);
    }
    function found(x, y) {
      done = true; cancelAnimationFrame(raf); el.classList.add('found'); giggle(); swoosh();
      const g = gh.getBoundingClientRect(), cx = g.left + g.width / 2, cy = g.top + g.height / 2; gi.src = 'img/ui/ghost_fly.webp';
      gh.style.opacity = 1;
      const W = innerWidth, H = innerHeight, p = (px, py, r, s, o) => ({ transform: `translate(${px - cx}px,${py - cy}px) rotate(${r}deg) scale(${s})`, offset: o });
      const an = gh.animate([p(x, y, 0, .5, 0), p(W * .24, H * .3, -18, .9, .25), p(W * .5, H * .16, 10, 1.05, .5), p(W * .78, H * .34, 24, 1, .74), p(cx, cy, 0, 1, 1)], { duration: 2100, easing: 'ease-in-out' });
      later(() => { el.classList.add('lit'); melody(); }, 900);
      an.onfinish = () => { gi.src = 'img/ui/ghost_happy.webp'; finish(); talk(0); };
    }
    function finish() {
      done = true; cancelAnimationFrame(raf); el.classList.remove('dark'); el.classList.add('lit', 'home'); gh.style.opacity = ''; A.SV.intro = 1; A.save();
      if (A.cur && A.cur.name === 'intro') A.cur = { name: 'home', arg: null };
    }
    const POSE = ['happy', 'book', 'front', 'giggle']; let ti = animate ? 0 : 1, st = 0;
    function talk(i) { sayB.textContent = A.tr(HI[i]); gh.classList.add('talk'); clearTimeout(st); st = setTimeout(() => gh.classList.remove('talk'), 2600); T.push(st); }
    gh.addEventListener('click', () => { if (!el.classList.contains('home')) return; au(); giggle(); talk(ti % HI.length); gi.src = `img/ui/ghost_${POSE[ti % 4]}.webp`; ti++; gh.classList.remove('hop'); void gh.offsetWidth; gh.classList.add('hop'); });
    A.$('.fl-skip', view).addEventListener('click', (e) => { e.stopPropagation(); if (el.classList.contains('home')) return; au(); T.forEach(clearTimeout); finish(); melody(); });
    A.$('.fl-replay', view).addEventListener('click', () => { SFX.click(); A.go('intro', null, false); });
    A.$('.fl-star', view).addEventListener('click', () => { if (done) { SFX.fx('sparkle'); tone(1568, 0, .4, .08); } });
    A.$('.fl-doors', view).addEventListener('click', (e) => { const c = e.target.closest('.fl-door'); if (!c || !el.classList.contains('home')) return; SFX.click(); c.classList.add('go'); later(() => A.go(c.dataset.go), 240); });
    return () => { done = true; cancelAnimationFrame(raf); T.forEach(clearTimeout); };
  }
  A.route('intro', (v) => screen(v, true));
  A.route('home', (v) => screen(v, false));
})();

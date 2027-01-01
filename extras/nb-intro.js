/* =====================================================================
   الدخلة الجديدة لمدن الظواهر الطبيعية: «نظارة الرحلة»
   الطفل يسحب النضارة لفوق، لوحة المدينة تتفرد على الشاشة كلها، والظواهر السبعة
   تصحى ورا بعض. بعدها العنوان واللوجو والأربع دواير (القصص، الكلمات، الألعاب،
   الإنجازات). اللوحة نفسها هي الشاشة الرئيسية، وكل دايرة بتفتح قسمها.
   ===================================================================== */
(function () {
  'use strict';
  if (!document.getElementById('view-home')) return;
  const $ = (s, r = document) => r.querySelector(s);
  const U = (ar, en, fr, de) => ({ ar, en, fr, de });
  const LANGS = [['ar', 'العربية'], ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch']];
  const L = () => state.lang;
  const tr = (o) => o[L()] || o.en;
  const T = {
    pre: U('رحلة إلى', 'A Journey to the', 'Voyage vers les', 'Eine Reise in die'),
    big: U([['مدن'], ['الظواهر', 1], ['الطبيعية']], [['Cities of'], ['Natural', 1], ['Phenomena']], [['villes des'], ['phénomènes', 1], ['naturels']], [['Städte der'], ['Naturphänomene', 1]]),
    hint: U('البس نظارة الرحلة… اسحبها لفوق وشوف المدينة!', 'Put on the journey goggles… drag them up to see the city!', 'Mets les lunettes du voyage… glisse-les vers le haut !', 'Setz die Reisebrille auf … zieh sie nach oben!'),
    skip: U('تخطَّ', 'Skip', 'Passer', 'Überspringen'),
    author: U('تأليف: محمد عبد الظاهر المطارقي', 'Author: Mohamed Abdel Zaher Al-Matarqi', 'Auteur : Mohamed Abdel Zaher Al-Matarqi', 'Autor: Mohamed Abdel Zaher Al-Matarqi'),
    pub: U('شركة بيت اللغات الدولية', 'Bayt Al-Lughat International', 'Bayt Al-Lughat International', 'Bayt Al-Lughat International')
  };
  // stat = عنصر التقدّم اللي التطبيق بيحدّثه، view = القسم اللي الدايرة بتفتحه
  const SEC = [
    { k: 'stories', view: 'stories', stat: 'homeStoriesStat', c: '#ffc21a', img: 'img/intro/g_bus.webp', pos: '50% 60%', n: U('القصص', 'Stories', 'Histoires', 'Geschichten') },
    { k: 'words', view: 'vocab', stat: 'homeVocabStat', c: '#35b6ea', img: 'img/intro/g_words.webp', pos: '50% 0%', n: U('الكلمات', 'Words', 'Mots', 'Wörter') },
    { k: 'games', view: 'games', stat: 'homeGamesStat', c: '#ff6a2b', img: 'img/intro/g_games.webp', pos: '50% 30%', n: U('الألعاب', 'Games', 'Jeux', 'Spiele') },
    { k: 'honor', view: 'honor', stat: 'homeHonorStat', c: '#7cc520', img: 'img/intro/g_honor.webp', pos: '50% 0%', n: U('الإنجازات', 'Achievements', 'Réussites', 'Erfolge') }
  ];
  const STAR = '<svg class="key" viewBox="0 0 24 24"><path fill="#f5b700" stroke="#8a5a00" stroke-width="1.2" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';

  const app = document.createElement('div'); app.id = 'nbi'; app.className = 'asleep';
  app.innerHTML = `<div class="pano"><div class="grey"><div class="pimg"></div></div><div class="live"><div class="pimg"></div><div class="rays"></div><canvas></canvas></div></div>
    <div class="top"><div class="langs"></div><span class="sp"></span><button class="tbtn skip"></button>
      <span class="stars"><svg viewBox="0 0 24 24"><path fill="#f5b700" stroke="#c98a00" stroke-width="1" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg><span class="sc">0</span></span>
      <button class="tbtn home-only snd" aria-label="sound"></button>
      <button class="tbtn home-only replay" aria-label="replay"><svg viewBox="0 0 48 24"><rect x="2" y="9" width="6" height="5" rx="2" fill="#8b5cf6"/><rect x="40" y="9" width="6" height="5" rx="2" fill="#8b5cf6"/><circle cx="15" cy="12" r="9" fill="#bdeaf7" stroke="#6b7280" stroke-width="3"/><circle cx="33" cy="12" r="9" fill="#bdeaf7" stroke="#6b7280" stroke-width="3"/><path d="M22 10h4" stroke="#6b7280" stroke-width="3"/></svg></button></div>
    <h1 class="ttl"></h1><div class="dock"></div><div class="sign"></div>
    <div class="brand"><img src="assets/ilh_logo.png" alt=""><span class="pubn"></span></div>
    <div class="hint"></div>
    <div class="gog idle" role="button" aria-label="goggles"><svg viewBox="0 0 300 130" aria-hidden="true">
      <path d="M8 58 C 0 60, 0 76, 10 78 L 40 76 L 40 58 Z" fill="#8b5cf6"/><path d="M292 58 C 300 60, 300 76, 290 78 L 260 76 L 260 58 Z" fill="#8b5cf6"/>
      <rect x="30" y="20" width="240" height="96" rx="48" fill="#eef1f4" stroke="#7c8594" stroke-width="7"/>
      <circle class="lensA" cx="96" cy="68" r="40" fill="#bfeefb" stroke="#9aa3b0" stroke-width="6"/><circle class="lensB" cx="204" cy="68" r="40" fill="#bfeefb" stroke="#9aa3b0" stroke-width="6"/>
      <path d="M72 52 q10 -12 26 -12" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/><path d="M180 52 q10 -12 26 -12" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>
      <path d="M140 64 q10 -8 20 0" stroke="#7c8594" stroke-width="6" fill="none"/>
      <circle cx="96" cy="68" r="40" fill="url(#nbiLg)" opacity=".5"/><circle cx="204" cy="68" r="40" fill="url(#nbiLg)" opacity=".5"/>
      <defs><radialGradient id="nbiLg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#8fe3ff" stop-opacity=".3"/><stop offset="1" stop-color="#2bb3e0" stop-opacity=".5"/></radialGradient></defs></svg></div>
    <div class="flash"></div>`;
  document.body.appendChild(app);
  const pano = $('.pano', app), live = $('.live', app), cv = $('canvas', app);

  /* اللوحة 3061 × 1312، والأماكن دي بالبكسل بتاعها */
  const IW = 3061, IH = 1312;
  const R = { bld: [0, 590, 420, 440], tor: [880, 370, 330, 480], sph: [1474, 569, 240, 240], igl: [1760, 620, 440, 440], wav: [2170, 480, 420, 520], sun: [2712, 302, 236, 236] };
  const pct = ([x, y, w, h]) => ({ left: x / IW * 100 + '%', top: y / IH * 100 + '%', width: w / IW * 100 + '%', height: h / IH * 100 + '%' });
  const crops = {};
  Object.keys(R).forEach((k) => {
    const [x, y, w, h] = R[k], d = document.createElement('div'); d.className = 'crop ' + k;
    Object.assign(d.style, pct(R[k]), { backgroundSize: (IW / w * 100) + '% ' + (IH / h * 100) + '%', backgroundPosition: (x / (IW - w) * 100) + '% ' + (y / (IH - h) * 100) + '%' });
    if (k === 'sph' || k === 'sun') { d.style.transformOrigin = '50% 50%'; d.style.borderRadius = '50%'; }
    live.insertBefore(d, cv); crops[k] = d;
  });
  const rays = $('.rays', app); Object.assign(rays.style, pct([R.sun[0] - 130, R.sun[1] - 130, R.sun[2] + 260, R.sun[3] + 260]));
  const glow = (box, bg) => { const g = document.createElement('div'); g.className = 'glow'; g.style.background = bg; Object.assign(g.style, pct(box)); live.insertBefore(g, cv); return g; };
  const sphGlow = glow([R.sph[0] - 80, R.sph[1] - 80, R.sph[2] + 160, R.sph[3] + 160], 'radial-gradient(circle,rgba(255,255,255,.95),rgba(170,255,240,.6) 40%,transparent 70%)');
  const volGlow = glow([520, 250, 220, 240], 'radial-gradient(circle,rgba(255,240,150,.95),rgba(255,120,30,.6) 40%,transparent 70%)');

  // اللوحة بتاخد عرض الشاشة كله ومركونة تحت (وفي الطول بتكبر شوية عشان المدن تبان)
  let S = 1, OX = 0, OY = 0;
  function fit() {
    const W = innerWidth, H = innerHeight; S = Math.max(W / IW, H > W ? H * .58 / IH : 0);
    const bw = IW * S, bh = IH * S; OX = (W - bw) / 2; OY = H - bh;
    Object.assign(pano.style, { width: bw + 'px', height: bh + 'px', left: OX + 'px', top: OY + 'px' });
    const dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(bw * dpr); cv.height = Math.round(bh * dpr); cx.setTransform(dpr * S, 0, 0, dpr * S, 0, 0);
  }

  /* --- sound (WebAudio, no files) --- */
  let ac, sound = true;
  try { sound = localStorage.getItem('nbi_snd') !== '0'; } catch (e) {}
  const au = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ac.state === 'suspended') ac.resume(); return ac; };
  const ok = () => sound && au();
  function env(g, t, a, p, d) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
  function noise({ t = 0, dur = .3, peak = .3, type = 'bandpass', f = 1000, f2, q = 1, a = .01 }) {
    if (!ok()) return; const T0 = ac.currentTime + t, b = ac.createBuffer(1, Math.ceil(ac.sampleRate * (dur + a + .1)), ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = ac.createBufferSource(); n.buffer = b; const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, T0); fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, T0 + dur); const g = ac.createGain(); env(g, T0, a, peak, dur);
    n.connect(fl).connect(g).connect(ac.destination); n.start(T0); n.stop(T0 + a + dur + .1);
  }
  function tone({ t = 0, f = 440, f2, dur = .3, type = 'sine', peak = .15, a = .01 }) {
    if (!ok()) return; const T0 = ac.currentTime + t, o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, T0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, T0 + dur); const g = ac.createGain(); env(g, T0, a, peak, dur);
    o.connect(g).connect(ac.destination); o.start(T0); o.stop(T0 + a + dur + .05);
  }
  const SND = {
    quake() { noise({ dur: .9, peak: .5, type: 'lowpass', f: 140, a: .05 }); tone({ f: 55, f2: 40, dur: .9, peak: .25, type: 'triangle' }); },
    vol() { tone({ f: 140, f2: 38, dur: .7, peak: .35 }); noise({ dur: .6, peak: .35, type: 'lowpass', f: 900, f2: 200 }); [0, .12, .25, .4].forEach((t) => noise({ t: t + .2, dur: .08, peak: .12, f: 2500, q: 3 })); },
    tor() { noise({ dur: 1.2, peak: .3, f: 300, f2: 2200, q: 2, a: .2 }); noise({ t: .5, dur: .8, peak: .2, f: 2200, f2: 500, q: 2 }); },
    zap() { [0, .09, .16, .3].forEach((t) => noise({ t, dur: .06, peak: .35, type: 'highpass', f: 3000 })); tone({ f: 1800, f2: 120, dur: .35, peak: .12, type: 'sawtooth' }); noise({ t: .35, dur: .9, peak: .25, type: 'lowpass', f: 300 }); },
    ice() { [2093, 2637, 3136, 2637, 3520].forEach((f, i) => tone({ t: i * .08, f, dur: .5, peak: .06 })); },
    wave() { noise({ dur: .9, peak: .35, f: 600, f2: 3500, q: .7, a: .15 }); noise({ t: .45, dur: .6, peak: .2, type: 'highpass', f: 2500 }); },
    sun() { [523, 659, 784].forEach((f, i) => tone({ t: i * .06, f, dur: .9, peak: .07, type: 'triangle' })); tone({ t: .2, f: 1568, dur: .5, peak: .04 }); },
    wear() { tone({ f: 500, f2: 1600, dur: .45, peak: .12, type: 'triangle' }); noise({ dur: .5, peak: .12, type: 'highpass', f: 4000 }); },
    unfold() { noise({ dur: 1.1, peak: .22, f: 400, f2: 4000, q: .8, a: .3 }); tone({ f: 392, f2: 784, dur: 1, peak: .06, type: 'triangle' }); },
    ping(i) { tone({ f: 660 * 2 ** (i * 3 / 12), dur: .3, peak: .12, type: 'triangle' }); tone({ f: 1320 * 2 ** (i * 3 / 12), dur: .2, peak: .04 }); },
    pop() { tone({ f: 600, f2: 1100, dur: .12, peak: .1, type: 'triangle' }); },
    tap() { tone({ f: 880, dur: .08, peak: .08, type: 'triangle' }); },
    melody() { [[0, 0], [4, .16], [7, .32], [12, .48], [9, .72], [12, .88], [16, 1.08]].forEach(([s, t]) => { const f = 523 * 2 ** (s / 12); tone({ t, f, dur: .5, peak: .1, type: 'triangle' }); tone({ t, f: f * 2, dur: .3, peak: .03 }); }); tone({ f: 131, dur: 1.8, peak: .06, a: .2 }); }
  };


  /* --- particles, drawn in panorama pixels --- */
  const cx = cv.getContext('2d'); let P = [], bolts = [], raf = 0;
  function add(n, f) { for (let i = 0; i < n; i++) P.push(f(i)); if (!raf) raf = requestAnimationFrame(loop); }
  function loop() {
    cx.clearRect(0, 0, IW, IH);
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= p.fr; p.life -= p.dl; if (p.sw) p.x += Math.sin(p.life * 12 + p.ph) * p.sw;
      if (p.life <= 0) { P.splice(i, 1); continue; }
      cx.globalAlpha = Math.min(1, p.life * 1.5); cx.fillStyle = p.c;
      if (p.flake) { cx.save(); cx.translate(p.x, p.y); cx.rotate(p.life * 4); cx.fillRect(-p.s, -p.s * .25, p.s * 2, p.s * .5); cx.fillRect(-p.s * .25, -p.s, p.s * .5, p.s * 2); cx.restore(); }
      else { cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 7); cx.fill(); }
    }
    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i]; b.life -= .06; if (b.life <= 0) { bolts.splice(i, 1); continue; }
      cx.globalAlpha = b.life; cx.strokeStyle = '#fff9c2'; cx.lineWidth = 9; cx.shadowColor = '#7ff7ff'; cx.shadowBlur = 30;
      cx.beginPath(); b.pts.forEach(([x, y], k) => k ? cx.lineTo(x, y) : cx.moveTo(x, y)); cx.stroke(); cx.shadowBlur = 0;
    }
    cx.globalAlpha = 1;
    raf = (P.length || bolts.length) ? requestAnimationFrame(loop) : 0;
  }
  const rnd = (a, b) => a + Math.random() * (b - a);
  const base = (o) => Object.assign({ vx: 0, vy: 0, g: 0, fr: .99, life: 1, dl: .015, s: 8, sw: 0, ph: rnd(0, 6) }, o);


  /* الظواهر السبعة */
  const redo = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
  const ONCE = ['nbiShake', 'nbiTwist', 'nbiSurge', 'nbiZap', 'nbiFrost', 'nbiBeam', 'nbiRumble', 'nbiFlashb', 'nbiBob'];
  app.addEventListener('animationend', (e) => { if (ONCE.includes(e.animationName)) e.target.classList.remove(e.animationName); });
  const FX = {
    quake() { redo(crops.bld, 'nbiShake'); redo(live, 'nbiRumble'); SND.quake();
      add(30, () => base({ x: rnd(20, 420), y: rnd(960, 1020), vx: rnd(-3, 3), vy: rnd(-6, -1), g: .3, c: '#b9a27a', s: rnd(5, 11), dl: .022 })); },
    vol() { redo(volGlow, 'nbiFlashb'); SND.vol();
      add(60, () => base({ x: rnd(605, 650), y: 385, vx: rnd(-6, 6), vy: rnd(-19, -8), g: .55, c: ['#ff5a1f', '#ffb020', '#ffe066', '#e23b0e'][Math.floor(rnd(0, 4))], s: rnd(6, 15), dl: .011 })); },
    tor() { redo(crops.tor, 'nbiTwist'); SND.tor();
      add(34, (i) => base({ x: rnd(900, 1200), y: rnd(420, 820), vx: rnd(-7, 7), vy: rnd(-5, 2), c: i % 3 ? '#cfd6dc' : '#8cc63f', s: rnd(5, 10), sw: 5, dl: .02 })); },
    zap() { redo(crops.sph, 'nbiZap'); redo(sphGlow, 'nbiFlashb'); SND.zap();
      const x0 = 1594, y0 = 689;
      [0, 160, 330].forEach((d) => setTimeout(() => {
        const a = rnd(-2.7, -.4), pts = [[x0, y0]]; let x = x0, y = y0;
        for (let k = 0; k < 8; k++) { x += Math.cos(a) * 60 + rnd(-28, 28); y += Math.sin(a) * 60 + rnd(-22, 22); pts.push([x, y]); }
        bolts.push({ pts, life: 1 }); if (!raf) raf = requestAnimationFrame(loop);
      }, d)); },
    ice() { redo(crops.igl, 'nbiFrost'); SND.ice();
      add(55, () => base({ x: rnd(1700, 2250), y: rnd(420, 620), vx: rnd(-1, 1), vy: rnd(1.5, 3.5), c: '#ffffff', s: rnd(7, 13), sw: 1.4, flake: 1, dl: .008 })); },
    wave() { redo(crops.wav, 'nbiSurge'); SND.wave();
      add(55, () => base({ x: rnd(2250, 2560), y: rnd(490, 560), vx: rnd(-7, 7), vy: rnd(-16, -6), g: .5, c: ['#7ee0d2', '#c9fff6', '#3cc7c0'][Math.floor(rnd(0, 3))], s: rnd(5, 12), dl: .015 })); },
    sun() { redo(crops.sun, 'nbiBeam'); rays.classList.add('boost'); setTimeout(() => rays.classList.remove('boost'), 1300); SND.sun();
      add(30, () => { const a = rnd(0, 6.3); return base({ x: 2830 + Math.cos(a) * 130, y: 420 + Math.sin(a) * 130, vx: Math.cos(a) * rnd(2, 6), vy: Math.sin(a) * rnd(2, 6), c: '#ffd23f', s: rnd(5, 10), dl: .02 }); }); }
  };
  [['quake', [0, 590, 430, 430]], ['vol', [430, 330, 420, 600]], ['tor', [870, 360, 360, 560]], ['zap', [1440, 540, 310, 320]], ['ice', [1760, 560, 440, 460]], ['wave', [2170, 460, 430, 500]], ['sun', [2700, 290, 260, 260]]]
    .forEach(([k, r]) => { const b = document.createElement('button'); b.className = 'spot'; b.setAttribute('aria-label', k); Object.assign(b.style, pct(r)); b.addEventListener('click', () => { au(); FX[k](); }); live.appendChild(b); });

  /* الكلام واللغات */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const prog = (id) => { const e = document.getElementById(id), t = e ? e.textContent : ''; let m = /(\d+)\s*\/\s*(\d+)/.exec(t); if (m) return Math.min(1, +m[1] / Math.max(1, +m[2])); m = /(\d+)\s*%/.exec(t); return m ? Math.min(1, +m[1] / 100) : 0; };
  function stats() {
    $('.sc', app).textContent = state.stars || 0;
    app.querySelectorAll('.gate').forEach((g) => { const s = SEC.find((x) => x.k === g.dataset.k); $('.bar i', g).style.width = Math.round(prog(s.stat) * 100) + '%'; });
  }
  function render() {
    app.setAttribute('lang', L()); app.dir = L() === 'ar' ? 'rtl' : 'ltr';
    $('.langs', app).innerHTML = LANGS.map(([k, n]) => `<button class="lang${k === L() ? ' on' : ''}" data-l="${k}">${n}</button>`).join('');
    let i = 0;
    $('.ttl', app).innerHTML = `<span class="pre"><span class="w" style="--i:${i++}">${esc(tr(T.pre))}</span></span><span class="big">` +
      tr(T.big).map(([w, r]) => `<span class="w${r ? ' r' : ''}" style="--i:${i++}">${esc(w)}</span>`).join(' ') + '</span>';
    $('.dock', app).innerHTML = SEC.map((s, n) => `<button class="gate" data-k="${s.k}" style="--c:${s.c};--i:${n}"><span class="disc"><img src="${s.img}" alt="" style="object-position:${s.pos}">${STAR}</span><span class="lab"><b>${esc(tr(s.n))}</b><span class="bar"><i></i></span></span></button>`).join('');
    $('.sign', app).textContent = tr(T.author);
    $('.pubn', app).textContent = tr(T.pub);
    $('.hint', app).innerHTML = `${esc(tr(T.hint))}<svg class="arr" viewBox="0 0 24 24"><path d="M12 20V5M5 11l7-7 7 7" fill="none" stroke="#e0683c" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    $('.skip', app).textContent = tr(T.skip);
    $('.snd', app).innerHTML = sound ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#1d3a08"/><path d="M16 8q3 4 0 8M18.5 5.5q5 6.5 0 13" fill="none" stroke="#1d3a08" stroke-width="2" stroke-linecap="round"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#1d3a08"/><path d="M16 9l5 6M21 9l-5 6" stroke="#1d3a08" stroke-width="2" stroke-linecap="round"/></svg>';
    stats();
  }
  // أزرار اللغة هنا بتدوس على أزرار اللغة بتاعة التطبيق نفسه، فكل الأقسام بتتغير مع بعض
  $('.langs', app).addEventListener('click', (e) => { const b = e.target.closest('.lang'); if (!b) return; SND.tap(); const h = document.querySelector('#langSwitcher .lang-btn[data-lang="' + b.dataset.l + '"]'); if (h) h.click(); });
  $('.snd', app).addEventListener('click', () => { sound = !sound; try { localStorage.setItem('nbi_snd', sound ? '1' : '0'); } catch (e) {} render(); SND.tap(); });
  $('.dock', app).addEventListener('click', (e) => {
    const g = e.target.closest('.gate'); if (!g || app.classList.contains('asleep')) return; au();
    const i = SEC.findIndex((s) => s.k === g.dataset.k); SND.ping(i); g.classList.add('go');
    setTimeout(() => { g.classList.remove('go'); switchView(SEC[i].view); }, 260);
  });
  $('.ttl', app).addEventListener('click', () => { if (app.classList.contains('asleep')) return; redo($('.ttl', app), 'nbiBob'); SND.melody(); });

  /* الدخلة: اسحب النضارة لفوق */
  const gog = $('.gog', app), hint = $('.hint', app), lensA = $('.lensA', app), lensB = $('.lensB', app);
  let drag = null, dx = 0, dy = 0, timers = [], nudgeT = 0, revealed = false;
  const later = (f, ms) => timers.push(setTimeout(f, ms));
  function setG() { gog.style.transform = `translate(${dx}px,${dy}px)`; lens(); }
  function lens() {
    const a = lensA.getBoundingClientRect(), b = lensB.getBoundingClientRect();
    live.style.setProperty('--ax', (a.left + a.width / 2 - OX) + 'px'); live.style.setProperty('--ay', (a.top + a.height / 2 - OY) + 'px');
    live.style.setProperty('--bx', (b.left + b.width / 2 - OX) + 'px'); live.style.setProperty('--by', (b.top + b.height / 2 - OY) + 'px');
    live.style.setProperty('--r', (a.width * .42) + 'px');
    const up = a.top < innerHeight * .72;
    if (up && !revealed) { revealed = true; SND.ice(); }
    if (!up) revealed = false;
  }
  function nudge() { if (!app.classList.contains('asleep') || drag || app.classList.contains('hide')) { nudgeT = setTimeout(nudge, 3600); return; } gog.classList.remove('idle'); dy = -innerHeight * .1; setG(); setTimeout(() => { if (drag) return; dy = 0; dx = 0; setG(); gog.classList.add('idle'); }, 450); nudgeT = setTimeout(nudge, 3600); }
  gog.addEventListener('pointerdown', (e) => {
    if (!app.classList.contains('asleep')) return; au(); clearTimeout(nudgeT);
    drag = { x: e.clientX - dx, y: e.clientY - dy, sx: e.clientX, sy: e.clientY };
    try { gog.setPointerCapture(e.pointerId); } catch (er) {}
    gog.classList.add('drag'); gog.classList.remove('idle'); hint.classList.add('off');
  });
  gog.addEventListener('pointermove', (e) => { if (!drag) return; dx = e.clientX - drag.x; dy = e.clientY - drag.y; setG(); });
  function endDrag(e) {
    if (!drag) return; const moved = Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy); drag = null; gog.classList.remove('drag');
    const r = gog.getBoundingClientRect();
    if (moved < 10 || r.top + r.height / 2 < innerHeight * .62) wear();
    else { dx = 0; dy = 0; setG(); gog.classList.add('idle'); hint.classList.remove('off'); nudgeT = setTimeout(nudge, 3600); }
  }
  gog.addEventListener('pointerup', endDrag); gog.addEventListener('pointercancel', endDrag);
  function wear() {
    SND.wear(); clearTimeout(nudgeT);
    const r = gog.getBoundingClientRect();
    dx += innerWidth / 2 - (r.left + r.width / 2); dy += innerHeight * .45 - (r.top + r.height / 2);
    gog.style.transition = 'transform .45s ease-in-out'; setG();
    let on = true; const tk = () => { lens(); if (on) requestAnimationFrame(tk); }; requestAnimationFrame(tk);
    later(() => { gog.style.transition = 'transform .45s ease-in,opacity .45s'; gog.style.transform = `translate(${dx}px,${dy}px) scale(8)`; gog.style.opacity = '0'; redo($('.flash', app), 'go'); }, 470);
    later(() => { on = false; wake(); }, 900);
  }
  function wake() {
    gog.style.transition = ''; app.classList.remove('asleep'); app.classList.add('unfold'); SND.unfold();
    [['quake', 1400], ['vol', 1950], ['tor', 2500], ['zap', 3050], ['ice', 3550], ['wave', 4050], ['sun', 4550]].forEach(([k, t]) => later(() => FX[k](), t));
    later(() => app.classList.remove('unfold'), 1350);
    later(() => { app.classList.add('woke'); SND.pop(); }, 5000);
    later(() => { app.classList.add('gates-in'); stats(); SEC.forEach((s, i) => later(() => SND.ping(i), i * 200)); }, 5500);
    later(() => SND.melody(), 6500);
  }
  function home() {
    timers.forEach(clearTimeout); timers = []; clearTimeout(nudgeT);
    app.classList.remove('asleep', 'unfold'); app.classList.add('woke', 'gates-in'); stats();
  }
  function startIntro() {
    timers.forEach(clearTimeout); timers = []; P = []; bolts = [];
    app.classList.add('asleep'); app.classList.remove('woke', 'gates-in', 'unfold');
    gog.style.transition = 'none'; gog.style.opacity = ''; dx = 0; dy = 0; setG(); void gog.offsetWidth; gog.style.transition = '';
    gog.classList.add('idle'); hint.classList.remove('off'); revealed = false;
    live.style.setProperty('--r', '0px');
    clearTimeout(nudgeT); nudgeT = setTimeout(nudge, 4000);
  }
  $('.skip', app).addEventListener('click', () => { au(); home(); SND.melody(); });
  $('.replay', app).addEventListener('click', () => { SND.tap(); startIntro(); });

  /* حياة هادية على الشاشة الرئيسية */
  setInterval(() => {
    if (app.classList.contains('asleep') || app.classList.contains('hide') || document.hidden) return;
    const r = Math.random();
    if (r < .45) add(8, () => base({ x: rnd(610, 645), y: 388, vx: rnd(-2, 2), vy: rnd(-9, -5), g: .3, c: '#ffb020', s: rnd(5, 9), dl: .02 }));
    else if (r < .85) add(8, () => base({ x: rnd(1720, 2230), y: rnd(430, 520), vx: rnd(-.6, .6), vy: rnd(1.2, 2.4), c: '#fff', s: rnd(6, 10), sw: 1.2, flake: 1, dl: .011 }));
    else add(10, () => base({ x: rnd(950, 1150), y: rnd(500, 780), vx: rnd(-5, 5), vy: rnd(-3, 1), c: '#cfd6dc', s: rnd(4, 8), sw: 4, dl: .025 }));
  }, 1600);

  /* الربط بالتطبيق: الشاشة دي بتظهر بدل الرئيسية القديمة، وبتستخبى لما قسم يتفتح */
  function sync() {
    const onHome = (state.view || 'home') === 'home';
    app.classList.toggle('hide', !onHome);
    document.documentElement.classList.toggle('nbi-open', onHome);
    if (onHome) { stats(); if (app.classList.contains('asleep') && !timers.length && app.dataset.played) home(); }
  }
  const prevSwitch = switchView;
  switchView = function () { const r = prevSwitch.apply(this, arguments); sync(); return r; };
  const prevApply = applyLanguage;
  applyLanguage = function () { const r = prevApply.apply(this, arguments); render(); if (app.classList.contains('woke')) app.classList.add('gates-in'); return r; };
  const prevUP = updateProgressUI;
  updateProgressUI = function () { const r = prevUP.apply(this, arguments); stats(); return r; };
  addEventListener('resize', () => { fit(); if (app.classList.contains('asleep')) lens(); });
  render(); fit(); sync(); startIntro(); app.dataset.played = '1';
})();

/* ===== الإنترو: بكرة الصوف — الطفل يسحب الخيط فتتغزل الأقسام على حبل زينة، وده نفسه الشاشة الرئيسية ===== */
(function () {
  'use strict';
  const A = window.App;
  const BG = 'img/ch/c00_03.webp';
  const SEC = [
    { k: 'stories', im: 'img/ch/c00_05.webp', ring: '#c2452b' },
    { k: 'words', im: 'img/ui/med_words.webp', ring: '#34408a' },
    { k: 'games', im: 'img/ui/med_games.webp', ring: '#d39a2e' },
    { k: 'honor', im: 'img/ui/med_honor.webp', ring: '#2f7d5b' },
  ];

  /* ---- أصوات الصوف (WebAudio) ---- */
  let ac;
  const au = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; } } if (ac && ac.state === 'suspended') ac.resume(); return ac; };
  const on = () => A.SV.sfx !== false && au();
  function env(g, t, a, p, d) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
  function burst({ t = 0, dur = .2, peak = .3, type = 'bandpass', f = 1000, f2, q = 1, a = .005 }) {
    if (!on()) return; const T = ac.currentTime + t, b = ac.createBuffer(1, ac.sampleRate * (dur + .1), ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = ac.createBufferSource(); n.buffer = b; const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, T + dur); const g = ac.createGain(); env(g, T, a, peak, dur);
    n.connect(fl).connect(g).connect(ac.destination); n.start(T); n.stop(T + dur + .1);
  }
  function tone({ t = 0, f = 440, f2, dur = .3, type = 'sine', peak = .2, a = .01 }) {
    if (!on()) return; const T = ac.currentTime + t, o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, T);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, T + dur); const g = ac.createGain(); env(g, T, a, peak, dur);
    o.connect(g).connect(ac.destination); o.start(T); o.stop(T + a + dur + .05);
  }
  const click2 = (t = 0, v = 1) => { tone({ t, f: 2600, dur: .025, peak: .09 * v, type: 'triangle' }); tone({ t: t + .07, f: 2200, dur: .025, peak: .08 * v, type: 'triangle' }); };
  const zip = () => { burst({ dur: .55, peak: .25, f: 500, f2: 3500, q: 2, a: .03 }); tone({ f: 200, f2: 600, dur: .4, peak: .06, type: 'triangle' }); };
  const D4 = 293.66, hz = (s) => D4 * 2 ** (s / 12);
  function pluck(f, t, v = .2, d = .9) { tone({ t, f, dur: d, type: 'triangle', peak: v, a: .004 }); tone({ t, f: f * 2, dur: d * .5, peak: v * .35, a: .003 }); }
  function melody(v = 1) {
    [[7, 0, .26], [5, .26, .26], [4, .52, .26], [5, .78, .26], [7, 1.04, .6], [8, 1.7, .24], [7, 1.94, .24], [5, 2.18, .24], [4, 2.42, .24], [1, 2.66, .3], [0, 2.98, 1.2]]
      .forEach(([s, t, d]) => pluck(hz(s), t, .2 * v, d + .5));
    tone({ f: D4 / 2, dur: 3.8, peak: .07 * v, a: .6 });
  }

  function view(view, animate) {
    const P = A.progress();
    const pr = { stories: P.pS, games: P.pG, words: P.pW, honor: P.total / 100 };
    const ttl = [A.t('appShort'), A.t('appShort2')];
    const T1 = A.lang === 'ar' ? [A.t('appName')] : ttl;
    view.innerHTML = `<div class="yi ${animate ? '' : 'home done'}">
      <div class="yi-bg" style="background-image:url(${BG})"></div><div class="yi-shade"></div>
      <div class="yi-title"><svg viewBox="0 0 1000 ${T1.length > 1 ? 330 : 180}"><defs>
        <pattern id="kGold" patternUnits="userSpaceOnUse" width="14" height="14"><rect width="14" height="14" fill="#e9b949"/><path d="M1 3 L7 11 L13 3" fill="none" stroke="#fbe08f" stroke-width="2.4"/></pattern></defs>
        <text x="500" y="140" text-anchor="middle" font-size="140">${T1.map((l, i) => `<tspan x="500" dy="${i ? 150 : 0}">${A.esc(l)}</tspan>`).join('')}</text></svg>
        <span class="yi-sub">${A.esc(A.t('storiesS'))}</span></div>
      <svg class="yi-yarn"><path class="g1"/><path class="g2"/><path class="pull"/></svg>
      <div class="yi-cast">${SEC.map((s, i) => `<button class="yi-ch" data-go="${s.k}" style="--r:${s.ring}" data-i="${i}">
        <span class="rig"><i class="str"></i><span class="med ${s.lango ? 'lg' : ''}" ${s.lango ? `style="background-image:url(${s.lango})"` : ''}><img src="${s.im}" alt=""></span>
        <b>${A.esc(A.t(s.k))}</b><span class="bar"><i style="width:${Math.round(pr[s.k] * 100)}%"></i></span></span></button>`).join('')}</div>
      <div class="yi-basket"><svg viewBox="0 0 200 150"><g class="ballg"><g class="ball"><circle cx="100" cy="62" r="44" fill="#c2452b"/>
        <g fill="none" stroke="#e57755" stroke-width="3" stroke-linecap="round"><path d="M62 44 Q100 26 136 48"/><path d="M58 60 Q100 40 142 64"/><path d="M60 78 Q100 58 140 82"/><path d="M70 92 Q100 78 128 96"/><path d="M84 22 Q70 62 86 104" stroke="#8f2c18"/><path d="M104 18 Q88 62 104 106" stroke="#8f2c18"/></g></g>
        <path d="M60 18 L150 104" stroke="#d8b57a" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="18" r="6" fill="#e9b949"/><path d="M140 14 L64 106" stroke="#d8b57a" stroke-width="5" stroke-linecap="round"/><circle cx="140" cy="14" r="6" fill="#e9b949"/></g>
        <path d="M18 84 L182 84 L166 146 L34 146 Z" fill="#8a5426"/><g stroke="#5e3414" stroke-width="3" fill="none"><path d="M22 98 H178 M26 112 H174 M30 126 H170 M33 140 H167"/></g>
        <g stroke="#b07a3a" stroke-width="5" stroke-dasharray="8 8"><path d="M24 105 H176 M28 119 H172 M31 133 H169"/></g><rect x="12" y="78" width="176" height="12" rx="6" fill="#a86a32"/></svg>
        <button class="ballbtn" aria-label="yarn"></button></div>
      <button class="yi-tip" aria-label="yarn end"><i></i></button>
      <p class="yi-hint">${A.esc(A.t('tapBook'))}</p>
      <button class="yi-skip">${A.esc(A.lang === 'ar' ? 'تخطَّ' : A.lang === 'en' ? 'Skip' : A.lang === 'fr' ? 'Passer' : 'Überspringen')}</button>
      <div class="yi-langs" id="introLang"></div>
      <footer class="yi-sign"><span>${A.esc(A.t('author'))}</span><i></i><span class="logo"><img src="img/ui/ilh_logo.png" alt="">${A.esc(A.t('pub'))}</span><small style="opacity:.75;font-size:.8em">v${A.VER}</small></footer>
      <button class="yi-replay">↺</button>
    </div>`;
    const st = A.$('.yi', view), chs = A.$$('.yi-ch', view), g1 = A.$('.g1', view), g2 = A.$('.g2', view), pull = A.$('.pull', view), yarn = A.$('.yi-yarn', view), tip = A.$('.yi-tip', view), tt = A.$('.yi-title text', view);
    const il = A.$('#introLang', view); il.innerHTML = A.$('#langbar').innerHTML;
    il.addEventListener('click', (e) => { const b = e.target.closest('.lang'); if (b) { SFX.click(); A.setLang(b.dataset.l); } });
    let run = 0, pulled = !animate, done = !animate, dragging = false, start = null, lastZ = 0;

    const ballTip = () => { const r = A.$('.yi-basket', view).getBoundingClientRect(); return [r.left + r.width * .3, r.top + r.height * .36]; };
    const restTip = () => { const [x, y] = ballTip(); return [x - Math.min(70, innerWidth * .08), y + 20]; };
    const rope = (a, b, s) => `M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + s} ${b[0]} ${b[1]}`;
    const placeTip = (p) => { tip.style.left = p[0] + 'px'; tip.style.top = p[1] + 'px'; };
    const idle = () => { const b = restTip(); pull.setAttribute('d', rope(ballTip(), b, 30)); placeTip(b); };
    function garland() {
      const W = innerWidth, pts = chs.map((c) => { const r = A.$('.str', c).getBoundingClientRect(); return [r.left + r.width / 2, r.top]; });
      pts.sort((a, b) => b[0] - a[0]);
      const [bx, by] = ballTip(); const y0 = Math.min(...pts.map((p) => p[1]));
      let d = `M${bx} ${by} C${W * .98} ${by - 40} ${W + 30} ${y0 + 60} ${W + 12} ${y0 - 14}`; let px = W + 12;
      pts.concat([[-12, y0 - 14]]).forEach(([x, y]) => { d += ` Q${(px + x) / 2} ${y + 26} ${x} ${y}`; px = x; });
      return d;
    }
    function size() {
      if (!view.contains(st)) return;
      yarn.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
      if (done) { const d = garland(); g1.setAttribute('d', d); g2.setAttribute('d', d); pull.setAttribute('d', ''); } else if (!pulled) idle();
    }
    const onRs = () => requestAnimationFrame(size); addEventListener('resize', onRs);
    requestAnimationFrame(size); setTimeout(size, 350);

    const sleep = (ms, id) => new Promise((r, j) => setTimeout(() => (id === run ? r() : j('x')), ms));
    function go(p) { if (pulled) return; pulled = true; st.classList.add('pulled'); intro(p).catch(() => {}); }
    async function intro(p) {
      const id = ++run; zip();
      const [bx, by] = ballTip(); pull.setAttribute('d', rope([bx, by], [p[0], p[1] - 200], -40));
      await sleep(220, id); pull.setAttribute('d', '');
      st.classList.add('spin'); burst({ dur: 1.1, peak: .09, f: 900, f2: 1400, q: 3, a: .1 });
      const d = garland(); g1.setAttribute('d', d); g2.setAttribute('d', d); const len = g1.getTotalLength();
      g1.style.strokeDasharray = len; g1.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 1100, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' });
      await sleep(900, id);
      for (const c of chs) { c.classList.add('on'); for (let j = 0; j < 4; j++) click2(.1 + j * .14, .8); tone({ t: .6, f: 660, f2: 990, dur: .15, peak: .08 }); await sleep(560, id); }
      st.classList.remove('spin'); stitch(); melody(1);
      await sleep(1500, id); finish();
    }
    function stitch() { tt.animate([{ strokeDashoffset: 1400, fillOpacity: 0 }, { strokeDashoffset: 0, fillOpacity: 0, offset: .75 }, { strokeDashoffset: 0, fillOpacity: 1 }], { duration: 1500, easing: 'ease-in-out', fill: 'forwards' }); for (let j = 0; j < 7; j++) click2(j * .17, .7); }
    function finish() { run++; done = true; pulled = true; chs.forEach((c) => c.classList.add('on')); st.classList.add('pulled', 'home', 'done'); st.classList.remove('spin'); g1.getAnimations().forEach((a) => a.cancel()); g1.style.strokeDasharray = ''; size(); A.SV.intro = 1; A.save(); if (A.cur && A.cur.name === 'intro') A.cur = { name: 'home', arg: null }; }

    tip.addEventListener('pointerdown', (e) => { if (pulled) return; SFX.unlock(); au(); dragging = true; start = [e.clientX, e.clientY]; tip.setPointerCapture(e.pointerId); e.preventDefault(); });
    tip.addEventListener('pointermove', (e) => {
      if (!dragging) return; const p = [e.clientX, e.clientY], dist = Math.hypot(p[0] - start[0], p[1] - start[1]);
      pull.setAttribute('d', rope(ballTip(), p, Math.max(4, 30 - dist / 4))); placeTip(p);
      const now = performance.now(); if (now - lastZ > 70) { lastZ = now; burst({ dur: .06, peak: .05, f: 1200 + dist * 4, q: 4 }); }
      if (dist > 90) { dragging = false; go(p); }
    });
    tip.addEventListener('pointerup', (e) => { if (dragging) { dragging = false; go([e.clientX, e.clientY]); } });
    tip.addEventListener('pointercancel', () => { if (dragging) { dragging = false; idle(); } });
    A.$('.ballbtn', view).addEventListener('click', () => {
      au(); if (!pulled) { go(restTip()); return; } if (!done) return;
      chs.forEach((c, i) => setTimeout(() => { c.classList.remove('boing'); void c.offsetWidth; c.classList.add('boing'); tone({ f: hz([7, 5, 4, 0][i] + 12), dur: .4, type: 'triangle', peak: .08 }); }, 120 + i * 110));
    });
    A.$('.yi-skip', view).addEventListener('click', () => { if (done) return; au(); const was = pulled; finish(); if (!was) { stitch(); melody(.7); } });
    A.$('.yi-replay', view).addEventListener('click', () => { SFX.click(); A.go('intro', null, false); });
    A.$('.yi-cast', view).addEventListener('click', (e) => {
      const c = e.target.closest('.yi-ch'); if (!c || !done) return;
      c.classList.remove('boing'); void c.offsetWidth; c.classList.add('boing'); SFX.click();
      setTimeout(() => A.go(c.dataset.go), 260);
    });
    if (done) { chs.forEach((c) => c.classList.add('on')); tt.style.strokeDashoffset = 0; tt.style.fillOpacity = 1; }
    return () => { run++; removeEventListener('resize', onRs); };
  }

  A.route('intro', (v) => view(v, true));
  A.route('home', (v) => view(v, false));
})();

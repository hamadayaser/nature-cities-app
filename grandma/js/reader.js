/* ===== القصص: القائمة + القارئ (صوت + تظليل السطر + صور متحركة ومؤثرات) ===== */
(function () {
  'use strict';
  const A = window.App;

  A.route('stories', (view) => {
    A.title(A.t('stories'));
    const chs = window.STORY.langs[A.lang];
    view.innerHTML = `<div class="screen"><div class="chgrid">${chs.map((ch, i) => {
      const c = i + 1, cover = window.STORY.imgs[c][0][0];
      return `<button class="chcard" data-c="${c}"><div class="im" style="background-image:url(${A.img(cover)})"></div>
        <div class="tx"><span class="no">${c === 1 ? '✦' : c - 1}</span><span class="nm">${A.esc(ch.title)}</span></div>
        ${A.SV.read[c] ? `<span class="done">${A.esc(A.t('read'))}</span>` : ''}</button>`;
    }).join('')}</div></div>`;
    A.$$('.chcard', view).forEach((b) => b.addEventListener('click', () => { SFX.click(); A.go('reader', +b.dataset.c); }));
    A.guide(A.lang === 'ar' ? 'اختر حكاية، واضغط ▶ وأنا أحكيها لك!' : A.lang === 'en' ? 'Pick a tale and press ▶ — I’ll tell it to you!' : A.lang === 'fr' ? 'Choisis un conte et appuie sur ▶ !' : 'Wähle eine Geschichte und drücke ▶!');
  });

  /* ---------- مؤثرات المشهد ---------- */
  function FX(canvas) {
    const c = canvas.getContext('2d'); let W = 0, H = 0, dpr = 1, raf, mode = '', P = [];
    const rs = () => { dpr = Math.min(2, devicePixelRatio || 1); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const ro = new ResizeObserver(rs); ro.observe(canvas); rs();
    const R = Math.random;
    function add() {
      switch (mode) {
        case 'snow': if (P.length < 140) P.push({ k: 's', x: R() * W, y: -10, vx: (R() - .5) * .4, vy: .5 + R() * 1.2, r: 1.5 + R() * 3 }); break;
        case 'storm': if (P.length < 220) for (let i = 0; i < 4; i++) P.push({ k: 'r', x: R() * W * 1.2, y: -20, vx: -3, vy: 14 + R() * 6, r: 1 }); break;
        case 'drops': if (R() < .08) P.push({ k: 'd', x: R() * W, y: -10, vx: 0, vy: 1.5 + R(), r: 2.5 + R() * 2 }); break;
        case 'magic': case 'genie': case 'sparkle': case 'dream': if (R() < (mode === 'sparkle' ? .25 : .5)) P.push({ k: 'g', x: W * (.15 + R() * .7), y: H * (.2 + R() * .7), vx: (R() - .5) * .4, vy: -.3 - R() * .5, r: 1.5 + R() * 3, l: 1 }); break;
        case 'night': if (P.length < 50) P.push({ k: 't', x: R() * W, y: R() * H * .45, r: .6 + R() * 1.4, ph: R() * 6 }); break;
        case 'fire': if (R() < .5) P.push({ k: 'e', x: W * (.3 + R() * .4), y: H * .95, vx: (R() - .5) * .6, vy: -1 - R() * 1.5, r: 1 + R() * 2.4, l: 1 }); break;
        case 'wind': if (R() < .12) P.push({ k: 'l', x: -20, y: R() * H, vx: 3 + R() * 3, vy: (R() - .5), r: 4 + R() * 4, a: R() * 6, l: 1 }); break;
        case 'festival': if (R() < .15) P.push({ k: 'c', x: R() * W, y: -10, vx: (R() - .5), vy: 1 + R() * 1.5, r: 3 + R() * 3, a: R() * 6, h: Math.floor(R() * 360) }); break;
        case 'birds': if (R() < .006) P.push({ k: 'b', x: -30, y: H * (.08 + R() * .25), vx: 1.4 + R(), vy: 0, r: 6 + R() * 4, ph: R() * 6 }); break;
        default: break;
      }
      // غبار ذهبي خفيف دايمًا عشان المشهد ما يكونش ثابت
      if (R() < .12 && P.length < 260) P.push({ k: 'm', x: R() * W, y: R() * H, vx: (R() - .5) * .25, vy: -.1 - R() * .2, r: .8 + R() * 1.6, l: 1 });
    }
    function draw(t) {
      c.clearRect(0, 0, W, H); add();
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i];
        if (p.vx !== undefined) { p.x += p.vx; p.y += p.vy; }
        if (p.l !== undefined) p.l -= p.k === 'm' ? .004 : .01;
        if (p.y > H + 20 || p.x > W + 40 || p.x < -60 || (p.l !== undefined && p.l <= 0) || (p.k === 't' && mode !== 'night')) { P.splice(i, 1); continue; }
        c.save();
        switch (p.k) {
          case 's': c.globalAlpha = .9; c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); p.x += Math.sin(t / 900 + p.r) * .3; break;
          case 'r': c.globalAlpha = .45; c.strokeStyle = '#cfe6ff'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + p.vx * 2, p.y + p.vy * 2); c.stroke(); break;
          case 'd': c.globalAlpha = .7; c.fillStyle = '#bfe8ff'; c.beginPath(); c.ellipse(p.x, p.y, p.r * .7, p.r, 0, 0, 7); c.fill(); break;
          case 'g': { c.globalAlpha = Math.max(0, p.l); c.fillStyle = '#ffe38a'; c.shadowColor = '#ffd24a'; c.shadowBlur = 8; c.translate(p.x, p.y); c.rotate(t / 500); const s = p.r * 1.6; c.beginPath(); for (let k = 0; k < 4; k++) { c.lineTo(0, -s * 2); c.rotate(Math.PI / 4); c.lineTo(0, -s * .45); c.rotate(Math.PI / 4); } c.fill(); break; }
          case 't': c.globalAlpha = .4 + .5 * Math.abs(Math.sin(t / 600 + p.ph)); c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); break;
          case 'e': c.globalAlpha = Math.max(0, p.l); c.fillStyle = '#ffb347'; c.shadowColor = '#ff7a00'; c.shadowBlur = 10; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); break;
          case 'l': c.globalAlpha = .8; c.fillStyle = '#8fc65a'; c.translate(p.x, p.y); c.rotate(p.a += .05); c.beginPath(); c.ellipse(0, 0, p.r, p.r * .45, 0, 0, 7); c.fill(); p.y += Math.sin(t / 300 + p.a) * .8; break;
          case 'c': c.fillStyle = `hsl(${p.h},90%,60%)`; c.translate(p.x, p.y); c.rotate(p.a += .06); c.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); break;
          case 'b': { c.strokeStyle = 'rgba(40,30,60,.75)'; c.lineWidth = 2; const w = Math.sin(t / 120 + p.ph) * p.r * .5; c.beginPath(); c.moveTo(p.x - p.r, p.y - w); c.quadraticCurveTo(p.x - p.r / 2, p.y - p.r * .3, p.x, p.y); c.quadraticCurveTo(p.x + p.r / 2, p.y - p.r * .3, p.x + p.r, p.y - w); c.stroke(); break; }
          case 'm': c.globalAlpha = Math.max(0, p.l) * .55; c.fillStyle = '#fff2c4'; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); break;
          default: break;
        }
        c.restore();
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return { set(m) { mode = m; if (m === 'storm' || m === 'snow') P = P.filter((p) => p.k === 'm'); }, stop() { cancelAnimationFrame(raf); ro.disconnect(); } };
  }
  const TINT = { night: 'rgba(20,20,80,.22)', warm: 'rgba(255,170,60,.16)', hush: 'rgba(30,30,60,.25)', dream: 'rgba(160,120,255,.18)', fire: 'rgba(255,120,30,.14)', storm: 'rgba(20,30,60,.28)', snow: 'rgba(200,225,255,.15)' };
  const PART = { snow: 'snow', storm: 'storm', drops: 'drops', magic: 'magic', genie: 'magic', sparkle: 'sparkle', dream: 'dream', night: 'night', fire: 'fire', wind: 'wind', festival: 'festival', birds: 'birds', sea: 'sparkle', laugh: 'sparkle', fanfare: 'festival', door: 'magic', glass: 'sparkle' };

  A.route('reader', (view, c) => {
    const L = A.lang, ch = window.STORY.langs[L][c - 1], imgs = window.STORY.imgs[c];
    const hasA = A.hasAudio(L, c);
    A.title(c === 1 ? ch.title : `${A.t('chapter')} ${c - 1} • ${ch.title}`);
    // تجميع الجمل في فقرات
    let html = `<h3>${A.esc(ch.title)}</h3>`; let pi = -1;
    ch.s.forEach((s, i) => { if (ch.p[i] !== pi) { if (pi >= 0) html += '</p>'; pi = ch.p[i]; html += '<p class="para">'; } html += `<span class="sn" data-i="${i}">${A.esc(s)}</span> `; });
    html += '</p>';
    const next = c < window.STORY.langs[L].length ? `<div class="nextch"><button class="btn teal" id="nextCh">${A.esc(A.t('nextCh'))}</button></div>` : '';
    view.innerHTML = `<div class="reader">
      <div class="stcol"><div class="stage"><div class="sc"><img alt=""></div><div class="sc"><img alt=""></div><div class="tint"></div><canvas></canvas><div class="flash"></div><div class="vig"></div></div>
        <div class="pics" dir="ltr"><button class="pv" data-d="-1" aria-label="previous picture">‹</button><div class="pdots">${imgs.map(() => '<i></i>').join('')}</div><button class="pv" data-d="1" aria-label="next picture">›</button></div></div>
      <div class="tpanel">${hasA ? '' : `<div class="noaudio">${A.esc(A.t('noAudio'))}</div>`}<div class="tscroll" lang="${L}">${html}${next}</div>
      ${hasA ? `<div class="ctrl"><button class="play" id="pp">▶</button><button class="sm" id="rw" aria-label="-10">⟲</button><button class="sm spd" id="spd">${(A.SV.rate || 1)}×</button><div class="prog" id="pg"><i></i></div><span class="tm" id="tm">0:00 / ${A.fmt(ch.d)}</span></div>` : ''}</div></div>`;
    const stage = A.$('.stage', view), scs = A.$$('.sc', stage), tint = A.$('.tint', stage), flash = A.$('.flash', stage);
    const fx = FX(A.$('canvas', stage));
    const scroller = A.$('.tscroll', view), sns = A.$$('.sn', view);
    const dots = A.$$('.pdots i', view), pvs = A.$$('.pv', view);
    let curImg = -1, layer = 0, curSn = -1, anim = null, dir = 1;
    const audio = hasA ? new Audio(`audio/${L}/${String(c - 1).padStart(2, '0')}.m4a`) : null;
    if (audio) audio.preload = 'auto';
    A._audio = audio;

    // تحميل مسبق للصور
    imgs.forEach(([id]) => { const im = new Image(); im.src = A.img(id); });

    /* كاميرا مستمرة: كل 5 ثواني حركة جديدة ناعمة تبدأ من مكان اللي قبلها */
    const cams = [null, null];
    const MOVES = ['zin', 'panL', 'zout', 'panR', 'tiltU', 'zin2', 'tiltD', 'panL'];
    function lim(s) { return 50 * (s - 1) / s * .82; }
    function nextState(cur, mv) {
      let { s, x, y } = cur;
      switch (mv) {
        case 'zin': s = Math.min(1.18, s + .09); x *= .5; y *= .5; break;
        case 'zin2': s = 1.17; x = (Math.random() - .5) * lim(1.17); y = (Math.random() - .5) * lim(1.17) * .6; break;
        case 'zout': s = 1.05; x *= .3; y *= .3; break;
        case 'panL': s = Math.max(s, 1.12); x = -lim(s); break;
        case 'panR': s = Math.max(s, 1.12); x = lim(s); break;
        case 'tiltU': s = Math.max(s, 1.12); y = -lim(s) * .7; break;
        case 'tiltD': s = Math.max(s, 1.12); y = lim(s) * .7; break;
        default: break;
      }
      const m = lim(s); x = Math.max(-m, Math.min(m, x)); y = Math.max(-m, Math.min(m, y));
      return { s, x, y };
    }
    // صور مهمة أطرافها: حركة أهدى عشان مفيش حاجة تتقص
    const GENTLE = { c14_12: .35, c08_43: .2, c17_56: .25, c17_74: .25 };
    const tf = (st, g = 1) => `scale(${(1 + (st.s - 1) * g).toFixed(4)}) translate(${(st.x * g).toFixed(3)}%,${(st.y * g).toFixed(3)}%)`;
    function startCamera(im, k, id) {
      const g = GENTLE[id] || 1;
      const slot = layer; if (cams[slot]) cams[slot].stop = true;
      const cam = { stop: false, st: { s: 1.05 + (k % 2) * .06, x: 0, y: 0 }, i: k % MOVES.length };
      cams[slot] = cam;
      const step = () => {
        if (cam.stop || !im.isConnected) return;
        const from = cam.st, to = nextState(from, MOVES[cam.i % MOVES.length]); cam.i++;
        let a;
        try { a = im.animate([{ transform: tf(from, g) }, { transform: tf(to, g) }], { duration: 5000, easing: 'ease-in-out', fill: 'forwards' }); } catch (e) { return; }
        cam.st = to; cam.anim = a;
        a.onfinish = () => { if (!cam.stop) step(); };
      };
      step();
      // الصورة اللي بتختفي تكمّل حركتها لحد ما تخلص الفيد وبعدين تقف
      const other = cams[1 - slot]; if (other) setTimeout(() => { other.stop = true; }, 1300);
    }
    /* الانتقال بين الصور: الصورة الجديدة بتتحمّل وتتفك في الخلفية الأول، وبعدين بتتحط في طبقة فاضية وتظهر بفيد هادي.
       (قبل كده الطبقة كانت بتبدأ تظهر وهي لسه شايلة صورة قديمة من مشهدين فاتوا، فكانت بتلمع لحظة وتتشال) */
    let showTok = 0;
    const decoded = (im) => (im.decode ? im.decode() : new Promise((r) => { if (im.complete) r(); else { im.onload = r; im.onerror = r; } })).catch(() => {});
    function predecode(k) { if (!imgs[k]) return; const p = new Image(); p.decoding = 'async'; p.src = A.img(imgs[k][0]); decoded(p); }
    function showImg(k, playing) {
      if (k === curImg || k < 0) return; curImg = k;
      dots.forEach((d, i) => { d.classList.toggle('on', i === k); d.classList.toggle('past', i < k); });
      pvs[0].disabled = k === 0; pvs[1].disabled = k === imgs.length - 1;
      const [id, tag] = imgs[k];
      const tok = ++showTok;
      const im = document.createElement('img'); im.alt = ''; im.decoding = 'async'; im.src = A.img(id);
      decoded(im).then(() => {
        if (tok !== showTok || !stage.isConnected) return;  // صورة تانية اتطلبت في النص، أو القارئ اتقفل
        layer = 1 - layer; const sc = scs[layer];
        // الطبقة اللي هتستقبل الصورة لازم تبقى مختفية تمامًا قبل ما الصورة تتحط فيها
        sc.style.transition = 'none'; sc.classList.remove('on'); void sc.offsetWidth; sc.style.transition = '';
        const old = A.$('img', sc); if (old) old.replaceWith(im); else sc.appendChild(im);
        // حركة كاميرا هادية ومتعمّدة: زووم بطيء مع ميل ناحية مختلفة كل مرة
        startCamera(im, k, id);
        requestAnimationFrame(() => { scs.forEach((s, i) => s.classList.toggle('on', i === layer)); });
        // المؤثرات
        fx.set(c === 6 || tag === 'festival' ? '' : PART[tag] || '');
        tint.style.background = TINT[tag] || 'transparent'; tint.style.opacity = TINT[tag] ? 1 : 0;
        if (['quake', 'cave', 'boom'].includes(tag)) { stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); }
        if (['storm', 'glass', 'genie', 'door'].includes(tag)) { flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); }
        if (playing) SFX.fx(tag);
        predecode(k + 1);  // الصورة الجاية تبقى جاهزة من دلوقتي
      });
    }
    function nextImgTime(k) {
      if (!hasA || !ch.a[k + 1]) return null;
      return ch.a[k + 1][1] - (ch.a[k][1] || 0);
    }
    function imgForTime(t) { let k = 0; ch.a.forEach((a, i) => { if (a[1] !== null && a[1] <= t + .05) k = i; }); return k; }
    function imgForSentence(si) { let k = 0; ch.a.forEach((a, i) => { if (a[0] <= si) k = i; }); return k; }
    function setSn(i, scroll = true) {
      if (i === curSn) return; curSn = i;
      sns.forEach((s, j) => { s.classList.toggle('on', j === i); s.classList.toggle('past', j < i); });
      if (scroll && sns[i]) follow(0, true);
    }
    // النص بيطلع لفوق لوحده: الجملة اللي بتتقري تفضل ظاهرة كلها، ولو طويلة الشاشة تمشي معاها
    let lastTop = -1;
    function follow(frac, force) {
      const el = sns[curSn]; if (!el) return;
      const H = scroller.clientHeight, r = el.getBoundingClientRect(), sr = scroller.getBoundingClientRect();
      const elTop = r.top - sr.top + scroller.scrollTop, elH = r.height;
      let top;
      if (elH <= H * .7) top = elTop - H * .18;
      else top = elTop - H * .12 + Math.max(0, Math.min(1, frac)) * (elH - H * .6);
      top = Math.max(0, Math.round(top));
      if (force || Math.abs(top - lastTop) > 24) { lastTop = top; scroller.scrollTo({ top, behavior: 'smooth' }); }
    }
    function snForTime(t) { let k = 0; for (let i = 0; i < ch.t.length; i++) { if (ch.t[i] <= t + .12) k = i; else break; } return k; }

    /* شريط الصور: كل نقطة صورة. التقليب بالصور بيودّي الصوت والنص لنفس المكان */
    let jump = () => {};
    function goPic(k) {
      k = Math.max(0, Math.min(imgs.length - 1, k)); if (k === curImg) return;
      jump(k);
    }
    pvs.forEach((b) => b.addEventListener('click', () => { SFX.click(); goPic(curImg + +b.dataset.d); }));
    const strip = A.$('.pdots', view); let drag = false;
    const pickDot = (e) => { const r = strip.getBoundingClientRect(); goPic(Math.floor((e.clientX - r.left) / r.width * imgs.length)); };
    strip.addEventListener('pointerdown', (e) => { drag = true; try { strip.setPointerCapture(e.pointerId); } catch (x) { /* */ } pickDot(e); });
    strip.addEventListener('pointermove', (e) => { if (drag) pickDot(e); });
    ['pointerup', 'pointercancel'].forEach((n) => strip.addEventListener(n, () => { drag = false; }));

    showImg(0, false);
    let marked = !!A.SV.read[c];
    const markRead = () => { if (marked) return; marked = true; A.bump(() => { A.SV.read[c] = 1; }); };

    if (audio) {
      const pp = A.$('#pp', view), pg = A.$('#pg', view), bar = A.$('#pg i', view), tm = A.$('#tm', view);
      const upd = () => {
        const t = audio.currentTime, d = audio.duration || ch.d;
        bar.style.width = (t / d * 100) + '%'; tm.textContent = `${A.fmt(t)} / ${A.fmt(d)}`;
        const si = snForTime(t); setSn(si); showImg(imgForTime(t), !audio.paused);
        const s0 = ch.t[si], s1 = ch.t[si + 1] || d; follow((t - s0) / Math.max(.5, s1 - s0), false);
        if (t >= d - 1.5) markRead();
      };
      audio.addEventListener('timeupdate', upd);
      jump = (k) => {
        const t = ch.a[k] && ch.a[k][1]; if (t === null || t === undefined) return;
        const go = () => { audio.currentTime = t + .06; lastTop = -1; upd(); };
        if (audio.readyState >= 1) go(); else { audio.addEventListener('loadedmetadata', go, { once: true }); audio.load(); }
      };
      audio.addEventListener('play', () => { pp.textContent = '❚❚'; A.guide(''); });
      audio.addEventListener('pause', () => { pp.textContent = '▶'; });
      audio.addEventListener('ended', () => { pp.textContent = '▶'; markRead(); A.confetti(40); SFX.win(); });
      pp.addEventListener('click', () => { SFX.unlock(); if (audio.paused) audio.play().catch(() => {}); else audio.pause(); });
      const RATES = [.75, 1, 1.25, 1.5];  // الصوت العربي متسجل أصلًا على 1.1
      const setRate = (r) => { audio.playbackRate = r; try { audio.preservesPitch = true; audio.webkitPreservesPitch = true; } catch (e) { /* */ } A.$('#spd', view).textContent = r + '×'; };
      setRate(A.SV.rate || 1);
      audio.addEventListener('loadedmetadata', () => setRate(A.SV.rate || 1));
      A.$('#spd', view).addEventListener('click', () => { const i = RATES.indexOf(A.SV.rate || 1); A.SV.rate = RATES[(i + 1) % RATES.length]; A.save(); setRate(A.SV.rate); SFX.click(); A.toast((A.lang === 'ar' ? 'سرعة القراءة ' : A.lang === 'en' ? 'Reading speed ' : A.lang === 'fr' ? 'Vitesse ' : 'Tempo ') + A.SV.rate + '×', 'info', 900); });
      A.$('#rw', view).addEventListener('click', () => { audio.currentTime = Math.max(0, audio.currentTime - 10); upd(); });
      pg.addEventListener('click', (e) => {
        const r = pg.getBoundingClientRect(); let f = (e.clientX - r.left) / r.width; if (getComputedStyle(pg).direction === 'rtl') f = 1 - f;
        audio.currentTime = f * (audio.duration || ch.d); upd();
      });
      sns.forEach((s) => s.addEventListener('click', () => { const i = +s.dataset.i; audio.currentTime = ch.t[i] + .01; curSn = -1; upd(); audio.play().catch(() => {}); }));
      A.guide(A.lang === 'ar' ? 'اضغط ▶ لتبدأ الحكاية، واضغط على أي جملة لتسمعها من أولها.' : A.lang === 'en' ? 'Press ▶ to start. Tap any sentence to hear it from there.' : A.lang === 'fr' ? 'Appuie sur ▶. Touche une phrase pour l’écouter.' : 'Drück ▶. Tippe auf einen Satz, um ihn zu hören.', 4500);
    } else {
      // بدون صوت: الصورة تتبع الجملة اللي الطفل بيقراها
      setSn(0, false);
      jump = (k) => { showImg(k, true); setSn(ch.a[k][0], true); };
      sns.forEach((s) => s.addEventListener('click', () => { const i = +s.dataset.i; setSn(i, false); showImg(imgForSentence(i), true); if (i >= sns.length - 1) markRead(); }));
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) { const i = +e.target.dataset.i; if (i > curSn) { setSn(i, false); showImg(imgForSentence(i), true); } if (i >= sns.length - 1) markRead(); } });
      }, { root: scroller, rootMargin: '-45% 0px -45% 0px' });
      sns.forEach((s) => io.observe(s));
      A._io = io;
    }
    const nb = A.$('#nextCh', view); if (nb) nb.addEventListener('click', () => A.go('reader', c + 1, false));
    return () => { if (audio) { audio.pause(); audio.src = ''; } fx.stop(); if (A._io) { A._io.disconnect(); A._io = null; } };
  });
})();

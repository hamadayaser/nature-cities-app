/* =====================================================================
   مشاهد القصة المتزامنة: كل صورة تظهر مع الجزء اللي بيعبّر عنها في الصوت
   [سطر البداية, رقم الصورة, المؤثرات]
   ===================================================================== */
(function () {
  'use strict';

  /* أصوات تأثير خفيفة متولدة بالكود (من غير ملفات) — بتشتغل بس والقصة شغالة */
  window.NBSfx = (function () {
    let ctx = null; const VOL = 0.09;
    function ac() { try { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) { ctx = null; } return ctx; }
    document.addEventListener('pointerdown', ac, { once: true, capture: true });
    function tone(f, t0, d, type, v) { const c = ctx, o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t0); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(g).connect(c.destination); o.start(t0); o.stop(t0 + d + 0.05); }
    function noise(t0, d, f1, f2, v, q) { const c = ctx, n = c.createBuffer(1, Math.ceil(c.sampleRate * d), c.sampleRate), a = n.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = n; const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q || 1.2; bp.frequency.setValueAtTime(f1, t0); bp.frequency.exponentialRampToValueAtTime(f2, t0 + d); const g = c.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + d * 0.4); g.gain.linearRampToValueAtTime(0, t0 + d); s.connect(bp).connect(g).connect(c.destination); s.start(t0); }
    const FX = {
      whoosh: (t) => noise(t, 0.7, 300, 2400, VOL * 1.4),
      chime: (t) => [1318, 1568, 1976, 2637].forEach((f, i) => tone(f, t + i * 0.09, 0.9, 'sine', VOL * 0.6)),
      pop: (t) => { tone(520, t, 0.18, 'sine', VOL); tone(780, t + 0.07, 0.2, 'sine', VOL * 0.8); },
      page: (t) => { noise(t, 0.25, 2500, 900, VOL * 1.2, 0.8); noise(t + 0.18, 0.2, 1800, 700, VOL, 0.8); },
      birds: (t) => { [0, 0.22, 0.5, 0.68].forEach((d, i) => { const c = ctx, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(2600 + i * 200, t + d); o.frequency.exponentialRampToValueAtTime(4200, t + d + 0.08); o.frequency.exponentialRampToValueAtTime(2900, t + d + 0.14); g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(VOL * 0.35, t + d + 0.02); g.gain.linearRampToValueAtTime(0, t + d + 0.15); o.connect(g).connect(c.destination); o.start(t + d); o.stop(t + d + 0.2); }); },
      rain: (t) => { noise(t, 3.2, 3000, 2200, VOL * 1.1, 0.5); tone(70, t + 0.3, 1.6, 'sine', VOL * 0.8); },
      rumble: (t) => { tone(48, t, 1.6, 'sawtooth', VOL * 0.5); noise(t, 1.6, 120, 60, VOL * 2.2, 0.7); },
      thunder: (t) => { noise(t, 0.25, 4000, 1500, VOL * 2.4, 0.4); noise(t + 0.15, 2.2, 400, 60, VOL * 2.6, 0.6); tone(42, t + 0.15, 2, 'sawtooth', VOL * 0.45); },
      phone: (t) => { for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) tone(i % 2 ? 1280 : 1600, t + r * 0.55 + i * 0.06, 0.07, 'triangle', VOL * 0.5); }
    };
    function play(name) {
      try { if (!document.querySelector('#stageImg.playing')) return; const c = ac(); if (!c) return; (FX[name] || FX.whoosh)(c.currentTime + 0.02); } catch (e) { /* ignore */ }
    }
    return { play };
  })();
  const STORY = {
    // الفصل الأول: الصور الجديدة (مقاس عريض) — [سطر (ممكن كسر = جزء من السطر), صورة, مؤثر, {f: نقطة تركيز الكاميرا %, s: صوت تأثير}]
    1: [[0, 'a1', 'sparkle', { s: 'chime' }], [2, 'a4', 'sparkle', { s: 'chime' }], [4, 'a5', '', { s: 'pop' }], [6, 'a7', 'sparkle', { s: 'page' }],
        [8, 'a3', 'sparkle', { s: 'chime' }], [9, 'a6', '', { s: 'phone' }], [11, 'a12', '', { s: 'pop' }], [11.78, 'a13', '', { s: 'phone' }],
        [12, 'a10', '', { s: 'whoosh' }], [13, 'a2', 'sparkle', { s: 'chime' }], [14, 'a8', '', { s: 'whoosh' }], [19, 'a9', '', { f: [42, 40], s: 'pop' }],
        [20, 'a11', '', { f: [48, 38], s: 'page' }], [23, 'a10', '', { f: [74, 52], s: 'pop' }], [26, 'a2', 'sparkle', { s: 'chime' }]],
    2: [[0, 'a5', '', { s: 'phone' }], [2, 'a1', 'sparkle', { s: 'birds' }], [5, 'a8', '', { s: 'pop' }], [6, 'a3', '', { s: 'pop' }],
        [7, 'a3', '', { f: [57, 35], s: 'pop' }], [9, 'a3', '', { f: [30, 32], s: 'pop' }], [11, 'a2', 'wind', { s: 'whoosh' }], [13, 'a7', '', { s: 'pop' }],
        [14, 'a6', 'sparkle', { s: 'chime' }], [17, 'a4', '', { f: [72, 45], s: 'pop' }], [19, 'a10', 'wind rain', { s: 'rain' }], [23, 'a12', 'rain', { s: 'pop' }],
        [26, 'a9', 'sparkle', { s: 'chime' }], [33, 'a9', '', { f: [18, 70], s: 'pop' }], [36, 'a11', 'sparkle', { s: 'chime' }]],
    3: [[0, 'a2', 'night', { s: 'chime' }], [1, 'a1', 'sparkle', { s: 'page' }], [5, 'a3', '', { s: 'pop' }], [6, 'a9', 'sparkle', { s: 'chime' }],
        [7, 'a12', 'drive', { s: 'whoosh' }], [9, 'a10', '', { s: 'pop' }], [11, 'a13', 'drive', { f: [22, 75], s: 'whoosh' }], [12, 'a14', 'sparkle', { s: 'chime' }],
        [12.74, 'a11', '', { s: 'pop' }], [14, 'a8', '', { s: 'pop' }], [18, 'a7', '', { s: 'chime' }], [20, 'a5', '', { s: 'pop' }],
        [26, 'a15', 'sparkle', { s: 'chime' }], [30, 'a11', '', { f: [50, 45], s: 'pop' }], [33, 'a13', 'drive', { s: 'whoosh' }],
        [35, 'a16', 'sparkle', { s: 'chime' }], [37, 'a4', '', { s: 'whoosh' }], [38, 'a6', 'sparkle', { s: 'birds' }]],
    4: [[0, 'a1', 'sparkle', { s: 'chime' }], [0.45, 'a2', '', { s: 'whoosh' }], [1, 'a2', '', { f: [55, 28], s: 'pop' }], [3, 'a3', '', { s: 'pop' }],
        [5, 'a4', '', { s: 'pop' }], [6, 'a5', '', { s: 'pop' }], [7, 'a6', '', { s: 'pop' }], [10, 'a7', '', { s: 'pop' }], [12, 'a8', '', { s: 'pop' }],
        [17, 'a9', '', { s: 'whoosh' }], [19, 'a11', '', { s: 'whoosh' }], [22, 'a11', 'quake', { f: [50, 45], s: 'rumble' }], [23, 'a10', '', { s: 'pop' }],
        [24, 'a12', '', { s: 'pop' }], [25, 'a13', '', { s: 'pop' }], [27, 'a14', 'sparkle', { s: 'chime' }], [28, 'a15', '', { s: 'whoosh' }],
        [29, 'a15', 'quake', { f: [62, 40], s: 'rumble' }]],
    5: [[0, 'a1', '', { s: 'birds' }], [3, 'a1', '', { f: [32, 45], s: 'whoosh' }], [4, 'a3', 'drive', { s: 'whoosh' }], [5, 'a2', '', { s: 'pop' }],
        [8, 'a3', 'drive', { f: [45, 55], s: 'whoosh' }], [11, 'a4', '', { s: 'pop' }], [13, 'a5', 'sparkle', { s: 'chime' }], [17, 'a6', '', { s: 'pop' }],
        [19, 'a7', 'quake', { s: 'rumble' }], [21, 'a9', 'quake', { s: 'rumble' }], [24, 'a8', 'quake', { s: 'pop' }], [25, 'a12', 'quake', { s: 'rumble' }],
        [26, 'a10', '', { s: 'pop' }], [28, 'a11', '', { s: 'chime' }], [32, 'a13', 'quake', { s: 'rumble' }], [36, 'a14', '', { s: 'whoosh' }],
        [36.7, 'a15', 'sparkle', { s: 'chime' }]],
    6: [[0, 'a1', 'sparkle', { s: 'phone' }], [5, 'a2', '', { s: 'pop' }], [8, 'a3', '', { f: [25, 45], s: 'pop' }], [9, 'a3', '', { f: [75, 50], s: 'pop' }],
        [10, 'a4', 'drive', { s: 'whoosh' }], [11, 'a5', '', { s: 'birds' }], [13, 'a6', 'drive', { s: 'whoosh' }], [15, 'a7', '', { s: 'pop' }],
        [18, 'a8', '', { s: 'pop' }], [20, 'a9', '', { s: 'whoosh' }], [22, 'a10', 'volcano', { s: 'rumble' }], [27, 'a11', 'quake', { s: 'whoosh' }],
        [30, 'a12', 'volcano', { s: 'rumble' }], [32, 'a13', 'wind', { s: 'whoosh' }], [37, 'a14', '', { s: 'pop' }], [38.5, 'a15', 'sparkle', { s: 'chime' }]],
    7: [[0, 'a1', 'plane', { s: 'whoosh' }], [5, 'a2', '', { s: 'whoosh' }], [8, 'a3', '', { s: 'birds' }], [11, 'a4', '', { s: 'pop' }],
        [12, 'a5', '', { s: 'birds' }], [13, 'a6', '', { s: 'pop' }], [17, 'a7', '', { s: 'phone' }], [18, 'a8', 'drive', { s: 'whoosh' }],
        [19, 'a11', 'wind', { s: 'whoosh' }], [22, 'a11', 'wind storm', { f: [52, 25], s: 'rumble' }], [25, 'a10', 'rain wind', { s: 'rain' }],
        [29, 'a9', 'wind', { s: 'rumble' }], [31, 'a12', 'wind', { s: 'pop' }], [35, 'a9', 'wind quake', { f: [25, 55], s: 'rumble' }],
        [37, 'a13', 'wind quake', { s: 'whoosh' }], [39, 'a14', 'wind', { s: 'whoosh' }], [42, 'a15', 'sparkle', { s: 'chime' }]],
    8: [[0, 'a1', 'heat', { s: 'whoosh' }], [2, 'a2', 'heat', { s: 'whoosh' }], [3, 'a3', 'heat', { s: 'pop' }], [4, 'a4', 'heat', { s: 'pop' }],
        [6, 'a5', 'heat', { s: 'whoosh' }], [7, 'a5', 'heat', { f: [12, 60], s: 'pop' }], [8, 'a6', 'heat quake', { s: 'rumble' }], [10, 'a7', 'heat', { s: 'pop' }],
        [11, 'a8', 'heat', { s: 'whoosh' }], [18, 'a9', 'heat', { s: 'chime' }], [19, 'a4', 'heat', { f: [40, 45], s: 'pop' }], [21, 'a10', 'heat', { s: 'pop' }],
        [23, 'a11', 'heat', { s: 'whoosh' }], [27, 'a12', '', { s: 'whoosh' }], [29, 'a13', 'sparkle', { s: 'chime' }], [32, 'a14', '', { s: 'birds' }],
        [35, 'a15', 'sparkle', { s: 'chime' }]],
    9: [[0, 'a1', 'snow', { s: 'whoosh' }], [1, 'a1', 'snow', { f: [25, 25], s: 'pop' }], [4, 'a2', 'snow', { s: 'pop' }], [6, 'a3', 'snow', { s: 'whoosh' }],
        [7, 'a4', 'snow sparkle', { s: 'chime' }], [10, 'a5', 'snow', { s: 'pop' }], [11, 'a5', 'snow', { f: [35, 55], s: 'pop' }], [15, 'a6', 'snow', { s: 'pop' }],
        [19, 'a7', 'snow sparkle', { s: 'chime' }], [20, 'a8', 'snow', { s: 'whoosh' }], [22, 'a9', 'snow', { s: 'pop' }], [24, 'a10', 'snow', { s: 'rumble' }],
        [29, 'a11', 'snow', { s: 'whoosh' }], [30, 'a11', 'snow quake storm', { f: [40, 55], s: 'rumble' }], [32, 'a12', 'snow wave quake', { s: 'rumble' }],
        [33, 'a13', 'snow quake', { s: 'whoosh' }], [36, 'a14', 'snow', { s: 'whoosh' }], [38, 'a15', 'snow sparkle', { s: 'chime' }]],
    10: [[0, 'a1', '', { s: 'pop' }], [4, 'a1', '', { f: [45, 45], s: 'pop' }], [7, 'a2', '', { s: 'pop' }], [9, 'a3', '', { s: 'pop' }],
        [12, 'a4', '', { s: 'whoosh' }], [13, 'a5', 'drive', { s: 'whoosh' }], [14, 'a6', '', { s: 'birds' }], [16, 'a7', 'sparkle', { s: 'birds' }],
        [19, 'a8', 'wave', { s: 'birds' }], [20, 'a9', 'wave', { s: 'pop' }], [22, 'a10', '', { s: 'pop' }], [26, 'a11', 'wave', { s: 'whoosh' }],
        [26.5, 'a12', '', { s: 'pop' }], [28, 'a13', 'wave quake', { s: 'rumble' }], [29, 'a14', 'wave quake', { s: 'rumble' }],
        [32, 'a11', 'wave quake', { f: [25, 45], s: 'rumble' }], [34, 'a15', 'wave quake', { s: 'rumble' }], [35, 'a16', 'wave quake', { s: 'rumble' }],
        [38, 'a14', 'wave', { f: [50, 70], s: 'whoosh' }], [39, 'a17', '', { s: 'phone' }], [47, 'a18', '', { s: 'whoosh' }], [48, 'a19', 'sparkle', { s: 'chime' }]],
    11: [[0, 'a1', 'sparkle', { s: 'birds' }], [1, 'a2', '', { s: 'pop' }], [4, 'a3', 'wave', { s: 'birds' }], [6, 'a4', '', { s: 'birds' }],
        [7, 'a5', '', { s: 'pop' }], [9, 'a6', 'wind', { s: 'whoosh' }], [9.5, 'a7', 'wind', { s: 'whoosh' }], [10, 'a8', 'rain', { s: 'rain' }],
        [11.55, 'a9', 'storm', { s: 'thunder' }], [12, 'a10', 'rain storm', { s: 'thunder' }], [14, 'a11', 'rain', { s: 'pop' }], [16, 'a12', 'wind', { s: 'whoosh' }],
        [17, 'a13', 'rain', { s: 'rain' }], [18, 'a14', 'storm', { s: 'thunder' }], [20, 'a15', 'rain', { s: 'pop' }], [22, 'a16', 'rain', { s: 'pop' }],
        [26, 'a17', 'sparkle', { s: 'chime' }], [27, 'a18', '', { s: 'pop' }], [34, 'a18', 'sparkle', { f: [50, 45], s: 'chime' }], [36, 'a19', 'drive', { s: 'whoosh' }]],
  };
  // إصلاح (يناير 2027): ماينفعش نفس الصورة تظهر مرتين ورا بعض — المشهد المكرر بيتشال والصورة اللي قبله بتغطي نصه
  Object.keys(STORY).forEach((k) => { STORY[k] = STORY[k].filter((x, i, a) => i === 0 || String(a[i - 1][1]) !== String(x[1])); });
  // ولقطتين شبه بعض ورا بعض (نفس الأبطال ونفس المكان): التانية بتتشال والصورة اللي قبلها بتكمّل
  const NEAR = { 5: ['a15'], 10: ['a3'], 11: ['a17'] };
  Object.keys(NEAR).forEach((k) => { if (STORY[k]) STORY[k] = STORY[k].filter((x) => !NEAR[k].includes(String(x[1]))); });
  // حركة الكاميرا: كل صورة لها اتجاه مختلف عشان المشهد يفضل حي
  const CAM = ['zin', 'pl', 'zout', 'pr', 'pu', 'zin2'];
  const TR = ['tr-zoom', 'tr-slide', 'tr-iris', 'tr-rise'];
  const src = (c, k) => 'story/ch' + String(c).padStart(2, '0') + '_' + k + '.webp';

  BOOK_DATA.chapters.forEach((ch) => { const s = STORY[ch.id]; if (s) ch.scenes = s.map((x) => src(ch.id, x[1])); });

  const frame = document.querySelector('.stage-frame');
  const img = document.getElementById('stageImg');
  const host = document.createElement('div'); host.className = 'st-host'; frame.insertBefore(host, img.nextSibling);
  let curKey = '', curCh = 0;

  function lineOf(ratio, ch) {
    const lines = ch[state.lang].lines.map((l) => l.split(/\s+/).filter(Boolean).length);
    const total = lines.reduce((a, b) => a + b, 0) || 1;
    const w = Math.floor(ratio * total); let acc = 0;
    for (let i = 0; i < lines.length; i++) { if (w < acc + lines[i]) return i + (w - acc) / Math.max(1, lines[i]); acc += lines[i]; }
    return lines.length - 1;
  }
  function show(chId, idx) {
    const s = STORY[chId]; if (!s) return;
    idx = Math.max(0, Math.min(s.length - 1, idx));
    const key = chId + ':' + idx; if (key === curKey) return;
    const first = curCh !== chId; curKey = key; curCh = chId;
    const [, k, fx, o = {}] = s[idx]; const u = src(chId, k);
    const el = document.createElement('div');
    if (!first) NBSfx.play(o.s || 'whoosh');
    el.className = 'st-scene cam-' + CAM[idx % CAM.length] + ' ' + (first ? '' : TR[(idx + chId) % TR.length]) + ' ' + fx.split(' ').filter(Boolean).map((f) => 'sx-' + f).join(' ') + (img.classList.contains('playing') ? ' play' : '') + (/^a/.test(String(k)) ? ' wide' : '') + (o.f ? ' cam-focus' : '');
    if (o.f) { el.style.setProperty('--fx', o.f[0] + '%'); el.style.setProperty('--fy', o.f[1] + '%'); }
    el.innerHTML = '<div class="st-bg" style="background-image:url(' + u.replace('.webp', '_bg.webp') + ')"></div>' +
      '<div class="st-cam"><img src="' + u + '" alt=""></div><div class="st-fx"></div><div class="st-fx2"></div>';
    if (first) el.classList.add('instant');
    host.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
    const olds = Array.from(host.children).filter((x) => x !== el);
    setTimeout(() => olds.forEach((o) => o.remove()), first ? 0 : 1100);
    img.dataset.current = u;
    document.querySelectorAll('.scene-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  // الربط بالقراءة: الصورة بتتحدد من السطر اللي بيتقري دلوقتي
  setSceneByRatio = function (ratio, ch) {
    const s = STORY[ch.id]; if (!s) return;
    const line = ratio <= 0 ? -1 : lineOf(ratio, ch);
    let idx = 0; s.forEach((x, i) => { if (line >= x[0]) idx = i; });
    show(ch.id, idx);
  };
  // نقط المشاهد والانتقال اليدوي + أول فتح للفصل
  new MutationObserver(() => {
    const u = img.getAttribute('src') || ''; const m = u.match(/story\/ch(\d\d)_([a-z]?\d+)/);
    if (!m) return;
    const c = +m[1]; const s = STORY[c]; if (!s) return;
    if (img.dataset.current === u && curCh === c) return;
    // لو الصورة متكررة في الفصل، نختار أول ظهور ليها
    const idx = s.findIndex((x) => String(x[1]) === m[2]); show(c, idx < 0 ? 0 : idx);
  }).observe(img, { attributes: true, attributeFilter: ['src'] });
  new MutationObserver(() => {
    const p = img.classList.contains('playing'); host.querySelectorAll('.st-scene').forEach((e) => e.classList.toggle('play', p));
  }).observe(img, { attributes: true, attributeFilter: ['class'] });
  document.getElementById('sceneDots').addEventListener('click', (e) => {
    const d = e.target.closest('.scene-dot'); if (!d) return;
    const i = Array.from(d.parentElement.children).indexOf(d); setTimeout(() => show(curCh, i), 0);
  });
  // لما فصل جديد يتفتح نرجّع أول مشهد
  const origOpen = openChapter;
  openChapter = function (id) { curKey = ''; curCh = 0; const r = origOpen.apply(this, arguments); show(id, 0); return r; };
})();

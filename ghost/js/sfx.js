/* ===== أصوات مركّبة بالكود (بدون ملفات) + نطق الكلمات ===== */
(function () {
  'use strict';
  let ctx = null;
  const ac = () => { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ctx.state === 'suspended') ctx.resume(); return ctx; };
  function tone(f, t0, d, type = 'sine', v = .2, f2) {
    const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, c.currentTime + t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, c.currentTime + t0 + d);
    g.gain.setValueAtTime(0.0001, c.currentTime + t0); g.gain.exponentialRampToValueAtTime(v, c.currentTime + t0 + .015);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t0 + d);
    o.connect(g).connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + d + .05);
  }
  function noise(t0, d, v = .2, lp = 800, hp = 0) {
    const c = ac(); if (!c) return; const n = c.createBufferSource(); const b = c.createBuffer(1, c.sampleRate * d, c.sampleRate);
    const a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length);
    n.buffer = b; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp;
    const g = c.createGain(); g.gain.value = v; let node = n.connect(f);
    if (hp) { const h = c.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = hp; node = node.connect(h); }
    node.connect(g).connect(c.destination); n.start(c.currentTime + t0);
  }
  const S = {
    unlock() { ac(); },
    // صوت الصح والخطأ: ثابت في كل الألعاب والكلمات
    ok() { tone(660, 0, .14, 'triangle', .22); tone(880, .1, .14, 'triangle', .22); tone(1320, .2, .28, 'triangle', .18); },
    bad() { tone(220, 0, .18, 'square', .09, 180); tone(160, .16, .3, 'square', .09, 120); },
    click() { tone(900, 0, .05, 'triangle', .08); },
    win() { [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * .12, .22, 'triangle', .18)); },
    pop() { tone(500, 0, .08, 'sine', .2, 900); },
    // مؤثرات القصة (خفيفة لأن الصوت فيه موسيقى ومؤثرات أصلًا)
    fx(tag) {
      if (!window.App.SV.sfx) return;
      const v = .07;
      switch (tag) {
        case 'magic': case 'genie': [1568, 1976, 2349, 2637, 3136].forEach((f, i) => tone(f, i * .07, .5, 'sine', v)); break;
        case 'sparkle': [2093, 2637, 3136].forEach((f, i) => tone(f, i * .09, .45, 'sine', v * .8)); break;
        case 'cave': case 'quake': case 'boom': noise(0, 1.4, .22, 120); break;
        case 'knock': [0, .22, .44].forEach((t) => { tone(140, t, .08, 'sine', .25, 90); noise(t, .06, .12, 900); }); break;
        case 'boing': tone(220, 0, .45, 'sine', .14, 660); break;
        case 'glass': [3000, 2400, 3600, 2000].forEach((f, i) => tone(f, i * .04, .3, 'triangle', v)); noise(0, .4, .1, 6000, 2000); break;
        case 'fanfare': [523, 659, 784, 1046].forEach((f, i) => tone(f, i * .1, .3, 'triangle', v)); break;
        case 'clock': [0, .55, 1.1].forEach((t) => tone(880, t, .9, 'sine', v * 1.2)); break;
        case 'door': tone(300, 0, .9, 'sawtooth', .02, 520); break;
        case 'storm': noise(0, 1.8, .16, 400); break;
        case 'wind': noise(0, 2.2, .08, 700, 200); break;
        default: break;
      }
    },
  };
  /* نطق الكلمات: ملف صوت لو موجود، وإلا صوت الجهاز */
  const codes = { ar: 'ar-SA', en: 'en-US', fr: 'fr-FR', de: 'de-DE' };
  let voices = [];
  const loadV = () => { try { voices = speechSynthesis.getVoices(); } catch (e) { voices = []; } };
  if ('speechSynthesis' in window) { loadV(); speechSynthesis.onvoiceschanged = loadV; }
  S.speak = function (text, L) {
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      let t = text;
      if (L === 'ar') t = t.replace(/[ًٌٍَُِ]+(?=\s*$)/u, '') + (/[اوىي]$/.test(t.replace(/[ً-ْ]/g, '')) ? '' : 'ْ');
      const u = new SpeechSynthesisUtterance(t); u.lang = codes[L]; u.rate = L === 'ar' ? .8 : .85;
      const v = voices.filter((x) => x.lang && x.lang.toLowerCase().startsWith(L));
      const fem = v.find((x) => /female|woman|زينة|laila|hoda|amelie|anna|samantha|google/i.test(x.name));
      if (fem || v[0]) u.voice = fem || v[0];
      speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  };
  // نطق الكلمة بالصوت المتسجل
  let wa = null;
  S.word = (id, L) => { S.stopSpeak(); wa = new Audio(`audio/w/${L}_${id}.mp3`); wa.play().catch(() => {}); };
  S.stopSpeak = () => { if (wa) { wa.pause(); wa = null; } try { speechSynthesis.cancel(); } catch (e) { /* */ } };
  window.SFX = S;
})();

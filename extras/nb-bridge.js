/* =====================================================================
   جسر الإضافات: يضيف 10 ألعاب لانجو + قاموس 104 كلمات + 3 تدريبات
   فوق تصميم نسخة البيتا بدون تغيير ملف index.html الأصلي إلا سطر التحميل.
   ===================================================================== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const L = () => state.lang;
  const t = (k) => (UI[k] ? UI[k][L()] || UI[k].en : k);
  const lg = (o) => (o && (o[L()] || o.en)) || '';
  const U3 = (ar, en, fr, de) => ({ ar, en, fr, de });

  /* ---------- الحالة ---------- */
  state.nbStars = state.nbStars || {};
  state.learned = state.learned || {};
  if (location.hash === '#demo') {
    saveState = function () { updateProgressUI(); }; // وضع العرض: لا يحفظ
    state.readChapters = Array.from({ length: 11 }, (_, i) => i + 1);
    state.learned = {}; VOCAB.forEach((w) => (state.learned[w.id] = 1));
  }

  /* ---------- أدوات صوت ---------- */
  // نختار صوت الجهاز اللي بنفس لغة الكلمة بالاسم (بعض الموبايلات بتتجاهل اللغة وتنطق بالصوت الافتراضي)
  let voices = [];
  const loadVoices = () => { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } };
  try { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; } catch (e) { /* ignore */ }
  // صوت عربي: بنت هادية — نفضّل أصوات الأنثى بالاسم لو الجهاز بيوفرها
  const FEM = /(female|woman|girl|hoda|salma|laila|layla|mariam|maryam|zariyah|amina|noura|fatima|sara|hala|rana|reem|yasmin|ar-xa-x-ard|arz-local|ar-eg-x)/i;
  const MALE = /(male|man\b|naayf|hamed|shakir|tarik|omar|ahmed|ali\b|ar-xa-x-arc|ar-xa-x-are)/i;
  function voiceFor(code) {
    if (!voices.length) loadVoices();
    const want = (LANGS[code] || LANGS.en).speech.toLowerCase(), base = want.split('-')[0];
    if (code === 'ar') {
      const ar = voices.filter((v) => v.lang.toLowerCase().startsWith('ar'));
      return ar.find((v) => FEM.test(v.name + ' ' + v.voiceURI) && !/\bmale\b/i.test(v.name)) || ar.find((v) => !MALE.test(v.name + ' ' + v.voiceURI)) || ar[0] || null;
    }
    return voices.find((v) => v.lang.toLowerCase().replace('_', '-') === want) || voices.find((v) => v.lang.toLowerCase().startsWith(base)) || null;
  }
  // آخر حرف ساكن دايمًا (وقف): نشيل أي تشكيل في الآخر ونحط سكون، إلا لو الآخر حرف مد (ا/ى/آ)
  function sakin(t) {
    t = String(t).trim().replace(/[\s.!؟?،,]+$/, '');
    t = t.replace(/[ً-ْٰ]+$/, '');
    if (/[اىآ]$/.test(t)) return t;
    return t + 'ْ';
  }
  window.NBSakin = sakin;
  // صوت هبة (Magnific) للكلمات العربية: ملف واحد + توقيت كل كلمة حسب ترتيب VOCAB
  let arIdx = null, arPlayer = null, arStop = null, arOK = null;
  function arSeg(text) {
    const S = window.NB_AR_SPRITE; if (!S || arOK === false) return null;
    if (!arIdx) { arIdx = {}; (window.VOCAB || []).forEach((r, i) => { const ix = r.id != null ? r.id : i; arIdx[String(r.ar != null ? r.ar : r[1]).replace(/[ً-ْ]/g, '').trim()] = i; }); }
    const k = String(text).replace(/[ً-ْ]/g, '').replace(/[\s.!؟?،,]+$/, '').trim();
    return k in arIdx ? S.seg[arIdx[k]] : null;
  }
  function playSeg(sg, text, code) {
    if (!arPlayer) { arPlayer = new Audio(window.NB_AR_SPRITE.src); arPlayer.preload = 'auto'; arPlayer.addEventListener('error', () => { arOK = false; }); }
    clearTimeout(arStop); arPlayer.pause();
    const go = () => {
      arPlayer.currentTime = sg[0];
      arPlayer.play().then(() => { arOK = true; arStop = setTimeout(() => arPlayer.pause(), (sg[1] - sg[0]) * 1000); }).catch(() => fallback(text, code));
    };
    if (arPlayer.readyState >= 1) go(); else { arPlayer.addEventListener('loadedmetadata', go, { once: true }); arPlayer.load(); setTimeout(() => { if (arPlayer.readyState < 1) { arOK = false; fallback(text, code); } }, 2500); }
  }
  // مايتنطقش أي كلام وقت تغيير اللغة، ولا برّه قسمي الألعاب والكلمات
  window.NBMuted = function () {
    if (Date.now() < (window.__nbMuteUntil || 0)) return true;
    const on = (id) => { const e = document.getElementById(id); return e && e.classList.contains('active'); };
    return !(on('view-games') || on('view-vocab'));
  };
  function speak(text, code) {
    try {
      if (window.NBMuted()) return;
      if (code === 'ar') {
        const sg = arSeg(text);
        if (sg) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } playSeg(sg, text, code); return; }
      }
      fallback(text, code);
    } catch (e) { /* ignore */ }
  }
  function fallback(text, code) {
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(code === 'ar' ? sakin(text) : text);
      u.lang = (LANGS[code] || LANGS.en).speech;
      u.rate = code === 'ar' ? 0.82 : 0.95; // أهدى وأبطأ شوية للعربي
      u.pitch = code === 'ar' ? 1.08 : 1;
      const v = voiceFor(code); if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }
  window.NBSpeak = speak;
  function sfx(type) {
    if (type === 'ok' || type === 'bad') { if (window.NBFb) window.NBFb.hit(type); return; } // العداد + الصوت الموحّد من NBFb
    try {
      const A = window.__ac || (window.__ac = new (window.AudioContext || window.webkitAudioContext)());
      const o = A.createOscillator(), g = A.createGain();
      const f = { ok: [660, 990], bad: [220, 160], pop: [520, 700], win: [523, 1046] }[type] || [440, 440];
      o.type = type === 'bad' ? 'sawtooth' : 'sine';
      o.frequency.setValueAtTime(f[0], A.currentTime); o.frequency.exponentialRampToValueAtTime(f[1], A.currentTime + 0.18);
      g.gain.setValueAtTime(0.12, A.currentTime); g.gain.exponentialRampToValueAtTime(0.001, A.currentTime + 0.25);
      o.connect(g); g.connect(A.destination); o.start(); o.stop(A.currentTime + 0.26);
    } catch (e) { /* ignore */ }
  }
  let cleanup = null;
  const dispose = () => { if (cleanup) { try { cleanup(); } catch (e) { /* ignore */ } cleanup = null; } try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } };

  /* ---------- نصوص الواجهة: تحديث الأعداد ---------- */
  const NG = 6 + GAMES.length; // 16
  Object.assign(I18N.ar, {
    navGames: 'الألعاب (' + NG + ')', navVocab: 'الكلمات (104)',
    btnPlayGames: 'العب الـ ' + NG + ' لعبة', secGamesT: 'مختبر الألعاب (' + NG + ' لعبة)',
    secGamesD: '٦ مختبرات علمية + ١٠ ألعاب جديدة مع لانجو: طابق الكلمة، الذاكرة، الاختلافات، الأحجية، اهرب من العاصفة وغيرها.',
    gamesHeading: 'مختبر الألعاب (' + NG + ' لعبة)',
    secVocabT: 'الكلمات (104 كلمة + 6 تحديات)', secVocabD: 'قاموس مصوّر بـ104 كلمة باللغات الأربع، و6 تحديات: البالونات، التطابق، باني الكلمات، اختر الكلمة، استمع واختر، والتهجئة.',
    vocabHeading: 'الكلمات والمفردات (104 كلمة)'
  });
  Object.assign(I18N.en, {
    navGames: 'Games (' + NG + ')', navVocab: 'Words (104)',
    btnPlayGames: 'Play ' + NG + ' Games', secGamesT: 'Games Lab (' + NG + ' Games)',
    secGamesD: '6 science labs + 10 new games with Lango: word match, memory, spot the difference, puzzle, storm dodge and more.',
    gamesHeading: 'Games Lab (' + NG + ' Games)',
    secVocabT: 'Words (104 words + 6 challenges)', secVocabD: 'A picture dictionary of 104 words in 4 languages and 6 challenges: balloons, matching, word builder, pick, listen and spell.',
    vocabHeading: 'Words & Vocabulary (104 words)'
  });
  Object.assign(I18N.fr, {
    navGames: 'Jeux (' + NG + ')', navVocab: 'Mots (104)',
    btnPlayGames: 'Jouer aux ' + NG + ' jeux', secGamesT: 'Labo de Jeux (' + NG + ' jeux)',
    secGamesD: '6 labos scientifiques + 10 nouveaux jeux avec Lango : association, mémoire, différences, puzzle, tempête et plus.',
    gamesHeading: 'Labo de Jeux (' + NG + ' jeux)',
    secVocabT: 'Mots (104 mots + 6 défis)', secVocabD: 'Un dictionnaire illustré de 104 mots en 4 langues et 6 défis : ballons, association, constructeur, choisis, écoute et épelle.',
    vocabHeading: 'Mots & Vocabulaire (104 mots)'
  });
  const TXT = {
    newG: U3('جديد', 'New', 'Nouveau', 'Neu'), nextG: U3('اللعبة التالية', 'Next game', 'Jeu suivant', 'Nächstes Spiel'),
    dict: U3('قاموس الكلمات', 'Picture dictionary', 'Dictionnaire', 'Bildwörterbuch'),
    pick: U3('اختر الكلمة', 'Pick the word', 'Choisis le mot', 'Wähle das Wort'), listen: U3('استمع واختر', 'Listen & pick', 'Écoute et choisis', 'Hör zu & wähle'), spell: U3('تهجئة', 'Spell it', 'Épelle', 'Buchstabieren'),
    tapCard: U3('اضغط على البطاقة لتسمع الكلمة، واضغط ✓ عندما تحفظها.', 'Tap a card to hear the word, tap ✓ when you know it.', 'Touche une carte pour entendre le mot, puis ✓ quand tu le connais.', 'Tippe auf eine Karte, um das Wort zu hören, und auf ✓, wenn du es kannst.'),
    learnedW: U3('كلمات تعلّمتها', 'Words learned', 'Mots appris', 'Gelernte Wörter'),
    need6: U3('أجب 6 من 8 صحيحًا لتربح التحدي (+15 ⭐)', 'Get 6 of 8 right to win the challenge (+15 ⭐)', 'Réussis 6 sur 8 pour gagner le défi (+15 ⭐)', 'Schaffe 6 von 8, um die Aufgabe zu gewinnen (+15 ⭐)')
  };

  /* ---------- 1) الألعاب: إضافة 10 ألعاب إلى المختبر ---------- */
  GAMES.forEach((g) => GAMES_META.push({ id: 'nb_' + g.id, icon: g.emoji, ar: g.name.ar, en: g.name.en, fr: g.name.fr, de: g.name.de, nb: g }));
  const FIXED = ['match', 'memory', 'diff', 'dodge', 'puzzle', 'order'];

  renderGamesHub = function () {
    const hub = $('#gamesHub'); hub.innerHTML = '';
    GAMES_META.forEach((g) => {
      const won = state.wonGames.includes(g.id);
      const s = state.nbStars[g.id] || 0;
      const d = document.createElement('div');
      d.className = 'game-card' + (won ? ' won' : '');
      if (state.activeGame === g.id) d.style.borderColor = '#2563eb';
      d.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><span style="font-size:1.8rem;">' + g.icon + '</span>' +
        (g.nb ? (s ? '<span class="nb-st">' + '★'.repeat(s) + '<span style="opacity:.3">' + '★'.repeat(3 - s) + '</span></span>' : '<span class="nb-new">' + esc(lg(TXT.newG)) + '</span>') : (won ? '<span style="color:#059669;font-weight:900;font-size:0.82rem;">✓ +20 ⭐</span>' : '')) +
        '</div><h4 style="font-weight:900;font-size:1.02rem;">' + esc(g[L()] || g.en) + '</h4>' +
        (g.nb ? '<p style="font-size:.78rem;color:#64748b;font-weight:700;margin-top:2px">' + esc(lg(g.nb.desc)) + '</p>' : '');
      d.addEventListener('click', () => { state.activeGame = g.id; saveState(); renderGamesHub(); renderActiveGame(); setTimeout(() => $('#gameStage').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); });
      hub.appendChild(d);
    });
  };

  const origRenderActiveGame = renderActiveGame;
  renderActiveGame = function () {
    dispose();
    const st = $('#gameStage');
    const meta = GAMES_META.find((g) => g.id === state.activeGame);
    if (!meta || !meta.nb) return origRenderActiveGame();
    const g = meta.nb;
    st.innerHTML = '<div class="nbx"><div class="ghead"><h2>' + g.emoji + ' ' + esc(lg(g.name)) + '</h2><div class="hud" id="nbHud"></div></div>' +
      '<p style="color:#64748b;font-weight:700;margin:-6px 0 10px">' + esc(lg(g.desc)) + '</p><div class="gbody' + (FIXED.includes(g.id) ? ' fixed' : '') + '" id="nbBody"></div></div>';
    const root = $('#nbBody', st);
    const api = {
      t, lg, esc, shuffle, sfx, speak, toast: showToast, lango: () => {}, vocab: VOCAB, L: L(), root,
      hud: (h) => { const x = $('#nbHud', st); if (x) x.innerHTML = h; },
      registerCleanup: (f) => { cleanup = f; },
      restart: () => renderActiveGame(),
      finish: (stars, info) => finishNb(st, meta, stars, info)
    };
    try { window.GAME_IMPL[g.id](api); } catch (e) { root.innerHTML = '<p style="padding:20px">⚠️ ' + esc(e.message) + '</p>'; }
  };

  function finishNb(st, meta, stars, info) {
    stars = Math.max(1, Math.min(3, stars || 1));
    if (stars > (state.nbStars[meta.id] || 0)) state.nbStars[meta.id] = stars;
    sfx('win');
    if (!state.wonGames.includes(meta.id)) winGame(meta.id); else { saveState(); renderGamesHub(); }
    // مستطيل النهاية في نص الشاشة: العب من جديد / عودة لقائمة الألعاب
    if (window.NBEnd) { NBEnd.show({ stars, sub: info || '', onAgain: () => renderActiveGame() }); return; }
    renderActiveGame();
  }

  /* ---------- 2) الكلمات: قاموس + 3 تدريبات ---------- */
  const head = $('#view-vocab .section-head > div:last-child');
  const TABS = [['dict', '📚', TXT.dict], ['pick', '🖼️', TXT.pick], ['listen', '🎧', TXT.listen], ['spell', '✏️', TXT.spell]];
  TABS.forEach(([id, ic, label]) => {
    const b = document.createElement('button');
    b.className = 'nav-btn'; b.dataset.vgame = id; b.style.cssText = 'background:#e2e8f0;color:#0f172a;';
    b.innerHTML = ic + ' <span data-nbl="' + id + '"></span>';
    head.appendChild(b);
    b.addEventListener('click', () => {
      state.activeVocab = id;
      $$('[data-vgame]').forEach((x) => { const act = x.dataset.vgame === id; x.style.background = act ? '#2563eb' : '#e2e8f0'; x.style.color = act ? '#fff' : '#0f172a'; });
      renderActiveVocab();
    });
  });
  // اجعل القاموس أول تبويب
  const dictBtn = $('[data-vgame="dict"]', head); head.insertBefore(dictBtn, head.firstChild);
  function labelTabs() { TABS.forEach(([id, , label]) => { const s = $('[data-nbl="' + id + '"]'); if (s) s.textContent = lg(label) + (id === 'dict' ? ' (104)' : ''); }); }
  function paintTabs() { $$('[data-vgame]').forEach((x) => { const act = x.dataset.vgame === state.activeVocab; x.style.background = act ? '#2563eb' : '#e2e8f0'; x.style.color = act ? '#fff' : '#0f172a'; }); }

  const MINE = ['dict', 'pick', 'listen', 'spell'];
  const origRenderActiveVocab = renderActiveVocab;
  renderActiveVocab = function () {
    dispose(); labelTabs(); paintTabs();
    if (!MINE.includes(state.activeVocab)) return origRenderActiveVocab();
    try { clearInterval(balloonTimer); } catch (e) { /* ignore */ }
    const st = $('#vocabStage');
    if (state.activeVocab === 'dict') return dictionary(st);
    practice(st, state.activeVocab);
  };

  const vw = (w, k) => w[k] || w.en;
  // القاموس بيبدأ بلغة الطفل نفسها، ولو اختار لغة تانية من الأزرار بينطق باللغة دي
  function target() { if (!state.target || state.targetFor !== L()) { state.target = L(); state.targetFor = L(); } return state.target; }
  function learnedCount() { return Object.keys(state.learned).length; }

  function dictionary(st) {
    const tg = target(); const n = learnedCount();
    st.innerHTML = '<div class="nbx"><div class="wtabs" style="align-items:center"><b style="font-size:1rem">' + esc(t('targetLang')) + ':</b>' +
      ['ar', 'en', 'fr', 'de'].map((k) => '<button class="chip ' + (k === tg ? 'on ' : '') + (LANGS[k].soon ? 'off' : '') + '" data-tg="' + k + '" style="height:38px;font-size:15px">' + LANGS[k].flag + ' ' + LANGS[k].name + (LANGS[k].soon ? ' ⏳' : '') + '</button>').join('') +
      '<span style="flex:1"></span><div class="meter" style="width:180px"><i style="width:' + (n / VOCAB.length * 100) + '%"></i></div><b>' + n + '/' + VOCAB.length + ' ' + esc(lg(TXT.learnedW)) + '</b></div>' +
      '<p style="color:#64748b;font-weight:700;margin-bottom:10px">💡 ' + esc(lg(TXT.tapCard)) + '</p>' +
      '<div class="wgrid">' + VOCAB.map((w) => '<div class="wc ' + (state.learned[w.id] ? 'lr' : '') + '" data-wid="' + w.id + '"><span class="got" data-got="' + w.id + '">✓</span><span class="e">' + w.e + '</span><b dir="' + LANGS[tg].dir + '">' + esc(vw(w, tg)) + '</b><small>' + esc(vw(w, L() === tg ? (L() === 'en' ? 'ar' : 'en') : L())) + '</small></div>').join('') + '</div></div>';
    st.onclick = (e) => {
      const c = e.target.closest('[data-tg]');
      if (c) { if (LANGS[c.dataset.tg].soon) { showToast(I18N[L()].deSoon); return; } state.target = c.dataset.tg; saveState(); dictionary(st); return; }
      const g = e.target.closest('[data-got]');
      if (g) { const id = g.dataset.got; if (state.learned[id]) delete state.learned[id]; else { state.learned[id] = 1; sfx('ok'); } saveState(); dictionary(st); return; }
      const w = e.target.closest('[data-wid]');
      if (w) { const it = VOCAB.find((x) => String(x.id) === w.dataset.wid); speak(vw(it, tg), tg); w.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], 300); }
    };
  }

  function practice(st, mode) {
    const tg = L(); // التحديات بلغة الطفل المختارة (القاموس بس هو اللي بيعرض لغة تانية)
    const pool = shuffle(VOCAB.filter((w) => VOCAB.filter((x) => x.e === w.e).length === 1)).slice(0, 8);
    let i = 0, ok = 0;
    st.onclick = null;
    st.innerHTML = '<div class="nbx"><div class="ghead"><h2>' + TABS.find((x) => x[0] === mode)[1] + ' ' + esc(lg(TXT[mode])) + ' — ' + LANGS[tg].flag + ' ' + LANGS[tg].name + '</h2><div class="hud" id="nbHud"></div></div><p style="color:#64748b;font-weight:700;margin:-6px 0 10px">' + esc(lg(TXT.need6)) + '</p><div class="gbody" id="nbBody"></div></div>';
    const body = $('#nbBody', st), hud = $('#nbHud', st);
    const mark = (w) => { if (!state.learned[w.id]) { state.learned[w.id] = 1; saveState(); } };
    function next() {
      if (i >= pool.length) {
        const won = ok >= 6; if (won) winVocab('w_' + mode); sfx('win');
        const ov = document.createElement('div'); ov.className = 'ov';
        ov.innerHTML = '<div class="ovc"><img src="assets/' + (won ? 'lango_celebrate' : 'lango_ok') + '.png" alt=""><div><h2>' + esc(won ? t('great') : t('tryagain')) + '</h2><div class="stars">' + ok + '/' + pool.length + '</div><div class="row"><button class="big sm" style="background:var(--coral)" data-nb="again">' + esc(t('again')) + '</button><button class="big sm" style="background:var(--sky)" data-nb="dict">📚 ' + esc(lg(TXT.dict)) + '</button></div></div></div>';
        $('.nbx', st).appendChild(ov);
        ov.addEventListener('click', (e) => { const b = e.target.closest('[data-nb]'); if (!b) return; if (b.dataset.nb === 'dict') { state.activeVocab = 'dict'; } renderActiveVocab(); });
        return;
      }
      const w = pool[i]; hud.innerHTML = '<span>' + (i + 1) + '/' + pool.length + '</span><span>✔ ' + ok + '</span>';
      if (mode === 'pick' || mode === 'listen') {
        const opts = shuffle([w, ...shuffle(VOCAB.filter((x) => x.id !== w.id && x.e !== w.e)).slice(0, 3)]);
        body.innerHTML = '<div class="qbox">' + (mode === 'pick' ? '<div class="bigem">' + w.e + '</div>' : '<button class="big" style="background:var(--purple);margin:10px auto 14px;display:block" data-say="1">🔊 ' + esc(t('hearWord')) + '</button>') +
          '<div class="opts" style="' + (mode === 'listen' ? 'grid-template-columns:repeat(4,1fr)' : '') + '">' + opts.map((o) => '<button class="opt" data-id="' + o.id + '" dir="' + LANGS[tg].dir + '" style="' + (mode === 'listen' ? 'font-size:56px;min-height:120px' : '') + '">' + (mode === 'pick' ? esc(vw(o, tg)) : o.e) + '</button>').join('') + '</div></div>';
        if (mode === 'listen') speak(vw(w, tg), tg);
        body.onclick = (e) => {
          if (e.target.closest('[data-say]')) { speak(vw(w, tg), tg); return; }
          const b = e.target.closest('.opt'); if (!b || b.dataset.done) return;
          const right = String(b.dataset.id) === String(w.id); $$('.opt', body).forEach((x) => (x.dataset.done = 1));
          b.classList.add(right ? 'right' : 'wrong'); sfx(right ? 'ok' : 'bad');
          if (!right) $$('.opt', body).find((x) => String(x.dataset.id) === String(w.id)).classList.add('right'); else { ok++; mark(w); }
          speak(vw(w, tg), tg); i++; setTimeout(next, 1300);
        };
      } else {
        const word = vw(w, tg).replace(/^(le |la |l’|l'|les |the )/i, '').replace(/[ً-ٟ\s]/g, ''); const letters = [...word];
        let order = shuffle(letters.map((c, k) => ({ c, k }))); if (order.map((o) => o.c).join('') === word && letters.length > 2) order = order.reverse();
        const ans = []; const dir = LANGS[tg].dir;
        body.innerHTML = '<div class="qbox"><div class="bigem" style="font-size:90px">' + w.e + '</div><div class="slots" id="sl" dir="' + dir + '"></div><div class="slots" id="tl" dir="' + dir + '"></div><button class="pill" data-say="1" style="margin-top:6px">🔊 ' + esc(t('hearWord')) + '</button></div>';
        const draw = () => {
          $('#sl', body).innerHTML = letters.map((_, k) => '<div class="slot ' + (ans[k] ? 'f' : '') + '" data-a="' + k + '">' + (ans[k] ? ans[k].c : '') + '</div>').join('');
          $('#tl', body).innerHTML = order.map((o, k) => '<button class="tileL ' + (ans.includes(o) ? 'used' : '') + '" data-k="' + k + '">' + o.c + '</button>').join('');
        }; draw();
        body.onclick = (e) => {
          if (e.target.closest('[data-say]')) { speak(vw(w, tg), tg); return; }
          const tk = e.target.closest('.tileL'); const sl = e.target.closest('.slot.f');
          if (tk) { ans.push(order[+tk.dataset.k]); sfx('pop'); } else if (sl) { ans.splice(+sl.dataset.a, 1); } else return;
          draw();
          if (ans.length === letters.length) {
            if (ans.map((a) => a.c).join('') === word) { ok++; mark(w); sfx('ok'); speak(vw(w, tg), tg); i++; setTimeout(next, 1100); }
            else { sfx('bad'); $('#sl', body).classList.add('bad'); setTimeout(() => { ans.length = 0; draw(); }, 600); i += 0; }
          }
        };
      }
    }
    next();
  }

  /* ---------- 3) لوحة الشرف: المجاميع الجديدة ---------- */
  const VTOTAL = 3 + 3; // 3 ألعاب البيتا + 3 تدريبات
  const sb = $('.stat-boxes');
  if (sb && !$('#statWords')) { const d = document.createElement('div'); d.className = 'stat-box'; d.innerHTML = '<div class="stat-num" id="statWords">0 / 104</div><div class="stat-lbl" id="statWordsLbl"></div>'; sb.appendChild(d); sb.style.gridTemplateColumns = 'repeat(4,1fr)'; }
  if (location.hash === '#demo') {
    state.wonGames = GAMES_META.map((g) => g.id); GAMES_META.forEach((g) => { if (g.nb) state.nbStars[g.id] = 3; });
    state.wonVocab = ['balloons', 'bilingual', 'builder', 'w_pick', 'w_listen', 'w_spell'];
    state.stars = 11 * 10 + NG * 20 + VTOTAL * 15;
  }
  updateProgressUI = function () {
    const Lx = I18N[L()];
    const nG = GAMES_META.length, gW = state.wonGames.filter((id) => GAMES_META.some((g) => g.id === id)).length;
    const vW = state.wonVocab.length, rC = state.readChapters.length;
    const total = 11 + nG + VTOTAL, done = rC + gW + Math.min(vW, VTOTAL);
    const pct = Math.min(100, Math.round(done / total * 100));
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set('starCount', state.stars);
    set('homeStoriesStat', rC + ' / 11'); set('homeGamesStat', gW + ' / ' + nG); set('homeVocabStat', Math.min(vW, VTOTAL) + ' / ' + VTOTAL); set('homeHonorStat', pct + '%');
    set('statStories', rC + ' / 11'); set('statGames', gW + ' / ' + nG); set('statVocab', Math.min(vW, VTOTAL) + ' / ' + VTOTAL);
    set('statWords', learnedCount() + ' / ' + VOCAB.length); set('statWordsLbl', lg(TXT.learnedW));
    set('overallPctText', pct + '%');
    const f = document.getElementById('overallProgFill'); if (f) f.style.width = pct + '%';
    set('honorEncouragement', pct >= 100 ? Lx.encFull : (pct >= 40 ? Lx.encMid : Lx.encLow));
    const un = pct >= 100;
    document.getElementById('qrImg').classList.toggle('locked', !un);
    document.getElementById('qrLockOverlay').style.display = un ? 'none' : 'flex';
    document.getElementById('qrUnlockedNote').style.display = un ? 'block' : 'none';
    if (!un) set('qrLockText', Lx.lockMsg(total - done));
    let tg = document.getElementById('tgBtn');
    if (!tg) { tg = document.createElement('a'); tg.id = 'tgBtn'; tg.href = 'https://t.me/+nevdsPR9Xzg5ZjVk'; tg.target = '_blank'; tg.rel = 'noopener'; tg.className = 'tg-btn'; document.getElementById('qrUnlockedNote').after(tg); }
    tg.textContent = '✈️ ' + ({ ar: 'افتح جروب التليجرام', en: 'Open the Telegram group', fr: 'Ouvrir le groupe Telegram', de: 'Telegram-Gruppe öffnen' }[L()] || 'Telegram');
    tg.style.display = un ? 'inline-flex' : 'none';
  };

  /* أوقف المؤقتات عند تغيير القسم */
  const origSwitch = switchView;
  switchView = function (v) { dispose(); return origSwitch(v); };
  $$('#mainNav .nav-btn').forEach((b) => { const c = b.cloneNode(true); b.replaceWith(c); c.addEventListener('click', () => switchView(c.dataset.view)); });

  saveState();
  applyLanguage();
})();

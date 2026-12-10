/* =====================================================================
   v2: الألعاب والكلمات بلغة الطفل + عداد صح/خطأ + تقدّم لوحة الشرف
       + بالونات 10 أدوار مستمرة + تنبيه قلب الجهاز بالعرض
   ===================================================================== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const L = () => state.lang;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const U = (ar, en, fr, de) => ({ ar, en, fr, de });
  const tx = (o) => o[L()] || o.en;
  const W = (w) => w[L()] || w.en;
  const dir = () => (L() === 'ar' ? 'rtl' : 'ltr');

  const S = {
    right: U('✔ صح', '✔ Correct', '✔ Juste', '✔ Richtig'),
    wrong: U('✖ خطأ', '✖ Wrong', '✖ Faux', '✖ Falsch'),
    rightBig: U('✔ صح! أحسنت', '✔ Correct! Well done', '✔ Juste ! Bravo', '✔ Richtig! Super'),
    wrongBig: U('✖ خطأ! حاول تاني', '✖ Wrong! Try again', '✖ Faux ! Réessaie', '✖ Falsch! Versuch es nochmal'),
    honor: U('🏆 لوحة الشرف: اتقدمت!', '🏆 Honor board: you moved up!', '🏆 Tableau d’honneur : tu progresses !', '🏆 Ehrentafel: Du kommst voran!'),
    round: U('الدور', 'Round', 'Tour', 'Runde'),
    find: U('فرقع البالونة اللي عليها اسم الصورة', 'Pop the balloon with the picture’s name', 'Éclate le ballon qui porte le nom de l’image', 'Lass den Ballon mit dem Namen des Bildes platzen'),
    newRound: U('ابدأ دور جديد', 'Start a new round', 'Nouvelle partie', 'Neue Runde starten'),
    perfect: U('ممتاز! جاوبت الـ 10 كلهم صح', 'Excellent! All 10 correct', 'Excellent ! Les 10 sont justes', 'Super! Alle 10 richtig'),
    done10: U('خلصت الـ 10 أدوار', 'You finished all 10 rounds', 'Tu as fini les 10 tours', 'Du hast alle 10 Runden geschafft'),
    again: U('العب تاني', 'Play again', 'Rejouer', 'Nochmal spielen'),
    hear: U('🔊 اسمع', '🔊 Listen', '🔊 Écouter', '🔊 Anhören'),
    matchT: U('طابق الصورة بالكلمة', 'Picture Match', 'Associe l’image au mot', 'Bild-Wort-Memory'),
    matchD: U('اقلب كارتين: صورة والكلمة بتاعتها', 'Flip two cards: a picture and its word', 'Retourne deux cartes : une image et son mot', 'Dreh zwei Karten um: ein Bild und sein Wort'),
    buildD: U('رتب الحروف واكتب اسم الصورة', 'Put the letters in order to write the picture’s name', 'Remets les lettres dans l’ordre pour écrire le nom de l’image', 'Ordne die Buchstaben und schreibe den Namen des Bildes'),
    word: U('كلمة', 'Word', 'Mot', 'Wort'),
    rotate: U('أدِر الجهاز أفقيًا لتجربة أفضل', 'Turn your device sideways for the best experience', 'Tourne ton appareil à l’horizontale pour mieux jouer', 'Dreh dein Gerät quer, damit die App richtig funktioniert'),
    rotateGo: U('تابِع', 'Continue anyway', 'Continuer quand même', 'Trotzdem weiter')
  };

  /* ---------- 1) عداد صح / خطأ ---------- */
  const fb = { ok: 0, bad: 0 };
  function bar(stageId) {
    const st = document.getElementById(stageId); if (!st) return null;
    let b = document.getElementById(stageId + 'Fb');
    if (!b) { b = document.createElement('div'); b.id = stageId + 'Fb'; b.className = 'fbbar'; st.parentNode.insertBefore(b, st); }
    return b;
  }
  function paint() {
    ['gameStage', 'vocabStage'].forEach((id) => {
      const b = bar(id); if (!b) return;
      b.innerHTML = '<span class="fb-ok">' + esc(tx(S.right)) + ': <b>' + fb.ok + '</b></span><span class="fb-bad">' + esc(tx(S.wrong)) + ': <b>' + fb.bad + '</b></span>';
    });
  }
  function flash(type) {
    let f = document.getElementById('fbFlash');
    if (!f) { f = document.createElement('div'); f.id = 'fbFlash'; document.body.appendChild(f); }
    f.className = ''; void f.offsetWidth;
    f.textContent = tx(type === 'ok' ? S.rightBig : S.wrongBig);
    f.className = 'show ' + type;
    clearTimeout(f._t); f._t = setTimeout(() => (f.className = ''), 1000);
  }
  let lastHit = 0;
  window.NBFb = {
    hit(type) {
      if (type !== 'ok' && type !== 'bad') return;
      const now = Date.now(); if (now - lastHit < 120) return; lastHit = now; // كارتين بيتقلبوا مع بعض = إجابة واحدة
      fb[type]++; paint(); flash(type);
    },
    reset() { fb.ok = 0; fb.bad = 0; paint(); }
  };
  // ألعاب البيتا: بتلوّن الزرار صح/غلط من غير ما تنادي أصوات
  function watch(stageId) {
    const st = document.getElementById(stageId); if (!st) return;
    new MutationObserver((ms) => {
      ms.forEach((m) => {
        if (m.type !== 'attributes' || m.attributeName !== 'class') return;
        const el = m.target, was = m.oldValue || '';
        if (!el.classList) return;
        if ((el.classList.contains('quiz-opt')) && el.classList.contains('correct') && !/\bcorrect\b/.test(was)) NBFb.hit('ok');
        else if (el.classList.contains('quiz-opt') && el.classList.contains('wrong') && !/\bwrong\b/.test(was)) NBFb.hit('bad');
        else if (el.classList.contains('mem-card') && el.classList.contains('matched') && !/\bmatched\b/.test(was) && !el.closest('[data-v2]')) NBFb.hit('ok');
      });
    }).observe(st, { attributes: true, attributeOldValue: true, subtree: true, attributeFilter: ['class'] });
  }
  watch('gameStage');

  const prevGame = renderActiveGame;
  renderActiveGame = function () { NBFb.reset(); return prevGame.apply(this, arguments); };

  /* ---------- 2) ألعاب الكلمات الثلاثة بلغة الطفل ---------- */
  const strip = (s) => s.replace(/^(le |la |les |l’|l'|the |der |die |das |ein |eine )/i, '').replace(/[ً-ٰٟ]/g, '');
  const uniq = () => VOCAB.filter((w) => VOCAB.filter((x) => x.e === w.e).length === 1);
  let timers = [];
  const stopAll = () => { timers.forEach((t) => { clearInterval(t); cancelAnimationFrame(t); }); timers = []; };
  function say(text) { if (window.NBSpeak) return window.NBSpeak(text, L()); try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = (LANGS[L()] || LANGS.en).speech; u.rate = 0.95; speechSynthesis.speak(u); } catch (e) { /* ignore */ } }
  function beep(type) {
    if (type === 'ok' || type === 'bad') { NBFb.hit(type); return; } // الصوت الموحّد بيطلع من NBFb
    try {
      const A = window.__ac || (window.__ac = new (window.AudioContext || window.webkitAudioContext)());
      const o = A.createOscillator(), g = A.createGain(); const f = { ok: [660, 990], bad: [220, 160], pop: [520, 700], win: [523, 1046] }[type] || [440, 440];
      o.type = type === 'bad' ? 'sawtooth' : 'sine'; o.frequency.setValueAtTime(f[0], A.currentTime); o.frequency.exponentialRampToValueAtTime(f[1], A.currentTime + 0.18);
      g.gain.setValueAtTime(0.12, A.currentTime); g.gain.exponentialRampToValueAtTime(0.001, A.currentTime + 0.25); o.connect(g); g.connect(A.destination); o.start(); o.stop(A.currentTime + 0.26);
    } catch (e) { /* ignore */ }
  }
  function endCard(st, opts) {
    const ov = document.createElement('div'); ov.className = 'ov';
    ov.innerHTML = '<div class="ovc"><img src="assets/' + (opts.stars === 3 ? 'lango_celebrate' : opts.stars === 2 ? 'lango_jump' : 'lango_ok') + '.png" alt=""><div><h2>' + esc(opts.title) + '</h2><div class="stars">' + '⭐'.repeat(opts.stars) + '<span style="opacity:.25">' + '⭐'.repeat(3 - opts.stars) + '</span></div><div class="sub">' + esc(opts.sub || '') + '</div><div class="row"><button class="big sm" style="background:var(--green)" data-again="1">🔄 ' + esc(opts.btn) + '</button></div></div></div>';
    $('.nbx', st).appendChild(ov);
    ov.querySelector('[data-again]').addEventListener('click', () => renderActiveVocab());
  }

  function balloons(st) {
    const ROUNDS = 10; let round = 1, wrong = 0, run = true;
    const pool = shuffle(uniq().filter((w) => strip(W(w)).length <= 14)); let pi = 0;
    let target = pool[pi++];
    st.innerHTML = '<div class="nbx" data-v2="1"><div class="ghead"><h2>🎈 ' + esc(I18N[L()].vGame1) + '</h2><div class="hud" id="bHud"></div></div>' +
      '<div class="bl-top"><div class="bl-pic" id="bPic"></div><div><div class="bl-ask">' + esc(tx(S.find)) + '</div><button class="pill" id="bSay">' + esc(tx(S.hear)) + '</button></div></div>' +
      '<div class="balloon-arena bl2" id="bArena"></div></div>';
    const arena = $('#bArena', st), hud = $('#bHud', st);
    const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];
    const draw = () => { hud.innerHTML = '<span>' + esc(tx(S.round)) + ' ' + Math.min(round, ROUNDS) + '/' + ROUNDS + '</span><span>✖ ' + wrong + '</span>'; $('#bPic', st).textContent = target.e; };
    draw(); say(W(target));
    $('#bSay', st).onclick = () => say(W(target));
    let items = [], last = performance.now(), spawnIn = 0.6;
    // الصعوبة: كل ما الطفل يجاوب صح، البالونة الصح تقل في الظهور والبالونات تسرع شوية
    let streak = 0, sinceTarget = 0, missed = false, deck = [];
    const level = () => Math.min(1, (round - 1) / (ROUNDS - 1)); // من 0 لـ 1 على مدار الـ10 أدوار
    function nextWrong() {
      // الكلمات الغلط من كوتشينة متلخبطة: ماتتكررش لحد ما الكوتشينة تخلص، ومش موجودة على الشاشة دلوقتي
      for (let tries = 0; tries < 3; tries++) {
        if (!deck.length) deck = shuffle(pool.filter((x) => x.id !== target.id));
        const onScreen = new Set(items.map((b) => b.w.id));
        const i = deck.findIndex((x) => x.id !== target.id && !onScreen.has(x.id));
        if (i >= 0) return deck.splice(i, 1)[0];
        deck = [];
      }
      return shuffle(pool.filter((x) => x.id !== target.id))[0];
    }
    function spawn() {
      const hasTarget = items.some((b) => !b.done && b.w.id === target.id);
      // أول بالونة في كل دور مش الصح، وبعدها الصح بيظهر بعد عدد بالونات بيزيد مع الصعوبة
      const gap = 2 + Math.round(level() * 3) + (streak >= 3 ? 1 : 0);
      const chance = Math.max(0.14, 0.42 - level() * 0.28);
      let isTarget = false;
      if (!hasTarget && sinceTarget >= 1) {
        if (missed) isTarget = true;                        // الصح طار من غير ما ياخد باله: يرجع على طول
        else if (sinceTarget >= gap) isTarget = true;       // ضمان إنه يظهر
        else isTarget = Math.random() < chance;
      }
      const w = isTarget ? target : nextWrong();
      if (isTarget) { sinceTarget = 0; missed = false; } else sinceTarget++;
      const el = document.createElement('button'); el.className = 'balloon'; el.dir = dir();
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      // مكان عشوائي بعيد عن آخر بالونة
      let x = 4 + Math.random() * 74; const lastB = items[items.length - 1];
      if (lastB && Math.abs(lastB.x - x) < 16) x = (x + 37) % 78 + 4;
      el.style.left = x + '%'; el.textContent = W(w);
      const b = { el, w, x, y: -80, v: 34 + Math.random() * 18 + level() * 40 };
      el.addEventListener('click', () => pop(b));
      arena.appendChild(el); items.push(b);
    }
    function pop(b) {
      if (!run || b.done) return;
      if (b.w.id === target.id) {
        b.done = 1; beep('ok'); b.el.classList.add('bl-ok'); say(W(target)); streak++;
        setTimeout(() => b.el.remove(), 250);
        items.filter((x) => x !== b).forEach((x) => { x.done = 1; x.el.classList.add('bl-fade'); setTimeout(() => x.el.remove(), 300); });
        items = [];
        if (round >= ROUNDS) { finish(); return; }
        round++; target = pool[pi++ % pool.length]; deck = []; sinceTarget = 0; missed = false;
        draw(); setTimeout(() => say(W(target)), 400); spawnIn = 0.5;
      } else {
        beep('bad'); wrong++; streak = 0; draw(); b.el.classList.add('bl-bad'); setTimeout(() => b.el.classList.remove('bl-bad'), 400);
      }
    }
    function loop(now) {
      if (!run || !document.body.contains(arena)) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now; spawnIn -= dt;
      if (spawnIn <= 0) { spawn(); spawnIn = 1.15 - level() * 0.35; }
      const H = arena.clientHeight;
      items = items.filter((b) => {
        if (b.done) return false;
        b.y += b.v * dt; b.el.style.bottom = b.y + 'px';
        if (b.y > H + 10) { b.el.remove(); if (b.w.id === target.id) missed = true; return false; } // الصح طار: يرجع تاني
        return true;
      });
      timers.push(requestAnimationFrame(loop));
    }
    timers.push(requestAnimationFrame(loop));
    function finish() {
      run = false; beep('win');
      const stars = wrong === 0 ? 3 : wrong <= 3 ? 2 : 1;
      if (wrong <= 3) winVocab('balloons');
      endCard(st, { stars, title: wrong === 0 ? tx(S.perfect) : tx(S.done10), sub: '✔ ' + ROUNDS + '   ✖ ' + wrong, btn: tx(S.newRound) });
    }
  }

  function pictureMatch(st) {
    const set = shuffle(uniq()).slice(0, 6); let deck = [];
    set.forEach((w) => { deck.push({ id: w.id, txt: w.e, em: 1 }); deck.push({ id: w.id, txt: W(w) }); });
    deck = shuffle(deck); let first = null, lock = false, matched = 0, moves = 0;
    st.innerHTML = '<div class="nbx" data-v2="1"><div class="ghead"><h2>🃏 ' + esc(tx(S.matchT)) + '</h2><div class="hud" id="mHud"></div></div><p style="color:#64748b;font-weight:700;margin:-6px 0 10px">' + esc(tx(S.matchD)) + '</p><div class="mem-grid" id="vMem"></div></div>';
    const hud = () => ($('#mHud', st).innerHTML = '<span>' + matched + '/' + set.length + '</span>'); hud();
    deck.forEach((item) => {
      const c = document.createElement('button'); c.className = 'mem-card'; c.textContent = '❓'; c.dir = dir();
      c.addEventListener('click', () => {
        if (lock || c.classList.contains('flipped') || c.classList.contains('matched')) return;
        c.classList.add('flipped'); if (item.em && window.NBPic) { c.innerHTML = NBPic(item.id); c.classList.add('pic'); } else { c.textContent = item.txt; if (item.em) c.style.fontSize = '2rem'; }
        if (!first) { first = { c, item }; return; }
        lock = true; moves++;
        if (first.item.id === item.id) {
          c.classList.add('matched'); first.c.classList.add('matched'); matched++; beep('ok'); hud();
          const w = VOCAB.find((x) => x.id === item.id); say(W(w)); first = null; lock = false;
          if (matched === set.length) { winVocab('bilingual'); setTimeout(() => endCard(st, { stars: moves <= 9 ? 3 : moves <= 13 ? 2 : 1, title: I18N[L()].vGame2 ? tx(S.matchT) : '', sub: '', btn: tx(S.again) }), 600); }
        } else {
          beep('bad');
          setTimeout(() => { [c, first.c].forEach((x) => { x.classList.remove('flipped'); x.textContent = '❓'; x.style.fontSize = ''; }); first = null; lock = false; }, 750);
        }
      });
      $('#vMem', st).appendChild(c);
    });
  }

  function builder(st) {
    const pool = shuffle(uniq().filter((w) => { const n = [...strip(W(w)).replace(/\s/g, '')].length; return n >= 3 && n <= 8; })).slice(0, 5);
    let i = 0, wrong = 0;
    st.innerHTML = '<div class="nbx" data-v2="1"><div class="ghead"><h2>🔤 ' + esc(I18N[L()].vGame3) + '</h2><div class="hud" id="wHud"></div></div><p style="color:#64748b;font-weight:700;margin:-6px 0 10px">' + esc(tx(S.buildD)) + '</p><div id="wBody"></div></div>';
    const body = $('#wBody', st);
    function next() {
      if (i >= pool.length) { beep('win'); if (wrong <= 2) winVocab('builder'); endCard(st, { stars: wrong === 0 ? 3 : wrong <= 2 ? 2 : 1, title: tx({ ar: 'أحسنت!', en: 'Well done!', fr: 'Bravo !', de: 'Super!' }), sub: '✖ ' + wrong, btn: tx(S.again) }); return; }
      const w = pool[i]; const word = strip(W(w)).replace(/\s/g, ''); const letters = [...word];
      let order = shuffle(letters.map((c, k) => ({ c, k }))); if (order.map((o) => o.c).join('') === word && letters.length > 2) order = order.reverse();
      const ans = [];
      $('#wHud', st).innerHTML = '<span>' + tx(S.word) + ' ' + (i + 1) + '/' + pool.length + '</span><span>✖ ' + wrong + '</span>';
      const draw = () => {
        body.innerHTML = '<div style="text-align:center;font-size:4rem;margin-bottom:8px">' + w.e + '</div><div class="answer-slots" dir="' + dir() + '">' + letters.map((_, k) => '<span class="letter-tile" data-a="' + k + '" style="display:inline-flex;align-items:center;justify-content:center;background:' + (ans[k] ? '#fef3c7' : '#fff') + ';border-color:#f59e0b">' + (ans[k] ? esc(ans[k].c) : '') + '</span>').join('') + '</div><div class="tile-bank" dir="' + dir() + '">' + order.map((o, k) => '<button class="letter-tile ' + (ans.includes(o) ? 'used' : '') + '" data-k="' + k + '">' + esc(o.c) + '</button>').join('') + '</div><div style="text-align:center"><button class="pill" data-say="1">' + esc(tx(S.hear)) + '</button></div>';
      }; draw();
      body.onclick = (e) => {
        if (e.target.closest('[data-say]')) { say(W(w)); return; }
        const tk = e.target.closest('button.letter-tile'); const sl = e.target.closest('span.letter-tile');
        if (tk) ans.push(order[+tk.dataset.k]); else if (sl && ans[+sl.dataset.a]) ans.splice(+sl.dataset.a, 1); else return;
        draw();
        if (ans.length === letters.length) {
          if (ans.map((a) => a.c).join('') === word) { beep('ok'); say(W(w)); i++; setTimeout(next, 900); }
          else { beep('bad'); wrong++; setTimeout(() => { ans.length = 0; draw(); $('#wHud', st).innerHTML = '<span>' + tx(S.word) + ' ' + (i + 1) + '/' + pool.length + '</span><span>✖ ' + wrong + '</span>'; }, 600); }
        }
      };
    }
    next();
  }

  const prevVocab = renderActiveVocab;
  renderActiveVocab = function () {
    stopAll(); NBFb.reset();
    const id = state.activeVocab;
    if (id === 'balloons' || id === 'bilingual' || id === 'builder') {
      try { clearInterval(balloonTimer); } catch (e) { /* ignore */ }
      prevVocab.apply(this, arguments); // بيظبط التبويبات، وبعدين بنرسم نسختنا
      try { clearInterval(balloonTimer); } catch (e) { /* ignore */ }
      $$('#bArena .balloon').forEach((b) => b.remove());
      const st = document.getElementById('vocabStage');
      if (id === 'balloons') balloons(st); else if (id === 'bilingual') pictureMatch(st); else builder(st);
      return;
    }
    return prevVocab.apply(this, arguments);
  };
  const prevSwitch = switchView;
  switchView = function () { stopAll(); return prevSwitch.apply(this, arguments); };

  // اسم اللعبة التانية بقى "طابق الصورة بالكلمة" (مش بين لغتين)
  ['ar', 'en', 'fr', 'de'].forEach((k) => { if (I18N[k]) I18N[k].vGame2 = S.matchT[k]; });

  /* ---------- 3) ألعاب البيتا: كلمات كانت بتظهر إنجليزي في الفرنساوي ---------- */
  const FR = { 'Extinct Volcano': 'Volcan éteint', 'Lava': 'La lave', 'Water Fog': 'Le brouillard', 'Sand Dunes': 'Les dunes de sable', 'Husky Dogs': 'Chiens husky', 'Charles Richter': 'Charles Richter', 'Himalayas': 'L’Himalaya' };
  const gs = document.getElementById('gameStage');
  function frWalk() {
    if (L() !== 'fr') return;
    const it = document.createTreeWalker(gs, NodeFilter.SHOW_TEXT); let n;
    while ((n = it.nextNode())) { const k = n.nodeValue.trim(); if (FR[k] && FR[k] !== k) n.nodeValue = n.nodeValue.replace(k, FR[k]); }
  }
  new MutationObserver(frWalk).observe(gs, { childList: true, subtree: true, characterData: true });

  /* ---------- 4) تقدّم لوحة الشرف ---------- */
  function pctNow() {
    const nG = GAMES_META.length, gW = state.wonGames.filter((id) => GAMES_META.some((g) => g.id === id)).length;
    const total = 11 + nG + 6, done = state.readChapters.length + gW + Math.min(state.wonVocab.length, 6);
    return Math.min(100, Math.round(done / total * 100));
  }
  let shownPct = pctNow();
  const prevUP = updateProgressUI;
  updateProgressUI = function () {
    const r = prevUP.apply(this, arguments);
    const p = pctNow();
    if (p > shownPct) honorPop(shownPct, p);
    shownPct = p;
    return r;
  };
  function honorPop(a, b) {
    let h = document.getElementById('honorPop');
    if (!h) { h = document.createElement('div'); h.id = 'honorPop'; document.body.appendChild(h); }
    h.innerHTML = '<div class="hp-t">' + esc(tx(S.honor)) + '</div><div class="hp-n" dir="' + dir() + '">' + a + '% ' + (L() === 'ar' ? '⬅' : '➜') + ' <b>' + b + '%</b></div><div class="hp-bar" dir="' + dir() + '"><i style="width:' + a + '%"></i></div>';
    h.className = 'show';
    requestAnimationFrame(() => requestAnimationFrame(() => { const i = h.querySelector('i'); if (i) i.style.width = b + '%'; }));
    clearTimeout(h._t); h._t = setTimeout(() => (h.className = ''), 3800);
  }

  /* ---------- 5) تنبيه: اقلب الجهاز بالعرض ---------- */
  const rot = document.createElement('div'); rot.id = 'rotateHint';
  document.body.appendChild(rot);
  function drawRot() { rot.dir = dir(); rot.innerHTML = '<div class="rh-box"><div class="rh-phone">📱</div><div class="rh-t">' + esc(tx(S.rotate)) + '</div><button id="rhGo">' + esc(tx(S.rotateGo)) + '</button></div>'; $('#rhGo', rot).onclick = () => { try { sessionStorage.setItem('rhSkip', '1'); } catch (e) { /* ignore */ } rot.classList.add('skip'); }; }
  drawRot();
  try { if (sessionStorage.getItem('rhSkip')) rot.classList.add('skip'); } catch (e) { /* ignore */ }
  const prevApply = applyLanguage;
  applyLanguage = function () { const r = prevApply.apply(this, arguments); drawRot(); paint(); return r; };
  paint();
  applyLanguage(); // يحدّث أسماء التبويبات
})();

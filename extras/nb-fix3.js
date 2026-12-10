/* =====================================================================
   تعديلات المراجعة (ديسمبر 2026):
   - مفيش نطق عشوائي وقت تغيير اللغة
   - صوت موحّد لصح / خطأ في كل الألعاب والكلمات
   - لوحة الشرف: دوس على القصص / الألعاب / الكلمات تشوف تفاصيل اللي خلص واللي ناقص
   ===================================================================== */
(function () {
  'use strict';
  const L = () => state.lang;
  const U = (ar, en, fr, de) => ({ ar, en, fr, de });
  const tx = (o) => (o && (o[L()] || o.en)) || '';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- 6) صور الكروت (Magnific) بدل الأيقونات ---------- */
  window.NBPic = function (id) { return '<img class="nbpic" src="img/cards/w' + String(id).padStart(3, '0') + '.webp" alt="" draggable="false">'; };

  /* ---------- 1) تغيير اللغة مايطلّعش أي صوت ---------- */
  const prevApply = applyLanguage;
  applyLanguage = function () {
    window.__nbMuteUntil = Date.now() + 1200;
    try { speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    return prevApply.apply(this, arguments);
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-lang], .lang-btn')) window.__nbMuteUntil = Date.now() + 1200;
  }, true);

  /* ---------- 5) صوت موحّد لصح / خطأ ---------- */
  let lastS = 0;
  function tone(type) {
    try {
      const A = window.__ac || (window.__ac = new (window.AudioContext || window.webkitAudioContext)());
      if (A.state === 'suspended') A.resume();
      const t0 = A.currentTime;
      const notes = type === 'ok' ? [[784, 0], [988, 0.09], [1319, 0.18]] : [[330, 0], [247, 0.14]];
      notes.forEach(([f, d]) => {
        const o = A.createOscillator(), g = A.createGain();
        o.type = type === 'ok' ? 'sine' : 'triangle';
        o.frequency.setValueAtTime(f, t0 + d);
        if (type === 'bad') o.frequency.exponentialRampToValueAtTime(f * 0.8, t0 + d + 0.16);
        g.gain.setValueAtTime(0.0001, t0 + d);
        g.gain.exponentialRampToValueAtTime(type === 'ok' ? 0.16 : 0.2, t0 + d + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + (type === 'ok' ? 0.28 : 0.22));
        o.connect(g); g.connect(A.destination); o.start(t0 + d); o.stop(t0 + d + 0.3);
      });
    } catch (e) { /* ignore */ }
  }
  if (window.NBFb) {
    const hit = NBFb.hit;
    NBFb.hit = function (type) {
      if (type === 'ok' || type === 'bad') { const n = Date.now(); if (n - lastS > 150) { lastS = n; tone(type); } }
      return hit.apply(this, arguments);
    };
  }

  /* ---------- 8–10) هل تعلم؟ وسؤال وجواب: مستطيل لكل فقرة زي الكتاب ---------- */
  const DYKT = U('هَلْ تَعْلَمُ؟', 'Did you know?', 'Le savais-tu ?', 'Wusstest du schon ?');
  window.NBRenderQA = function (ch) {
    const all = window.NB_QA && window.NB_QA[ch.id]; const D = all && (all[L()] || all.en);
    if (!D) return false;
    const ban = document.getElementById('dykBanner'), acc = document.getElementById('qaAccordion');
    ban.className = 'dyk-wrap';
    ban.innerHTML = D.dyk.map((t) => '<div class="dyk-box"><span class="dyk-tag">' + esc(tx(DYKT)) + '</span><div class="dyk-t">' + esc(t) + '</div></div>').join('');
    acc.innerHTML = D.qa.map((b) => {
      const ps = (b.p || []).map(([sp, t]) => '<p>' + (sp ? '<span class="qa-sp">' + esc(sp) + '</span> ' : '') + esc(t) + '</p>').join('');
      const ul = b.b && b.b.length ? '<ul>' + b.b.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '';
      return '<div class="qa-card open nbqa"><button class="qa-q"><span>' + esc(b.q) + '</span><span>▾</span></button><div class="qa-a">' + ps + ul + '</div></div>';
    }).join('');
    acc.querySelectorAll('.qa-q').forEach((q) => q.addEventListener('click', () => q.parentNode.classList.toggle('open')));
    return true;
  };

  /* ---------- 4) لوحة الشرف: تفاصيل التقدّم ---------- */
  const T = {
    hint: U('👆 دوس على أي مربع تشوف إيه اللي خلّصته وإيه اللي ناقصك', '👆 Tap any box to see what you finished and what is left', '👆 Touche une case pour voir ce que tu as fini et ce qu’il reste', '👆 Tippe auf ein Feld, um zu sehen, was fertig ist und was noch fehlt'),
    stories: U('📖 القصص', '📖 Stories', '📖 Histoires', '📖 Geschichten'),
    games: U('🎮 الألعاب', '🎮 Games', '🎮 Jeux', '🎮 Spiele'),
    vocab: U('🔤 تحديات الكلمات', '🔤 Word challenges', '🔤 Défis de mots', '🔤 Wort-Challenges'),
    words: U('📚 الكلمات اللي اتعلمتها', '📚 Words you learned', '📚 Mots appris', '📚 Gelernte Wörter'),
    done: U('خلصت', 'Done', 'Fini', 'Fertig'),
    left: U('لسه', 'Not yet', 'Pas encore', 'Noch nicht'),
    go: U('ابدأ', 'Start', 'Commencer', 'Los'),
    close: U('إغلاق', 'Close', 'Fermer', 'Schließen'),
    leftWords: U('كلمات لسه ماتعلمتهاش — دوس على كلمة عشان تروح للقاموس', 'Words still to learn — tap a word to open the dictionary', 'Mots à apprendre — touche un mot pour ouvrir le dictionnaire', 'Wörter, die noch fehlen — tippe auf ein Wort, um das Wörterbuch zu öffnen'),
    allWords: U('🎉 اتعلمت كل الكلمات!', '🎉 You learned every word!', '🎉 Tu as appris tous les mots !', '🎉 Du hast alle Wörter gelernt!'),
    chapter: U('الفصل', 'Chapter', 'Chapitre', 'Kapitel')
  };
  const VG = [['balloons', 'balloons'], ['bilingual', 'bilingual'], ['builder', 'builder'], ['w_pick', 'pick'], ['w_listen', 'listen'], ['w_spell', 'spell']];
  const chTitle = (c) => { const d = c[L()] || c.en || c.ar || {}; return d.title || ''; };
  const tabName = (id) => { const b = document.querySelector('[data-vgame="' + id + '"]'); return b ? b.textContent.trim() : id; };

  function row(done, label, act) {
    return '<button class="hd-row ' + (done ? 'ok' : '') + '" ' + act + '><span class="hd-st">' + (done ? '✔' : '○') + '</span><span class="hd-lb">' + esc(label) + '</span><span class="hd-tag">' + esc(done ? tx(T.done) : tx(T.go) + (L() === 'ar' ? ' ←' : ' →')) + '</span></button>';
  }
  function open(kind) {
    let m = document.getElementById('hdModal');
    if (!m) { m = document.createElement('div'); m.id = 'hdModal'; document.body.appendChild(m); m.addEventListener('click', onClick); }
    let title = '', body = '', n = 0, tot = 0;
    if (kind === 'stories') {
      const chs = BOOK_DATA.chapters; tot = chs.length;
      body = chs.map((c) => { const d = state.readChapters.includes(c.id); if (d) n++; return row(d, tx(T.chapter) + ' ' + c.id + ': ' + chTitle(c), 'data-ch="' + c.id + '"'); }).join('');
      title = tx(T.stories);
    } else if (kind === 'games') {
      tot = GAMES_META.length;
      body = GAMES_META.map((g) => { const d = state.wonGames.includes(g.id); if (d) n++; return row(d, (g.icon || '') + ' ' + (g[L()] || g.en || g.ar), 'data-gm="' + g.id + '"'); }).join('');
      title = tx(T.games);
    } else if (kind === 'vocab') {
      tot = VG.length;
      body = VG.map(([won, tab]) => { const d = state.wonVocab.includes(won); if (d) n++; return row(d, tabName(tab), 'data-vg="' + tab + '"'); }).join('');
      title = tx(T.vocab);
    } else {
      const lr = state.learned || {}; tot = VOCAB.length; n = Object.keys(lr).length;
      const rest = VOCAB.filter((w) => !lr[w.id]);
      body = rest.length ? '<p class="hd-sub">' + esc(tx(T.leftWords)) + '</p><div class="hd-words">' + rest.map((w) => '<button class="hd-w" data-word="' + w.id + '"><span>' + w.e + '</span>' + esc(w[L()] || w.en) + '</button>').join('') + '</div>'
        : '<p class="hd-all">' + esc(tx(T.allWords)) + '</p>';
      title = tx(T.words);
    }
    const pct = tot ? Math.round(n / tot * 100) : 0;
    m.innerHTML = '<div class="hd-card" dir="' + (L() === 'ar' ? 'rtl' : 'ltr') + '"><div class="hd-head"><h3>' + esc(title) + '</h3><b>' + n + ' / ' + tot + '</b><button class="hd-x" data-close aria-label="' + esc(tx(T.close)) + '">✕</button></div>' +
      '<div class="hd-bar"><i style="width:' + pct + '%"></i></div><div class="hd-list">' + body + '</div></div>';
    m.classList.add('show');
  }
  function close() { const m = document.getElementById('hdModal'); if (m) m.classList.remove('show'); }
  function onClick(e) {
    if (e.target.id === 'hdModal' || e.target.closest('[data-close]')) return close();
    const ch = e.target.closest('[data-ch]'), gm = e.target.closest('[data-gm]'), vg = e.target.closest('[data-vg]'), wd = e.target.closest('[data-word]');
    if (ch) { close(); switchView('stories'); openChapter(+ch.dataset.ch); }
    else if (gm) { close(); state.activeGame = gm.dataset.gm; saveState(); switchView('games'); try { renderGamesHub(); } catch (x) { /* ignore */ } renderActiveGame(); setTimeout(() => { const s = document.getElementById('gameStage'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120); }
    else if (vg || wd) { close(); switchView('vocab'); const b = document.querySelector('[data-vgame="' + (vg ? vg.dataset.vg : 'dict') + '"]'); if (b) b.click(); }
  }
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  const MAP = { statStories: 'stories', statGames: 'games', statVocab: 'vocab', statWords: 'words' };
  function wire() {
    Object.keys(MAP).forEach((id) => {
      const n = document.getElementById(id); const box = n && n.closest('.stat-box');
      if (box && !box.dataset.hd) { box.dataset.hd = MAP[id]; box.classList.add('hd-click'); box.setAttribute('role', 'button'); box.tabIndex = 0;
        box.addEventListener('click', () => open(MAP[id])); box.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(MAP[id]); }); }
    });
    const sb = document.querySelector('.stat-boxes');
    if (sb) { let h = document.getElementById('hdHint'); if (!h) { h = document.createElement('p'); h.id = 'hdHint'; sb.after(h); } h.textContent = tx(T.hint); }
  }
  const prevUP = updateProgressUI;
  updateProgressUI = function () { const r = prevUP.apply(this, arguments); wire(); return r; };
  wire();
})();

/* ===== core: الحالة، اللغات، الحفظ، التنقل ===== */
(function () {
  'use strict';
  const LANGS = ['ar', 'en', 'fr', 'de'];
  const LI = { ar: 0, en: 1, fr: 2, de: 3 };
  const UI = {
    appName: ['سر جزيرة أبطال الحواديت', 'The Secret of the Island of Storybook Heroes', 'Le Secret de l’île des Héros des contes', 'Das Geheimnis der Insel der Märchenhelden'],
    appShort: ['سر جزيرة', 'The Secret of the Island of', 'Le Secret de l’île des', 'Das Geheimnis der Insel der'],
    appShort2: ['أبطال الحواديت', 'Storybook Heroes', 'Héros des contes', 'Märchenhelden'],
    author: ['تأليف: أحمد عبد النعيم', 'By Ahmed Abdel Naeem', 'De Ahmed Abdel Naeem', 'Von Ahmed Abdel Naeem'],
    pub: ['بيت اللغات الدولية', 'International Languages Home', 'International Languages Home', 'International Languages Home'],
    tapBook: ['اضغط على الكتاب السحري ✨', 'Tap the magic book ✨', 'Touche le livre magique ✨', 'Tippe auf das Zauberbuch ✨'],
    welcome: ['أهلًا! أنا يونس', 'Hi! I’m Younes', 'Salut ! Je suis Younès', 'Hallo! Ich bin Younes'],
    welcomeP: ['تعالَ معي إلى جزيرة أبطال الحواديت نبحث عن سرّ السعادة!', 'Come with me to the Island of Storybook Heroes to find the secret of happiness!', 'Viens avec moi sur l’île des Héros des contes chercher le secret du bonheur !', 'Komm mit mir auf die Insel der Märchenhelden und finde das Geheimnis des Glücks!'],
    stories: ['القصص', 'Stories', 'Histoires', 'Geschichten'],
    games: ['الألعاب', 'Games', 'Jeux', 'Spiele'],
    words: ['الكلمات', 'Words', 'Mots', 'Wörter'],
    honor: ['الإنجازات', 'Achievements', 'Réussites', 'Erfolge'],
    storiesS: ['15 حكاية مسموعة', '15 narrated tales', '15 contes racontés', '15 erzählte Geschichten'],
    gamesS: ['14 لعبة من القصة', '14 games from the story', '14 jeux de l’histoire', '14 Spiele zur Geschichte'],
    wordsS: ['كلمات بأربع لغات', 'Words in 4 languages', 'Des mots en 4 langues', 'Wörter in 4 Sprachen'],
    honorS: ['نجومك ولوحة الشرف', 'Your stars & honor board', 'Tes étoiles', 'Deine Sterne'],
    chapter: ['الفصل', 'Chapter', 'Chapitre', 'Kapitel'],
    read: ['تمّت ✓', 'Done ✓', 'Lu ✓', 'Gelesen ✓'],
    right: ['✔ صح!', '✔ Correct!', '✔ Bravo !', '✔ Richtig!'],
    wrong: ['✖ خطأ، حاول تاني', '✖ Try again', '✖ Essaie encore', '✖ Versuch es nochmal'],
    playAgain: ['العب من جديد', 'Play again', 'Rejouer', 'Nochmal spielen'],
    backGames: ['عودة لقائمة الألعاب', 'Back to games', 'Retour aux jeux', 'Zurück zu den Spielen'],
    great: ['ممتاز!', 'Excellent!', 'Excellent !', 'Super!'],
    good: ['أحسنت!', 'Well done!', 'Bien joué !', 'Gut gemacht!'],
    tryMore: ['محاولة جميلة!', 'Nice try!', 'Joli essai !', 'Guter Versuch!'],
    score: ['صح', 'correct', 'bonnes', 'richtig'],
    of: ['من', 'of', 'sur', 'von'],
    noAudio: ['الصوت بهذه اللغة سيُضاف قريبًا — يمكنك القراءة الآن 📖', 'Audio in this language is coming soon — you can read now 📖', 'L’audio dans cette langue arrive bientôt — tu peux lire 📖', 'Der Ton in dieser Sprache kommt bald – du kannst schon lesen 📖'],
    nextCh: ['الفصل التالي ⬅', 'Next chapter ➜', 'Chapitre suivant ➜', 'Nächstes Kapitel ➜'],
    rotate: ['أدِر الجهاز أفقيًا لتجربة أفضل', 'Turn your device sideways for the best experience', 'Tourne ton appareil à l’horizontale', 'Dreh dein Gerät ins Querformat'],
    rotGo: ['تابِع', 'Continue', 'Continuer', 'Weiter'],
    progUp: ['🏆 تقدّمك في الإنجازات', '🏆 Achievements progress', '🏆 Tes progrès', '🏆 Dein Fortschritt'],
    soon: ['قريبًا', 'soon', 'bientôt', 'bald'],
    sfxOn: ['المؤثرات: تشغيل', 'Effects on', 'Effets activés', 'Effekte an'],
    sfxOff: ['المؤثرات: إيقاف', 'Effects off', 'Effets coupés', 'Effekte aus'],
  };
  const store = {
    k: 'island_save_v1',
    get() { try { return JSON.parse(localStorage.getItem(this.k) || '{}'); } catch (e) { return {}; } },
    set(o) { try { localStorage.setItem(this.k, JSON.stringify(o)); } catch (e) { /* storage unavailable */ } },
  };
  const SV = Object.assign({ lang: 'ar', read: {}, games: {}, learned: {}, colored: {}, sfx: true, intro: 0 }, store.get());
  if (!LANGS.includes(SV.lang)) SV.lang = 'ar';
  delete SV.games.diff; // لعبة اتشالت: نجومها القديمة ما تتحسبش في الإنجازات

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const img = (id) => 'img/ch/' + id + (id === 'c04_01' ? '_' + (SV.lang || 'ar') : '') + '.webp';

  const App = {
    LANGS, LI, UI, SV, $, $$, esc, shuffle, pick, fmt, img,
    get lang() { return SV.lang; },
    get li() { return LI[SV.lang]; },
    t(k) { const v = UI[k]; return v ? v[LI[SV.lang]] : k; },
    tr(arr) { return Array.isArray(arr) ? arr[LI[SV.lang]] : arr; },
    save() { store.set(SV); },
    hasAudio(L, c) { const ch = window.STORY.langs[L][c - 1]; return !!(ch && ch.d && ch.t); },
    langHasAudio(L) { return window.STORY.langs[L].some((ch) => ch.d && ch.t); },
    routes: {}, stack: [], cur: null, cleanup: null,
    route(name, fn) { this.routes[name] = fn; },
    go(name, arg, push = true) {
      if (this.cleanup) { try { this.cleanup(); } catch (e) { console.error(e); } this.cleanup = null; }
      if (push && this.cur) this.stack.push(this.cur);
      this.cur = { name, arg };
      const view = $('#view'); view.innerHTML = '';
      document.getElementById('app').classList.toggle('paperbg', !['intro', 'home'].includes(name));
      $('#topbar').classList.toggle('hide', name === 'intro');
      $('#btnBack').classList.toggle('hide', name === 'home' || name === 'intro');
      $('#btnHome').classList.toggle('hide', name === 'home' || name === 'intro');
      this.title('');
      this.guide('');
      const r = this.routes[name](view, arg);
      if (typeof r === 'function') this.cleanup = r;
    },
    back() {
      const prev = this.stack.pop();
      if (prev) this.go(prev.name, prev.arg, false); else this.go('home', null, false);
    },
    refresh() { if (this.cur) this.go(this.cur.name, this.cur.arg, false); },
    title(s) { $('#tbTitle').textContent = s || ''; },
    guide(text, ms) {
      const g = $('#guide'); const b = g.querySelector('.bubble');
      clearTimeout(this._gt);
      if (!text) { g.classList.add('hide'); return; }
      b.textContent = text; g.classList.remove('hide');
      this._gt = setTimeout(() => g.classList.add('hide'), ms || 5200);
    },
    toast(text, kind = 'info', ms = 1100) {
      const t = $('#toast'); t.className = kind; t.textContent = text;
      requestAnimationFrame(() => t.classList.add('show'));
      clearTimeout(this._tt); this._tt = setTimeout(() => t.classList.remove('show'), ms);
    },
    confetti(n = 70) {
      const L = $('#fxlayer'); const cols = ['#f5b335', '#ff6b5b', '#1fb5a3', '#7b5cff', '#3aa8ff', '#ff6fae'];
      for (let i = 0; i < n; i++) {
        const d = document.createElement('i'); d.className = 'confetti';
        d.style.left = Math.random() * 100 + 'vw'; d.style.background = cols[i % cols.length];
        d.style.animationDuration = 1.8 + Math.random() * 1.6 + 's'; d.style.animationDelay = Math.random() * .4 + 's';
        L.appendChild(d); setTimeout(() => d.remove(), 4000);
      }
    },
    setLang(L) {
      if (!LANGS.includes(L) || L === SV.lang) return;
      SV.lang = L; this.save(); this.applyLang();
      if (this.onLang) this.onLang(L); else this.refresh();
    },
    applyLang() {
      const L = SV.lang; document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
      document.title = this.t('appName');
      $('#rotMsg').textContent = this.t('rotate'); $('#rotGo').textContent = this.t('rotGo');
      this.renderLangbar();
    },
    renderLangbar() {
      const names = { ar: 'ع', en: 'EN', fr: 'FR', de: 'DE' };
      $('#langbar').innerHTML = LANGS.map((L) => `<button class="lang ${L === SV.lang ? 'on' : ''}" data-l="${L}">${names[L]}${this.langHasAudio(L) ? '' : '<span class="soon">🔇</span>'}</button>`).join('');
    },
    /* ===== التقدّم ===== */
    progress() {
      const nCh = 15, nG = window.GAMES_LIST ? window.GAMES_LIST.length : 14, nW = window.WORDS.length;
      const read = Object.keys(SV.read).filter((k) => SV.read[k]).length;
      const gStars = Object.values(SV.games).reduce((a, g) => a + (g.stars || 0), 0);
      const gPlayed = Object.values(SV.games).filter((g) => g.stars > 0).length;
      const learned = Object.keys(SV.learned).filter((k) => SV.learned[k]).length;
      const pS = read / nCh, pG = Math.min(1, gStars / (nG * 3)), pW = learned / nW;
      return { read, nCh, gStars, gPlayed, nG, learned, nW, pS, pG, pW, total: Math.round(((pS + pG + pW) / 3) * 100) };
    },
    bump(fn) {
      const before = this.progress().total; fn(); this.save(); const after = this.progress().total;
      if (after > before) setTimeout(() => this.toast(`${this.t('progUp')}  ${before}% ← ${after}%`.replace('←', SV.lang === 'ar' ? '←' : '→').replace(`${before}% → ${after}%`, `${before}% → ${after}%`), 'info', 2200), 900);
    },
  };
  // اتجاه السهم: في العربي التقدّم من اليمين لليسار
  App.bump = function (fn) {
    const before = this.progress().total; fn(); this.save(); const after = this.progress().total;
    if (after > before) {
      const arrow = SV.lang === 'ar' ? '⬅' : '➜';
      const txt = SV.lang === 'ar' ? `${this.t('progUp')}: ${before}% ${arrow} ${after}%` : `${this.t('progUp')}: ${before}% ${arrow} ${after}%`;
      setTimeout(() => this.toast(txt, 'info', 2400), 900);
    }
  };
  window.App = App;
})();

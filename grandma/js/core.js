/* ===== core: الحالة، اللغات، الحفظ، التنقل ===== */
(function () {
  'use strict';
  const LANGS = ['ar', 'en', 'fr', 'de'];
  const LI = { ar: 0, en: 1, fr: 2, de: 3 };
  const UI = {
    appName: ['أجمل حكايات جدتي', 'Grandma’s Most Beautiful Tales', 'Les plus beaux contes de Grand-mère', 'Omas schönste Geschichten'],
    appShort: ['أجمل حكايات', 'Grandma’s Most', 'Les plus beaux contes', 'Omas schönste'],
    appShort2: ['جدتي', 'Beautiful Tales', 'de Grand-mère', 'Geschichten'],
    author: ['تأليف: هند فتحي سليم', 'By Hend Fathy Selim', 'De Hend Fathy Selim', 'Von Hend Fathy Selim'],
    pub: ['بيت اللغات الدولية', 'International Languages Home', 'International Languages Home', 'International Languages Home'],
    tapBook: ['اسحب طرف الخيط 🧶', 'Pull the yarn 🧶', 'Tire le fil 🧶', 'Zieh am Faden 🧶'],
    welcome: ['أهلًا! أنا آية', 'Hi! I’m Aya', 'Salut ! Je suis Aya', 'Hallo! Ich bin Aya'],
    welcomeP: ['تعالَ نطلع لجدتي ونسمع أجمل حكاياتها!', 'Come upstairs with me to hear Grandma’s most beautiful tales!', 'Monte avec moi écouter les plus beaux contes de Grand-mère !', 'Komm mit mir zu Oma und hör ihre schönsten Geschichten!'],
    stories: ['القصص', 'Stories', 'Histoires', 'Geschichten'],
    games: ['الألعاب', 'Games', 'Jeux', 'Spiele'],
    words: ['الكلمات', 'Words', 'Mots', 'Wörter'],
    honor: ['الإنجازات', 'Achievements', 'Réussites', 'Erfolge'],
    storiesS: ['20 حكاية مسموعة', '20 narrated tales', '20 contes racontés', '20 erzählte Geschichten'],
    gamesS: ['14 لعبة من القصة', '14 games from the story', '14 jeux de l’histoire', '14 Spiele zur Geschichte'],
    wordsS: ['كلمات بأربع لغات', 'Words in 4 languages', 'Des mots en 4 langues', 'Wörter in 4 Sprachen'],
    honorS: ['نجومك ولوحة الشرف', 'Your stars & honor board', 'Tes étoiles', 'Deine Sterne'],
    chapter: ['الحكاية', 'Tale', 'Conte', 'Geschichte'],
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
    nextCh: ['الحكاية التالية ⬅', 'Next tale ➜', 'Conte suivant ➜', 'Nächste Geschichte ➜'],
    rotate: ['أدِر الجهاز أفقيًا لتجربة أفضل', 'Turn your device sideways for the best experience', 'Tourne ton appareil à l’horizontale', 'Dreh dein Gerät ins Querformat'],
    rotGo: ['تابِع', 'Continue', 'Continuer', 'Weiter'],
    progUp: ['🏆 تقدّمك في الإنجازات', '🏆 Achievements progress', '🏆 Tes progrès', '🏆 Dein Fortschritt'],
    soon: ['قريبًا', 'soon', 'bientôt', 'bald'],
    sfxOn: ['المؤثرات: تشغيل', 'Effects on', 'Effets activés', 'Effekte an'],
    sfxOff: ['المؤثرات: إيقاف', 'Effects off', 'Effets coupés', 'Effekte aus'],
  };
  const store = {
    k: 'grandma_save_v1',
    get() { try { return JSON.parse(localStorage.getItem(this.k) || '{}'); } catch (e) { return {}; } },
    set(o) { try { localStorage.setItem(this.k, JSON.stringify(o)); } catch (e) { /* storage unavailable */ } },
  };
  const SV = Object.assign({ lang: 'ar', read: {}, games: {}, learned: {}, colored: {}, sfx: true, intro: 0 }, store.get());
  if (!LANGS.includes(SV.lang)) SV.lang = 'ar';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const VER = 24;
  const DUP = {"c08_24":"c08_22","c08_26":"c08_23","c08_50":"c08_15","c08_66":"c08_11","c08_67":"c08_09","c08_69":"c08_03","c10_08":"c10_01","c10_13":"c10_11","c10_22":"c10_20","c10_49":"c10_45","c10_65":"c10_09","c10_66":"c10_19","c10_67":"c10_28","c10_68":"c10_32","c10_70":"c10_10","c10_71":"c10_64","c11_23":"c11_20","c11_29":"c11_26","c11_33":"c11_28","c11_40":"c11_37","c11_43":"c11_36","c11_61":"c11_50","c11_62":"c11_58","c11_65":"c11_09","c12_21":"c12_17","c12_25":"c12_14","c12_26":"c12_02","c12_27":"c12_05","c12_45":"c12_38","c12_70":"c12_06","c12_72":"c12_16","c12_74":"c12_36","c13_16":"c13_13","c13_25":"c13_09","c13_32":"c13_15","c13_41":"c13_37","c13_51":"c13_48","c13_62":"c13_59","c13_66":"c13_01","c13_77":"c13_75","c13_84":"c13_37","c14_08":"c14_05","c14_20":"c14_01","c14_23":"c14_01","c14_28":"c14_26","c14_45":"c14_41","c14_82":"c14_76","c14_87":"c14_49","c14_88":"c14_85","c14_89":"c14_84","c14_91":"c14_86","c15_13":"c15_01","c15_17":"c15_15","c15_24":"c15_22","c15_37":"c15_11","c15_39":"c15_32","c15_41":"c15_38","c15_94":"c15_79","c15_95":"c15_101","c15_97":"c15_09","c15_98":"c15_100","c15_99":"c15_96","c16_10":"c16_05","c16_11":"c16_08","c16_12":"c16_01","c16_17":"c16_13","c16_26":"c16_22","c16_65":"c16_28","c16_73":"c16_70","c16_77":"c16_05","c17_40":"c17_38","c17_72":"c17_45","c17_73":"c17_48","c17_74":"c17_56","c17_75":"c17_59","c17_76":"c17_61","c17_79":"c17_70","c17_80":"c17_31","c17_81":"c17_71","c18_36":"c18_27","c18_59":"c18_56","c18_76":"c18_72","c18_79":"c18_75","c18_81":"c18_50","c18_90":"c18_61","c18_92":"c18_54","c18_93":"c18_01","c19_09":"c19_02","c19_13":"c19_08","c19_26":"c19_21","c19_36":"c19_01","c19_45":"c19_40","c19_58":"c19_53","c19_64":"c19_03","c20_25":"c20_01","c20_39":"c20_19","c20_59":"c20_55","c20_80":"c20_14","c20_82":"c20_76","c20_86":"c20_83"};
  const img = (id) => 'img/ch/' + (DUP[id] || id) + '.webp?v=' + VER;

  const App = {
    LANGS, LI, UI, SV, $, $$, esc, shuffle, pick, fmt, img, VER,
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
      if (push && this.cur) this.stack.push(this.cur.name === 'intro' ? { name: 'home', arg: null } : this.cur);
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
      b.textContent = text; g.classList.toggle('noimg', !!this.cur && ['stories', 'reader', 'intro', 'home', 'words'].includes(this.cur.name)); g.classList.remove('hide');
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
      const nCh = window.STORY.langs.ar.length, nG = window.GAMES_LIST ? window.GAMES_LIST.length : 14, nW = window.WORDS.length;
      const read = Object.keys(SV.read).filter((k) => SV.read[k]).length;
      const gStars = Object.values(SV.games).reduce((a, g) => a + (g.stars || 0), 0);
      const gPlayed = Object.values(SV.games).filter((g) => g.stars > 0).length;
      const learned = Object.keys(SV.learned).filter((k) => SV.learned[k]).length;
      const pS = read / nCh, pG = nG ? Math.min(1, gStars / (nG * 3)) : 0, pW = learned / nW;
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

/* =====================================================================
   شاشة البداية الجديدة: كل حاجة في شاشة واحدة (الغلاف + الأبطال، العنوان،
   زرارين، 4 مربعات للتقدّم، وسطر التأليف)
   ===================================================================== */
(function () {
  'use strict';
  const view = document.getElementById('view-home'); if (!view) return;
  const L = () => state.lang;
  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const U = (ar, en, fr, de) => ({ ar, en, fr, de });
  const tx = (o) => o[L()] || o.en;
  const T = {
    chip: U('✨ 11 قصة مسموعة • 16 لعبة • 104 كلمة • 4 لغات', '✨ 11 audio stories • 16 games • 104 words • 4 languages', '✨ 11 histoires audio • 16 jeux • 104 mots • 4 langues', '✨ 11 Hörgeschichten • 16 Spiele • 104 Wörter • 4 Sprachen'),
    sub: U('انطلق مع فادي وأصحابه لاكتشاف أسرار الزلازل والبراكين والأعاصير… واجمع النجوم!', 'Join Fady and his friends to discover the secrets of earthquakes, volcanoes and tornadoes… and collect stars!', 'Pars avec Fady et ses amis découvrir les secrets des séismes, des volcans et des tornades… et gagne des étoiles !', 'Entdecke mit Fady und seinen Freunden die Geheimnisse von Erdbeben, Vulkanen und Tornados … und sammle Sterne!'),
    b1: U('ابدأ الرحلة', 'Start the journey', 'Commencer le voyage', 'Reise starten'),
    b2: U('العب واتعلم', 'Play & learn', 'Joue et apprends', 'Spielen & lernen'),
    st: U('القصص', 'Stories', 'Histoires', 'Geschichten'),
    gm: U('الألعاب', 'Games', 'Jeux', 'Spiele'),
    wd: U('الكلمات', 'Words', 'Mots', 'Wörter'),
    hn: U('لوحة الشرف', 'Honor board', 'Tableau d’honneur', 'Ehrentafel'),
    title: U('رحلة إلى مدن الظواهر الطبيعية', 'A Journey to the Cities of Natural Phenomena', 'Voyage vers les villes des phénomènes naturels', 'Eine Reise in die Städte der Naturphänomene')
  };
  const box = document.createElement('div'); box.className = 'h2-home';
  view.insertBefore(box, view.firstChild);
  view.classList.add('h2-on');

  const val = (id) => { const e = document.getElementById(id); return e ? e.textContent : ''; };
  function render() {
    const I = I18N[L()] || {};
    box.dir = L() === 'ar' ? 'rtl' : 'ltr';
    box.innerHTML =
      '<div class="h2-art"><div class="h2-cw"><div class="h2-cover"></div><div class="h2-kids">' +
      ['shatha', 'fady', 'jasem', 'mimi'].map((k) => '<img src="img/kids/' + k + '.webp" alt="">').join('') + '</div></div></div>' +
      '<div class="h2-info">' +
      '<span class="h2-chip">' + esc(tx(T.chip)) + '</span>' +
      '<h1 class="h2-title">' + esc(I.heroTitle || tx(T.title)) + '</h1>' +
      '<p class="h2-sub">' + esc(tx(T.sub)) + '</p>' +
      '<div class="h2-btns"><button class="h2-b1" data-go="stories">📖 ' + esc(tx(T.b1)) + '</button><button class="h2-b2" data-go="games">🎮 ' + esc(tx(T.b2)) + '</button></div>' +
      '<div class="h2-tiles">' +
      [['stories', '📖', '#dbeafe', T.st, 'homeStoriesStat'], ['games', '🎮', '#ede9fe', T.gm, 'homeGamesStat'], ['vocab', '🔤', '#fef3c7', T.wd, 'homeVocabStat'], ['honor', '🏆', '#dcfce7', T.hn, 'homeHonorStat']]
        .map((t) => '<button class="h2-tile" data-go="' + t[0] + '"><span class="h2-ic" style="background:' + t[2] + '">' + t[1] + '</span><span><b>' + esc(tx(t[3])) + '</b><i data-stat="' + t[4] + '">' + esc(val(t[4])) + '</i></span></button>').join('') +
      '</div>' +
      '<div class="h2-cred"><img src="assets/ilh_logo.png" alt="">' + esc([I.metaAuthor, I.metaPub].filter(Boolean).join(' • ')) + '</div>' +
      '</div>';
  }
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) switchView(b.dataset.go); });
  function stats() { box.querySelectorAll('[data-stat]').forEach((i) => { i.textContent = val(i.dataset.stat); }); }
  function fit() {
    // ارتفاع الشاشة بالظبط ناقص اللي فوق منها، عشان الصفحة كلها تبان من غير ما تنزل
    if (!view.classList.contains('active')) return;
    const top = box.getBoundingClientRect().top + scrollY;
    box.style.height = Math.max(300, Math.min(760, innerHeight - top - 12)) + 'px';
  }
  const prevSwitch = switchView;
  switchView = function () { const r = prevSwitch.apply(this, arguments); setTimeout(fit, 30); return r; };

  const prevApply = applyLanguage;
  applyLanguage = function () { const r = prevApply.apply(this, arguments); render(); fit(); return r; };
  const prevUP = updateProgressUI;
  updateProgressUI = function () { const r = prevUP.apply(this, arguments); stats(); return r; };
  addEventListener('resize', fit);
  render(); fit(); stats();
})();

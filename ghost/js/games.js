/* ===== الألعاب: القائمة + الإطار العام + الألعاب 1–7 ===== */
(function () {
  'use strict';
  const A = window.App;
  const T = (a) => A.tr(a);

  A.route('games', (view) => {
    A.title(A.t('games'));
    view.innerHTML = `<div class="screen"><div class="ggrid">${window.GAMES_LIST.filter((g) => !g.hidden).map((g) => {
      const s = (A.SV.games[g.id] || {}).stars || 0;
      return `<button class="gcard" data-g="${g.id}"><div class="im" style="background-image:url(${A.img(g.img)})"><span>${g.ic}</span></div>
      <div class="tx"><b>${A.esc(T(g.t))}</b><small>${A.esc(T(g.d))}</small><div class="stars">${'★'.repeat(s)}<i>${'★'.repeat(3 - s)}</i></div></div></button>`;
    }).join('')}</div></div>`;
    A.$$('.gcard', view).forEach((b) => b.addEventListener('click', () => { SFX.click(); A.go('game', b.dataset.g); }));
    A.guide(A.lang === 'ar' ? 'كل لعبة جاية من قصة قريتها… اختار واحدة!' : A.lang === 'en' ? 'Every game comes from one of the stories — pick one!' : A.lang === 'fr' ? 'Chaque jeu vient d’une histoire !' : 'Jedes Spiel stammt aus einer Geschichte im Buch!');
  });

  /* ---------- الإطار العام لأي لعبة ---------- */
  A.GAMES = {};
  A.route('game', (view, id) => {
    const meta = window.GAMES_LIST.find((g) => g.id === id);
    A.title(T(meta.t));
    const def = A.GAMES[id];
    const rounds = def.rounds || 8;
    view.innerHTML = `<div class="game"><div class="ghead"><span class="gt">${meta.ic} ${A.esc(T(meta.t))}</span>
      ${def.noScore ? '' : `<span class="pill ok" id="gok">✔ 0</span><span class="pill bad" id="gbad">✖ 0</span><span class="dots">${'<i></i>'.repeat(rounds)}</span>`}</div>
      <div class="gbody"></div></div>`;
    const body = A.$('.gbody', view), dots = A.$$('.dots i', view);
    let r = 0, okN = 0, badN = 0, roundBad = false, done = false, cleanup = null;
    const st = { okN: 0, badN: 0 };
    const api = {
      body, view,
      ok(msg) { SFX.ok(); A.toast(msg || A.t('right'), 'ok', 900); okN++; A.$('#gok', view) && (A.$('#gok', view).textContent = '✔ ' + okN); },
      bad(msg) { SFX.bad(); A.toast(msg || A.t('wrong'), 'bad', 1000); badN++; roundBad = true; A.$('#gbad', view) && (A.$('#gbad', view).textContent = '✖ ' + badN); },
      next(delay = 900) {
        if (dots[r]) dots[r].className = roundBad ? 'bad' : 'ok';
        r++; roundBad = false;
        setTimeout(() => { if (done) return; if (r >= rounds) finish(); else start(); }, delay);
      },
      finish: () => finish(),
      get round() { return r; },
    };
    let perfect = 0;
    function start() {
      if (typeof cleanup === 'function') cleanup();
      body.innerHTML = ''; if (dots[r]) dots[r].className = 'c';
      cleanup = def.round(r, api);
    }
    function finish(customStars) {
      if (done) return; done = true;
      const good = def.scoreFn ? def.scoreFn() : (dots.filter((d) => d.className === 'ok').length / rounds);
      const stars = customStars || (good >= .9 ? 3 : good >= .7 ? 2 : 1);
      const prev = (A.SV.games[id] || {}).stars || 0;
      if (stars > prev) A.bump(() => { A.SV.games[id] = { stars }; }); else { A.SV.games[id] = A.SV.games[id] || { stars: prev }; A.save(); }
      SFX.win(); if (stars === 3) A.confetti(80);
      const msg = stars === 3 ? A.t('great') : stars === 2 ? A.t('good') : A.t('tryMore');
      const okc = dots.filter((d) => d.className === 'ok').length;
      const end = document.createElement('div'); end.className = 'endp';
      end.innerHTML = `<div class="box"><h3>${A.esc(msg)}</h3><div class="big stars">${'★'.repeat(stars)}<i>${'★'.repeat(3 - stars)}</i></div>
        ${def.noScore ? '' : `<p>${okc} ${A.esc(A.t('of'))} ${rounds} ${A.esc(A.t('score'))}</p>`}
        ${def.endExtra ? def.endExtra() : ''}
        <div class="row"><button class="btn teal" id="again">↻ ${A.esc(A.t('playAgain'))}</button><button class="btn alt" id="toList">${A.esc(A.t('backGames'))}</button></div></div>`;
      A.$('.game', view).appendChild(end);
      A.$('#again', end).addEventListener('click', () => A.go('game', id, false));
      A.$('#toList', end).addEventListener('click', () => A.back());
    }
    if (def.init) def.init(api);
    start();
    return () => { done = true; if (typeof cleanup === 'function') cleanup(); if (def.dispose) def.dispose(); SFX.stopSpeak(); };
  });

  /* أداة: اختيارات نصية */
  function textOpts(api, opts, correctIdx, onRight) {
    const order = A.shuffle(opts.map((o, i) => i));
    const wrap = document.createElement('div'); wrap.className = 'opts';
    wrap.innerHTML = order.map((i) => `<button class="opt" data-i="${i}">${A.esc(opts[i])}</button>`).join('');
    let locked = false;
    A.$$('.opt', wrap).forEach((b) => b.addEventListener('click', () => {
      if (locked) return;
      if (+b.dataset.i === correctIdx) { locked = true; b.classList.add('right'); api.ok(); A.$$('.opt', wrap).forEach((x) => x.setAttribute('disabled', '')); onRight && onRight(); api.next(1000); } else { b.classList.add('wrong'); b.setAttribute('disabled', ''); api.bad(); }
    }));
    return wrap;
  }
  A.textOpts = textOpts;
  const q = (html) => { const d = document.createElement('div'); d.className = 'qbox'; d.innerHTML = html; return d; };
  A.qbox = q;
  /* إطار صورة 16:9 كامل من غير قص: بيتظبط على المساحة المتاحة */
  A.frame169 = (holder, frame) => {
    const fit = () => { if (!holder.isConnected) { ro.disconnect(); return; } const r = holder.getBoundingClientRect(); const w = Math.max(60, Math.min(r.width, r.height * 16 / 9)); frame.style.width = w + 'px'; frame.style.height = (w * 9 / 16) + 'px'; };
    const ro = new ResizeObserver(fit); ro.observe(holder); requestAnimationFrame(fit);
  };
  /* عمود الأسئلة: يتوسّط لو فيه مكان، ويسكرول من غير ما يتقص من فوق */
  A.sideCol = 'flex:1;min-width:0;min-height:0;align-self:stretch;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:safe center;overflow-y:auto;padding:4px 2px';

})();

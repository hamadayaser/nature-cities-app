/* ===== الألعاب: القائمة + الإطار العام + الألعاب 1–7 ===== */
(function () {
  'use strict';
  const A = window.App;
  const T = (a) => A.tr(a);
  const hero = (id) => window.HEROES.find((h) => h.id === id);
  const hname = (id) => T(hero(id).n);

  window.GAMES_LIST = [
    { id: 'whose', ic: '🔎', img: 'c02_13', t: ['حاجة مين دي؟', 'Whose is it?', 'C’est à qui ?', 'Wem gehört das?'], d: ['وصّل كل حاجة ببطلها', 'Match each object to its hero', 'Relie chaque objet à son héros', 'Ordne jeden Gegenstand seinem Helden zu'] },
    { id: 'map', ic: '🗺️', img: 'c01_21', t: ['خريطة الجزيرة', 'Island map', 'La carte de l’île', 'Die Inselkarte'], d: ['رتّب زيارات يونس للأبطال', 'Put Younes’s visits in order', 'Remets les visites de Younès dans l’ordre', 'Bring Younes’ Besuche in die richtige Reihenfolge'] },
    { id: 'quotes', ic: '💬', img: 'c05_16', t: ['مين اللي قال؟', 'Who said it?', 'Qui l’a dit ?', 'Wer hat das gesagt?'], d: ['جملة من القصة… قالها مين؟', 'A line from the story — who said it?', 'Une phrase du conte… qui l’a dite ?', 'Ein Satz aus der Geschichte – wer sagte ihn?'] },
    { id: 'sesame', ic: '🪨', img: 'c04_02', t: ['افتح يا سمسم', 'Open Sesame', 'Sésame, ouvre-toi', 'Sesam, öffne dich'], d: ['كل إجابة صح تزق الصخرة', 'Each right answer pushes the rock', 'Chaque bonne réponse pousse le rocher', 'Jede richtige Antwort schiebt den Felsen'] },
    { id: 'sinbad', ic: '⛵', img: 'c03_11', t: ['رحلات السندباد', 'Sinbad’s voyage', 'Le voyage de Sinbad', 'Sindbads Reise'], d: ['رتّب أحداث المغامرة', 'Order the adventure', 'Remets l’aventure dans l’ordre', 'Ordne das Abenteuer'] },
    { id: 'nose', ic: '🤥', img: 'c08_16', t: ['مناخير بينوكيو', 'Pinocchio’s nose', 'Le nez de Pinocchio', 'Pinocchios Nase'], d: ['صح ولا غلط؟ الغلط يطوّل الأنف!', 'True or false? Wrong answers grow the nose!', 'Vrai ou faux ? Une erreur allonge le nez !', 'Wahr oder falsch? Fehler lassen die Nase wachsen!'] },
    { id: 'feast', ic: '🍽️', img: 'c07_07', t: ['سفرة أشعب', 'Ash’ab’s feast', 'Le festin d’Ach’ab', 'Asch’abs Festmahl'], d: ['احفظ الأطباق قبل ما أشعب ياكلها', 'Remember the dishes before Ash’ab eats them', 'Retiens les plats avant qu’Ach’ab les mange', 'Merk dir die Gerichte, bevor Asch’ab sie isst'] },
    { id: 'diff', ic: '🐺', img: 'c09_16', t: ['جدة ولا ذئب؟', 'Grandma or wolf?', 'Mamie ou loup ?', 'Oma oder Wolf?'], d: ['اكتشف الفروق بين الصورتين', 'Spot the differences', 'Trouve les différences', 'Finde die Unterschiede'] },
    { id: 'arrow', ic: '🏹', img: 'c11_14', t: ['سهم روبن هود', 'Robin Hood’s arrow', 'La flèche de Robin', 'Robin Hoods Pfeil'], d: ['نشّن على الإجابة الصح', 'Aim at the right answer', 'Vise la bonne réponse', 'Ziele auf die richtige Antwort'] },
    { id: 'giant', ic: '🧍', img: 'c12_20', t: ['عملاق ولا قزم؟', 'Giant or tiny?', 'Géant ou minuscule ?', 'Riese oder Zwerg?'], d: ['حصلت فين؟ جزيرة الأقزام ولا العمالقة؟', 'Which island did it happen on?', 'Sur quelle île est-ce arrivé ?', 'Auf welcher Insel geschah das?'] },
    { id: 'alice', ic: '🍄', img: 'c13_08', t: ['كبرت ولا صغرت؟', 'Bigger or smaller?', 'Grandir ou rapetisser ?', 'Größer oder kleiner?'], d: ['ساعد أليس تختار مقاسها', 'Help Alice pick her size', 'Aide Alice à choisir sa taille', 'Hilf Alice, die richtige Größe zu wählen'] },
    { id: 'planets', ic: '🪐', img: 'c14_15', t: ['كواكب الأمير الصغير', 'The Little Prince’s planets', 'Les planètes du Petit Prince', 'Die Planeten des kleinen Prinzen'], d: ['مين ساكن الكوكب ده؟', 'Who lives on this planet?', 'Qui habite cette planète ?', 'Wer wohnt auf diesem Planeten?'] },
    { id: 'room40', ic: '🗝️', img: 'c15_09', t: ['الغرفة الأربعين', 'The fortieth room', 'La quarantième pièce', 'Das vierzigste Zimmer'], d: ['كل مفتاح سؤال… وفي الآخر سر السعادة', 'Each key is a question… and then the secret of happiness', 'Chaque clé est une question… puis le secret du bonheur', 'Jeder Schlüssel ist eine Frage … dann das Geheimnis des Glücks'] },
    { id: 'paint', ic: '🎨', img: 'c01_05', t: ['رسام الجزيرة', 'Island artist', 'L’artiste de l’île', 'Inselkünstler'], d: ['لوّن أبطال الحواديت زي يونس', 'Color the heroes like Younes', 'Colorie les héros comme Younès', 'Male die Helden aus wie Younes'] },
  ];

  // ألعاب الجزيرة القديمة متخبّية لحد ما ألعاب حكايات جدتي تتعمل
  window.GAMES_LIST.forEach((g) => { g.hidden = true; });
  A.route('games', (view) => {
    A.title(A.t('games'));
    if (!window.GAMES_LIST.some((g) => !g.hidden)) {
      view.innerHTML = `<div class="screen" style="display:flex;align-items:center;justify-content:center;gap:24px;flex-wrap:wrap;text-align:center"><img src="img/ui/lango_jump.png" alt="" style="height:min(40vh,260px)"><div><h2 style="font-family:var(--fh);font-weight:400;font-size:clamp(24px,5vh,40px)">${A.esc(A.tr(['الألعاب جاية قريب! 🎮', 'Games are coming soon! 🎮', 'Les jeux arrivent bientôt ! 🎮', 'Die Spiele kommen bald! 🎮']))}</h2><p style="font-weight:700">${A.esc(A.tr(['لانجو بيجهّز ألعاب من حكايات جدتي', 'Lango is preparing games from Grandma’s tales', 'Lango prépare des jeux des contes de Grand-mère', 'Lango bereitet Spiele aus Omas Geschichten vor']))}</p></div></div>`;
      return;
    }
    view.innerHTML = `<div class="screen"><div class="ggrid">${window.GAMES_LIST.filter((g) => !g.hidden).map((g) => {
      const s = (A.SV.games[g.id] || {}).stars || 0;
      return `<button class="gcard" data-g="${g.id}"><div class="im" style="background-image:url(${A.img(g.img)})"><span>${g.ic}</span></div>
      <div class="tx"><b>${A.esc(T(g.t))}</b><small>${A.esc(T(g.d))}</small><div class="stars">${'★'.repeat(s)}<i>${'★'.repeat(3 - s)}</i></div></div></button>`;
    }).join('')}</div></div>`;
    A.$$('.gcard', view).forEach((b) => b.addEventListener('click', () => { SFX.click(); A.go('game', b.dataset.g); }));
    A.guide(A.lang === 'ar' ? 'كل لعبة جاية من حكاية في الكتاب… اختار واحدة!' : A.lang === 'en' ? 'Every game comes from a tale in the book — pick one!' : A.lang === 'fr' ? 'Chaque jeu vient d’un conte du livre !' : 'Jedes Spiel stammt aus einer Geschichte im Buch!');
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

  /* أداة: بطاقات أبطال للاختيار */
  function heroChoices(api, correctId, n, onPick) {
    const others = A.pick(window.HEROES.filter((h) => h.id !== correctId), n - 1).map((h) => h.id);
    const ids = A.shuffle([correctId, ...others]);
    const wrap = document.createElement('div'); wrap.className = 'himg'; wrap.style.setProperty('--n', n);
    wrap.innerHTML = ids.map((id) => `<button class="hcard" data-h="${id}"><div class="im" style="background-image:url(${A.img(hero(id).img)})"></div><b>${A.esc(hname(id))}</b></button>`).join('');
    let locked = false;
    A.$$('.hcard', wrap).forEach((b) => b.addEventListener('click', () => {
      if (locked) return;
      if (b.dataset.h === correctId) { locked = true; b.classList.add('right'); api.ok(); A.$$('.hcard', wrap).forEach((x) => x !== b && x.classList.add('done')); onPick && onPick(true); api.next(1100); } else { b.classList.add('wrong'); setTimeout(() => b.classList.add('done'), 400); api.bad(); }
    }));
    return wrap;
  }
  /* أداة: اختيارات نصية */
  const bags = {};
  function textOpts(api, opts, correctIdx, onRight) {
    // مكان الإجابة الصح بيلف على كل الأماكن بالتساوي (كيس أماكن بيتخلط) بدل ما يتكرر في آخر اختيار
    const n = opts.length; bags[n] = bags[n] && bags[n].length ? bags[n] : A.shuffle([...Array(n).keys()].concat([...Array(n).keys()]));
    const order = A.shuffle(opts.map((o, i) => i).filter((i) => i !== correctIdx)); order.splice(bags[n].pop(), 0, correctIdx);
    const wrap = document.createElement('div'); wrap.className = 'opts';
    wrap.innerHTML = order.map((i) => `<button class="opt" data-i="${i}">${A.esc(opts[i])}</button>`).join('');
    let locked = false;
    A.$$('.opt', wrap).forEach((b) => b.addEventListener('click', () => {
      if (locked) return;
      if (+b.dataset.i === correctIdx) { locked = true; b.classList.add('right'); api.ok(); A.$$('.opt', wrap).forEach((x) => x.setAttribute('disabled', '')); onRight && onRight(); api.next(1000); } else { b.classList.add('wrong'); b.setAttribute('disabled', ''); api.bad(); }
    }));
    return wrap;
  }
  A.heroChoices = heroChoices; A.textOpts = textOpts;
  const q = (html) => { const d = document.createElement('div'); d.className = 'qbox'; d.innerHTML = html; return d; };
  A.qbox = q;
  /* إطار صورة 16:9 كامل من غير قص: بيتظبط على المساحة المتاحة */
  A.frame169 = (holder, frame) => {
    const fit = () => { if (!holder.isConnected) { ro.disconnect(); return; } const r = holder.getBoundingClientRect(); const w = Math.max(60, Math.min(r.width, r.height * 16 / 9)); frame.style.width = w + 'px'; frame.style.height = (w * 9 / 16) + 'px'; };
    const ro = new ResizeObserver(fit); ro.observe(holder); requestAnimationFrame(fit);
  };
  /* عمود الأسئلة: يتوسّط لو فيه مكان، ويسكرول من غير ما يتقص من فوق */
  A.sideCol = 'flex:1;min-width:0;min-height:0;align-self:stretch;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:safe center;overflow-y:auto;padding:4px 2px';

  /* 1) حاجة مين دي؟ */
  let whoseSet;
  A.GAMES.whose = {
    rounds: 10, init() { whoseSet = A.pick(window.G_WHOSE, 10); },
    round(r, api) {
      const [hid, emo, txt] = whoseSet[r];
      api.body.append(q(`<div style="font-size:clamp(44px,10vh,74px);line-height:1.1">${emo}</div>${A.esc(T(txt))}`));
      api.body.append(heroChoices(api, hid, 3));
    },
  };

  /* 2) خريطة الجزيرة: رتّب الزيارات */
  A.GAMES.map = {
    rounds: 6,
    round(r, api) {
      const set = A.pick(window.HEROES, 4).sort((a, b) => a.ch - b.ch);
      const shown = A.shuffle(set);
      api.body.append(q(A.esc(A.lang === 'ar' ? 'مين زاره يونس الأول؟ اضغط بالترتيب 1 ← 4' : A.lang === 'en' ? 'Who did Younes visit first? Tap in order 1 → 4' : A.lang === 'fr' ? 'Qui Younès a-t-il visité en premier ? Touche dans l’ordre 1 → 4' : 'Wen besuchte Younes zuerst? Tippe der Reihe nach 1 → 4')));
      const wrap = document.createElement('div'); wrap.className = 'himg'; wrap.style.setProperty('--n', 4);
      wrap.innerHTML = shown.map((h) => `<button class="hcard" data-h="${h.id}" style="position:relative"><div class="im" style="background-image:url(${A.img(h.img)})"></div><b>${A.esc(T(h.n))}</b><span class="nb" style="position:absolute;top:6px;inset-inline-start:6px;width:36px;height:36px;border-radius:50%;background:var(--gold);font-weight:800;font-size:20px;display:none;place-items:center"></span></button>`).join('');
      let k = 0;
      A.$$('.hcard', wrap).forEach((b) => b.addEventListener('click', () => {
        if (b.classList.contains('right')) return;
        if (b.dataset.h === set[k].id) {
          k++; b.classList.add('right'); const nb = A.$('.nb', b); nb.textContent = k; nb.style.display = 'grid'; SFX.pop();
          if (k === 4) { api.ok(); api.next(1200); }
        } else { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 450); api.bad(); }
      }));
      api.body.append(wrap);
    },
  };

  /* 3) مين اللي قال؟ */
  let qSet;
  A.GAMES.quotes = {
    rounds: 10, init() { qSet = A.pick(window.STORY.quotes[A.lang], 10); },
    round(r, api) {
      const [hid, text] = qSet[r];
      api.body.append(q(`<span style="font-size:1.6em;color:var(--gold)">❝</span> ${A.esc(text)} <span style="font-size:1.6em;color:var(--gold)">❞</span>`));
      api.body.append(heroChoices(api, hid, 3));
    },
  };

  /* 4) افتح يا سمسم */
  let sesSet, pushed = 0;
  A.GAMES.sesame = {
    rounds: 7, init() { sesSet = A.shuffle(window.G_ALIBABA); pushed = 0; },
    round(r, api) {
      const it = sesSet[r]; const opts = it.o.map(T);
      const box = document.createElement('div');
      box.style.cssText = 'display:flex;gap:16px;align-items:stretch;width:100%;max-width:1150px;flex:1;min-height:0';
      box.innerHTML = `<div class="fhold" style="flex:1.15;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center"><div class="frm" style="position:relative;border-radius:22px;overflow:hidden;box-shadow:var(--sh);background:url(${A.img('c04_12')}) center/cover">
        <div class="rock" style="position:absolute;inset:0;background:url(${A.img('c04_01')}) center/cover;transition:transform 1s cubic-bezier(.3,1.3,.5,1),clip-path 1s;transform:translateX(${pushed * (A.lang === 'ar' ? -11 : 11)}%)"></div></div></div>
        <div style="${A.sideCol}"></div>`;
      A.frame169(box.firstElementChild, A.$('.frm', box));
      const right = box.lastElementChild;
      right.append(q(A.esc(T(it.q))));
      right.append(textOpts(api, opts, 0, () => { pushed++; A.$('.rock', box).style.transform = `translateX(${pushed * (A.lang === 'ar' ? -14 : 14)}%)`; SFX.fx('cave'); }));
      api.body.append(box);
    },
    endExtra() { return `<div style="width:min(360px,60vw);aspect-ratio:16/9;border-radius:16px;background:url(${A.img('c04_12')}) center/cover;box-shadow:0 0 0 4px var(--gold)"></div>`; },
  };

  /* 5) رحلات السندباد — رتّب الصور */
  const SIN = [7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 19, 20];
  A.GAMES.sinbad = {
    rounds: 5,
    round(r, api) {
      const set = A.pick(SIN, 4).sort((a, b) => a - b); const shown = A.shuffle(set);
      api.body.append(q(A.esc(A.lang === 'ar' ? 'رتّب مغامرة السندباد: اضغط على الصور من الأول للآخر' : A.lang === 'en' ? 'Order Sinbad’s adventure: tap the pictures from first to last' : A.lang === 'fr' ? 'Remets l’aventure de Sinbad dans l’ordre' : 'Ordne Sindbads Abenteuer: tippe die Bilder der Reihe nach an')));
      const wrap = document.createElement('div'); wrap.className = 'himg'; wrap.style.setProperty('--n', 4);
      wrap.innerHTML = shown.map((n) => `<button class="hcard" data-n="${n}" style="position:relative"><div class="im" style="background-image:url(${A.img('c03_' + String(n).padStart(2, '0'))});aspect-ratio:16/11"></div><span class="nb" style="position:absolute;top:6px;inset-inline-start:6px;width:40px;height:40px;border-radius:50%;background:var(--gold);font-weight:800;font-size:22px;display:none;place-items:center"></span></button>`).join('');
      let k = 0;
      A.$$('.hcard', wrap).forEach((b) => b.addEventListener('click', () => {
        if (b.classList.contains('right')) return;
        if (+b.dataset.n === set[k]) { k++; b.classList.add('right'); const nb = A.$('.nb', b); nb.textContent = k; nb.style.display = 'grid'; SFX.pop(); if (k === 4) { api.ok(); api.next(1300); } } else { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 450); api.bad(); }
      }));
      api.body.append(wrap);
    },
  };

  /* 6) مناخير بينوكيو */
  let tfSet, noseLen = 0;
  const noseSVG = () => `<svg viewBox="0 0 420 220" style="height:min(30vh,200px);width:auto;overflow:visible">
    <circle cx="90" cy="110" r="70" fill="#f2c28b" stroke="#8a5a2b" stroke-width="5"/>
    <path d="M30 80 Q90 0 150 80 Z" fill="#d8332f" stroke="#8a2020" stroke-width="5"/><circle cx="90" cy="22" r="10" fill="#ffd34d"/>
    <circle cx="70" cy="100" r="9" fill="#2b2350"/><circle cx="110" cy="100" r="9" fill="#2b2350"/><circle cx="73" cy="97" r="3" fill="#fff"/><circle cx="113" cy="97" r="3" fill="#fff"/>
    <path d="M65 140 Q90 158 115 140" stroke="#8a3a2b" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect id="nose" x="135" y="112" width="${30 + noseLen * 26}" height="16" rx="8" fill="#e0a868" stroke="#8a5a2b" stroke-width="4" style="transition:width .5s cubic-bezier(.3,1.6,.5,1)"/>
    ${noseLen >= 3 ? `<path d="M${165 + noseLen * 26 - 40} 112 q10 -24 24 -10" stroke="#4a9b3a" stroke-width="4" fill="none"/><ellipse cx="${165 + noseLen * 26 - 16}" cy="98" rx="10" ry="6" fill="#62c14d"/>` : ''}</svg>`;
  A.GAMES.nose = {
    rounds: 10, init() { tfSet = A.pick(window.G_TRUEFALSE, 10); noseLen = 0; },
    round(r, api) {
      const [truth, txt] = tfSet[r];
      const holder = document.createElement('div'); holder.innerHTML = noseSVG();
      api.body.append(holder); api.body.append(q(A.esc(T(txt))));
      const row = document.createElement('div'); row.className = 'opts';
      const yes = A.lang === 'ar' ? 'صح ✔' : A.lang === 'en' ? 'True ✔' : A.lang === 'fr' ? 'Vrai ✔' : 'Wahr ✔';
      const no = A.lang === 'ar' ? 'غلط ✖' : A.lang === 'en' ? 'False ✖' : A.lang === 'fr' ? 'Faux ✖' : 'Falsch ✖';
      row.innerHTML = `<button class="opt" data-v="1">${yes}</button><button class="opt" data-v="0">${no}</button>`;
      let locked = false;
      A.$$('.opt', row).forEach((b) => b.addEventListener('click', () => {
        if (locked) return; locked = true;
        const right = (b.dataset.v === '1') === truth;
        if (right) { b.classList.add('right'); api.ok(); } else { b.classList.add('wrong'); noseLen++; holder.innerHTML = noseSVG(); SFX.fx('boing'); api.bad(); A.$$('.opt', row).forEach((x) => x !== b && ((x.dataset.v === '1') === truth) && x.classList.add('right')); }
        api.next(1400);
      }));
      api.body.append(row);
    },
  };

  /* 7) سفرة أشعب — لعبة ذاكرة */
  let feastTimer;
  A.GAMES.feast = {
    rounds: 8,
    round(r, api) {
      const n = r < 3 ? 3 : r < 6 ? 4 : 5;
      const shown = A.pick(window.G_FOODS, n); const rest = window.G_FOODS.filter((f) => !shown.includes(f));
      const plate = (f, hid) => `<div style="width:clamp(80px,15vh,120px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#fff 55%,#e9dcc0 57%,#fff 60%);box-shadow:0 6px 0 #d9ccb2;display:grid;place-items:center;font-size:clamp(40px,8vh,62px)">${hid ? '❔' : f[0]}</div>`;
      const table = document.createElement('div');
      table.style.cssText = 'display:flex;gap:14px;flex-wrap:wrap;justify-content:center;padding:18px 26px;border-radius:26px;background:#b9773e;box-shadow:inset 0 0 0 8px #8e5527,var(--sh)';
      table.innerHTML = shown.map((f) => plate(f)).join('');
      const msg = q(A.esc(A.lang === 'ar' ? 'احفظ الأطباق اللي على السفرة… أشعب جاي! 👀' : A.lang === 'en' ? 'Remember the dishes… Ash’ab is coming! 👀' : A.lang === 'fr' ? 'Retiens les plats… Ach’ab arrive ! 👀' : 'Merk dir die Gerichte … Asch’ab kommt! 👀'));
      api.body.append(msg, table);
      feastTimer = setTimeout(() => {
        table.innerHTML = shown.map((f) => plate(f, true)).join(''); SFX.fx('boing');
        msg.innerHTML = A.esc(A.lang === 'ar' ? 'أشعب أكل كل حاجة! أنهي طبق كان على السفرة؟' : A.lang === 'en' ? 'Ash’ab ate everything! Which dish was on the table?' : A.lang === 'fr' ? 'Ach’ab a tout mangé ! Quel plat était sur la table ?' : 'Asch’ab hat alles gegessen! Welches Gericht stand auf dem Tisch?');
        const correct = A.pick(shown, 1)[0]; const wrong = A.pick(rest, 2);
        const opts = [correct, ...wrong].map((f) => `${f[0]}  ${T(f[1])}`);
        api.body.append(A.textOpts(api, opts, 0));
      }, 2600 + n * 500);
      return () => clearTimeout(feastTimer);
    },
  };
})();

/* ===== الكلمات: قاموس مصوّر + 5 أنشطة ===== */
(function () {
  'use strict';
  const A = window.App;
  const W = () => window.WORDS;
  const wl = (w, L) => w[3 + A.LI[L || A.lang]];
  const strip = (s, L) => {
    if (L === 'ar') return s.replace(/[ً-ْٰ]/g, '').replace(/^ال/, '').replace(/\s/g, '');
    return s.replace(/^(the |le |la |les |l’|der |die |das )/i, '').replace(/\s/g, '');
  };
  // العربي متسجّل بصوت حقيقي بنطق مضبوط؛ لو التسجيل مش موجود نرجع لصوت الجهاز
  let wAud = null;
  const sayW = (w, L) => {
    SFX.stopSpeak(); if (wAud) { wAud.pause(); wAud = null; }
    if (L !== 'ar') { SFX.speak(wl(w, L), L); return; }
    const a = new Audio(`audio/words/${w[0]}.m4a`); wAud = a; let fb = false;
    const back = () => { if (!fb && wAud === a) { fb = true; SFX.speak(wl(w, 'ar'), 'ar'); } };
    a.addEventListener('error', back); a.play().catch((e) => { if (e && e.name === 'NotSupportedError') back(); });
  };
  const say = (w) => sayW(w, A.lang);
  const learn = (w) => { if (!A.SV.learned[w[0]]) A.bump(() => { A.SV.learned[w[0]] = 1; }); };
  const L4 = (a, b, c, d) => A.tr([a, b, c, d]);
  let filter = 0; // 0 = الكل
  const pool = () => W().filter((w) => !filter || w[1] === filter);

  const ACTS = [
    { id: 'cards', ic: '📖', img: 'c00_10', t: ['الكلمة في الحكاية', 'Words in the tale', 'Le mot dans le conte', 'Wörter im Märchen'], d: ['كمّل الجملة واسمعها من الحكاية', 'Complete the sentence, then hear it', 'Complète la phrase et écoute-la', 'Ergänze den Satz und hör ihn dir an'] },
    { id: 'pic', ic: '🖼️', img: 'c03_35', t: ['الصورة والكلمة', 'Picture & word', 'Image et mot', 'Bild & Wort'], d: ['اختار الكلمة الصح للصورة', 'Pick the right word', 'Choisis le bon mot', 'Wähle das richtige Wort'] },
    { id: 'listen', ic: '👂', img: 'c00_12', t: ['اسمع واختار', 'Listen & pick', 'Écoute et choisis', 'Hör zu & wähle'], d: ['اسمع الكلمة واختار صورتها', 'Hear the word, pick its picture', 'Écoute et choisis l’image', 'Hör das Wort und wähle das Bild'] },
    { id: 'spell', ic: '🔤', img: 'c12_56', t: ['ركّب الكلمة', 'Build the word', 'Construis le mot', 'Bau das Wort'], d: ['رتّب الحروف', 'Put the letters in order', 'Remets les lettres', 'Ordne die Buchstaben'] },
    { id: 'four', ic: '🌍', img: 'c03_21', t: ['الكلمة بأربع لغات', 'One word, 4 languages', 'Un mot, 4 langues', 'Ein Wort, 4 Sprachen'], d: ['لاقي معنى الكلمة بلغة تانية', 'Find the word in another language', 'Trouve le mot dans une autre langue', 'Finde das Wort in einer anderen Sprache'] },
  ];

  A.route('words', (view) => {
    A.title(A.t('words'));
    const tabs = [0, ...Array.from({ length: window.STORY.langs.ar.length }, (_, i) => i + 1), 99];
    const tabName = (k) => k === 0 ? L4('الكل', 'All', 'Tout', 'Alle') : k === 99 ? L4('القيم 💛', 'Values 💛', 'Valeurs 💛', 'Werte 💛') : k === 1 ? L4('المقدمة', 'Intro', 'Intro', 'Intro') : String(k - 1);
    function draw() {
      const ws = pool();
      view.innerHTML = `<div class="screen"><div class="wact">${ACTS.map((a) => `<button class="gcard" data-a="${a.id}"><div class="im" style="background-image:url(${A.img(a.img)})"><span>${a.ic}</span></div><div class="tx"><b>${A.esc(A.tr(a.t))}</b><small>${A.esc(A.tr(a.d))}</small></div></button>`).join('')}</div>
        <div class="wtabs">${tabs.map((k) => `<button class="chip ${k === filter ? 'on' : ''}" data-f="${k}">${A.esc(tabName(k))}</button>`).join('')}</div>
        <div class="wgrid">${ws.map((w) => `<button class="wcard" data-w="${w[0]}"><div class="im" style="background-image:url(${A.img(w[2])})"></div><b lang="${A.lang}">${A.esc(wl(w))}</b><small>${A.LANGS.filter((L) => L !== A.lang).map((L) => `<span class="trs" role="button" data-l="${L}" lang="${L}">🔊 ${A.esc(wl(w, L))}</span>`).join(' ')}</small></button>`).join('')}</div></div>`;
      A.$$('.chip', view).forEach((b) => b.addEventListener('click', () => { filter = +b.dataset.f; SFX.click(); draw(); }));
      A.$$('.wcard', view).forEach((b) => b.addEventListener('click', (e) => { const w = W().find((x) => x[0] === b.dataset.w); const t = e.target.closest('.trs'); if (t) { e.stopPropagation(); sayW(w, t.dataset.l); t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 600); return; } say(w); }));
      A.$$('.gcard', view).forEach((b) => b.addEventListener('click', () => { SFX.click(); A.go('wact', b.dataset.a); }));
    }
    draw();
    A.guide(L4('اضغط على أي كلمة تسمعها، أو اختار نشاط من فوق 🔤', 'Tap a word to hear it, or pick an activity above 🔤', 'Touche un mot pour l’écouter ou choisis une activité 🔤', 'Tippe auf ein Wort oder wähle eine Aktivität 🔤'));
  });

  /* الأنشطة بتستخدم نفس إطار الألعاب */
  A.route('wact', (view, id) => {
    const a = ACTS.find((x) => x.id === id);
    // سجّل نشاط الكلمات كلعبة مؤقتة في نفس الإطار
    window.GAMES_LIST_W = window.GAMES_LIST_W || {};
    const meta = { id: 'w_' + id, ic: a.ic, img: a.img, t: a.t, d: a.d };
    if (!window.GAMES_LIST.find((g) => g.id === meta.id)) { meta.hidden = true; window.GAMES_LIST.push(meta); }
    return A.routes.game(view, meta.id);
  });
  // نخلي ألعاب الكلمات ما تتحسبش ضمن عدد الـ14 لعبة
  const realCount = () => window.GAMES_LIST.filter((g) => !g.hidden).length;
  const origProg = A.progress.bind(A);
  A.progress = function () {
    const p = origProg(); const nG = realCount();
    const gStars = Object.entries(A.SV.games).filter(([k]) => !k.startsWith('w_')).reduce((s, [, g]) => s + (g.stars || 0), 0);
    p.nG = nG; p.gStars = gStars; p.gPlayed = Object.entries(A.SV.games).filter(([k, g]) => !k.startsWith('w_') && g.stars > 0).length;
    p.pG = nG ? Math.min(1, gStars / (nG * 3)) : 0; p.total = Math.round(((p.pS + p.pG + p.pW) / 3) * 100); return p;
  };

  let set;
  // اختيارات غلط من أشياء مميزة لحكاية واحدة بس، عشان ما تظهرش في صورة حكاية تانية (لا عمامة ولا كتاب ولا شجر...)
  const DISTINCT = new Set(['cactus', 'captain', 'monkey', 'coconut', 'genie', 'whale', 'snake', 'egg', 'duck', 'flour', 'carriage', 'fairy', 'mango', 'puppet', 'circus', 'fox', 'swing', 'wolf', 'butterfly', 'mirror', 'necklace', 'rabbit', 'prison', 'telescope', 'giant', 'mouse', 'balloon', 'well', 'sheep', 'plane', 'pencil', 'seed']);
  const unrelated = (w, n) => A.pick(W().filter((x) => x[0] !== w[0] && Math.abs(x[1] - w[1]) > 0 && x[2] !== w[2] && DISTINCT.has(x[0])), n);
  const pickSet = (n) => { const p = pool(); return A.pick(p.length >= n ? p : W(), n); };
  const pic = (w, extra = '') => `<div style="height:min(46vh,330px);aspect-ratio:16/9;max-width:90vw;border-radius:22px;background:url(${A.img(w[2])}) center/cover;box-shadow:var(--sh);${extra}"></div>`;

  /* الكلمة في الحكاية: جملة حقيقية من القصة ناقصها كلمة — يكمّلها، وبعدين يسمعها بصوت الحكاية */
  let sAud = null; const lastW = [];
  const stopS = () => { if (sAud) { sAud.pause(); sAud.src = ''; sAud = null; } SFX.stopSpeak(); };
  const bare = (w) => (A.lang === 'ar' ? wl(w).replace(/^ال/, '').replace(/^(.)([\u064b-\u0652]*)/, (m, c, d) => c + d.replace('\u0651', '')) : wl(w).replace(/^(the |le |la |les |l’|der |die |das )/i, ''));
  A.GAMES.w_cards = {
    rounds: 8, dispose: stopS,
    init() {
      const S = window.WSENT[A.lang]; const has = (w) => S[w[0]]; const mine = pool().filter(has), all = W().filter(has);
      const fresh = (L) => A.shuffle(L.filter((w) => !lastW.includes(w[0]))).concat(A.shuffle(L.filter((w) => lastW.includes(w[0]))));
      set = [...new Set(fresh(mine).concat(fresh(all)))].slice(0, 8); lastW.push(...set.map((w) => w[0])); lastW.splice(0, Math.max(0, lastW.length - 32));
    },
    round(r, api) {
      stopS();
      const L = A.lang; let w = set[r]; if (!window.WSENT[L][w[0]]) w = W().find((x) => window.WSENT[L][x[0]] && !set.includes(x));
      const [c, si, st, en, op, def] = window.WSENT[L][w[0]]; const ch = window.STORY.langs[L][c], sen = ch.s[si];
      let k = 0; ch.a.forEach((a, i) => { if (a[0] <= si) k = i; }); const im = window.STORY.imgs[c + 1][k][0];
      const val = w[1] === 99; const wrong = A.pick(W().filter((x) => x !== w && (x[1] === 99) === val && (val || (x[1] !== w[1] && x[1] !== c + 1)) && !sen.includes(bare(x)) && (L !== 'ar' || /^ال/.test(wl(x)))), 2);
      const lab = (x) => (x === w && op) ? op : (L === 'ar' && def ? wl(x) : bare(x));
      const box = document.createElement('div'); box.className = 'ws';
      const line = (mid) => `${A.esc(sen.slice(0, st))}${mid}${A.esc(sen.slice(en))}`;
      box.innerHTML = `<div class="ws-im" style="background-image:url(${A.img(im)})"></div><div class="ws-in"><span class="ws-t">📖 ${A.esc(ch.title)}</span>
        <p class="ws-s" lang="${L}">${line('<i class="ws-b">؟</i>'.replace('؟', L === 'ar' ? '؟' : '?'))}</p><div class="ws-o"></div></div>`;
      api.body.append(box);
      const play = () => {
        stopS(); const a = ch.t && ch.t[si] !== undefined;
        if (!a) { SFX.speak(sen, L); return; }
        const end = ch.t[si + 1] || ch.d; const au = new Audio(`audio/${L}/${String(c).padStart(2, '0')}.m4a`); sAud = au;
        au.addEventListener('loadedmetadata', () => { au.currentTime = Math.max(0, ch.t[si] - .05); au.play().catch(() => {}); }, { once: true });
        // نقف في السكتة بعد الجملة بالظبط، قبل ما تبدأ الجملة اللي بعدها
        const stopAt = end - (ch.t[si + 1] ? .2 : 0); const iv = setInterval(() => { if (sAud !== au) { clearInterval(iv); return; } if (au.currentTime >= stopAt) { au.pause(); clearInterval(iv); } }, 30);
      };
      const o = A.$('.ws-o', box); let locked = false;
      o.innerHTML = A.shuffle([w, ...wrong]).map((x) => `<button class="ws-c" data-w="${x[0]}"><b lang="${L}">${A.esc(lab(x))}</b></button>`).join('');
      A.$$('.ws-c', o).forEach((b) => b.addEventListener('click', () => {
        if (locked) return;
        if (b.dataset.w !== w[0]) { b.classList.add('no'); b.disabled = true; api.bad(); return; }
        locked = true; learn(w); api.ok(); A.$('.ws-s', box).innerHTML = line(`<mark>${A.esc(sen.slice(st, en))}</mark>`);
        o.innerHTML = `<div class="ws-ok"><button class="btn alt" id="wsa">🔊 ${A.esc(L4('اسمعها تاني', 'Hear it again', 'Réécouter', 'Nochmal hören'))}</button><button class="btn teal" id="wsn">${A.esc(L4('اللي بعدها', 'Next', 'Suivant', 'Weiter'))} ➜</button></div>`;
        A.$('#wsa', o).addEventListener('click', play); let went = false;
        A.$('#wsn', o).addEventListener('click', () => { if (went) return; went = true; stopS(); api.next(150); });
        setTimeout(play, 650);
      }));
    },
  };
  A.GAMES.w_pic = {
    rounds: 8, init() { set = pickSet(8); },
    round(r, api) {
      const w = set[r]; const wrong = unrelated(w, 2);
      const div = document.createElement('div'); div.innerHTML = pic(w); api.body.append(div.firstChild);
      api.body.append(A.textOpts(api, [wl(w), wl(wrong[0]), wl(wrong[1])], 0, () => { learn(w); say(w); }));
    },
  };
  A.GAMES.w_listen = {
    rounds: 8, init() { set = pickSet(8); },
    round(r, api) {
      const w = set[r]; const wrong = A.pick(W().filter((x) => x !== w && x[2] !== w[2]), 2);
      const b = document.createElement('button'); b.className = 'btn grape'; b.style.fontSize = '24px'; b.textContent = '🔊 ' + L4('اسمع الكلمة', 'Hear the word', 'Écoute le mot', 'Hör das Wort');
      b.addEventListener('click', () => say(w)); api.body.append(b); setTimeout(() => say(w), 400);
      const ids = A.shuffle([w, ...wrong]);
      const wrap = document.createElement('div'); wrap.className = 'himg'; wrap.style.setProperty('--n', 3);
      wrap.innerHTML = ids.map((x) => `<button class="hcard" data-w="${x[0]}"><div class="im" style="background-image:url(${A.img(x[2])})"></div></button>`).join('');
      let locked = false;
      A.$$('.hcard', wrap).forEach((c) => c.addEventListener('click', () => {
        if (locked) return;
        if (c.dataset.w === w[0]) { locked = true; c.classList.add('right'); c.insertAdjacentHTML('beforeend', `<b>${A.esc(wl(w))}</b>`); learn(w); api.ok(); api.next(1100); } else { c.classList.add('wrong'); setTimeout(() => c.classList.add('done'), 300); api.bad(); }
      }));
      api.body.append(wrap);
    },
  };
  A.GAMES.w_spell = {
    rounds: 6, init() { const p = pool().filter((w) => { const s = strip(wl(w), A.lang); return s.length >= 3 && s.length <= 8; }); set = A.pick(p.length >= 6 ? p : W().filter((w) => strip(wl(w), A.lang).length <= 8), 6); },
    round(r, api) {
      const w = set[r]; const word = strip(wl(w), A.lang); const letters = Array.from(word);
      const div = document.createElement('div'); div.innerHTML = pic(w, 'height:min(34vh,260px)'); api.body.append(div.firstChild);
      const slots = document.createElement('div'); slots.className = 'slots'; slots.setAttribute('lang', A.lang); slots.innerHTML = letters.map(() => '<span class="slot"></span>').join('');
      const tiles = document.createElement('div'); tiles.className = 'letters'; tiles.setAttribute('lang', A.lang);
      let order = A.shuffle(letters.map((c, i) => i)); if (order.every((v, i) => v === i) && letters.length > 1) order = order.reverse();
      tiles.innerHTML = order.map((i) => `<button class="lt" data-i="${i}">${A.esc(letters[i])}</button>`).join('');
      let k = 0;
      A.$$('.lt', tiles).forEach((t) => t.addEventListener('click', () => {
        if (letters[+t.dataset.i] === letters[k]) { A.$$('.slot', slots)[k].textContent = letters[k]; t.classList.add('used'); k++; SFX.pop(); if (k === letters.length) { learn(w); say(w); api.ok(); api.next(1200); } }
        else { t.classList.add('wrong'); setTimeout(() => t.classList.remove('wrong'), 400); api.bad(); }
      }));
      api.body.append(slots, tiles);
    },
  };
  A.GAMES.w_four = {
    rounds: 8, init() { set = pickSet(8); },
    round(r, api) {
      const w = set[r]; const others = A.LANGS.filter((L) => L !== A.lang); const T2 = others[r % 3];
      const wrong = A.pick(W().filter((x) => x !== w), 2);
      const names = { ar: L4('العربية', 'Arabic', 'arabe', 'Arabisch'), en: L4('الإنجليزية', 'English', 'anglais', 'Englisch'), fr: L4('الفرنسية', 'French', 'français', 'Französisch'), de: L4('الألمانية', 'German', 'allemand', 'Deutsch') };
      const div = document.createElement('div'); div.innerHTML = pic(w, 'height:min(36vh,260px)'); api.body.append(div.firstChild);
      api.body.append(A.qbox(`«${A.esc(wl(w))}» ${A.esc(L4('بـ', 'in', 'en', 'auf'))} ${A.esc(names[T2])}؟`.replace('؟', A.lang === 'ar' ? '؟' : '?')));
      const o = A.textOpts(api, [wl(w, T2), wl(wrong[0], T2), wl(wrong[1], T2)], 0, () => { learn(w); sayW(w, T2); });
      o.setAttribute('lang', T2); o.style.direction = T2 === 'ar' ? 'rtl' : 'ltr'; api.body.append(o);
    },
  };
})();

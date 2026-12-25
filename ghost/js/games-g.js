/* ===== ألعاب الشبح الصغير (10 ألعاب) ===== */
(function () {
  'use strict';
  const A = window.App, G = window.GD;
  const T = (a) => A.tr(a), L4 = (ar, en, fr, de) => [ar, en, fr, de], say = (a) => A.esc(T(a));
  const IM = (n) => window.STORY.imgs[n], title = (n) => window.STORY.langs[A.lang][n - 1].title;

  window.GAMES_LIST = [
    { id: 'hide', ic: '🔦', img: 's1_33', t: L4('الشبح مستخبي فين؟', 'Where is the ghost?', 'Où est le fantôme ?', 'Wo ist der Geist?'), d: L4('حرّك الكشاف ولاقيه في الضلمة', 'Move the light and find him in the dark', 'Bouge la lampe et trouve-le', 'Beweg die Lampe und finde ihn') },
    { id: 'fix', ic: '🤝', img: 's2_37', t: L4('صلّح غلطة كريم', 'Fix Karim’s mistake', 'Répare l’erreur de Karim', 'Mach Karims Fehler gut'), d: L4('اختار التصرف الصح', 'Choose the right thing to do', 'Choisis la bonne action', 'Wähle das Richtige') },
    { id: 'drop', ic: '💧', img: 's3_39', t: L4('رحلة نقطة المية', 'A water drop’s journey', 'Le voyage d’une goutte', 'Die Reise eines Tropfens'), d: L4('من البحيرة للغيمة للمطر', 'From lake to cloud to rain', 'Du lac au nuage à la pluie', 'Vom See zur Wolke zum Regen') },
    { id: 'rainbow', ic: '🌈', img: 's3_42', t: L4('لوّن قوس قزح', 'Paint the rainbow', 'Peins l’arc-en-ciel', 'Male den Regenbogen'), d: L4('الألوان السبعة بالترتيب', 'Seven colors in order', 'Les sept couleurs dans l’ordre', 'Sieben Farben der Reihe nach') },
    { id: 'pack', ic: '🎒', img: 's4_35', t: L4('جهّز ضياء للمدرسة', 'Get Diaa ready for school', 'Prépare Diaa pour l’école', 'Mach Diaa bereit für die Schule'), d: L4('حط في الشنطة اللي هيحتاجه بس', 'Pack only what he needs', 'Mets seulement ce qu’il faut', 'Pack nur das Nötige ein') },
    { id: 'animal', ic: '🦒', img: 's5_33', t: L4('مين الحيوان ده؟', 'Which animal is it?', 'Quel est cet animal ?', 'Welches Tier ist das?'), d: L4('تلميح ورا تلميح لحد ما تعرفه', 'Clue after clue until you know', 'Indice après indice', 'Hinweis für Hinweis') },
    { id: 'whosaid', ic: '💬', img: 's4_64', t: L4('مين قالها؟', 'Who said it?', 'Qui l’a dit ?', 'Wer hat das gesagt?'), d: L4('اسمع الجملة واعرف صاحبها', 'Listen and find who said it', 'Écoute et trouve qui l’a dit', 'Hör zu und finde, wer es sagte') },
    { id: 'order', ic: '🔢', img: 's1_38', t: L4('رتّب القصة', 'Order the story', 'Remets l’histoire en ordre', 'Ordne die Geschichte'), d: L4('رتّب الصور زي ما حصلت', 'Put the pictures in order', 'Remets les images dans l’ordre', 'Bring die Bilder in die richtige Reihenfolge') },
    { id: 'detective', ic: '🔍', img: 's2_08', t: L4('محقق المشهد', 'Scene detective', 'Détective des images', 'Bild-Detektiv'), d: L4('التفصيلة دي من أنهي صورة؟', 'Which picture is this detail from?', 'De quelle image vient ce détail ?', 'Zu welchem Bild gehört dieses Detail?') },
    { id: 'big', ic: '🏆', img: 's5_65', t: L4('التحدي الكبير', 'The big challenge', 'Le grand défi', 'Die große Herausforderung'), d: L4('أسئلة من كل القصص', 'Questions from all the stories', 'Des questions sur toutes les histoires', 'Fragen zu allen Geschichten') },
  ];

  function scene(api, imgId) {
    const box = document.createElement('div'); box.className = 'gq';
    box.innerHTML = `<div class="fh" style="flex:1.15;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center"><div class="frm" style="position:relative;border-radius:22px;overflow:hidden;box-shadow:var(--sh);background:url(${A.img(imgId)}) center/cover"></div></div><div class="sc" style="${A.sideCol}"></div>`;
    api.body.append(box); A.frame169(A.$('.fh', box), A.$('.frm', box));
    return { side: A.$('.sc', box), frame: A.$('.frm', box) };
  }
  /* كيس سحب: ما يكررش حاجة قبل ما الباقي كله يطلع */
  const bags = {};
  const draw = (id, all, n) => { const out = []; while (out.length < n) { if (!bags[id] || !bags[id].length) bags[id] = A.shuffle(all).filter((x) => !out.includes(x)); out.push(bags[id].pop()); } return out; };

  /* 1) الشبح مستخبي فين؟ */
  const DARK = ['s1_33', 's3_05', 's2_09', 's4_46', 's4_37', 's5_38', 's3_18', 's1_01', 's3_04', 's4_36', 's5_54', 's4_27', 's1_32', 's2_13'].filter((x) => !['s1_33', 's2_09'].includes(x));
  let hSet;
  A.GAMES.hide = {
    rounds: 6, init() { hSet = draw('hide', DARK, 6); },
    round(r, api) {
      api.body.append(A.qbox(`🔦 ${say(L4('حرّك النور على الصورة، ولما تلاقي الشبح دوس عليه!', 'Move the light over the picture and tap the ghost when you find him!', 'Déplace la lumière et touche le fantôme quand tu le trouves !', 'Beweg das Licht und tippe den Geist an, wenn du ihn findest!'))}`));
      const h = document.createElement('div'); h.style.cssText = 'flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center';
      const pose = ['giggle', 'shy', 'think', 'front', 'happy', 'book'][r], sz = 15 - r * 1.3;
      const gx = 12 + Math.random() * 76, gy = 24 + Math.random() * 50;
      const v = 11 - r * .5;
      h.innerHTML = `<div class="hunt" style="background-image:url(${A.img(hSet[r])});--r1:${v}vmin;--r2:${v * 1.25}vmin;--r3:${v * 1.6}vmin"><img src="img/ui/ghost_${pose}.webp" alt="" style="left:${gx}%;top:${gy}%;width:${sz}%;opacity:${.92 - r * .05}"><div class="dk"></div></div>`;
      api.body.append(h); const f = A.$('.hunt', h); A.frame169(h, f);
      let over = false, wrong = 0;
      const at = (e) => { const b = f.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width * 100, y = (e.clientY - b.top) / b.height * 100; f.style.setProperty('--x', x + '%'); f.style.setProperty('--y', y + '%'); return [x, y]; };
      let down = null;
      f.addEventListener('pointermove', at);
      f.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; at(e); });
      f.addEventListener('pointerup', (e) => {
        if (over || !down) return; const mv = Math.hypot(e.clientX - down[0], e.clientY - down[1]); down = null; const [x, y] = at(e);
        const hit = Math.abs(x - gx) < sz * .62 && Math.abs(y - gy) < sz * 1.15;
        if (hit) { over = true; f.classList.add('got'); f.style.cursor = 'default'; api.ok(T(L4('بخ! لقيته!', 'Boo! You found him!', 'Bouh ! Trouvé !', 'Buh! Gefunden!'))); SFX.fx('sparkle'); api.next(1700); } else if (mv < 8) { wrong++; if (wrong % 3 === 0) api.bad(T(L4('مش هنا… دوّر كمان', 'Not here… keep looking', 'Pas ici… cherche encore', 'Nicht hier … such weiter'))); else SFX.click(); }
      });
      const hint = setTimeout(() => { if (!over) A.toast(T(gx < 50 ? L4('بص ناحية الشمال 👈', 'Look on the left 👈', 'Regarde à gauche 👈', 'Schau links 👈') : L4('بص ناحية اليمين 👉', 'Look on the right 👉', 'Regarde à droite 👉', 'Schau rechts 👉')), 'info', 2200); }, 14000);
      return () => clearTimeout(hint);
    },
  };

  /* 2) صلّح غلطة كريم */
  let fSet;
  A.GAMES.fix = {
    rounds: 8, init() { fSet = draw('fix', G.FIX, 8); },
    round(r, api) { const [img, st, opts] = fSet[r]; const sc = scene(api, img); sc.side.append(A.qbox(`<b>${say(st)}</b>`), A.textOpts(api, opts.map(T), 0)); },
  };

  /* 3) رحلة نقطة المية: أربع أسئلة «وبعدين؟» وبعدها ترتيب الرحلة كلها */
  A.GAMES.drop = {
    rounds: 5,
    round(r, api) {
      const D = G.DROP;
      if (r < 4) {
        const cur = D[r], nx = D[r + 1]; const sc = scene(api, cur[0]);
        sc.side.append(A.qbox(`💧 <b>${say(cur[1])}</b><br><span style="font-size:.92em">${say(L4('وبعدين إيه اللي بيحصل؟', 'What happens next?', 'Que se passe-t-il ensuite ?', 'Was passiert dann?'))}</span>`));
        const w = document.createElement('div'); w.style.cssText = 'display:flex;flex-direction:column;gap:10px;width:100%;max-width:440px';
        const o = A.shuffle([nx, ...A.pick(D.filter((x) => x !== nx && x !== cur), 2)]);
        w.innerHTML = o.map((x) => `<button class="hcard" data-k="${x[0]}" style="display:flex;align-items:center;gap:10px;text-align:start"><div class="im" style="width:34%;flex:none;aspect-ratio:16/10;background-image:url(${A.img(x[0])})"></div><b style="font-size:clamp(13px,2.5vh,18px);line-height:1.35">${say(x[1])}</b></button>`).join('');
        let lock = false;
        A.$$('.hcard', w).forEach((b) => b.addEventListener('click', () => { if (lock) return; if (b.dataset.k === nx[0]) { lock = true; b.classList.add('right'); api.ok(); api.next(1200); } else { b.classList.add('wrong'); setTimeout(() => b.classList.add('done'), 350); api.bad(); } }));
        sc.side.append(w); return;
      }
      orderPics(api, D.map((x) => x[0]), `💧 ${say(L4('رتّب الرحلة كلها من الأول للآخر', 'Put the whole journey in order', 'Remets tout le voyage dans l’ordre', 'Bring die ganze Reise in die richtige Reihenfolge'))}`, D.map((x) => T(x[1])));
    },
  };

  function orderPics(api, ids, q, caps) {
    api.body.append(A.qbox(q)); const n = ids.length;
    const grid = document.createElement('div'); grid.style.cssText = `display:grid;grid-template-columns:repeat(${n},minmax(0,1fr));gap:12px;width:100%;max-width:1180px`;
    let ord = A.shuffle(ids.map((_, i) => i)); if (ord.every((v, i) => v === i)) ord = ord.reverse();
    grid.innerHTML = ord.map((i) => `<button class="hcard" data-i="${i}" style="position:relative;padding:0;overflow:hidden"><div class="im" style="aspect-ratio:${n > 4 ? '4/3' : '16/10'};background:url(${A.img(ids[i])}) center/cover"></div>${caps ? `<b style="font-size:clamp(11px,2.2vh,16px);line-height:1.35">${A.esc(caps[i])}</b>` : ''}<span class="ono" style="position:absolute;top:6px;inset-inline-start:6px;width:36px;height:36px;border-radius:50%;background:var(--gold);color:var(--ink);font:800 20px Baloo;display:none;place-items:center"></span></button>`).join('');
    let next = 0, miss = 0;
    A.$$('.hcard', grid).forEach((b) => b.addEventListener('click', () => {
      if (b.classList.contains('right')) return;
      if (+b.dataset.i === next) { b.classList.add('right'); const s = A.$('.ono', b); s.textContent = next + 1; s.style.display = 'grid'; SFX.pop(); next++; if (next === n) { if (!miss) api.ok(); else SFX.ok(); api.next(1300); } } else { miss++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500); api.bad(); }
    }));
    api.body.append(grid);
  }

  /* 4) لوّن قوس قزح */
  A.GAMES.rainbow = {
    rounds: 5,
    round(r, api) {
      const C = G.COLORS, full = r === 0 || r === 4; const hole = full ? null : A.pick([0, 1, 2, 3, 4, 5, 6], r === 3 ? 2 : 1).sort((a, b) => a - b);
      const seq = full ? [0, 1, 2, 3, 4, 5, 6] : hole; let k = 0;
      api.body.append(A.qbox(say(full ? (r === 0 ? L4('ابدأ من فوق: أحمر، وبعدين اللون اللي بعده…', 'Start at the top: red, then the next color…', 'Commence en haut : rouge, puis la couleur suivante…', 'Fang oben an: Rot, dann die nächste Farbe …') : L4('دلوقتي لوحدك! القوس كله من فوق لتحت', 'Now on your own! The whole rainbow, top to bottom', 'Maintenant tout seul ! De haut en bas', 'Jetzt ganz allein! Von oben nach unten')) : L4('فيه لون ناقص في القوس… هو أنهي لون؟', 'A color is missing from the rainbow… which one?', 'Il manque une couleur… laquelle ?', 'Eine Farbe fehlt … welche?'))));
      const s = document.createElement('div'); s.style.cssText = 'flex:1 1 auto;min-height:120px;display:flex;justify-content:center;width:100%';
      s.innerHTML = `<svg viewBox="0 0 700 360" style="height:100%;max-width:100%">${C.map((c, i) => `<path class="arc" data-i="${i}" d="M${40 + i * 28} 340 A${310 - i * 28} ${300 - i * 28} 0 0 1 ${660 - i * 28} 340" fill="none" stroke="${seq.includes(i) ? '#e6dcc8' : c[0]}" stroke-width="27" ${seq.includes(i) ? 'stroke-dasharray="6 5"' : ''} style="transition:stroke .4s"/>`).join('')}
        <g fill="#fff" stroke="#c8d8ea" stroke-width="3"><path d="M6 350q-4-40 38-42 12-32 52-26 40-10 58 22 40 0 38 46z"/><path d="M508 350q-4-46 38-46 16-34 58-22 40-8 54 26 40 0 36 42z"/></g></svg>`;
      const pal = document.createElement('div'); pal.className = 'pal';
      const opts = full ? A.shuffle(seq) : A.shuffle(r === 3 ? A.shuffle([0, 1, 2, 3, 4, 5, 6].filter((x) => !hole.includes(x))).slice(0, 2).concat(hole) : A.shuffle([0, 1, 2, 3, 4, 5, 6].filter((x) => !hole.includes(x))).slice(0, 3).concat(hole));
      pal.innerHTML = opts.map((i) => `<button data-i="${i}"><i style="background:${C[i][0]}"></i>${say(C[i][1])}</button>`).join('');
      const mark = () => { A.$$('.arc', s).forEach((a) => a.classList.toggle('hintc', r !== 4 && +a.dataset.i === seq[k])); }; mark(); let miss = 0;
      A.$$('button', pal).forEach((b) => b.addEventListener('click', () => {
        const i = +b.dataset.i; if (k >= seq.length) return;
        if (i === seq[k]) { const a = A.$(`.arc[data-i="${i}"]`, s); a.setAttribute('stroke', C[i][0]); a.removeAttribute('stroke-dasharray'); b.classList.add('used'); k++; SFX.pop(); mark(); if (k === seq.length) { if (!miss) api.ok(); else SFX.ok(); SFX.fx('magic'); api.next(1600); } } else { miss++; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); api.bad(); }
      }));
      api.body.append(s, pal);
    },
  };

  /* 5) جهّز ضياء للمدرسة */
  const CLASH = [['☂️', '🧢'], ['🖍️', '✏️']];
  let pSet;
  A.GAMES.pack = {
    rounds: 5, init() {
      // حاجات ما ينفعش تتجمع في نفس الجولة: مطر مع شمس، ولبس الشمسية مع الكاب، والألوان مع القلم
      const bad = (S) => CLASH.some(([x, y]) => S.some((n) => n[1] === x) && S.some((n) => n[1] === y)); let b, t = 0;
      do { b = A.shuffle(G.NEEDS); pSet = [b.slice(0, 2), b.slice(2, 5), b.slice(5, 8), A.pick(G.NEEDS, 4), A.pick(G.NEEDS, 4)]; } while (pSet.some(bad) && ++t < 500);
    },
    round(r, api) {
      const need = pSet[r]; const sc = scene(api, ['s4_35', 's4_34', 's4_24', 's4_31', 's4_36'][r]);
      const fillers = A.shuffle(G.NEEDS.filter((x) => !need.includes(x) && !CLASH.some((c) => c.includes(x[1]) && need.some((n) => c.includes(n[1]))))).slice(0, r > 1 ? 1 : 0).map((x) => [x[1], x[2], 0]);
      const items = A.shuffle(need.map((x) => [x[1], x[2], 1]).concat(fillers, A.pick(G.JUNK, 8 - need.length - fillers.length).map((x) => [x[0], x[1], 0])));
      sc.side.append(A.qbox(`🎒 <b>${say(L4('ضياء النهارده:', 'Today Diaa:', 'Aujourd’hui, Diaa :', 'Heute bei Diaa:'))}</b><br><span style="font-size:.88em">${need.map((x) => '• ' + say(x[0])).join('<br>')}</span>`));
      const g = document.createElement('div'); g.className = 'pk';
      g.innerHTML = items.map((x) => `<button data-ok="${x[2]}"><span>${x[0]}</span>${say(x[1])}</button>`).join('');
      let left = need.length, miss = 0;
      A.$$('button', g).forEach((b) => b.addEventListener('click', () => {
        if (!left) return;
        if (b.dataset.ok === '1') { b.classList.add('in'); SFX.pop(); left--; if (!left) { if (!miss) api.ok(T(L4('الشنطة جاهزة!', 'The bag is ready!', 'Le cartable est prêt !', 'Die Tasche ist fertig!'))); else SFX.ok(); api.next(1300); } } else { miss++; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); api.bad(T(L4('مش هيحتاجها النهارده', 'He doesn’t need that today', 'Il n’en a pas besoin aujourd’hui', 'Das braucht er heute nicht'))); }
      }));
      sc.side.append(g);
    },
  };

  /* 6) مين الحيوان ده؟ */
  let aSet;
  A.GAMES.animal = {
    rounds: 8, init() { aSet = A.shuffle(G.ANIM); },
    round(r, api) {
      const a = aSet[r]; let shown = 1, lock = false;
      const q = A.qbox(''); api.body.append(q);
      const dr = () => { q.innerHTML = a[4].slice(0, shown).map((h, i) => `<div>${['1️⃣', '2️⃣', '3️⃣'][i]} ${say(h)}</div>`).join('') + (shown < 3 ? `<button class="btn alt" id="mh" style="margin-top:8px;padding:6px 16px;font-size:16px">💡 ${say(L4('تلميح كمان', 'One more clue', 'Encore un indice', 'Noch ein Hinweis'))}</button>` : ''); const m = A.$('#mh', q); if (m) m.addEventListener('click', () => { shown++; SFX.click(); dr(); }); }; dr();
      const o = A.shuffle([a, ...A.pick(G.ANIM.filter((x) => x !== a), 3)]);
      const w = document.createElement('div'); w.className = 'himg'; w.style.setProperty('--n', 4);
      w.innerHTML = o.map((x) => `<button class="hcard" data-k="${x[0]}"><div class="im" style="background-image:url(${A.img(x[1])})${x[0] === 'ostrich' ? ';background-size:215%;background-position:88% 40%' : ''}"></div><b>${say(x[3])}</b></button>`).join('');
      A.$$('.hcard', w).forEach((b) => b.addEventListener('click', () => { if (lock) return; if (b.dataset.k === a[0]) { lock = true; b.classList.add('right'); api.ok(); api.next(1300); } else { b.classList.add('wrong'); setTimeout(() => b.classList.add('done'), 350); api.bad(); if (shown < 3) { shown++; dr(); } } }));
      api.body.append(w);
    },
  };

  /* 7) مين قالها؟ — بصوت القصة */
  let wSet, snd = null;
  const stopSnd = () => { if (snd) { snd.pause(); snd.src = ''; snd = null; } };
  function playSeg(n, seg) {
    stopSnd(); if (!seg) return; const a = new Audio(`audio/${A.lang}/${String(n).padStart(2, '0')}.mp3`); snd = a;
    a.addEventListener('loadedmetadata', () => { a.currentTime = seg[0]; a.play().catch(() => {}); }, { once: true });
    a.addEventListener('timeupdate', () => { if (a.currentTime >= seg[1]) a.pause(); });
  }
  A.GAMES.whosaid = {
    rounds: 8, init() { wSet = draw('who', window.WHO, 8); }, dispose: stopSnd,
    round(r, api) {
      const w = wSet[r], seg = w[A.lang], sc = scene(api, w.img);
      const same = [...new Set(window.WHO.filter((x) => x.n === w.n && x.s !== w.s).map((x) => x.s))], other = [...new Set(window.WHO.filter((x) => x.n !== w.n).map((x) => x.s))];
      const wrong = A.pick(same, 2); while (wrong.length < 2) wrong.push(A.pick(other.filter((x) => !wrong.includes(x)), 1)[0]);
      sc.side.append(A.qbox(`<div style="font-size:clamp(15px,2.8vh,20px);line-height:1.6">«${A.esc(T(w.t))}»</div><button class="btn teal" id="replay" style="margin-top:8px">🔊 ${say(L4('اسمع تاني', 'Listen again', 'Réécouter', 'Nochmal hören'))}</button>`));
      sc.side.append(A.textOpts(api, [T(G.NAMES[w.s]), ...wrong.map((s) => T(G.NAMES[s]))], 0));
      A.$('#replay', sc.side).addEventListener('click', () => playSeg(w.n, seg)); setTimeout(() => { if (sc.side.isConnected) playSeg(w.n, seg); }, 350);
      return stopSnd;
    },
  };

  /* 8) رتّب القصة */
  let oSet;
  A.GAMES.order = {
    rounds: 5, init() { oSet = A.shuffle([1, 2, 3, 4, 5]); },
    round(r, api) {
      const n = oSet[r], L = IM(n).map((x) => x[0]);
      const ids = [[.02, .2], [.28, .46], [.54, .72], [.8, .99]].map(([a, b]) => L[Math.min(L.length - 1, Math.floor(L.length * (a + Math.random() * (b - a))))]);
      orderPics(api, ids, `📖 <b>${A.esc(title(n))}</b><br><span style="font-size:.9em">${say(L4('دوس على الصور بالترتيب: من الأول للآخر', 'Tap the pictures in order: first to last', 'Touche les images dans l’ordre : de la première à la dernière', 'Tippe die Bilder der Reihe nach an'))}</span>`);
    },
  };

  /* 9) محقق المشهد: تفاصيل متنقّية بإيدنا، وكل تفصيلة موجودة في صورة واحدة بس من الأربعة */
  let dSet;
  A.GAMES.detective = {
    rounds: 8, init() { dSet = draw('det', G.DET, 8); },
    round(r, api) {
      const [ans, cx, cy, ...oth] = dSet[r], pool = [ans, ...oth];
      const z = 6.4 + r * .3, zy = z * 9 / 16, pc = (c, k) => Math.max(0, Math.min(100, (c * k - .5) / (k - 1) * 100));
      api.body.append(A.qbox(`🔍 ${say(L4('التفصيلة دي من أنهي صورة؟', 'Which picture is this detail from?', 'De quelle image vient ce détail ?', 'Zu welchem Bild gehört dieses Detail?'))}`));
      const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:22px;align-items:center;width:100%;max-width:1150px;justify-content:center';
      row.innerHTML = `<div style="width:clamp(110px,26vh,210px);aspect-ratio:1;border-radius:50%;box-sizing:border-box;border:8px solid #6b4a2a;box-shadow:0 0 0 4px var(--gold),var(--sh);background:url(${A.img(ans)}) ${pc(cx, z)}% ${pc(cy, zy)}%/${z * 100}% auto no-repeat;flex:none"></div>
        <div class="dg" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;flex:0 1 min(780px,calc((100vh - 205px)*1.7));min-width:0">${A.shuffle(pool).map((id) => `<button class="hcard" data-k="${id}" style="padding:0;overflow:hidden"><div class="im" style="aspect-ratio:16/9;background:url(${A.img(id)}) center/cover"></div></button>`).join('')}</div>`;
      let lock = false;
      A.$$('.hcard', row).forEach((b) => b.addEventListener('click', () => { if (lock) return; if (b.dataset.k === ans) { lock = true; b.classList.add('right'); api.ok(); api.next(1200); } else { b.classList.add('wrong'); api.bad(); setTimeout(() => b.classList.remove('wrong'), 500); } }));
      api.body.append(row);
    },
  };

  /* 10) التحدي الكبير */
  let bSet;
  A.GAMES.big = {
    rounds: 10, init() { bSet = draw('big', G.BIG, 10); },
    round(r, api) { const [n, img, q, opts] = bSet[r]; const sc = scene(api, img); sc.side.append(A.qbox(`<b>${say(q)}</b>`), A.textOpts(api, opts.map(T), 0)); },
  };
})();

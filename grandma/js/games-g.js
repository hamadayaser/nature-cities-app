/* ===== ألعاب حكايات جدتي (10 ألعاب) ===== */
(function () {
  'use strict';
  const A = window.App, G = window.GD;
  const T = (a) => A.tr(a);
  const L4 = (ar, en, fr, de) => [ar, en, fr, de];
  const say = (a) => A.esc(T(a));
  const IM = (n) => window.STORY.imgs[n + 1];
  const title = (n) => window.STORY.langs[A.lang][n].title;

  window.GAMES_LIST = [
    { id: 'whosaid', ic: '💬', img: 'c01_08', t: L4('مين قالها؟', 'Who said it?', 'Qui l’a dit ?', 'Wer hat das gesagt?'), d: L4('اسمع الجملة واعرف صاحبها', 'Listen and find who said it', 'Écoute et trouve qui l’a dit', 'Hör zu und finde, wer es sagte') },
    { id: 'lesson', ic: '💡', img: 'c00_10', t: L4('حكمة الجدة', 'Grandma’s wisdom', 'La sagesse de Grand-mère', 'Omas Weisheit'), d: L4('وصّل كل حكاية بالدرس اللي فيها', 'Match each tale with its lesson', 'Relie chaque conte à sa leçon', 'Ordne jeder Geschichte ihre Lehre zu') },
    { id: 'fix', ic: '🤭', img: 'c00_02', t: L4('صحّح للجدة', 'Correct Grandma', 'Corrige Grand-mère', 'Verbessere Oma'), d: L4('الجدة نسيت حاجة… قولها الصح', 'Grandma mixed something up — fix it', 'Grand-mère s’est trompée… corrige-la', 'Oma hat sich vertan – verbessere sie') },
    { id: 'order', ic: '🔢', img: 'c13_57', t: L4('رتّب الحكاية', 'Order the tale', 'Remets le conte en ordre', 'Ordne die Geschichte'), d: L4('رتّب الصور زي ما حصلت', 'Put the pictures in order', 'Remets les images dans l’ordre', 'Bring die Bilder in die richtige Reihenfolge') },
    { id: 'room', ic: '🧸', img: 'c06_54', t: L4('أوضة حسام', 'Hossam’s room', 'La chambre de Hossam', 'Hossams Zimmer'), d: L4('رجّع كل حاجة مكانها', 'Put everything in its place', 'Range chaque chose à sa place', 'Räum alles an seinen Platz') },
    { id: 'detective', ic: '🔍', img: 'c20_20', t: L4('محقق المشهد', 'Scene detective', 'Détective des images', 'Bild-Detektiv'), d: L4('الجزء ده من أنهي صورة؟', 'Which picture is this piece from?', 'De quelle image vient ce morceau ?', 'Zu welchem Bild gehört dieser Teil?') },
    { id: 'judge', ic: '⚖️', img: 'c20_25', t: L4('صناديق القاضي فاضل', 'Judge Fadel’s boxes', 'Les coffres du juge Fadel', 'Richter Fadels Kästchen'), d: L4('اقرا الأدلة ولاقي الذهب', 'Read the clues and find the gold', 'Lis les indices et trouve l’or', 'Lies die Hinweise und finde das Gold') },
    { id: 'act', ic: '🤔', img: 'c19_06', t: L4('إنت هتعمل إيه؟', 'What would you do?', 'Que ferais-tu ?', 'Was würdest du tun?'), d: L4('اختار التصرف الصح', 'Choose the right thing to do', 'Choisis la bonne action', 'Wähle das Richtige') },
    { id: 'diff', ic: '👀', img: 'c06_10', t: L4('الفروق', 'Spot the difference', 'Les différences', 'Finde die Unterschiede'), d: L4('لاقي الفروق بين الصورتين', 'Find the differences', 'Trouve les différences', 'Finde die Unterschiede') },
    { id: 'big', ic: '🏆', img: 'c00_05', t: L4('التحدي الكبير', 'The big challenge', 'Le grand défi', 'Die große Herausforderung'), d: L4('أسئلة من كل الحكايات', 'Questions from all the tales', 'Des questions sur tous les contes', 'Fragen zu allen Geschichten') },
  ];

  /* صورة 16:9 + عمود جانبي */
  function scene(api, imgId) {
    const box = document.createElement('div');
    box.style.cssText = 'display:flex;gap:16px;align-items:stretch;width:100%;max-width:1150px;flex:1;min-height:0';
    box.innerHTML = `<div class="fh" style="flex:1.15;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center"><div class="frm" style="position:relative;border-radius:22px;overflow:hidden;box-shadow:var(--sh);background:url(${A.img(imgId)}) center/cover"></div></div><div class="sc" style="${A.sideCol}"></div>`;
    api.body.append(box); A.frame169(A.$('.fh', box), A.$('.frm', box));
    return { side: A.$('.sc', box), frame: A.$('.frm', box) };
  }
  const mid = (n) => { const L = IM(n); return L[Math.floor(L.length * (.3 + Math.random() * .4))][0]; };

  /* كيس سحب: ما يكررش حاجة قبل ما الباقي كله يطلع (حتى بين مرة لعب والتانية) */
  const bags = {};
  const draw = (id, all, n) => { const out = []; while (out.length < n) { if (!bags[id] || !bags[id].length) bags[id] = A.shuffle(all).filter((x) => !out.includes(x)); out.push(bags[id].pop()); } return out; };

  /* 1) مين قالها؟ — بصوت الشخصية من الحكاية */
  let wSet, snd = null;
  const stopSnd = () => { if (snd) { snd.pause(); snd.src = ''; snd = null; } };
  function playSeg(n, seg) {
    stopSnd(); if (!seg) return;
    const a = new Audio(`audio/${A.lang}/${String(n).padStart(2, '0')}.mp3`); snd = a;
    a.addEventListener('loadedmetadata', () => { a.currentTime = seg[0]; a.play().catch(() => {}); }, { once: true });
    a.addEventListener('timeupdate', () => { if (a.currentTime >= seg[1] + .15) a.pause(); });
  }
  A.GAMES.whosaid = {
    rounds: 8, init() { wSet = draw('who', G.WHO, 8); }, dispose: stopSnd,
    round(r, api) {
      const w = wSet[r]; const seg = A.lang === 'ar' ? w.ar : A.lang === 'de' ? w.de : A.lang === 'en' ? w.en : null;
      const sc = scene(api, w.img);
      const same = [...new Set(G.WHO.filter((x) => x.n === w.n && x.s !== w.s).map((x) => x.s))];
      const other = [...new Set(G.WHO.filter((x) => x.n !== w.n).map((x) => x.s))];
      const wrong = A.pick(same, 2).concat(A.pick(other, 2 - Math.min(2, same.length)));
      sc.side.append(A.qbox(`<div style="font-size:clamp(15px,2.8vh,20px);line-height:1.6">«${A.esc(T(w.t).replace(/^[«„"“]\s*|\s*[»“"”]$/g, ''))}»</div>${seg ? `<button class="btn teal" id="replay" style="margin-top:8px">🔊 ${say(L4('اسمع تاني', 'Listen again', 'Réécouter', 'Nochmal hören'))}</button>` : ''}`));
      sc.side.append(A.textOpts(api, [T(G.NAMES[w.s]), ...wrong.map((s) => T(G.NAMES[s]))], 0, () => {}));
      const rb = A.$('#replay', sc.side); if (rb) rb.addEventListener('click', () => playSeg(w.n, seg));
      if (seg) setTimeout(() => playSeg(w.n, seg), 350);
      return stopSnd;
    },
  };

  /* 2) حكمة الجدة */
  let lSet;
  A.GAMES.lesson = {
    rounds: 8, init() { lSet = draw('less', Object.keys(G.LESSONS).map(Number), 8); },
    round(r, api) {
      const n = lSet[r]; const sc = scene(api, (G.BIG.find((x) => x[0] === n) || [0, mid(n)])[1]);
      const wrong = draw('xless', G.XLESS, 2);
      sc.side.append(A.qbox(`📖 <b>${A.esc(title(n))}</b><br>${say(L4('الحكاية دي بتعلّمنا إيه؟', 'What does this tale teach us?', 'Qu’est-ce que ce conte nous apprend ?', 'Was lehrt uns diese Geschichte?'))}`));
      sc.side.append(A.textOpts(api, [T(G.LESSONS[n]), ...wrong.map(T)], 0));
    },
  };

  /* 3) صحّح للجدة */
  let fSet;
  A.GAMES.fix = {
    rounds: 8, init() { fSet = draw('fix', G.FIX, 8); },
    round(r, api) {
      const [n, img, st, opts] = fSet[r]; const sc = scene(api, img);
      sc.side.append(A.qbox(`👵 ${say(L4('الجدة قالت:', 'Grandma said:', 'Grand-mère a dit :', 'Oma sagte:'))}<br><b>«${A.esc(T(st))}»</b><br><span style="font-size:.9em">${say(L4('بس ده مش صح! إيه الصح؟', 'But that’s not right! What is correct?', 'Mais ce n’est pas ça ! Qu’est-ce qui est juste ?', 'Aber das stimmt nicht! Was ist richtig?'))}</span>`));
      sc.side.append(A.textOpts(api, opts.map(T), 0));
    },
  };

  /* 4) رتّب الحكاية */
  let oSet;
  A.GAMES.order = {
    rounds: 5, init() { oSet = A.pick(Array.from({ length: 20 }, (_, i) => i + 1), 5); },
    round(r, api) {
      const n = oSet[r], L = IM(n);
      const picks = [.18, .4, .62, .84].map((f) => L[Math.floor(L.length * f)][0]);
      api.body.append(A.qbox(`📖 <b>${A.esc(title(n))}</b> — ${say(L4('دوس على الصور بالترتيب: الأول ← الأخير', 'Tap the pictures in order: first → last', 'Touche les images dans l’ordre', 'Tippe die Bilder der Reihe nach an'))}`));
      const grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;width:100%;max-width:1150px';
      const order = A.shuffle([0, 1, 2, 3]);
      grid.innerHTML = order.map((i) => `<button class="hcard" data-i="${i}" style="position:relative;padding:0;overflow:hidden"><div class="im" style="aspect-ratio:16/9;background:url(${A.img(picks[i])}) center/cover"></div><span class="ono" style="position:absolute;top:6px;inset-inline-start:6px;width:34px;height:34px;border-radius:50%;background:var(--gold);color:#3a1a0c;font:800 20px Baloo;display:none;place-items:center"></span></button>`).join('');
      let next = 0, mistakes = 0;
      A.$$('.hcard', grid).forEach((b) => b.addEventListener('click', () => {
        if (b.classList.contains('right')) return;
        if (+b.dataset.i === next) {
          b.classList.add('right'); const s = A.$('.ono', b); s.textContent = next + 1; s.style.display = 'grid'; SFX.pop(); next++;
          if (next === 4) { if (!mistakes) api.ok(); api.next(1100); }
        } else { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500); api.bad(); }
      }));
      api.body.append(grid);
    },
  };

  /* 5) أوضة حسام */
  const BINS = [
    { k: 'toy', ic: '🧺', t: L4('صندوق اللعب', 'Toy box', 'Coffre à jouets', 'Spielzeugkiste') },
    { k: 'cl', ic: '🚪', t: L4('الدولاب', 'Wardrobe', 'Armoire', 'Kleiderschrank') },
    { k: 'bk', ic: '📚', t: L4('المكتب', 'Desk', 'Bureau', 'Schreibtisch') },
  ];
  const ITEMS = [['⚽', 'toy'], ['🚂', 'toy'], ['🧸', 'toy'], ['🧩', 'toy'], ['🎲', 'toy'], ['🪀', 'toy'], ['👕', 'cl'], ['👖', 'cl'], ['🧦', 'cl'], ['🧥', 'cl'], ['👗', 'cl'], ['🧢', 'cl'], ['📕', 'bk'], ['📘', 'bk'], ['✏️', 'bk'], ['📏', 'bk'], ['🖍️', 'bk'], ['📒', 'bk']];
  A.GAMES.room = {
    rounds: 3,
    round(r, api) {
      const items = A.shuffle([...A.pick(ITEMS.filter((x) => x[1] === 'toy'), 3), ...A.pick(ITEMS.filter((x) => x[1] === 'cl'), 3), ...A.pick(ITEMS.filter((x) => x[1] === 'bk'), 3)]);
      api.body.append(A.qbox(say(L4('دوس على الحاجة، وبعدين دوس على مكانها الصح 👇', 'Tap a thing, then tap where it belongs 👇', 'Touche un objet, puis sa place 👇', 'Tippe einen Gegenstand an, dann seinen Platz 👇'))));
      const floor = document.createElement('div');
      floor.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:900px;padding:14px;border-radius:20px;background:repeating-linear-gradient(45deg,#f6e3c4 0 18px,#efd6b0 18px 36px);box-shadow:var(--sh)';
      floor.innerHTML = items.map(([e, k], i) => `<button class="itm" data-k="${k}" data-i="${i}" style="font-size:clamp(34px,7vh,54px);width:clamp(60px,11vh,86px);aspect-ratio:1;border-radius:18px;background:#fff;box-shadow:0 4px 0 rgba(0,0,0,.12);transform:rotate(${(Math.random() * 30 - 15).toFixed(0)}deg)">${e}</button>`).join('');
      const bins = document.createElement('div');
      bins.style.cssText = 'display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:6px';
      bins.innerHTML = BINS.map((b) => `<button class="bin" data-k="${b.k}" style="min-width:clamp(120px,22vw,200px);padding:10px 14px;border-radius:20px;background:#fff8ea;border:3px dashed #c99a52;display:flex;flex-direction:column;align-items:center;gap:2px"><span style="font-size:clamp(30px,6vh,46px)">${b.ic}</span><b>${say(b.t)}</b><span class="got" style="font-size:22px;min-height:28px"></span></button>`).join('');
      let sel = null, left = items.length, miss = 0;
      A.$$('.itm', floor).forEach((b) => b.addEventListener('click', () => { A.$$('.itm', floor).forEach((x) => x.style.outline = ''); sel = b; b.style.outline = '4px solid var(--gold)'; SFX.click(); }));
      A.$$('.bin', bins).forEach((bn) => bn.addEventListener('click', () => {
        if (!sel) { A.toast(T(L4('اختار حاجة الأول', 'Pick a thing first', 'Choisis d’abord un objet', 'Wähle zuerst etwas')), 'info'); return; }
        if (sel.dataset.k === bn.dataset.k) {
          A.$('.got', bn).textContent += sel.textContent; sel.style.visibility = 'hidden'; sel = null; SFX.pop(); left--;
          if (!left) { if (miss <= 1) api.ok(); else api.bad(T(L4('خلصت! حاول بأخطاء أقل', 'Done! Try with fewer mistakes', 'Fini ! Essaie avec moins d’erreurs', 'Fertig! Versuch es mit weniger Fehlern'))); api.next(1300); }
        } else { miss++; SFX.bad(); bn.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 300 }); }
      }));
      api.body.append(floor, bins);
    },
  };

  /* 6) محقق المشهد */
  A.GAMES.detective = {
    rounds: 8,
    round(r, api) {
      const n = 1 + Math.floor(Math.random() * 20), L = IM(n).map((x) => x[0]);
      const pool = A.pick(L.slice(2, -3), 3); const ans = pool[0];
      const px = 15 + Math.random() * 70, py = 20 + Math.random() * 60;
      api.body.append(A.qbox(`🔍 ${say(L4('الجزء ده من أنهي صورة؟', 'Which picture is this piece from?', 'De quelle image vient ce morceau ?', 'Zu welchem Bild gehört dieser Teil?'))}`));
      const lens = document.createElement('div');
      lens.style.cssText = `width:clamp(130px,26vh,210px);aspect-ratio:1;border-radius:50%;border:8px solid #8a5426;box-shadow:0 0 0 4px var(--gold),var(--sh);background:url(${A.img(ans)}) ${px}% ${py}%/560% auto no-repeat;flex:none`;
      const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:18px;align-items:center;width:100%;max-width:1150px;justify-content:center;flex-wrap:wrap';
      const grid = document.createElement('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;flex:1;min-width:280px';
      const ord = A.shuffle([0, 1, 2]);
      grid.innerHTML = ord.map((i) => `<button class="hcard" data-i="${i}" style="padding:0;overflow:hidden"><div class="im" style="aspect-ratio:16/9;background:url(${A.img(pool[i])}) center/cover"></div></button>`).join('');
      let locked = false;
      A.$$('.hcard', grid).forEach((b) => b.addEventListener('click', () => {
        if (locked) return;
        if (b.dataset.i === '0') { locked = true; b.classList.add('right'); api.ok(); api.next(1100); } else { b.classList.add('wrong'); api.bad(); setTimeout(() => b.classList.remove('wrong'), 500); }
      }));
      row.append(lens, grid); api.body.append(row);
    },
  };

  /* 7) صناديق القاضي فاضل — لغز منطق */
  const COL = [
    { k: 'red', c: '#d9473a', t: L4('الأحمر', 'red', 'rouge', 'rote') },
    { k: 'blue', c: '#2f5fc4', t: L4('الأزرق', 'blue', 'bleu', 'blaue') },
    { k: 'green', c: '#2f9b5b', t: L4('الأخضر', 'green', 'vert', 'grüne') },
  ];
  const POS = [L4('اللي على الشمال', 'on the left', 'de gauche', 'links'), L4('اللي في النص', 'in the middle', 'du milieu', 'in der Mitte'), L4('اللي على اليمين', 'on the right', 'de droite', 'rechts')];
  function clue(box, byPos) {
    if (byPos) return T(L4(`الذهب مش في الصندوق ${T(POS[box.p])}`, `The gold is not in the box ${T(POS[box.p])}`, `L’or n’est pas dans le coffre ${T(POS[box.p])}`, `Das Gold ist nicht im Kästchen ${T(POS[box.p])}`));
    return T(L4(`الذهب مش في الصندوق ${T(box.col.t)}`, `The gold is not in the ${T(box.col.t)} box`, `L’or n’est pas dans le coffre ${T(box.col.t)}`, `Das Gold ist nicht im ${T(box.col.t).replace(/e$/, 'en')} Kästchen`));
  }
  A.GAMES.judge = {
    rounds: 6,
    round(r, api) {
      const cols = A.shuffle(COL.slice()); const boxes = cols.map((col, p) => ({ col, p }));
      const target = boxes[Math.floor(Math.random() * 3)]; const others = A.shuffle(boxes.filter((b) => b !== target));
      const mode = r < 2 ? [false, false] : r < 4 ? [false, true] : [true, true];
      api.body.append(A.qbox(`⚖️ ${say(L4('القاضي فاضل بيدوّر على الذهب المسروق. اقرا الأدلة واختار الصندوق الصح:', 'Judge Fadel is looking for the stolen gold. Read the clues and pick the right box:', 'Le juge Fadel cherche l’or volé. Lis les indices et choisis le bon coffre :', 'Richter Fadel sucht das gestohlene Gold. Lies die Hinweise und wähle das richtige Kästchen:'))}
        <ul style="text-align:start;margin:8px 0 0;padding-inline-start:22px;font-weight:800">${others.map((b, i) => `<li>${A.esc(clue(b, mode[i]))}</li>`).join('')}</ul>`));
      const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:clamp(14px,4vw,48px);justify-content:center;direction:ltr;margin-top:8px';
      row.innerHTML = boxes.map((b, i) => `<button class="jbox" data-i="${i}" style="width:clamp(90px,18vh,150px);aspect-ratio:1.25;border-radius:14px;background:linear-gradient(${b.col.c},${b.col.c}cc);border:4px solid #e9b949;box-shadow:0 8px 0 rgba(0,0,0,.25);position:relative;font-size:clamp(28px,6vh,44px);color:#fff">🔒</button>`).join('');
      let locked = false;
      A.$$('.jbox', row).forEach((b) => b.addEventListener('click', () => {
        if (locked) return;
        if (boxes[+b.dataset.i] === target) { locked = true; b.textContent = '💰'; api.ok(); api.next(1300); }
        else { b.textContent = '❌'; api.bad(); setTimeout(() => { b.textContent = '🔒'; }, 700); }
      }));
      api.body.append(row);
    },
  };

  /* 8) إنت هتعمل إيه؟ */
  let aSet;
  A.GAMES.act = {
    rounds: 8, init() { aSet = A.pick(G.ACT, 8); },
    round(r, api) {
      const [n, img, st, opts] = aSet[r]; const sc = scene(api, img);
      sc.side.append(A.qbox(`🤔 <b>${A.esc(T(st))}</b><br>${say(L4('هتعمل إيه؟', 'What would you do?', 'Que ferais-tu ?', 'Was würdest du tun?'))}`));
      sc.side.append(A.textOpts(api, opts.map(T), 0, () => A.toast('💡 ' + T(G.LESSONS[n]), 'ok', 2200)));
    },
  };

  /* 10) التحدي الكبير */
  let bSet;
  A.GAMES.big = {
    rounds: 10, init() { bSet = A.pick(G.BIG, 10); },
    round(r, api) {
      const [n, img, q, opts] = bSet[r]; const sc = scene(api, img);
      sc.side.append(A.qbox(`❓ <b>${A.esc(T(q))}</b>`));
      sc.side.append(A.textOpts(api, opts.map(T), 0));
    },
  };
})();

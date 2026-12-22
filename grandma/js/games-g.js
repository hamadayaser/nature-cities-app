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
    { id: 'detective', ic: '🔍', img: 'c20_20', t: L4('محقق المشهد', 'Scene detective', 'Détective des images', 'Bild-Detektiv'), d: L4('التفصيلة دي من أنهي صورة؟', 'Which picture is this detail from?', 'De quelle image vient ce détail ?', 'Zu welchem Bild gehört dieses Detail?') },
    { id: 'judge', ic: '⚖️', img: 'c20_22', t: L4('مين سرق الصندوق؟', 'Who stole the box?', 'Qui a volé le coffre ?', 'Wer stahl das Kästchen?'), d: L4('اسمع الشهود واكشف الحرامي', 'Hear the witnesses, find the thief', 'Écoute les témoins et trouve le voleur', 'Hör die Zeugen an und finde den Dieb') },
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
  let dSet;
  A.GAMES.detective = {
    rounds: 8, init() { dSet = draw('det', G.DET, 8); },
    round(r, api) {
      const q = dSet[r], pool = q.slice(0, 4), ans = pool[0];
      const z = 9.5 + r * .35, zy = z * 9 / 16; // التفصيلة بتصغر شوية كل سؤال
      const pc = (c, k) => Math.max(0, Math.min(100, (c * k - .5) / (k - 1) * 100));
      api.body.append(A.qbox(`🔍 ${say(L4('التفصيلة دي من أنهي صورة؟ دقّق كويس!', 'Which picture is this tiny detail from? Look closely!', 'De quelle image vient ce petit détail ? Regarde bien !', 'Zu welchem Bild gehört dieses kleine Detail? Schau genau!'))}`));
      const lens = document.createElement('div'); lens.className = 'dlens';
      lens.style.cssText = `width:clamp(110px,24vh,190px);aspect-ratio:1;border-radius:50%;box-sizing:border-box;border:8px solid #8a5426;box-shadow:0 0 0 4px var(--gold),var(--sh);background:url(${A.img(ans)}) ${pc(q[4], z)}% ${pc(q[5], zy)}%/${z * 100}% auto no-repeat;flex:none`;
      const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:22px;align-items:center;width:100%;max-width:1150px;justify-content:center';
      const grid = document.createElement('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;flex:0 1 min(780px,calc((100vh - 205px)*1.7));min-width:0';
      const ord = A.shuffle([0, 1, 2, 3]);
      grid.innerHTML = ord.map((i) => `<button class="hcard" data-i="${i}" style="padding:0;overflow:hidden"><div class="im" style="aspect-ratio:16/9;background:url(${A.img(pool[i])}) center/cover"></div></button>`).join('');
      let locked = false;
      A.$$('.hcard', grid).forEach((b) => b.addEventListener('click', () => {
        if (locked) return;
        if (b.dataset.i === '0') { locked = true; b.classList.add('right'); api.ok(); api.next(1100); } else { b.classList.add('wrong'); api.bad(); setTimeout(() => b.classList.remove('wrong'), 500); }
      }));
      row.append(lens, grid); api.body.append(row);
    },
  };

  /* 7) مين سرق الصندوق؟ — تحقيق القاضي فاضل: الشهود بيتكلموا، والطفل يستبعد الأبرياء ويتهم الحرامي */
  const TUR = [
    { c: '#c8402f', d: '#8f2417', y: L4('عِمّته حمرا', 'He wears a red turban', 'Il porte un turban rouge', 'Er trägt einen roten Turban'), n: L4('عِمّته مش حمرا', 'His turban is not red', 'Son turban n’est pas rouge', 'Sein Turban ist nicht rot') },
    { c: '#2f6fc4', d: '#1c437d', y: L4('عِمّته زرقا', 'He wears a blue turban', 'Il porte un turban bleu', 'Er trägt einen blauen Turban'), n: L4('عِمّته مش زرقا', 'His turban is not blue', 'Son turban n’est pas bleu', 'Sein Turban ist nicht blau') },
    { c: '#f4ead2', d: '#c3b48f', y: L4('عِمّته بيضا', 'He wears a white turban', 'Il porte un turban blanc', 'Er trägt einen weißen Turban'), n: L4('عِمّته مش بيضا', 'His turban is not white', 'Son turban n’est pas blanc', 'Sein Turban ist nicht weiß') },
  ];
  const ROB = [
    { c: '#2f8a5f', d: '#1e5f41', y: L4('لابس جلابية خضرا', 'His robe is green', 'Sa robe est verte', 'Sein Gewand ist grün'), n: L4('جلابيته مش خضرا', 'His robe is not green', 'Sa robe n’est pas verte', 'Sein Gewand ist nicht grün') },
    { c: '#7d4fa8', d: '#553274', y: L4('لابس جلابية بنفسجي', 'His robe is purple', 'Sa robe est violette', 'Sein Gewand ist lila'), n: L4('جلابيته مش بنفسجي', 'His robe is not purple', 'Sa robe n’est pas violette', 'Sein Gewand ist nicht lila') },
    { c: '#e2a02f', d: '#a86f14', y: L4('لابس جلابية صفرا', 'His robe is yellow', 'Sa robe est jaune', 'Sein Gewand ist gelb'), n: L4('جلابيته مش صفرا', 'His robe is not yellow', 'Sa robe n’est pas jaune', 'Sein Gewand ist nicht gelb') },
  ];
  const BRD = [
    { y: L4('مالوش دقن', 'He has no beard', 'Il n’a pas de barbe', 'Er hat keinen Bart') },
    { y: L4('له دقن', 'He has a beard', 'Il a une barbe', 'Er hat einen Bart') },
  ];
  const ITM = [
    { y: L4('كان شايل فانوس', 'He was carrying a lantern', 'Il portait une lanterne', 'Er trug eine Laterne'), n: L4('ماكانش شايل فانوس', 'He was not carrying a lantern', 'Il ne portait pas de lanterne', 'Er trug keine Laterne'), b: L4('كان واقف جنب واحد شايل فانوس', 'He stood right next to someone with a lantern', 'Il était juste à côté de quelqu’un avec une lanterne', 'Er stand direkt neben jemandem mit einer Laterne') },
    { y: L4('كان شايل سَبَت', 'He was carrying a basket', 'Il portait un panier', 'Er trug einen Korb'), n: L4('ماكانش شايل سَبَت', 'He was not carrying a basket', 'Il ne portait pas de panier', 'Er trug keinen Korb'), b: L4('كان واقف جنب واحد شايل سَبَت', 'He stood right next to someone with a basket', 'Il était juste à côté de quelqu’un avec un panier', 'Er stand direkt neben jemandem mit einem Korb') },
    { y: L4('كان شايل قُلّة', 'He was carrying a jug', 'Il portait une cruche', 'Er trug einen Krug'), n: L4('ماكانش شايل قُلّة', 'He was not carrying a jug', 'Il ne portait pas de cruche', 'Er trug keinen Krug'), b: L4('كان واقف جنب واحد شايل قُلّة', 'He stood right next to someone with a jug', 'Il était juste à côté de quelqu’un avec une cruche', 'Er stand direkt neben jemandem mit einem Krug') },
  ];
  const WIT = ['👳🏽‍♂️', '👵🏽', '👦🏽', '🧕🏽', '👴🏽'];
  function man(s) {
    const t = TUR[s.t], r = ROB[s.r], sk = ['#c98d5f', '#b5774a', '#d9a276'][s.k];
    const it = [
      '<path d="M78 82v-6" stroke="#6b4a1c" stroke-width="2.5"/><path d="M70 84h16l-2 5h-12z" fill="#b8862b"/><rect x="71" y="89" width="14" height="17" rx="2" fill="#ffe58a" stroke="#8a5f16" stroke-width="2.2"/><path d="M78 89v17M71 97h14" stroke="#8a5f16" stroke-width="1.6"/><path d="M69 106h18v4H69z" fill="#b8862b"/>',
      '<path d="M67 92q11-20 22 0" fill="none" stroke="#7a4b1d" stroke-width="3"/><circle cx="73" cy="91" r="4" fill="#d9473a"/><circle cx="80" cy="89.5" r="4.4" fill="#e9a13b"/><circle cx="86" cy="92" r="3.6" fill="#5b9b3b"/><path d="M65 93h26l-4 17H69z" fill="#c98d45" stroke="#7a4b1d" stroke-width="2"/><path d="M67 99h22M68 105h20" stroke="#7a4b1d" stroke-width="1.4"/>',
      '<path d="M74 78h8v7q9 5 7 15-2 10-11 10t-11-10q-2-10 7-15z" fill="#b5613a" stroke="#74371b" stroke-width="2.2"/><path d="M69 96q9 4 18 0" fill="none" stroke="#f0c39a" stroke-width="2"/><path d="M72 78h12" stroke="#74371b" stroke-width="3.5" stroke-linecap="round"/>',
    ][s.i];
    const look = s.e ? 1.6 : -1.2;
    return `<svg viewBox="0 0 100 126" style="width:100%;height:100%;display:block"><ellipse cx="50" cy="120" rx="34" ry="5" fill="rgba(60,30,10,.22)"/>
      <path d="M50 58q-20 0-25 17l-7 43q32 6 64 0l-7-43q-5-17-25-17z" fill="${r.c}" stroke="${r.d}" stroke-width="2.4"/><path d="M50 60v58M43 60l7 12 7-12" fill="none" stroke="${r.d}" stroke-width="2"/><path d="M27 78q-8 14-4 24" fill="none" stroke="${r.d}" stroke-width="2"/>
      <path d="M70 72q10 4 9 13" fill="none" stroke="${r.d}" stroke-width="11" stroke-linecap="round"/><path d="M70 72q10 4 9 13" fill="none" stroke="${r.c}" stroke-width="7.5" stroke-linecap="round"/>${it}<circle cx="78" cy="${s.i === 0 ? 77 : s.i === 1 ? 83 : 78}" r="5" fill="${sk}" stroke="#7b4626" stroke-width="1.4"/>
      <circle cx="31" cy="43" r="4.5" fill="${sk}"/><circle cx="69" cy="43" r="4.5" fill="${sk}"/><ellipse cx="50" cy="43" rx="19" ry="20" fill="${sk}" stroke="#7b4626" stroke-width="1.6"/>
      ${s.b ? '<path d="M31 45q1 25 19 27 18-2 19-27-4 8-11 7-8-4-16 0-7 1-11-7z" fill="#43291a"/><path d="M45 57q5 3.5 10 0" fill="none" stroke="#e7a98a" stroke-width="2.4" stroke-linecap="round"/>' : '<path d="M43 54q7 6 14 0" fill="none" stroke="#7b2f1e" stroke-width="2.4" stroke-linecap="round"/><path d="M40 50q5-4 10-.5 5-3.5 10 .5" fill="none" stroke="#43291a" stroke-width="2.6" stroke-linecap="round"/>'}
      <circle cx="42" cy="40" r="4.3" fill="#fff"/><circle cx="58" cy="40" r="4.3" fill="#fff"/><circle cx="${42 + look}" cy="40.5" r="2.3" fill="#2b170c"/><circle cx="${58 + look}" cy="40.5" r="2.3" fill="#2b170c"/><path d="M37 34q5-3 9 0M54 34q4-3 9 0" fill="none" stroke="#43291a" stroke-width="2.4" stroke-linecap="round"/><path d="M50 42q3 5-1 6" fill="none" stroke="#8a5230" stroke-width="1.6"/>
      <path d="M28 33q-5-22 22-24 27 2 22 24-22-9-44 0z" fill="${t.c}" stroke="${t.d}" stroke-width="2.2"/><path d="M29 29q22-15 42-3M33 19q18-6 37 8M44 10q14 4 24 14" fill="none" stroke="${t.d}" stroke-width="1.8"/><circle cx="50" cy="24" r="3.2" fill="#e9b949" stroke="${t.d}" stroke-width="1"/></svg>`;
  }
  /* قضية جديدة: مشتبه فيهم مختلفين + شهادات توصل لواحد بس، وكل شهادة بتبرّئ حد */
  function newCase(N, K, hard) {
    const all = []; TUR.forEach((_, t) => ROB.forEach((_, r) => BRD.forEach((_, b) => ITM.forEach((_, i) => all.push({ t, r, b, i })))));
    for (let tr = 0; tr < 4000; tr++) {
      const S = A.pick(all, N).map((s, p) => ({ ...s, p, k: Math.floor(Math.random() * 3), e: Math.random() < .5 }));
      const X = S[Math.floor(Math.random() * N)], C = [];
      TUR.forEach((d, v) => C.push({ g: 't', y: v === X.t, x: v === X.t ? d.y : d.n, f: (s) => (s.t === v) === (X.t === v) }));
      ROB.forEach((d, v) => C.push({ g: 'r', y: v === X.r, x: v === X.r ? d.y : d.n, f: (s) => (s.r === v) === (X.r === v) }));
      ITM.forEach((d, v) => C.push({ g: 'i', y: v === X.i, x: v === X.i ? d.y : d.n, f: (s) => (s.i === v) === (X.i === v) }));
      C.push({ g: 'b', y: 1, x: BRD[X.b].y, f: (s) => s.b === X.b });
      if (hard) {
        const near = (s, v) => S.some((o) => Math.abs(o.p - s.p) === 1 && o.i === v);
        ITM.forEach((d, v) => { if (near(X, v)) C.push({ g: 'n', x: d.b, f: (s) => near(s, v) }); });
      }
      const cs = A.shuffle(C).filter((c, j, a) => a.findIndex((o) => o.g === c.g) === j).slice(0, K);
      if (cs.length < K || (hard && !cs.some((c) => c.g === 'n')) || cs.filter((c) => c.y).length > (hard ? 1 : 2)) continue;
      let L = S, ok = true;
      cs.forEach((c, j) => { const M = L.filter(c.f); if (M.length === L.length || (j < K - 1 && M.length < 2)) ok = false; L = M; });
      if (ok && L.length === 1) return { S, X, cs };
    }
    return newCase(N, K, false);
  }
  A.GAMES.judge = {
    rounds: 5, newCase, man,
    round(r, api) {
      const [N, K, hard] = [[5, 3, false], [6, 3, false], [6, 4, false], [7, 4, true], [8, 4, true]][r];
      const { S, X, cs } = newCase(N, K, hard); const out = new Set(); let heard = 1, locked = false;
      const box = document.createElement('div'); box.className = 'jd' + (r ? ' later' : '');
      box.innerHTML = `<div class="jd-top"><div class="jd-judge" style="background-image:url(${A.img('c20_22')})"></div>
        <div class="jd-say"><p>${say(L4('الصندوق الأزرق اتسرق! اسمع الشهود، ودوس على كل بريء عشان يخرج، لحد ما يفضل الحرامي.', 'The blue box was stolen! Listen to the witnesses and tap every innocent man to send him out, until only the thief is left.', 'Le coffre bleu a été volé ! Écoute les témoins et touche chaque innocent pour le faire sortir, jusqu’à ce qu’il ne reste que le voleur.', 'Das blaue Kästchen wurde gestohlen! Hör die Zeugen an und tippe jeden Unschuldigen an, bis nur der Dieb übrig bleibt.'))}</p><div class="jd-cl"></div></div></div>
        <div class="jd-row" style="--n:${N}">${S.map((s, i) => `<button class="jd-m" data-i="${i}">${man(s)}<i>✓</i></button>`).join('')}</div>
        <div class="jd-act"><button class="btn teal jd-more"></button><button class="btn jd-acc">⚖️ ${say(L4('هو ده الحرامي!', 'He is the thief!', 'C’est lui le voleur !', 'Er ist der Dieb!'))}</button></div>`;
      api.body.append(box);
      const cl = A.$('.jd-cl', box), more = A.$('.jd-more', box), acc = A.$('.jd-acc', box), ms = A.$$('.jd-m', box);
      const draw2 = () => {
        cl.innerHTML = cs.slice(0, heard).map((c, i) => `<span class="${i === heard - 1 ? 'new' : ''}">${WIT[i]} ${say(c.x)}</span>`).join('');
        more.innerHTML = `📣 ${say(L4('الشاهد اللي بعده', 'Next witness', 'Témoin suivant', 'Nächster Zeuge'))} (${heard}/${K})`; more.disabled = heard >= K;
        ms.forEach((m, i) => m.classList.toggle('out', out.has(i)));
        acc.disabled = out.size !== N - 1;
      };
      more.addEventListener('click', () => { if (locked || heard >= K) return; heard++; SFX.click(); draw2(); });
      ms.forEach((m, i) => m.addEventListener('click', () => {
        if (locked) return; if (out.has(i)) out.delete(i); else if (out.size < N - 1) out.add(i); SFX.click(); draw2();
      }));
      acc.addEventListener('click', () => {
        if (locked || out.size !== N - 1) return; const i = S.findIndex((_, j) => !out.has(j));
        if (S[i] === X) { locked = true; ms[i].classList.add('thief'); api.ok(T(L4('برافو! رجّعت الصندوق لجابر', 'Well done! Gaber has his box back', 'Bravo ! Jaber a retrouvé son coffre', 'Bravo! Jaber hat sein Kästchen zurück'))); api.next(2000); } else {
          ms[i].classList.add('no'); setTimeout(() => ms[i].classList.remove('no'), 700);
          api.bad(T(L4('ده بريء! القاضي العادل ما يظلمش حد. راجع الشهادات', 'He is innocent! A fair judge wrongs no one. Check the clues again', 'Il est innocent ! Un juge juste ne lèse personne. Relis les témoignages', 'Er ist unschuldig! Ein gerechter Richter tut niemandem Unrecht. Prüfe die Aussagen'))); heard = K; out.clear(); setTimeout(draw2, 750);
        }
      });
      draw2();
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

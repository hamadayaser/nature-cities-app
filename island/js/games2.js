/* ===== الألعاب 8–14 ===== */
(function () {
  'use strict';
  const A = window.App;
  const T = (a) => A.tr(a);
  const L4 = (ar, en, fr, de) => [ar, en, fr, de];
  const say = (arr) => A.esc(T(arr));

  /* 8) جدة ولا ذئب؟ — اكتشف الفروق */
  let dSet;
  A.GAMES.diff = {
    rounds: 5, init() { dSet = A.pick(window.DIFFS, 5); },
    round(r, api) {
      const d = dSet[r]; const need = d.d.length; let found = 0;
      api.body.append(A.qbox(`${say(L4('اكتشف', 'Find', 'Trouve', 'Finde'))} ${need} ${say(L4('فروق في الصورة اللي على اليسار 👈', 'differences in the second picture', 'différences dans la 2ᵉ image', 'Unterschiede im zweiten Bild'))} <span class="pill" id="dcnt">0 / ${need}</span>`));
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:12px;width:100%;max-width:1200px;direction:ltr';
      const mk = (src, click) => `<div class="dpic" style="flex:1;position:relative;border-radius:16px;overflow:hidden;box-shadow:var(--sh);aspect-ratio:16/9;${click ? 'cursor:crosshair' : ''}"><img src="${src}" style="width:100%;height:100%;display:block" alt=""><svg viewBox="0 0 1000 562" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></svg></div>`;
      // الصورة الأصلية يمين في العربي، والمعدّلة اللي بيدوس عليها
      row.innerHTML = A.lang === 'ar' ? mk(`img/diff/${d.id}_b.webp`, 1) + mk(`img/diff/${d.id}_a.webp`, 0) : mk(`img/diff/${d.id}_a.webp`, 0) + mk(`img/diff/${d.id}_b.webp`, 1);
      const pics = A.$$('.dpic', row); const hit = new Set();
      const mark = (x, y, rad, ok) => pics.forEach((p) => {
        const s = A.$('svg', p); const c = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
        c.setAttribute('cx', x * 1000); c.setAttribute('cy', y * 562); c.setAttribute('rx', rad * 1000 * 1.25); c.setAttribute('ry', rad * 1000 * 1.25);
        c.setAttribute('fill', 'none'); c.setAttribute('stroke', ok ? '#22b864' : '#ff5252'); c.setAttribute('stroke-width', ok ? 7 : 5);
        s.appendChild(c); if (!ok) setTimeout(() => c.remove(), 600);
      });
      pics.forEach((p) => p.addEventListener('click', (e) => {
        const rc = p.getBoundingClientRect(); const x = (e.clientX - rc.left) / rc.width, y = (e.clientY - rc.top) / rc.height;
        let k = -1; d.d.forEach(([dx, dy, dr], i) => { const ddx = (x - dx), ddy = (y - dy) * 562 / 1000; if (Math.hypot(ddx, ddy) < dr * 1.6 + .02 && !hit.has(i)) k = i; });
        if (k >= 0) { hit.add(k); found++; mark(d.d[k][0], d.d[k][1], d.d[k][2], true); SFX.ok(); A.$('#dcnt', api.body).textContent = `${found} / ${need}`; if (found === need) { api.ok(); api.next(1200); } }
        else { mark(x, y, .03, false); api.bad(); }
      }));
      api.body.append(row);
    },
  };

  /* 9) سهم روبن هود */
  let aSet;
  A.GAMES.arrow = {
    rounds: 8, init() { aSet = A.pick(window.G_BANK, 8); },
    round(r, api) {
      const it = aSet[r]; const opts = it.o.map(T); const order = A.shuffle([0, 1, 2]);
      api.body.append(A.qbox(A.esc(T(it.q))));
      const field = document.createElement('div');
      field.style.cssText = `position:relative;width:min(100%,1000px);flex:1;min-height:200px;border-radius:24px;overflow:hidden;box-shadow:var(--sh);background:url(${A.img('c11_14')}) center/cover`;
      field.innerHTML = `<div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.35),transparent 60%)"></div>` + order.map((i, k) => `
        <button class="tgt" data-i="${i}" style="position:absolute;top:12%;left:${8 + k * 31}%;width:26%;display:flex;flex-direction:column;align-items:center;gap:6px">
          <span style="width:clamp(70px,16vh,120px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#ff5252 0 18%,#fff 18% 36%,#ff5252 36% 54%,#fff 54% 72%,#2b2350 72% 76%,#fff 76%);box-shadow:0 6px 0 rgba(0,0,0,.25);transition:transform .2s"></span>
          <b style="background:#fff;border-radius:12px;padding:4px 10px;font-weight:800;font-size:clamp(14px,2.6vh,19px);box-shadow:0 3px 0 rgba(0,0,0,.2)">${A.esc(opts[i])}</b></button>`).join('') +
        '<span class="arw" style="position:absolute;bottom:4%;left:47%;font-size:54px;transition:all .45s cubic-bezier(.3,.7,.4,1);transform:rotate(-45deg)">🏹</span>';
      let locked = false;
      A.$$('.tgt', field).forEach((b) => b.addEventListener('click', () => {
        if (locked) return;
        const fr = field.getBoundingClientRect(), br = A.$('span', b).getBoundingClientRect();
        const arw = A.$('.arw', field); arw.textContent = '➶'; arw.style.left = ((br.left + br.width / 2 - fr.left) / fr.width * 100 - 3) + '%'; arw.style.bottom = ((fr.bottom - br.bottom + br.height / 2) / fr.height * 100) + '%'; arw.style.color = '#7a4a1a';
        SFX.fx('wind');
        setTimeout(() => {
          if (+b.dataset.i === 0) { locked = true; A.$('span', b).style.transform = 'scale(1.18)'; api.ok(); api.next(1100); }
          else { A.$('span', b).style.filter = 'grayscale(1)'; b.style.pointerEvents = 'none'; api.bad(); setTimeout(() => { arw.style.left = '47%'; arw.style.bottom = '4%'; arw.textContent = '🏹'; }, 500); }
        }, 450);
      }));
      api.body.append(field);
    },
  };

  /* 10) عملاق ولا قزم؟ */
  let gSet;
  A.GAMES.giant = {
    rounds: 10, init() { gSet = A.shuffle(window.G_GULLIVER); },
    round(r, api) {
      const [tiny, txt] = gSet[r];
      api.body.append(A.qbox(A.esc(T(txt))));
      const row = document.createElement('div'); row.className = 'himg'; row.style.setProperty('--n', 2); row.style.maxWidth = '820px';
      row.innerHTML = `<button class="hcard" data-v="1"><div class="im" style="background-image:url(${A.img('c12_12')})"></div><b>🧍‍♂️ ${say(L4('جزيرة الأقزام', 'Island of tiny people', 'L’île des tout-petits', 'Insel der Winzlinge'))}</b></button>
        <button class="hcard" data-v="0"><div class="im" style="background-image:url(${A.img('c12_20')})"></div><b>🏔️ ${say(L4('جزيرة العمالقة', 'Island of giants', 'L’île des géants', 'Insel der Riesen'))}</b></button>`;
      let locked = false;
      A.$$('.hcard', row).forEach((b) => b.addEventListener('click', () => {
        if (locked) return; locked = true;
        if ((b.dataset.v === '1') === tiny) { b.classList.add('right'); api.ok(); } else { b.classList.add('wrong'); api.bad(); A.$$('.hcard', row).forEach((x) => x !== b && x.classList.add('right')); }
        api.next(1300);
      }));
      api.body.append(row);
    },
  };

  /* 11) كبرت ولا صغرت؟ */
  let alSet, aliceSize = 1;
  A.GAMES.alice = {
    rounds: 8, init() { alSet = A.shuffle(window.G_ALICE); aliceSize = 1; },
    round(r, api) {
      const [need, txt] = alSet[r];
      const scene = document.createElement('div');
      scene.style.cssText = `position:relative;width:min(100%,900px);flex:1;min-height:180px;border-radius:24px;overflow:hidden;box-shadow:var(--sh);background:url(${A.img('c13_26')}) center/cover`;
      scene.innerHTML = `<div style="position:absolute;inset:0;background:rgba(255,255,255,.25)"></div><div class="al" style="position:absolute;bottom:6%;left:50%;font-size:70px;transform:translateX(-50%) scale(${aliceSize});transform-origin:bottom center;transition:transform .9s cubic-bezier(.3,1.5,.5,1)">👧</div>`;
      api.body.append(A.qbox(`${A.esc(T(txt))}<br><small style="color:var(--ink2)">${say(L4('ماذا تفعل أليس؟', 'What should Alice do?', 'Que doit faire Alice ?', 'Was soll Alice tun?'))}</small>`), scene);
      const row = document.createElement('div'); row.className = 'opts';
      row.innerHTML = `<button class="opt" data-v="big">🧪 ${say(L4('تشرب من الزجاجة السحرية فتكبر', 'Drink from the magic bottle and grow', 'Boire la bouteille magique et grandir', 'Aus der Zauberflasche trinken und wachsen'))}</button>
        <button class="opt" data-v="small">🍄 ${say(L4('تأكل من الفطر فتصغر', 'Nibble the mushroom and shrink', 'Croquer le champignon et rapetisser', 'Vom Pilz knabbern und schrumpfen'))}</button>`;
      let locked = false;
      A.$$('.opt', row).forEach((b) => b.addEventListener('click', () => {
        if (locked) return; locked = true;
        aliceSize = b.dataset.v === 'big' ? 2.3 : .45; A.$('.al', scene).style.transform = `translateX(-50%) scale(${aliceSize})`; SFX.fx(b.dataset.v === 'big' ? 'magic' : 'boing');
        setTimeout(() => { if (b.dataset.v === need) { b.classList.add('right'); api.ok(); } else { b.classList.add('wrong'); api.bad(); } aliceSize = 1; api.next(1300); }, 700);
      }));
      api.body.append(row);
    },
  };

  /* 12) كواكب الأمير الصغير */
  let pSet;
  A.GAMES.planets = {
    rounds: 8, init() { pSet = A.shuffle(window.G_PLANETS); },
    round(r, api) {
      const [im, txt] = pSet[r]; const wrong = A.pick(window.G_PLANETS.filter((p) => p[0] !== im), 2);
      const box = document.createElement('div'); box.style.cssText = 'display:flex;gap:16px;align-items:center;width:100%;max-width:1150px;flex:1;min-height:0';
      box.innerHTML = `<div style="flex:1.1;align-self:stretch;border-radius:22px;box-shadow:var(--sh);background:url(${A.img(im)}) center/cover"></div><div style="flex:1;display:flex;flex-direction:column;gap:14px;align-items:center"></div>`;
      const side = box.lastElementChild;
      side.append(A.qbox(say(L4('مين ده اللي قابله الأمير الصغير؟', 'Who did the Little Prince meet here?', 'Qui le Petit Prince a-t-il rencontré ici ?', 'Wen traf der kleine Prinz hier?'))));
      const o = A.textOpts(api, [T(txt), T(wrong[0][1]), T(wrong[1][1])], 0); o.style.flexDirection = 'column'; side.append(o);
      api.body.append(box);
    },
  };

  /* 13) الغرفة الأربعين */
  let rSet;
  A.GAMES.room40 = {
    rounds: 10, init() { rSet = A.pick(window.G_BANK, 10); },
    round(r, api) {
      const it = rSet[r];
      const doors = document.createElement('div'); doors.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;justify-content:center';
      doors.innerHTML = Array.from({ length: 10 }, (_, i) => `<span style="width:clamp(34px,6.5vh,50px);height:clamp(46px,9vh,70px);border-radius:10px 10px 4px 4px;display:grid;place-items:center;font-size:clamp(16px,3vh,24px);background:${i < r ? 'linear-gradient(#ffe58a,#f5b335)' : '#7a4a2a'};box-shadow:0 4px 0 rgba(0,0,0,.25);${i === r ? 'outline:3px solid var(--coral)' : ''}">${i < r ? '✨' : '🗝️'}</span>`).join('');
      api.body.append(doors, A.qbox(`🗝️ ${r + 1} — ${A.esc(T(it.q))}`), A.textOpts(api, it.o.map(T), 0));
    },
    endExtra() {
      const h = window.STORY.quotes[A.lang].find((q) => q[0] === 'hassan');
      return `<div style="display:flex;gap:12px;align-items:center;max-width:620px;text-align:start"><div style="width:150px;flex:none;aspect-ratio:16/10;border-radius:14px;background:url(${A.img('c15_22')}) center/cover;box-shadow:0 0 0 4px var(--gold)"></div><p style="font-size:15px">✨ ${A.esc(h[1])}</p></div>`;
    },
  };

  /* 14) رسام الجزيرة — فرشاة سحرية بترجّع ألوان الرسمة، أو ألوان حرة */
  A.GAMES.paint = {
    rounds: 1, noScore: true,
    round(r, api) {
      let page = 0, tool = 'magic', color = '#ff6b5b', size = 34, cleanup;
      const cols = ['magic', '#ff6b5b', '#f5b335', '#ffd76a', '#22b864', '#1fb5a3', '#3aa8ff', '#7b5cff', '#ff6fae', '#8a5a2b', '#ffffff'];
      const wrap = document.createElement('div'); wrap.className = 'paintwrap';
      wrap.innerHTML = `<div class="palette">${cols.map((c) => c === 'magic' ? '<button class="tool on" data-c="magic" title="magic">🪄</button>' : `<button class="sw" data-c="${c}" style="background:${c}"></button>`).join('')}
        <button class="tool" data-s="18">•</button><button class="tool" data-s="34">●</button><button class="tool" data-s="60">⬤</button></div>
        <div class="paintcv"><canvas></canvas></div>
        <div class="palette"><button class="tool" id="pPrev">◀</button><button class="tool" id="pNext">▶</button><button class="tool" id="pClr">🧽</button><button class="tool" id="pDone" style="background:var(--ok);color:#fff">✔</button></div>`;
      api.body.append(A.qbox(say(L4('لوّن الرسمة بالفرشاة السحرية 🪄 أو بالألوان اللي تحبها!', 'Color the picture with the magic brush 🪄 or your own colors!', 'Colorie avec le pinceau magique 🪄 ou tes couleurs !', 'Male mit dem Zauberpinsel 🪄 oder deinen Farben!'))), wrap);
      const cv = A.$('canvas', wrap), ctx = cv.getContext('2d');
      const src = new Image(), gray = document.createElement('canvas'), paint = document.createElement('canvas'), magicL = document.createElement('canvas');
      let W = 1200, H = 675;
      function load() {
        src.onload = () => {
          W = cv.width = gray.width = paint.width = magicL.width = 1200; H = cv.height = gray.height = paint.height = magicL.height = 675;
          const g = gray.getContext('2d'); g.drawImage(src, 0, 0, W, H);
          const d = g.getImageData(0, 0, W, H); const a = d.data;
          for (let i = 0; i < a.length; i += 4) { const y = .3 * a[i] + .59 * a[i + 1] + .11 * a[i + 2]; const v = 255 - (255 - y) * .55; a[i] = a[i + 1] = a[i + 2] = v; }
          g.putImageData(d, 0, 0); paint.getContext('2d').clearRect(0, 0, W, H); magicL.getContext('2d').clearRect(0, 0, W, H); render(); fit();
        };
        src.src = A.img(window.PAINT[page]);
      }
      function fit() { const box = A.$('.paintcv', wrap).getBoundingClientRect(); const s = Math.min(box.width / W, box.height / H); cv.style.width = W * s + 'px'; cv.style.height = H * s + 'px'; }
      function render() { ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(gray, 0, 0); ctx.drawImage(magicL, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(paint, 0, 0); ctx.globalCompositeOperation = 'source-over'; }
      let drawing = false, last = null;
      const pos = (e) => { const rc = cv.getBoundingClientRect(); return { x: (e.clientX - rc.left) / rc.width * W, y: (e.clientY - rc.top) / rc.height * H }; };
      function stroke(p) {
        const pc = paint.getContext('2d'); pc.lineCap = 'round'; pc.lineJoin = 'round'; pc.lineWidth = size;
        if (tool === 'magic') { pc.save(); pc.beginPath(); pc.moveTo(last.x, last.y); pc.lineTo(p.x, p.y); pc.lineWidth = size * 1.6; pc.strokeStyle = '#000'; pc.globalCompositeOperation = 'source-over';
          // نرسم الرسمة الأصلية جوه الضربة
          pc.restore(); pc.save(); pc.beginPath(); pc.moveTo(last.x, last.y); pc.lineTo(p.x, p.y); pc.lineWidth = size * 1.6; pc.lineCap = 'round';
          const tmp = magicTmp; const tc = tmp.getContext('2d'); tc.clearRect(0, 0, W, H); tc.lineCap = 'round'; tc.lineWidth = size * 1.6; tc.strokeStyle = '#000'; tc.beginPath(); tc.moveTo(last.x, last.y); tc.lineTo(p.x, p.y); tc.stroke();
          tc.globalCompositeOperation = 'source-in'; tc.drawImage(src, 0, 0, W, H); tc.globalCompositeOperation = 'source-over';
          pc.restore(); magicL.getContext('2d').drawImage(tmp, 0, 0);
        } else { pc.strokeStyle = color; pc.globalAlpha = .55; pc.beginPath(); pc.moveTo(last.x, last.y); pc.lineTo(p.x, p.y); pc.stroke(); pc.globalAlpha = 1; }
        last = p; render();
      }
      const magicTmp = document.createElement('canvas'); magicTmp.width = 1200; magicTmp.height = 675;
      cv.addEventListener('pointerdown', (e) => { drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); stroke(pos(e)); });
      cv.addEventListener('pointermove', (e) => { if (drawing) stroke(pos(e)); });
      const up = () => { drawing = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
      A.$$('.palette [data-c]', wrap).forEach((b) => b.addEventListener('click', () => { A.$$('.palette [data-c]', wrap).forEach((x) => x.classList.remove('on')); b.classList.add('on'); tool = b.dataset.c === 'magic' ? 'magic' : 'color'; color = b.dataset.c; SFX.click(); }));
      A.$$('.palette [data-s]', wrap).forEach((b) => b.addEventListener('click', () => { size = +b.dataset.s; SFX.click(); }));
      A.$('#pPrev', wrap).addEventListener('click', () => { page = (page + window.PAINT.length - 1) % window.PAINT.length; load(); });
      A.$('#pNext', wrap).addEventListener('click', () => { page = (page + 1) % window.PAINT.length; load(); });
      A.$('#pClr', wrap).addEventListener('click', () => { paint.getContext('2d').clearRect(0, 0, W, H); magicL.getContext('2d').clearRect(0, 0, W, H); render(); });
      A.$('#pDone', wrap).addEventListener('click', () => { A.SV.colored[window.PAINT[page]] = 1; A.save(); A.confetti(50); api.ok(A.t('great')); api.next(600); });
      const ro = new ResizeObserver(fit); ro.observe(A.$('.paintcv', wrap));
      load();
      return () => ro.disconnect();
    },
    scoreFn() { return 1; },
  };
})();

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
      row.style.cssText = 'display:flex;gap:12px;width:100%;max-width:min(1200px,calc((100vh - 245px) * 3.55));direction:ltr';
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
        let k = -1, bd = 9; d.d.forEach(([dx, dy, dr], i) => { const q = Math.hypot(x - dx, (y - dy) * 562 / 1000); if (!hit.has(i) && q < dr * 1.6 + .02 && q < bd) { k = i; bd = q; } });
        if (k >= 0) { clearHint(); hit.add(k); found++; mark(d.d[k][0], d.d[k][1], d.d[k][2], true); SFX.ok(); A.$('#dcnt', api.body).textContent = `${found} / ${need}`; if (found === need) { api.ok(); api.next(1200); } }
        else { mark(x, y, .03, false); api.bad(); }
      }));
      // 💡 مساعدة: أول دوسة تورّي المنطقة، وتاني دوسة تحدد مكان الفرق بالظبط
      let hk = -1, step = 0, hel = [];
      function clearHint() { hel.forEach((c) => c.remove()); hel = []; hk = -1; step = 0; }
      const hint = document.createElement('button'); hint.className = 'btn alt dhint'; hint.style.cssText = 'margin-top:4px';
      hint.innerHTML = `💡 ${say(L4('ساعدني', 'Help me', 'Aide-moi', 'Hilf mir'))}`;
      hint.addEventListener('click', () => {
        if (found >= need) return; SFX.click();
        if (hk < 0) { hk = d.d.findIndex((_, i) => !hit.has(i)); step = 1; } else step = 2;
        hel.forEach((c) => c.remove()); const [dx, dy, dr] = d.d[hk];
        const rad = step === 1 ? .15 : dr * 1.25, off = step === 1 ? .05 : 0;
        hel = pics.map((p) => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
          c.setAttribute('cx', (dx + (dx > .5 ? -off : off)) * 1000); c.setAttribute('cy', (dy + (dy > .5 ? -off : off)) * 562); c.setAttribute('rx', rad * 1000); c.setAttribute('ry', rad * 1000);
          c.setAttribute('fill', 'rgba(255,213,74,.16)'); c.setAttribute('stroke', '#ffc107'); c.setAttribute('stroke-width', 8); c.setAttribute('stroke-dasharray', '22 14'); c.setAttribute('class', 'hintc'); A.$('svg', p).appendChild(c); return c; });
      });
      api.body.append(row, hint);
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
      const box = document.createElement('div'); box.style.cssText = 'display:flex;gap:16px;align-items:stretch;width:100%;max-width:1150px;flex:1;min-height:0';
      box.innerHTML = `<div style="flex:1.15;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center"><div class="frm" style="border-radius:22px;box-shadow:var(--sh);background:url(${A.img(im)}) center/cover"></div></div><div style="${A.sideCol}"></div>`;
      A.frame169(box.firstElementChild, A.$('.frm', box));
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

  /* 14) رسام الجزيرة — صفحات تلوين بخطوط تقيلة: دوسة تلوّن المساحة كلها، أو فرشاة */
  A.GAMES.paint = {
    rounds: 1, noScore: true,
    round(r, api) {
      let page = 0, tool = 'fill', color = '#ff6b5b', size = 22;
      const cols = ['#ff6b5b', '#ff9f43', '#ffd76a', '#22b864', '#9be15d', '#1fb5a3', '#3aa8ff', '#1e3a8a', '#7b5cff', '#ff6fae', '#f3c6a5', '#8a5a2b', '#9aa0a6', '#ffffff'];
      const wrap = document.createElement('div'); wrap.className = 'paintwrap';
      wrap.innerHTML = `<div class="palette">${cols.map((c, i) => `<button class="sw${i === 0 ? ' on' : ''}" data-c="${c}" style="background:${c}"></button>`).join('')}</div>
        <div class="paintcv"><canvas></canvas></div>
        <div class="palette"><button class="tool on" data-t="fill" title="fill">🪣</button><button class="tool" data-t="brush" title="brush">🖌️</button><button class="tool" id="pUndo">↩️</button><button class="tool" id="pPrev">◀</button><button class="tool" id="pNext">▶</button><button class="tool" id="pClr">🧽</button><button class="tool" id="pDone" style="background:var(--ok);color:#fff">✔</button></div>`;
      const qb = A.qbox(say(L4('دوس على أي مساحة 🪣 تتلوّن كلها، أو لوّن بالفرشاة 🖌️', 'Tap any area 🪣 to fill it, or use the brush 🖌️', 'Touche une zone 🪣 pour la colorier, ou prends le pinceau 🖌️', 'Tippe auf eine Fläche 🪣 zum Ausmalen oder nimm den Pinsel 🖌️')));
      qb.style.fontSize = '14px'; qb.style.padding = '6px 14px'; api.body.append(qb, wrap);
      const cv = A.$('canvas', wrap), ctx = cv.getContext('2d');
      const W = 1280, H = 720; cv.width = W; cv.height = H;
      const line = document.createElement('canvas'), fill = document.createElement('canvas'); line.width = fill.width = W; line.height = fill.height = H;
      const lc = line.getContext('2d'), fc = fill.getContext('2d', { willReadFrequently: true });
      let labels = null, hist = [];
      function load() {
        const im = new Image();
        im.onload = () => {
          lc.clearRect(0, 0, W, H); lc.fillStyle = '#fff'; lc.fillRect(0, 0, W, H); lc.drawImage(im, 0, 0, W, H);
          const d = lc.getImageData(0, 0, W, H).data; const wall = new Uint8Array(W * H);
          for (let i = 0, j = 0; j < W * H; i += 4, j++) wall[j] = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) < 150 ? 1 : 0;
          // نتخن الخطوط بكسل عشان الفجوات الصغيرة ما تسرّبش اللون
          const w2 = wall.slice();
          for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (wall[k]) { w2[k - 1] = w2[k + 1] = w2[k - W] = w2[k + W] = 1; } }
          labels = new Int32Array(W * H).fill(-1); let n = 0; const st = new Int32Array(W * H);
          for (let k0 = 0; k0 < W * H; k0++) {
            if (w2[k0] || labels[k0] >= 0) continue;
            let sp = 0; st[sp++] = k0; labels[k0] = n;
            while (sp) { const k = st[--sp]; const x = k % W; const nb = [x > 0 ? k - 1 : -1, x < W - 1 ? k + 1 : -1, k - W, k + W];
              for (const q of nb) if (q >= 0 && q < W * H && !w2[q] && labels[q] < 0) { labels[q] = n; st[sp++] = q; } }
            n++;
          }
          fc.fillStyle = '#fff'; fc.fillRect(0, 0, W, H); hist = []; render(); fit();
        };
        im.src = 'img/paint/' + window.PAINT[page] + '.webp';
      }
      function fit() { const box = A.$('.paintcv', wrap).getBoundingClientRect(); const s = Math.min(box.width / W, box.height / H); cv.style.width = W * s + 'px'; cv.style.height = H * s + 'px'; }
      function render() { ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(fill, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(line, 0, 0); ctx.globalCompositeOperation = 'source-over'; }
      const snap = () => { hist.push(fc.getImageData(0, 0, W, H)); if (hist.length > 15) hist.shift(); };
      function bucket(x, y) {
        if (!labels) return; let k = (y | 0) * W + (x | 0); let L = labels[k];
        if (L < 0) { // دوسة على خط: ندوّر على أقرب مساحة
          for (let r = 1; r < 8 && L < 0; r++) for (const [dx, dy] of [[r, 0], [-r, 0], [0, r], [0, -r]]) { const q = ((y | 0) + dy) * W + (x | 0) + dx; if (q >= 0 && q < W * H && labels[q] >= 0) { L = labels[q]; break; } }
          if (L < 0) return;
        }
        snap();
        const img = fc.getImageData(0, 0, W, H), a = img.data; const c = parseInt(color.slice(1), 16), R = c >> 16, G = (c >> 8) & 255, B = c & 255;
        for (let j = 0, i = 0; j < labels.length; j++, i += 4) if (labels[j] === L) { a[i] = R; a[i + 1] = G; a[i + 2] = B; }
        // نلوّن حواف الخط اللي حوالين المساحة عشان مايفضلش خط أبيض
        for (let j = W; j < labels.length - W; j++) if (labels[j] < 0 && (labels[j - 1] === L || labels[j + 1] === L || labels[j - W] === L || labels[j + W] === L)) { const i = j * 4; a[i] = R; a[i + 1] = G; a[i + 2] = B; }
        fc.putImageData(img, 0, 0); render(); SFX.pop();
      }
      let drawing = false, last = null;
      const pos = (e) => { const rc = cv.getBoundingClientRect(); return { x: (e.clientX - rc.left) / rc.width * W, y: (e.clientY - rc.top) / rc.height * H }; };
      function stroke(p) { fc.lineCap = 'round'; fc.lineJoin = 'round'; fc.lineWidth = size; fc.strokeStyle = color; fc.beginPath(); fc.moveTo(last.x, last.y); fc.lineTo(p.x, p.y); fc.stroke(); last = p; render(); }
      cv.addEventListener('pointerdown', (e) => { const p = pos(e); if (tool === 'fill') { bucket(p.x, p.y); return; } snap(); drawing = true; last = p; cv.setPointerCapture(e.pointerId); stroke(p); });
      cv.addEventListener('pointermove', (e) => { if (drawing) stroke(pos(e)); });
      const up = () => { drawing = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
      A.$$('.palette .sw', wrap).forEach((b) => b.addEventListener('click', () => { A.$$('.palette .sw', wrap).forEach((x) => x.classList.remove('on')); b.classList.add('on'); color = b.dataset.c; SFX.click(); }));
      A.$$('.palette [data-t]', wrap).forEach((b) => b.addEventListener('click', () => { A.$$('.palette [data-t]', wrap).forEach((x) => x.classList.remove('on')); b.classList.add('on'); tool = b.dataset.t; SFX.click(); }));
      A.$('#pUndo', wrap).addEventListener('click', () => { const h = hist.pop(); if (h) { fc.putImageData(h, 0, 0); render(); } });
      A.$('#pPrev', wrap).addEventListener('click', () => { page = (page + window.PAINT.length - 1) % window.PAINT.length; load(); });
      A.$('#pNext', wrap).addEventListener('click', () => { page = (page + 1) % window.PAINT.length; load(); });
      A.$('#pClr', wrap).addEventListener('click', () => { snap(); fc.fillStyle = '#fff'; fc.fillRect(0, 0, W, H); render(); });
      A.$('#pDone', wrap).addEventListener('click', () => { A.SV.colored[window.PAINT[page]] = 1; A.save(); A.confetti(50); api.ok(A.t('great')); api.next(600); });
      const ro = new ResizeObserver(fit); ro.observe(A.$('.paintcv', wrap));
      load();
      return () => ro.disconnect();
    },
    scoreFn() { return 1; },
  };
})();

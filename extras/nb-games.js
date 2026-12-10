/* ===== الألعاب العشر ===== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const uniq = () => VOCAB.filter((w) => VOCAB.filter((x) => x.e === w.e).length === 1);
  const W = (w, a) => w[a.L] || w.en;
  const dirOf = (a) => LANGS[a.L].dir;
  const starsBy = (v, a, b) => (v >= a ? 3 : v >= b ? 2 : 1); // أعلى أفضل
  const starsLow = (v, a, b) => (v <= a ? 3 : v <= b ? 2 : 1); // أقل أفضل
  const G = (window.GAME_IMPL = {});

  /* 1) طابق الكلمة */
  G.match = (a) => {
    const rounds = 2; let round = 0, mistakes = 0, total = 0;
    function start() {
      const set = a.shuffle(uniq()).slice(0, 6); let selE = null, selW = null, left = set.length;
      const wordsOrder = a.shuffle(set);
      a.root.innerHTML = '<div class="pairs"><div class="col" id="c1">' + set.map((w) => '<div class="card em pic" data-id="' + w.id + '">' + (window.NBPic ? NBPic(w.id) : w.e) + '</div>').join('') + '</div><div class="col" id="c2">' + wordsOrder.map((w) => '<div class="card" dir="' + dirOf(a) + '" data-id="' + w.id + '">' + a.esc(W(w, a)) + '</div>').join('') + '</div></div>';
      a.hud('<span>' + (round + 1) + '/' + rounds + '</span><span>✖ ' + mistakes + '</span>');
      a.root.onclick = (e) => {
        const c = e.target.closest('.card'); if (!c || c.classList.contains('ok')) return;
        const isE = c.classList.contains('em');
        $$(isE ? '#c1 .card' : '#c2 .card', a.root).forEach((x) => x.classList.remove('sel')); c.classList.add('sel');
        if (isE) selE = c; else selW = c;
        if (selE && selW) {
          if (selE.dataset.id === selW.dataset.id) { selE.classList.remove('sel'); selW.classList.remove('sel'); selE.classList.add('ok'); selW.classList.add('ok'); a.sfx('ok'); a.speak(selW.textContent, a.L); left--; }
          else { mistakes++; a.sfx('bad'); [selE, selW].forEach((x) => { x.classList.remove('sel'); x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 450); }); a.hud('<span>' + (round + 1) + '/' + rounds + '</span><span>✖ ' + mistakes + '</span>'); }
          selE = selW = null;
          if (!left) { round++; total += 6; if (round >= rounds) setTimeout(() => a.finish(starsLow(mistakes, 3, 7), '✖ ' + mistakes), 500); else setTimeout(start, 600); }
        }
      };
    }
    start();
  };

  /* 2) الذاكرة */
  G.memory = (a) => {
    const set = a.shuffle(uniq()).slice(0, 8); let cards = [];
    set.forEach((w) => { cards.push({ id: w.id, k: 'e', v: w.e }); cards.push({ id: w.id, k: 'w', v: W(w, a) }); });
    cards = a.shuffle(cards); let open = [], moves = 0, found = 0, lock = false;
    a.root.innerHTML = '<div class="mem">' + cards.map((c, i) => '<div class="mc" data-i="' + i + '"><div class="bk">❓</div><div class="fr ' + (c.k === 'w' ? 'tx' : 'pic') + '" dir="' + dirOf(a) + '">' + (c.k === 'e' && window.NBPic ? NBPic(c.id) : a.esc(c.v)) + '</div></div>').join('') + '</div>';
    a.hud('<span>' + a.t('moves') + ': 0</span>');
    a.root.onclick = (e) => {
      const el = e.target.closest('.mc'); if (!el || lock || el.classList.contains('f')) return;
      el.classList.add('f'); open.push(+el.dataset.i); a.sfx('pop');
      if (open.length === 2) {
        moves++; a.hud('<span>' + a.t('moves') + ': ' + moves + '</span>');
        const [x, y] = open; const ok = cards[x].id === cards[y].id; lock = true;
        setTimeout(() => {
          if (ok) { [x, y].forEach((i) => $$('.mc', a.root)[i].classList.add('m')); a.sfx('ok'); found++; if (found === set.length) setTimeout(() => a.finish(starsLow(moves, 14, 20), a.t('moves') + ': ' + moves), 500); }
          else [x, y].forEach((i) => $$('.mc', a.root)[i].classList.remove('f'));
          open = []; lock = false;
        }, ok ? 450 : 900);
      }
    };
  };

  /* 3) اختبر معلوماتك */
  G.quiz = (a) => {
    const qs = a.shuffle(QUIZ).slice(0, 8); let i = 0, score = 0;
    function next() {
      if (i >= qs.length) { a.finish(starsBy(score, 7, 5), score + '/' + qs.length); return; }
      const q = qs[i]; const opts = a.shuffle(q.o.map((o, k) => ({ o, ok: k === 0 })));
      a.hud('<span>' + (i + 1) + '/' + qs.length + '</span><span>⭐ ' + score + '</span>');
      a.root.innerHTML = '<div class="qbox"><div class="qq">' + a.esc(a.lg(q.q)) + '</div><div class="opts">' + opts.map((x, k) => '<button class="opt" data-k="' + k + '">' + a.esc(a.lg(x.o)) + '</button>').join('') + '</div></div>';
      a.root.onclick = (e) => {
        const b = e.target.closest('.opt'); if (!b || b.dataset.d) return;
        $$('.opt', a.root).forEach((x) => (x.dataset.d = 1)); const k = +b.dataset.k;
        if (opts[k].ok) { b.classList.add('right'); score++; a.sfx('ok'); } else { b.classList.add('wrong'); $$('.opt', a.root)[opts.findIndex((x) => x.ok)].classList.add('right'); a.sfx('bad'); }
        i++; setTimeout(next, 1500);
      };
    }
    next();
  };

  /* 4) الاختلافات */
  G.diff = (a) => {
    let seen = []; try { seen = JSON.parse(localStorage.getItem('nbDiffSeen') || '[]'); } catch (e) { /* ignore */ }
    let pool = DIFFS.filter((x) => !seen.includes(x.id)); if (!pool.length) { pool = DIFFS; seen = []; }
    const d = a.shuffle(pool)[0]; seen.push(d.id); try { localStorage.setItem('nbDiffSeen', JSON.stringify(seen)); } catch (e) { /* ignore */ }
    let found = []; let mistakes = 0;  // كل مرة صورة جديدة لحد ما الصور كلها تخلص
    a.root.innerHTML = '<div class="diff"><div class="dimg" data-s="a"><img src="img/diff/' + d.id + '_a.webp" alt=""></div><div class="dimg" data-s="b"><img src="img/diff/' + d.id + '_b.webp" alt=""></div></div>';
    const upd = () => a.hud('<span>' + a.t('found') + ' ' + found.length + '/5</span><span>✖ ' + mistakes + '</span>'); upd();
    a.root.onclick = (e) => {
      const box = e.target.closest('.dimg'); if (!box) return;
      const r = box.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const hit = d.spots.findIndex((s, i) => !found.includes(i) && Math.hypot((x - s[0]) * d.w, (y - s[1]) * d.h) < s[2] * d.w * 1.5);
      if (hit >= 0) {
        found.push(hit); a.sfx('ok'); const s = d.spots[hit];
        $$('.dimg', a.root).forEach((b) => { const ring = document.createElement('div'); ring.className = 'ring'; const rr = b.getBoundingClientRect(); const sz = s[2] * 2 * rr.width / (rr.width / b.offsetWidth || 1); ring.style.cssText = 'left:' + s[0] * 100 + '%;top:' + s[1] * 100 + '%;width:' + s[2] * 2 * 100 * 1.0 + '%;height:' + (s[2] * 2 * d.w / d.h) * 100 + '%'; b.appendChild(ring); });
        upd(); if (found.length === 5) setTimeout(() => a.finish(starsLow(mistakes, 2, 5), '✖ ' + mistakes), 600);
      } else { mistakes++; a.sfx('bad'); box.classList.add('bad'); setTimeout(() => box.classList.remove('bad'), 400); upd(); }
    };
  };

  /* 5) رتّب الحروف */
  G.scramble = (a) => {
    const pool = a.shuffle(uniq().filter((w) => { const x = W(w, a).replace(/^(le |la |l’|les )/i, '').replace(/[ً-ٟ\s]/g, ''); return [...x].length >= 3 && [...x].length <= 8; })).slice(0, 6);
    let i = 0, mistakes = 0;
    function next() {
      if (i >= pool.length) { a.finish(starsLow(mistakes, 2, 6), '✖ ' + mistakes); return; }
      const w = pool[i]; const word = W(w, a).replace(/^(le |la |l’|les )/i, '').replace(/[ً-ٟ\s]/g, ''); const letters = [...word];
      let order = a.shuffle(letters.map((c, k) => ({ c, k }))); if (order.map((o) => o.c).join('') === word && letters.length > 2) order = order.reverse();
      const ans = [];
      a.hud('<span>' + (i + 1) + '/' + pool.length + '</span><span>✖ ' + mistakes + '</span>');
      const draw = () => {
        a.root.innerHTML = '<div class="qbox"><div class="bigem">' + w.e + '</div><div class="slots" dir="'+dirOf(a)+'" id="sl">' + letters.map((_, k) => '<div class="slot ' + (ans[k] ? 'f' : '') + '" data-a="' + k + '">' + (ans[k] ? ans[k].c : '') + '</div>').join('') + '</div><div class="slots" dir="'+dirOf(a)+'">' + order.map((o, k) => '<button class="tileL ' + (ans.includes(o) ? 'used' : '') + '" data-k="' + k + '">' + o.c + '</button>').join('') + '</div></div>';
      }; draw();
      a.root.onclick = (e) => {
        const tk = e.target.closest('.tileL'); const sl = e.target.closest('.slot.f');
        if (tk) { ans.push(order[+tk.dataset.k]); a.sfx('pop'); } else if (sl) ans.splice(+sl.dataset.a, 1); else return; draw();
        if (ans.length === letters.length) {
          if (ans.map((x) => x.c).join('') === word) { a.sfx('ok'); a.speak(W(w, a), a.L); i++; setTimeout(next, 1000); }
          else { mistakes++; a.sfx('bad'); $('#sl', a.root).classList.add('bad'); a.hud('<span>' + (i + 1) + '/' + pool.length + '</span><span>✖ ' + mistakes + '</span>'); setTimeout(() => { ans.length = 0; draw(); }, 600); }
        }
      };
    }
    next();
  };

  /* 6) ترتيب الرحلة */
  G.order = (a) => {
    const keys = Object.keys(TOWNS).map(Number).sort((x, y) => x - y);
    const start = Math.floor(Math.random() * (keys.length - 5)); const sel = keys.slice(start, start + 6).slice(0, 6);
    const items = a.shuffle(sel); let nextIdx = 0, mistakes = 0;
    a.root.innerHTML = '<div class="sub" style="text-align:center">' + a.esc(a.lg({ ar: 'اضغط المدن بالترتيب الذي زرناه به في الرحلة', en: 'Tap the places in the order we visited them', fr: 'Touche les lieux dans l’ordre de la visite', de: 'Tippe die Orte in der Reihenfolge unserer Reise an' })) + '</div><div class="order">' + items.map((k) => '<button class="ocard" data-k="' + k + '"><span style="font-size:44px">' + CH_EMOJI[k - 1] + '</span>' + a.esc(a.lg(TOWNS[k])) + '</button>').join('') + '</div>';
    const hud = () => a.hud('<span>' + nextIdx + '/' + sel.length + '</span><span>✖ ' + mistakes + '</span>'); hud();
    a.root.onclick = (e) => {
      const c = e.target.closest('.ocard'); if (!c || c.classList.contains('lock')) return;
      if (+c.dataset.k === sel[nextIdx]) { nextIdx++; c.classList.add('lock'); c.insertAdjacentHTML('afterbegin', '<span class="nb">' + nextIdx + '</span>'); a.sfx('ok'); hud(); if (nextIdx === sel.length) setTimeout(() => a.finish(starsLow(mistakes, 1, 4), '✖ ' + mistakes), 600); }
      else { mistakes++; a.sfx('bad'); c.animate([{ transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], 300); hud(); }
    };
  };

  /* 7) صح أم خطأ */
  G.tf = (a) => {
    const qs = a.shuffle(TF).slice(0, 10); let i = 0, score = 0, tm = null;
    function next() {
      clearInterval(tm);
      if (i >= qs.length) { a.finish(starsBy(score, 9, 7), score + '/' + qs.length); return; }
      const q = qs[i]; a.hud('<span>' + (i + 1) + '/' + qs.length + '</span><span>⭐ ' + score + '</span>');
      a.root.innerHTML = '<div class="qbox"><div class="tfbar"><i></i></div><div class="qq" style="min-height:150px;font-size:34px">' + a.esc(a.lg(q[0])) + '</div><div class="tfbtns"><button class="big" style="background:var(--green)" data-v="1">✔ ' + a.esc(a.t('tfTrue')) + '</button><button class="big" style="background:var(--coral)" data-v="0">✖ ' + a.esc(a.t('tfFalse')) + '</button></div></div>';
      const bar = $('.tfbar i', a.root); let left = 8; tm = setInterval(() => { left -= 0.1; bar.style.width = Math.max(0, left / 8 * 100) + '%'; if (left <= 0) answer(null); }, 100);
      let done = false;
      function answer(v) {
        if (done) return; done = true; clearInterval(tm);
        const right = v !== null && (v === 1) === q[1];
        if (right) { score++; a.sfx('ok'); } else a.sfx('bad');
        $('.qq', a.root).insertAdjacentHTML('beforeend', '<div style="font-size:30px;margin-top:10px;color:' + (right ? 'var(--green)' : 'var(--coral)') + '">' + (right ? '✔ ' + a.esc(a.t('correct')) : '✖ ' + a.esc(a.t('wrong')) + ' — ' + a.esc(q[1] ? a.t('tfTrue') : a.t('tfFalse'))) + '</div>');
        i++; setTimeout(next, 1500);
      }
      a.root.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) answer(+b.dataset.v); };
    }
    a.registerCleanup(() => clearInterval(tm));
    next();
  };

  /* 8) اهرب من العاصفة */
  G.dodge = (a) => {
    // صعوبة تدريجية: يبدأ بطيء وقليل، وكل ثانية يزيد شوية + سهمين يمين وشمال للتحكم
    a.root.innerHTML = '<div class="dodge"><canvas></canvas>' +
      '<button class="dg-btn dg-l" aria-label="left">◀</button><button class="dg-btn dg-r" aria-label="right">▶</button></div>';
    const cv = $('canvas', a.root), c = cv.getContext('2d'); const box = $('.dodge', a.root);
    const Wd = (cv.width = 1180), Hd = (cv.height = 520);
    const img = new Image(); img.src = 'img/kids/fady.webp';
    const DUR = 45;
    const p = { x: Wd / 2, w: 70, h: 120 }; let items = [], lives = 3, score = 0, t = 0, spawn = 1.2, run = true, last = performance.now(), keys = {}; let tl = DUR;
    const toX = (e) => { const r = cv.getBoundingClientRect(); const cx = (e.touches ? e.touches[0].clientX : e.clientX); p.x = Math.max(40, Math.min(Wd - 40, (cx - r.left) / r.width * Wd)); };
    cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) toX(e); }); cv.addEventListener('pointerdown', toX);
    const kd = (e) => (keys[e.key] = 1), ku = (e) => (keys[e.key] = 0); addEventListener('keydown', kd); addEventListener('keyup', ku);
    // الأسهم: دوس ودوّم = الولد يتحرك
    [['.dg-l', 'ArrowLeft'], ['.dg-r', 'ArrowRight']].forEach(([sel, k]) => {
      const bt = $(sel, a.root);
      const on = (e) => { e.preventDefault(); e.stopPropagation(); keys[k] = 1; bt.classList.add('on'); };
      const off = (e) => { if (e) e.stopPropagation(); keys[k] = 0; bt.classList.remove('on'); };
      bt.addEventListener('pointerdown', on); ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => bt.addEventListener(ev, off));
      bt.addEventListener('contextmenu', (e) => e.preventDefault());
    });
    const hud = () => a.hud('<span>❤️ ' + lives + '</span><span>⭐ ' + score + '</span><span>⏱ ' + Math.ceil(tl) + '</span>'); hud();
    const stars = []; for (let i = 0; i < 40; i++) stars.push([Math.random() * Wd, Math.random() * 300, Math.random() * 2 + .5]);
    let flash = 0;
    function loop(now) {
      if (!run) return; const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt; tl -= dt; spawn -= dt;
      if (keys.ArrowLeft) p.x -= 560 * dt; if (keys.ArrowRight) p.x += 560 * dt; p.x = Math.max(40, Math.min(Wd - 40, p.x));
      const lv = Math.min(1, t / DUR);                 // من 0 (سهل) لـ 1 (صعب)
      if (spawn <= 0) {
        spawn = 1.25 - lv * 0.9;                        // كل 1.25 ث في الأول ← كل 0.35 ث في الآخر
        const danger = 0.45 + lv * 0.3;                 // نسبة البرق والصخور تزيد
        const r = Math.random();
        items.push({ x: 40 + Math.random() * (Wd - 80), y: -40, v: (150 + Math.random() * 80) * (0.75 + lv * 1.1), k: r < danger * 0.7 ? 'bolt' : r < danger ? 'rock' : 'star' });
      }
      c.clearRect(0, 0, Wd, Hd);
      const g = c.createLinearGradient(0, 0, 0, Hd); g.addColorStop(0, '#231b45'); g.addColorStop(.6, '#4a3b86'); g.addColorStop(1, '#ff9a62'); c.fillStyle = g; c.fillRect(0, 0, Wd, Hd);
      c.fillStyle = 'rgba(255,255,255,.7)'; stars.forEach((s) => c.fillRect(s[0], s[1], s[2], s[2]));
      c.fillStyle = '#2b2150'; c.fillRect(0, Hd - 26, Wd, 26);
      if (Math.random() < .003 + lv * .004) flash = .5; if (flash > 0) { c.fillStyle = 'rgba(255,255,255,' + flash + ')'; c.fillRect(0, 0, Wd, Hd); flash -= dt * 2; }
      c.font = '46px serif'; c.textAlign = 'center';
      items.forEach((it) => { it.y += it.v * dt; c.fillText(it.k === 'bolt' ? '⚡' : it.k === 'rock' ? '🪨' : '⭐', it.x, it.y + 16); });
      const py = Hd - 26 - p.h;
      if (img.complete && img.naturalWidth) c.drawImage(img, p.x - 40, py, 80, 80 * img.naturalHeight / img.naturalWidth); else { c.fillText('🧒', p.x, py + 80); }
      items = items.filter((it) => {
        if (it.y > Hd) return false;
        if (Math.abs(it.x - p.x) < 44 && it.y > py + 10 && it.y < Hd - 20) { if (it.k === 'star') { score++; a.sfx('ok'); } else { lives--; a.sfx('bad'); flash = .6; } hud(); return false; }
        return true;
      });
      hud();
      if (lives <= 0 || tl <= 0) { run = false; a.finish(starsBy(score, 14, 7), '⭐ ' + score); return; }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
    a.registerCleanup(() => { run = false; removeEventListener('keydown', kd); removeEventListener('keyup', ku); });
  };

  /* 9) تصرّف بأمان */
  G.safety = (a) => {
    const qs = a.shuffle(SAFETY).slice(0, 10); let i = 0, score = 0;
    function next() {
      if (i >= qs.length) { a.finish(starsBy(score, 9, 7), score + '/' + qs.length); return; }
      const q = qs[i]; a.hud('<span>' + (i + 1) + '/' + qs.length + '</span><span>⭐ ' + score + '</span>');
      a.root.innerHTML = '<div class="qbox"><div class="bigem">' + q[2] + '</div><div class="qq" style="min-height:120px">' + a.esc(a.lg(q[0])) + '</div><div class="tfbtns" style="margin-top:6px"><button class="big" style="background:var(--green)" data-v="1">🛡️ ' + a.esc(a.t('safe')) + '</button><button class="big" style="background:var(--coral)" data-v="0">⚠️ ' + a.esc(a.t('unsafe')) + '</button></div></div>';
      a.root.onclick = (e) => {
        const b = e.target.closest('[data-v]'); if (!b || b.dataset.d) return; $$('[data-v]', a.root).forEach((x) => (x.dataset.d = 1));
        const right = (+b.dataset.v === 1) === q[1]; if (right) { score++; a.sfx('ok'); } else a.sfx('bad');
        $('.qq', a.root).insertAdjacentHTML('beforeend', '<div style="font-size:28px;margin-top:8px;color:' + (right ? 'var(--green)' : 'var(--coral)') + '">' + (right ? '✔ ' + a.esc(a.t('correct')) : '✖ ' + a.esc(a.t('wrong')) + ' — ' + a.esc(q[1] ? a.t('safe') : a.t('unsafe'))) + '</div>');
        i++; setTimeout(next, 1600);
      };
    }
    next();
  };

  /* 10) أحجية الصورة */
  G.puzzle = (a) => {
    const all = Object.values(SCENES).flat(); const src = a.shuffle(all)[0];
    let board = [0, 1, 2, 3, 4, 5, 6, 7, 8]; let empty = 8, moves = 0;
    const nb = (e) => { const r = Math.floor(e / 3), c = e % 3, o = []; if (r > 0) o.push(e - 3); if (r < 2) o.push(e + 3); if (c > 0) o.push(e - 1); if (c < 2) o.push(e + 1); return o; };
    for (let k = 0; k < 90; k++) { const o = nb(empty).filter((x) => x !== (board._prev ?? -1)); const m = o[Math.floor(Math.random() * o.length)]; board[empty] = board[m]; board[m] = 8; board._prev = empty; empty = m; }
    delete board._prev;
    const draw = () => {
      a.root.innerHTML = '<div style="display:flex;gap:30px;justify-content:center;align-items:center;height:100%"><div class="puz" dir="ltr">' + board.map((v, i) => '<div class="pz ' + (v === 8 ? 'empty' : '') + '" data-i="' + i + '" style="' + (v === 8 ? '' : 'background-image:url(' + src + ');background-position:' + (v % 3) * 50 + '% ' + Math.floor(v / 3) * 50 + '%') + '"></div>').join('') + '</div><div style="text-align:center"><img src="' + src + '" style="width:220px;height:220px;object-fit:contain;background:#fff;border-radius:18px;box-shadow:var(--shadow);padding:6px" alt=""><div class="sub" style="margin-top:8px">' + a.esc(a.t('moves')) + ': ' + moves + '</div></div></div>';
      a.hud('<span>' + a.t('moves') + ': ' + moves + '</span>');
    }; draw();
    a.root.onclick = (e) => {
      const p = e.target.closest('.pz'); if (!p) return; const i = +p.dataset.i;
      if (nb(empty).includes(i)) { board[empty] = board[i]; board[i] = 8; empty = i; moves++; a.sfx('pop'); draw(); if (board.every((v, k) => v === k || (k === 8 && v === 8))) { board[8] = 8; setTimeout(() => a.finish(starsLow(moves, 40, 80), a.t('moves') + ': ' + moves), 500); } }
    };
  };
})();

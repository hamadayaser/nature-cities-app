/* ===== الإنجازات: لوحة الشرف + التفاصيل + المكافأة ===== */
(function () {
  'use strict';
  const A = window.App;
  const L4 = (a, b, c, d) => A.tr([a, b, c, d]);
  const TG = 'https://t.me/+nevdsPR9Xzg5ZjVk';
  let open = 'stories';
  A.route('honor', (view) => {
    A.title(A.t('honor'));
    const P = A.progress();
    const tile = (k, ic, name, n, of, p) => `<button class="htile" data-k="${k}" style="${open === k ? 'box-shadow:0 0 0 4px var(--gold),var(--sh)' : ''}"><span class="ic">${ic}</span><b>${A.esc(name)}</b><span class="n" dir="ltr">${n} / ${of}</span><span class="bar"><i style="width:${Math.round(p * 100)}%"></i></span></button>`;
    function detail() {
      if (open === 'stories') return `<h4>📖 ${A.esc(A.t('stories'))}</h4><div class="hlist">${window.STORY.langs[A.lang].map((ch, i) => `<div class="${A.SV.read[i + 1] ? '' : 'todo'}"><span>${i ? i + '. ' : '✦ '}${A.esc(ch.title)}</span><span class="st">${A.SV.read[i + 1] ? '✅' : '⬜'}</span></div>`).join('')}</div>`;
      if (open === 'games') return `<h4>🎮 ${A.esc(A.t('games'))}</h4><div class="hlist">${window.GAMES_LIST.filter((g) => !g.hidden).map((g) => { const s = (A.SV.games[g.id] || {}).stars || 0; return `<div class="${s ? '' : 'todo'}"><span>${g.ic} ${A.esc(A.tr(g.t))}</span><span class="st stars">${'★'.repeat(s)}<i>${'★'.repeat(3 - s)}</i></span></div>`; }).join('')}</div>`;
      const byCh = {}; window.WORDS.forEach((w) => { (byCh[w[1]] = byCh[w[1]] || []).push(w); });
      return `<h4>🔤 ${A.esc(A.t('words'))}</h4><div class="hlist">${Object.entries(byCh).map(([c, ws]) => { const n = ws.filter((w) => A.SV.learned[w[0]]).length; return `<div class="${n === ws.length ? '' : 'todo'}"><span>${c === '99' ? L4('القيم', 'Values', 'Valeurs', 'Werte') : c === '1' ? A.esc(window.STORY.langs[A.lang][0].title) : A.t('chapter') + ' ' + (c - 1)}</span><span class="st">${n} / ${ws.length}</span></div>`; }).join('')}</div>
        <p style="margin-top:8px;font-weight:700;color:var(--ink2)">${A.esc(L4('الكلمات اللي لسه: ', 'Still to learn: ', 'À apprendre : ', 'Noch zu lernen: '))}${window.WORDS.filter((w) => !A.SV.learned[w[0]]).slice(0, 24).map((w) => A.esc(w[3 + A.li])).join('، ')}${window.WORDS.filter((w) => !A.SV.learned[w[0]]).length > 24 ? '…' : ''}</p>`;
    }
    const unlocked = P.total >= 100;
    view.innerHTML = `<div class="screen"><h2 class="sec">🏆 ${A.esc(L4('لوحة الشرف', 'Honor board', 'Tableau d’honneur', 'Ehrentafel'))}</h2>
      <div class="honor"><img src="img/ui/lango_celebrate.png" alt="" style="height:clamp(90px,22vh,170px);flex:none;filter:drop-shadow(0 6px 8px rgba(0,0,0,.25))"><div class="ring" style="--p:${P.total}"><b>${P.total}%</b></div>
      <div class="htiles">${tile('stories', '📖', A.t('stories'), P.read, P.nCh, P.pS)}${tile('games', '⭐', A.t('games'), P.gStars, P.nG * 3, P.pG)}${tile('words', '🔤', A.t('words'), P.learned, P.nW, P.pW)}</div></div>
      <div class="hdetail">${detail()}</div>
      <div class="reward ${unlocked ? '' : 'lock'}"><div class="qr"><img src="img/ui/artist_club_qr.png" alt=""></div><div>
        <h4>${unlocked ? '🎉 ' : '🔒 '}${A.esc(L4('مكافأة الأبطال: نادي الفنان الصغير', 'Heroes’ reward: Little Artist Club', 'Récompense : le club du petit artiste', 'Belohnung: Club der kleinen Künstler'))}</h4>
        <p>${A.esc(unlocked ? L4('مبروك! أنت بطل حكايات جدتي. انضم لنادي الفنان الصغير على تيليجرام.', 'Congratulations, hero of Grandma’s tales! Join the Little Artist Club on Telegram.', 'Bravo, héros des contes de Grand-mère ! Rejoins le club sur Telegram.', 'Glückwunsch, Held von Omas Geschichten! Tritt dem Club auf Telegram bei.') : L4('اوصل لـ 100% عشان تفتح المكافأة.', 'Reach 100% to unlock the reward.', 'Atteins 100 % pour débloquer la récompense.', 'Erreiche 100 %, um die Belohnung freizuschalten.'))}</p>
        ${unlocked ? `<a class="btn teal" href="${TG}" target="_blank" rel="noopener" style="margin-top:8px;text-decoration:none">✈️ ${A.esc(L4('افتح الجروب', 'Open the group', 'Ouvrir le groupe', 'Gruppe öffnen'))}</a>` : ''}</div></div></div>`;
    A.$$('.htile', view).forEach((b) => b.addEventListener('click', () => { open = b.dataset.k; SFX.click(); A.refresh(); }));
    if (unlocked) A.confetti(40);
  });
})();

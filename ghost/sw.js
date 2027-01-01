const V='littleghost-v5';
// صور اتعدّلت: تتشال من الكاش القديم عشان النسخة الجديدة تنزل
const FIXED=['s5_29'].map(x=>'/img/ch/'+x+'.webp');
const SHELL=['./','index.html','css/app.css','js/core.js','js/sfx.js','js/intro.js','js/reader.js','js/games.js','js/data-g.js','js/data-who.js','js/games-g.js','js/words.js','js/honor.js','js/main.js','js/data-story.js','js/data-words.js','js/data-wsent.js','img/ui/ilh_logo.png','img/ui/lango_point.png','img/ui/lango_jump.png','img/ui/lango_celebrate.png','img/ui/room.webp','img/ui/med_stories.webp','img/ui/med_words.webp','img/ui/med_games.webp','img/ui/med_honor.webp','img/ui/ghost_happy.webp','img/ui/ghost_fly.webp','img/ui/ghost_shy.webp','img/ui/ghost_giggle.webp','img/ui/ghost_think.webp','img/ui/ghost_front.webp','img/ui/ghost_book.webp','img/ui/artist_club_qr.png','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
// التحديث بيشيل من النسخ القديمة ملفات الكود والصور اللي اتصلحت بس، وبقية الصور والأصوات المحفوظة تفضل (ومن غير ما يلمس كاش التطبيقات التانية)
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('littleghost')&&k!==V).map(k=>caches.open(k).then(c=>c.keys().then(rs=>Promise.all(rs.filter(q=>{const p=new URL(q.url).pathname;return /(\/|\.html|\.js|\.css|\.webmanifest)$/.test(p)||FIXED.some(f=>p.endsWith(f));}).map(q=>c.delete(q)))))))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const range=r.headers.get('range');
  if(range){ // الصوت: نخدّمه من الكاش لو اتحفظ، ونحفظه كامل في الخلفية
    e.respondWith(caches.open(V).then(async c=>{
      const url=r.url.split('#')[0]; const m=await caches.match(url,{ignoreSearch:true});
      if(m){const b=await m.blob();const [s0,e0]=range.replace(/bytes=/,'').split('-');const st=+s0||0;const en=e0?+e0:b.size-1;
        return new Response(b.slice(st,en+1),{status:206,headers:{'Content-Type':m.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${st}-${en}/${b.size}`,'Content-Length':String(en-st+1),'Accept-Ranges':'bytes'}});}
      fetch(url).then(res=>{if(res.ok)c.put(url,res)}).catch(()=>{});
      return fetch(r);
    }));
    return;
  }
  // إصلاح (يناير 2027): ملفات التطبيق والصور بتيجي من النت الأول، عشان أي صورة تتصلّح تبان على طول، والنسخة المحفوظة للاستخدام من غير نت بس
  const u=new URL(r.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(new Request(r,{cache:'no-cache'})).then(res=>{if(res.ok&&res.status===200){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));
});

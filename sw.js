// AL-QURAN PLAY — service worker (v2.0.0)
// Hanya menyimpan "kulit" aplikasi (HTML, CSS, gambar, ikon, font).
// Data Qur'an tetap di IndexedDB; permintaan API dan audio tidak pernah di-cache di sini.
const C='aqp-shell-v18';const AC='aqp-audio-v1';
const SHELL=[
  './','index.html','manifest.webmanifest',
  'assets/css/style.css','assets/hero.webp',
  'icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png',
  'assets/art/hills.svg','assets/art/cloud.svg','assets/art/geo.svg',
  'assets/art/rayyan.webp','assets/art/aisyah.webp','assets/art/nur.webp','assets/art/header.webp','assets/art/splash-p.webp','assets/art/bg-p.webp','assets/art/bg-l.webp','assets/art/bg-p-s.webp','assets/art/bg-l-s.webp','assets/art/khusus.webp','assets/art/icons/khusus.svg','assets/art/splash-l.webp','assets/art/btn-profil.webp',
  'assets/art/poses/nur-cheer.png','assets/art/poses/rayyan-encourage.png','assets/art/poses/aisyah-clap.png','assets/art/poses/rayyan-point.png',
  'assets/art/badge-book.svg','assets/art/badge-juz.svg','assets/art/badge-star.svg',
  'assets/art/badge-shield.svg','assets/art/badge-crown.svg',
  'assets/art/icons/home.svg','assets/art/icons/map.svg','assets/art/icons/surahs.svg','assets/art/icons/mur.svg',
  'assets/art/icons/stars.svg','assets/art/icons/cert.svg','assets/art/icons/prof.svg','assets/art/icons/par.svg',
  'assets/art/icons/src.svg','assets/art/icons/guide.svg','assets/art/icons/adm.svg','assets/art/icons/acc.svg',
  'assets/art/icons/priv.svg','assets/art/icons/set.svg','assets/art/icons/doa.svg','assets/art/icons/game.svg'
];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==AC).map(x=>caches.delete(x)))).then(()=>clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.hostname==='verses.quran.com'){e.respondWith(caches.open(AC).then(c=>c.match(r)).then(m=>m||fetch(r)));return}
  if(u.hostname.endsWith('quran.com')||u.hostname==='api.alquran.cloud')return;
  e.respondWith(
    fetch(r).then(res=>{
      if((res.ok||res.type==='opaque')&&(u.origin===location.origin||u.hostname.includes('fonts.g'))){
        const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));
      }
      return res;
    }).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):undefined)))
  );
});

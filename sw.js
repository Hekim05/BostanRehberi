/* Bostan Rehberi — Service worker.
   SÜRÜM YÜKSELTME: içerik (index.html, guz.html, bahar.html) her değiştiğinde CACHE_VERSION sayısını bir artırın.
   Eski cache otomatik silinir, kullanıcıya "Yeni sürüm hazır" çıkar. */

const CACHE_VERSION = 'v8';
const CACHE_NAME = `bostan-rehberi-${CACHE_VERSION}`;

const ASSETS = [
  "./",
  "./index.html",
  "./guz.html",
  "./bahar.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./maskable-192.png",
  "./maskable-512.png",
  "./apple-touch-icon.png",
  "./favicon-32.png",
  "./img-bahar-ay-cicegi-hasat.jpg",
  "./img-bahar-bira-tuzagi.jpg",
  "./img-bahar-cicek-ucu-curuklugu.jpg",
  "./img-bahar-dikim-derinlik.jpg",
  "./img-bahar-feromon-tuzagi.jpg",
  "./img-bahar-gec-don.jpg",
  "./img-bahar-golge-filesi.jpg",
  "./img-bahar-hasat-yaz.jpg",
  "./img-bahar-header.jpg",
  "./img-bahar-kapak.jpg",
  "./img-bahar-koltuk.jpg",
  "./img-bahar-kulleme.jpg",
  "./img-bahar-kus-filesi.jpg",
  "./img-bahar-malc.jpg",
  "./img-bahar-sari-tuzak.jpg",
  "./img-bahar-sasirtma.jpg",
  "./img-bahar-sera.jpg",
  "./img-bahar-sertlestirme.jpg",
  "./img-bahar-sut-uygulamasi.jpg",
  "./img-bahar-tarla-hazirlik.jpg",
  "./img-bahar-tozlastirma.jpg",
  "./img-bahar-tur-aycicegi.jpg",
  "./img-bahar-tur-biber.jpg",
  "./img-bahar-tur-domates.jpg",
  "./img-bahar-tur-kabak.jpg",
  "./img-bahar-tur-marul.jpg",
  "./img-bahar-tur-misir.jpg",
  "./img-bahar-tur-salatalik.jpg",
  "./img-bahar-yaprak-biti.jpg",
  "./img-brokoli-hasat.jpg",
  "./img-derinlik.jpg",
  "./img-fidelik.jpg",
  "./img-header.jpg",
  "./img-kapak.jpg",
  "./img-kislik-hasat.jpg",
  "./img-malc.jpg",
  "./img-saklama.jpg",
  "./img-sasirtma.jpg",
  "./img-seyreltme.jpg",
  "./img-tunel.jpg",
  "./img-tur-alabas.jpg",
  "./img-tur-brokoli.jpg",
  "./img-tur-bruksel.jpg",
  "./img-tur-ispanak.jpg",
  "./img-tur-karnabahar.jpg",
  "./img-tur-turp.jpg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .catch(() => { /* tek bir dosya düşse de kurulum sürsün */ })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('bostan-rehberi-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // HTML: önce ağ (güncel içerik), olmazsa cache
  if (req.mode === 'navigate' || req.destination === 'iframe' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Diğer dosyalar: önce cache, arkada tazele
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});

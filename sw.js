// Service worker da Despensa: deixa o app abrir sem internet.
// Ao publicar uma versão nova, aumente o número abaixo.
const VERSION = "despensa-v3";
const SHELL = ["./", "index.html", "firebase-config.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function timeout(ms, p) { return new Promise((res, rej) => { const t = setTimeout(() => rej(new Error("timeout")), ms); p.then(v => { clearTimeout(t); res(v); }, err => { clearTimeout(t); rej(err); }); }); }

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Firebase (login e banco) nunca passa pelo cache daqui; o próprio Firebase cuida do offline.
  if (/googleapis\.com$|firebaseapp\.com$|firebaseio\.com$/.test(url.hostname) && !url.hostname.startsWith("fonts.")) return;

  const isShell = url.origin === self.location.origin;
  const isLib = url.hostname === "www.gstatic.com" || url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (isShell) {
    // Rede primeiro (para pegar versões novas), com limite de 4 s; sem sinal, usa o cache.
    e.respondWith(
      timeout(4000, fetch(req)).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("index.html")))
    );
  } else if (isLib) {
    // Bibliotecas e fontes: cache primeiro.
    e.respondWith(
      caches.match(req).then(r => r || fetch(req).then(res => {
        const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res;
      }))
    );
  }
});

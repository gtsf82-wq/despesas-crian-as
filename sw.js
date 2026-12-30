// Service worker: guarda a aplicação no aparelho para abrir também sem internet.
// Para forçar a atualização depois de mudares ficheiros, muda o número da versão.
const V = "despesas-1.0.13";
const SHELL = ["./", "index.html", "app.js", "nf.js", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png",
  "icons/apple-touch-icon.png", "icons/apple-touch-icon-dark.png",
  "icons/favicon-64.png", "icons/favicon-dark-64.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // Ficheiros da aplicação: tenta a rede primeiro (para receber atualizações) e usa a cópia guardada se estiver sem internet.
    e.respondWith(fetch(r).then(res => {
      const cp = res.clone();
      caches.open(V).then(c => c.put(r, cp));
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match("index.html"))));
  } else if (u.hostname === "cdnjs.cloudflare.com") {
    // Bibliotecas de exportação (PDF e Excel): ficam guardadas depois da primeira utilização.
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      const cp = res.clone();
      caches.open(V).then(c => c.put(r, cp));
      return res;
    })));
  }
});

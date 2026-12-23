/* Service worker do site da Drogaria Super Fácil.
   Papel: permitir a instalação como aplicativo e dar uma cópia de
   emergência da página inicial se a rede cair. As consultas ao sistema
   da loja (catálogo, reservas e área do cliente) passam SEMPRE pela
   rede — nada de resposta guardada para elas. */
var CACHE = "sf-app-v33";
var CORE = ["/", "/index.html", "/manifest.json", "/icon-192.png", "/icon-512.png", "/apple-touch-icon.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // API da loja e servidor do cliente: sempre rede
  if (url.pathname === "/navegacao.json") return;
  if (url.pathname === "/sw.js") return; // o proprio service worker: sempre rede (a conferencia de versao le ele) // índice de categorias: sempre rede (atualiza sem trocar a versão do app)
  if (e.request.mode === "navigate") {
    // Página: rede primeiro (atualização sempre fresca); sem rede, usa a cópia.
    e.respondWith(
      fetch(e.request).then(function (r) {
        var copy = r.clone();
        caches.open(CACHE).then(function (c) { c.put("/", copy); });
        return r;
      }).catch(function () { return caches.match("/"); })
    );
    return;
  }
  // Arquivos do próprio site (ícones, manifesto): cópia primeiro, rede se faltar.
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (r) {
        var copy = r.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return r;
      });
    })
  );
});

/* Service worker do site da Drogaria Super Fácil — DESATIVADO na v36.
   Em 2026-12-23 ficou provado no celular do Junior que, dentro do
   aplicativo instalado, as buscas de produtos travavam sem fim
   ("Carregando produtos…" eterno) por causa deste worker: no mesmo
   aparelho e na mesma rede, o site sem worker (navegador comum)
   carregava tudo em até 2 segundos. Este arquivo agora só serve para
   REMOVER o worker antigo de quem já tinha: ele limpa as cópias
   guardadas, se desregistra e recarrega as páginas abertas. Não tem
   listener de fetch: não intercepta nada. A conferência de versão da
   página lê o marcador da linha do CACHE abaixo. */
var CACHE = "sf-app-v36";

self.addEventListener("install", function (e) {
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return caches.delete(k); }));
    }).then(function () {
      return self.registration.unregister();
    }).then(function () {
      return self.clients.matchAll({ type: "window" });
    }).then(function (clients) {
      clients.forEach(function (c) {
        try { if (c.navigate) c.navigate(c.url); } catch (err) {}
      });
    }).catch(function () {})
  );
});

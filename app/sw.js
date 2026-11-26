/* Service worker do Survival Guide: funciona offline depois da primeira visita com rede.
   Não guarda PHP, a pasta arquivos/ nem pedidos parciais (Range), por causa do mapa PMTiles. */
var VERSAO_CACHE = 'guia-cache-157';
var SHELL = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSAO_CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSAO_CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function deveIgnorar(url, req) {
  return url.origin !== self.location.origin ||
    req.headers.has('range') ||
    url.pathname.slice(-4) === '.php' ||
    url.pathname.indexOf('/arquivos/') !== -1 ||
    url.pathname.slice(-8) === '.pmtiles';
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (deveIgnorar(url, req)) return;

  if (req.mode === 'navigate') {
    /* páginas: rede primeiro; sem rede, a última cópia */
    e.respondWith(fetch(req).then(function (r) {
      var copia = r.clone();
      caches.open(VERSAO_CACHE).then(function (c) { c.put('./index.html', copia); });
      return r;
    }).catch(function () {
      return caches.match('./index.html');
    }));
    return;
  }

  /* o resto (scripts, dados, vendor): mostra a cópia já guardada e atualiza em segundo plano */
  e.respondWith(caches.open(VERSAO_CACHE).then(function (c) {
    return c.match(req).then(function (hit) {
      var rede = fetch(req).then(function (r) {
        if (r.ok && r.status === 200) c.put(req, r.clone());
        return r;
      }).catch(function () { return hit; });
      return hit || rede;
    });
  }));
});

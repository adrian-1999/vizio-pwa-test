const CACHE = "vizio-page-test-v2";
const PAGE = new URL("local-page.html", self.registration.scope).href;

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE).then(cache =>
            cache.put(PAGE, new Response(
                '<html><body style="background:#101827;color:white;font:36px Arial;padding:60px"><h1>COUCH TV LOCAL TEST</h1><p>SUCCESS - HTML FROM LOCAL STORAGE</p><p>No server file required.</p></body></html>',
                {headers: {"Content-Type": "text/html; charset=utf-8"}}
            ))
        ).then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
    if (event.request.url === PAGE) {
        event.respondWith(
            caches.open(CACHE).then(cache => cache.match(PAGE))
            .then(response => response || new Response("CACHE MISS", {status:503}))
        );
    }
});

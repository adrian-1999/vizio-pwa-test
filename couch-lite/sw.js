const CACHE = "couch-lite-v2";

self.addEventListener("install", event => {
    event.waitUntil((async () => {
        const response = await fetch("./cache-files.json");
        const files = await response.json();
        const cache = await caches.open(CACHE);
        await cache.addAll(files);
        await self.skipWaiting();
    })());
});

self.addEventListener("activate", event => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;
    if (!event.request.url.startsWith(self.registration.scope)) return;

    if (event.request.url === new URL("verify-local.html", self.registration.scope).href) {
        event.respondWith(new Response(
            '<html><body style="background:#101827;color:white;font:36px Arial;padding:50px"><h1>VIZIO LOCAL TEST</h1><p>SUCCESS - CACHE ONLY ACTIVE</p><p>Service Worker verified.</p></body></html>',
            {headers: {"Content-Type": "text/html; charset=utf-8"}}
        ));
        return;
    }

    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const saved = await cache.match(event.request);
        return saved || new Response("LOCAL CACHE MISS", {status: 503});
    })());
});




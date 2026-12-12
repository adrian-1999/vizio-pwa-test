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

    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const saved = await cache.match(event.request);
        return saved || new Response("LOCAL CACHE MISS", {status: 503});
    })());
});



const CACHE = "vizio-offline-test-v1";

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE).then(cache =>
            cache.put(
                new URL("offline-proof.txt", self.registration.scope),
                new Response("SUCCESS - LOADED FROM LOCAL CACHE")
            )
        ).then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
    if (event.request.url === new URL(
        "offline-proof.txt", self.registration.scope
    ).href) {
        event.respondWith(
            caches.open(CACHE).then(cache =>
                cache.match(event.request)
            ).then(response =>
                response || new Response("CACHE MISS", {status: 503})
            )
        );
    }
});

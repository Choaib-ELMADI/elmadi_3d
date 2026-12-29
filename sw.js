const CACHE_NAME = "elmadi-3d-v21";
const ASSETS = [
	"./",
	"./index.html",
	"./manifest.json",
	"./icon-192.png",
	"./icon-512.png",
	"./favicon.ico",
	"./favicon.png",
];

self.addEventListener("install", (event) => {
	event.waitUntil(
		caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)),
	);
	self.skipWaiting();
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys) =>
				Promise.all(
					keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)),
				),
			),
	);
	self.clients.claim();
});

// Newest version first; the saved copy is only used when offline
self.addEventListener("fetch", (event) => {
	const { request } = event;
	if (request.method !== "GET") return;
	if (new URL(request.url).origin !== self.location.origin) return;
	event.respondWith(
		fetch(request, { cache: "no-cache" })
			.then((response) => {
				if (response.ok) {
					const copy = response.clone();
					event.waitUntil(
						caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)),
					);
				}
				return response;
			})
			.catch(async () => (await caches.match(request)) || Response.error()),
	);
});

// Service Worker for TruckXpress PWA
// Cache version - increment this when you want to force cache refresh
const CACHE_VERSION = 'truckxpress-cache-v1';

// Assets to precache on service worker installation
const PRECACHE_ASSETS = [
    '/',
    '/offline.html',
    '/manifest.json',
    '/icons/icon-192.png',
    '/icons/icon-512.png'
];

// ===========================
// INSTALL EVENT
// ===========================
// Triggered when the service worker is first installed
// Precaches all static assets defined above
self.addEventListener('install', (event) => {
    console.log('[SW] Installing service worker...');

    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then((cache) => {
                console.log('[SW] Precaching assets');
                return cache.addAll(PRECACHE_ASSETS);
            })
            .then(() => {
                console.log('[SW] Installation complete');
                // Force the waiting service worker to become the active service worker
                return self.skipWaiting();
            })
    );
});

// ===========================
// ACTIVATE EVENT
// ===========================
// Triggered when the service worker becomes active
// Cleans up old caches from previous versions
self.addEventListener('activate', (event) => {
    console.log('[SW] Activating service worker...');

    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        // Delete old caches that don't match current version
                        if (cacheName !== CACHE_VERSION) {
                            console.log('[SW] Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('[SW] Activation complete');
                // Take control of all pages immediately
                return self.clients.claim();
            })
    );
});

// ===========================
// FETCH EVENT
// ===========================
// Intercepts all network requests and applies caching strategies
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Skip cross-origin requests
    if (url.origin !== location.origin) {
        return;
    }

    // ===========================
    // NAVIGATION REQUESTS (HTML pages)
    // Strategy: Network-first, fallback to offline page
    // ===========================
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    // Clone and cache the response for future use
                    const responseClone = response.clone();
                    caches.open(CACHE_VERSION).then((cache) => {
                        cache.put(request, responseClone);
                    });
                    return response;
                })
                .catch(() => {
                    // Network failed, try cache first
                    return caches.match(request)
                        .then((cachedResponse) => {
                            // If page is cached, return it; otherwise return offline page
                            return cachedResponse || caches.match('/offline.html');
                        });
                })
        );
        return;
    }

    // ===========================
    // API REQUESTS (fetch, XHR)
    // Strategy: Network-first, fallback to cache
    // ===========================
    if (url.pathname.startsWith('/api/') || request.headers.get('accept')?.includes('application/json')) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    // Cache successful API responses
                    if (response.ok) {
                        const responseClone = response.clone();
                        caches.open(CACHE_VERSION).then((cache) => {
                            cache.put(request, responseClone);
                        });
                    }
                    return response;
                })
                .catch(() => {
                    // Network failed, return cached response if available
                    return caches.match(request);
                })
        );
        return;
    }

    // ===========================
    // STATIC ASSETS (CSS, JS, images, fonts)
    // Strategy: Cache-first, fallback to network
    // ===========================
    event.respondWith(
        caches.match(request)
            .then((cachedResponse) => {
                if (cachedResponse) {
                    // Return cached asset immediately
                    return cachedResponse;
                }

                // Not in cache, fetch from network and cache on-the-fly
                return fetch(request)
                    .then((response) => {
                        // Only cache successful responses
                        if (response.ok) {
                            const responseClone = response.clone();
                            caches.open(CACHE_VERSION).then((cache) => {
                                cache.put(request, responseClone);
                            });
                        }
                        return response;
                    });
            })
    );
});

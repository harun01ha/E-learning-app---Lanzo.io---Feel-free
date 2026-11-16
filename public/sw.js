// Lanzo's service worker: lets the app open without a connection.
//
// - App files (/_next/static, mascot, sounds, icons) never change once
//   published, so they are kept and reused (cache first).
// - Pages: always asked from the internet first. A copy of each app page
//   the learner opened is kept, and shown when there is no connection.
//   Pages never opened before show a friendly offline page instead.
// - Never kept: the content admin, the API and anything that isn't a GET.
// - Signing out deletes the kept pages, so the next person on this phone
//   never sees them.

// Bump when a file in public/mascot, public/sounds or public/brand changes
// under the same name, so phones fetch the new one.
const VERSION = "v2";
const FILES = `lanzo-files-${VERSION}`;
const PAGES = `lanzo-pages-${VERSION}`;
const OFFLINE_URL = "/offline.html";
const MAX_PAGES = 40;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(FILES)
      .then((c) =>
        c.addAll([
          OFFLINE_URL,
          "/mascot/shark-rest.webp",
          "/brand/lanzo-icon-192.png",
        ]),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("lanzo-") && k !== FILES && k !== PAGES)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

const isFile = (url) =>
  url.pathname.startsWith("/_next/static/") ||
  url.pathname.startsWith("/mascot/") ||
  url.pathname.startsWith("/sounds/") ||
  url.pathname.startsWith("/brand/");

async function keepPage(request, response) {
  const cache = await caches.open(PAGES);
  await cache.put(request, response);
  const keys = await cache.keys();
  for (const old of keys.slice(0, Math.max(0, keys.length - MAX_PAGES)))
    await cache.delete(old);
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Signing out, or someone signing in with an invite link: forget pages.
  if (url.pathname === "/api/sign-out" || url.pathname.startsWith("/join/")) {
    event.waitUntil(caches.delete(PAGES));
    return;
  }
  if (request.method !== "GET") return;
  if (url.pathname.startsWith("/admin") || url.pathname.startsWith("/api/"))
    return;

  if (isFile(url)) {
    event.respondWith(
      caches.match(request, { ignoreVary: true }).then(
        (hit) =>
          hit ||
          fetch(request).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              event.waitUntil(
                caches.open(FILES).then((c) => c.put(request, copy)),
              );
            }
            return res;
          }),
      ),
    );
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok && url.pathname.startsWith("/learn"))
            event.waitUntil(keepPage(request, res.clone()));
          return res;
        })
        .catch(async () => {
          const kept = await caches.match(request, {
            ignoreSearch: true,
            ignoreVary: true,
          });
          return (
            kept || (await caches.match(OFFLINE_URL, { ignoreVary: true }))
          );
        }),
    );
  }
});

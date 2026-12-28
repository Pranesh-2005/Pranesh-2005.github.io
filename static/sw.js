// Removes the old gatsby-plugin-offline worker, which showed returning visitors a stale site.
// Keep this file: browsers that still have the old worker fetch /sw.js to update it.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter(k => k.startsWith('gatsby-plugin-offline')).map(k => caches.delete(k)),
      );
      await self.clients.claim();
      const pages = await self.clients.matchAll({ type: 'window' });
      await self.registration.unregister();
      pages.forEach(page => page.navigate(page.url));
    })(),
  );
});

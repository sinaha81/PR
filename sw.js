// A simple service worker to make the site installable.
// This file can be expanded later to add offline capabilities.

self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  // The service worker is installed.
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
  // The service worker is activated.
});

self.addEventListener('fetch', (event) => {
  // This simple service worker doesn't intercept fetch requests yet.
  // It's just here to satisfy the PWA installation criteria.
  event.respondWith(fetch(event.request));
});

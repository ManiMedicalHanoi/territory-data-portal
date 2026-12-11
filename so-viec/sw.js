// Sổ việc Claude đã chuyển sang MMH-Survey/so-viec/ — gỡ service worker cũ ở đây.
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));

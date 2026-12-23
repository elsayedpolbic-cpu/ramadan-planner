// مخطط رمضان PWA — Service Worker مع نظام Cache Versioning
// عند رفع أي تحديث جديد على GitHub Pages، قم بزيادة رقم الإصدار هنا (مثلاً v2 -> v3)
const CACHE_VERSION = 'v2.0.0';
const CACHE_NAME = `ramadan-planner-${CACHE_VERSION}`;

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon.svg'
];

// التثبيت: تخزين الملفات الأساسية وتفعيل النسخة الجديدة فوراً
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// التفعيل: حذف جميع نسخ الكاش القديمة تلقائياً والسيطرة الفورية على الصفحات
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheKeys) =>
        Promise.all(
          cacheKeys
            .filter((key) => key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

// معالجة الطلبات:
// - استدعاءات Aladhan API: الشبكة أولاً (مع fallback للكاش إن وُجد) لأن التطبيق يخزنها أيضاً في localStorage
// - صفحات HTML وملف index.html: الشبكة أولاً لضمان وصول التحديثات، مع fallback للكاش عند عدم وجود إنترنت
// - الأصول الثابتة والأيقونات والخطوط: Stale-While-Revalidate لسرعة الفتح أوفلاين
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // API مواقيت الصلاة
  if (url.hostname.includes('api.aladhan.com')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // صفحات التنقل (HTML) — Network-First لضمان التحديث الفوري من GitHub Pages
  if (request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // الأصول الثابتة (الأيقونات، manifest، الخطوط) — Cache-First مع تحديث بالخلفية
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok && (url.origin === self.location.origin || url.hostname.includes('fonts.g'))) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});

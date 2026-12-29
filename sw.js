/* 一.chat 弱网/离线缓存层：不参与渲染，仅缓存完整响应（丢弃被截断的响应） */
const CACHE = 'yi-cache-v1';
const isDoc = u => u.pathname === '/' || u.pathname.endsWith('.html') || !u.pathname.includes('.');

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('yi-cache-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function putGood(req, res) {
  if (!res || !res.ok || res.status !== 200) return;
  const type = res.headers.get('content-type') || '';
  if (!/text\/html|text\/css|javascript|image\/|font\/|svg|json/.test(type)) return;
  const cl = Number(res.headers.get('content-length') || 0);
  const cache = await caches.open(CACHE);
  if (cl > 0) {
    const buf = await res.arrayBuffer();
    if (buf.byteLength !== cl) return; /* 链路截断，绝不缓存半截页面 */
    await cache.put(req, new Response(buf, { status: 200, headers: res.headers }));
  } else {
    await cache.put(req, res.clone());
  }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin || u.pathname === '/sw.js') return;

  const doc = req.mode === 'navigate' || isDoc(u);
  if (doc) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      const net = fetch(req).then(async res => { await putGood(req, res.clone()); return res; }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }        /* 秒开，后台静默更新 */
      const res = await net;
      if (res) return res;
      return cache.match('/index.html') || new Response('<h1>离线中，该页面尚未缓存</h1>', { headers: { 'content-type': 'text/html;charset=utf-8' } });
    })());
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    if (hit && /[?&]v=[0-9a-f]{8}/.test(u.search)) return hit; /* 带 hash 版本号的静态资源直接命中 */
    const net = fetch(req).then(async res => { await putGood(req, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || new Response('', { status: 504 });
  })());
});

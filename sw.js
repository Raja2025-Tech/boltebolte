/* Bolte Bolte: keeps the app and the recordings on the phone.
   The page always comes from the net when the net answers, so a new version is never held back.
   Raise AUD when recordings are made again under the same names. */
const APP = "bb-app-1", AUD = "bb-audio-1", MAX_AUD = 1500;
const KEEP = ["firebase-config.js", "manifest.webmanifest", "icon-192.png", "audio/m.json"];
const root = new URL("./", self.location).href;

self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(APP).then(c => Promise.all(["", ...KEEP].map(async f => { const r = await fetch(root + f, { cache: "no-cache" }).catch(() => null); if (r && r.ok) await c.put(root + f, r); })))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("bb-") && x !== APP && x !== AUD).map(x => caches.delete(x)))).then(() => self.clients.claim())));

const put = async (name, key, r) => { try { await (await caches.open(name)).put(key, r); } catch (e) {} };
/* net first; the saved copy if the net fails or takes longer than wait */
async function fresh(ev, key, wait) {
  const net = fetch(key, { cache: "no-cache" }).then(r => { if (r.ok) ev.waitUntil(put(APP, key, r.clone())); return r; });
  net.catch(() => {}); ev.waitUntil(net.catch(() => {}));
  const old = await caches.open(APP).then(c => c.match(key));
  if (!old) return net;
  return Promise.race([net.then(r => r.ok ? r : old, () => old), new Promise(ok => setTimeout(() => ok(old), wait))]);
}
/* files whose address carries a version never change */
async function once(ev, req) {
  const c = await caches.open(APP), old = await c.match(req.url);
  if (old) return old;
  const r = await fetch(req.url, { mode: "cors", credentials: "omit" }).catch(() => null);
  if (!r || !r.ok) return fetch(req);
  ev.waitUntil(put(APP, req.url, r.clone())); return r;
}
/* part of a saved recording: some phones (iPhone) ask for sound piece by piece */
async function part(r, range) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(range || "");
  if (!m || (!m[1] && !m[2])) return r;
  const b = await r.arrayBuffer(), n = b.byteLength, a = m[1] ? +m[1] : Math.max(0, n - +m[2]), z = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (a >= n || a > z) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + n } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { "Content-Type": r.headers.get("Content-Type") || "audio/mpeg", "Content-Range": `bytes ${a}-${z}/${n}`, "Content-Length": String(z - a + 1), "Accept-Ranges": "bytes" } });
}
async function sound(ev, req) {
  const c = await caches.open(AUD), key = req.url.split("?")[0], old = await c.match(key), range = req.headers.get("range");
  const get = async () => { const r = await fetch(key, { cache: old ? "no-cache" : "default" }); if (r.status === 200) { await put(AUD, key, r.clone()); if (Math.random() < .03) { const k = await c.keys(); await Promise.all(k.slice(0, Math.max(0, k.length - MAX_AUD)).map(x => c.delete(x))); } } return r; };
  if (old) { if (Date.now() - Date.parse(old.headers.get("date") || 0) > 864e5) ev.waitUntil(get().catch(() => {})); return part(old, range); }
  const r = await get(); return r.status === 200 ? part(r, range) : r;
}
self.addEventListener("fetch", e => {
  const q = e.request; if (q.method !== "GET") return;
  const u = q.url.split("#")[0], p = u.split("?")[0];
  if (q.mode === "navigate") { if (p === root || p === root + "index.html") e.respondWith(fresh(e, root, 5000)); return; }
  if (p.startsWith(root)) {
    const f = p.slice(root.length);
    if (/^audio\/\w+\/\w+\.mp3$/.test(f)) e.respondWith(sound(e, q));
    else if (KEEP.includes(f)) e.respondWith(fresh(e, p, 5000));
    return;
  }
  if (/^https:\/\/www\.gstatic\.com\/firebasejs\/[\d.]+\/[\w-]+\.js$/.test(p) || p.startsWith("https://fonts.gstatic.com/") || p === "https://fonts.googleapis.com/css2") e.respondWith(once(e, q));
});

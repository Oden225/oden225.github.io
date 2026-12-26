// Garbadrome, version c5a0991e : garde le jeu sur le téléphone pour jouer sans connexion.
const C = 'garbadrome-c5a0991e', PAGE = ['./', 'manifest.webmanifest'], F = ["a/jeu-a4d2e7d8.js","a/phaser-66348b1b.js","img/boisson-4c817c3f.json","img/boisson-f5252c4a.webp","img/planche-0e873637.json","img/planche-f719cd42.webp","img/rue_matin-20f85a72.webp","img/rue_matin_chaleur-868b105d.webp","img/rue_matin_harmattan-54a8de7d.webp","img/rue_matin_pluie-e3513e32.webp","img/rue_midi-54a65e29.webp","img/rue_midi_chaleur-0f9dd3df.webp","img/rue_midi_harmattan-c429708c.webp","img/rue_midi_pluie-d71f6201.webp","img/rue_nuit-42bcc001.webp","img/rue_nuit_chaleur-2e829c24.webp","img/rue_nuit_harmattan-1e96705e.webp","img/rue_nuit_pluie-6f236fd4.webp","img/rue_soir-8117d191.webp","img/rue_soir_chaleur-255cccb5.webp","img/rue_soir_harmattan-9d9513e2.webp","img/rue_soir_pluie-dfd88d43.webp","img/sorties-e5959627.json","img/sorties-ba8b71aa.webp","img/table-aeb75a8e.json","img/table-fd961c36.webp","son/balafon-a0dedd2a.mp3","son/sons-7778191e.mp3","icons/icon-192.png","icons/apple-touch-icon.png"];
// Les fichiers portent leur empreinte dans leur nom : on reprend ceux qu'on a déjà, on ne télécharge que les nouveaux.
const prendre = async (c, f) => { const r = (await caches.match(f)) || (await fetch(f)); if (!r.ok) throw new Error(f + ' ' + r.status); await c.put(f, r); };
self.addEventListener('install', (e) => e.waitUntil((async () => { const c = await caches.open(C); await c.addAll(PAGE.map((f) => new Request(f, { cache: 'no-cache' }))); for (const f of F) await prendre(c, f); await self.skipWaiting(); })()));
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('garbadrome-') && k !== C) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  if (r.mode === 'navigate') {   // la page : la dernière version si le réseau répond vite, sinon celle qu'on a gardée
    e.respondWith(new Promise((ok) => { const garde = () => caches.match('./', { ignoreSearch: true }), t = setTimeout(() => garde().then((x) => x && ok(x)), 3000);
      fetch(r.url, { cache: 'no-cache' }).then((x) => { clearTimeout(t); if (x.ok) ok(x); else garde().then((y) => ok(y || x)); }, () => { clearTimeout(t); garde().then((x) => ok(x || Response.error())); }); })); return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then((x) => x || fetch(r)));
});

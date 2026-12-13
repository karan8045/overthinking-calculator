import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const paths = readdirSync("out", { recursive: true })
  .filter((p) => p !== "sw.js" && /\.(css|js|woff2|png|svg|webmanifest)$/.test(p))
  .map((p) => "./" + p);
const hash = createHash("sha256")
  .update(readFileSync("out/index.html"))
  .update(JSON.stringify(paths))
  .digest("hex")
  .slice(0, 14);
writeFileSync(
  "out/sw.js",
  `
const prefix='calculator-'+self.registration.scope+'-'
const cache=prefix+'${hash}'
self.addEventListener('install', e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(${JSON.stringify(["./", ...paths])})).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(cache).then(async c=>e.request.mode==='navigate'?fetch(e.request).catch(()=>c.match('./')):(await c.match(e.request))||fetch(e.request)))
})
`,
);
writeFileSync("out/.nojekyll", "");

/**
 * Tells Bing and the other IndexNow search engines (not Google) which pages changed, right after a deploy:
 *   node scripts/indexnow.mjs            every page in the live sitemap
 *   node scripts/indexnow.mjs /about     only these pages
 * The key is public by design: search engines check it at https://eyfa.co.za/<key>.txt.
 */
const SITE = "https://eyfa.co.za";
const KEY = "e81a42c2918446f3b5a70c4c1961a89d";

const only = process.argv.slice(2);
const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const all = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urlList = only.length ? only.map((p) => SITE + p) : all;

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "eyfa.co.za", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText}, ${urlList.length} page(s) sent`);
if (!res.ok) process.exit(1);

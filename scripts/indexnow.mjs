// Tells Bing and the other IndexNow search engines that pages changed (Google does not use it).
// Run only after the pages are live: node scripts/indexnow.mjs /blog/new-post /blog/changed-post
// The key is public by design; it must match public/<key>.txt.
const HOST = "aivatetech.com";
const KEY = "da7b9f15b1ac34d1a7852256e3526b9a";

const paths = process.argv.slice(2);
if (!paths.length || paths.some((p) => !p.startsWith("/"))) {
  console.error("Give the changed paths, each starting with /");
  process.exit(1);
}
const urlList = paths.map((p) => `https://${HOST}${p}`);
for (const url of [`https://${HOST}/${KEY}.txt`, ...urlList]) {
  const { status } = await fetch(url);
  if (status !== 200) {
    console.error(`${url} is not live (${status}). Nothing sent.`);
    process.exit(1);
  }
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, urlList }),
});
console.log(`IndexNow answered ${res.status} for ${urlList.length} pages (200 or 202 means accepted)`);
if (!res.ok) process.exit(1);

// Fails the build if sitemap dates could come from the clock instead of from real content changes.
import { readFileSync } from "node:fs";

const problems = [];
const CLOCK = /new Date\(\s*\)|Date\.now\(|\bnow\(\)|toISOString\(\)/;

for (const file of ["app/sitemap.ts", "scripts/sitemap-dates.mjs"]) {
  const code = readFileSync(file, "utf8").replace(/\/\/.*$/gm, "");
  if (CLOCK.test(code)) problems.push(`${file} uses the current date. lastmod must be a real content change date, or be left out.`);
}

const today = new Date().toLocaleDateString("en-CA");
const dates = JSON.parse(readFileSync("lib/page-dates.json", "utf8"));
for (const [route, date] of Object.entries(dates)) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > today) problems.push(`lib/page-dates.json: bad or future date for ${route}: ${date}`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("sitemap check passed");

// CURA artwork in Aivate's blues with the Aivate mark -> public/images/products/cura-*.webp.
// The layouts follow the product's original screens; they are drawn here as HTML and captured with headless Chrome.
// The team portraits come from media-src/products/cura32.png (git-ignored), with the backdrop tinted blue.
// Run: node scripts/make-product-art.mjs   (needs Google Chrome; set CHROME to its path if not on macOS)
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { tint } from "./tint.mjs";

const out = "public/images/products/aivate";
await mkdir(out, { recursive: true });
const uri = (buf, type) => `data:image/${type};base64,${buf.toString("base64")}`;
const mark = uri(await readFile("public/assets/images/logo/mark-240.webp"), "webp");

// Portraits: cut the five circles out and turn the cream backdrop pale blue.
const team = await tint("media-src/products/cura32.png", [[0, 0, 2172, 724]], (h, s, l) => h > 15 && h < 55 && l > 0.8);
const faces = await Promise.all(
  [392, 736, 1081, 1424, 1771].map(async (x) => uri(await sharp(team).extract({ left: x - 168, top: 174, width: 336, height: 336 }).png().toBuffer(), "png")),
);

const icon = (size) => `<span class="app" style="width:${size}px;height:${size}px"><img src="${mark}"></span>`;
const file = (colour, label) =>
  `<svg viewBox="0 0 40 48" class="file"><path d="M4 0h22l14 14v30a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" fill="${colour}"/><path d="M26 0l14 14H30a4 4 0 0 1-4-4z" fill="#fff" opacity=".55"/><text x="20" y="35" text-anchor="middle" font-size="${label.length > 3 ? 10 : 12}" font-weight="700" fill="#fff">${label}</text></svg>`;
const source = (colour, kind, name, meta, page) =>
  `<div class="src"><span class="thumb">${file(colour, kind)}</span><div><b>${name}</b><small>${meta}</small></div><em>${page}</em></div>`;
const search = `<svg class="ui" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5 5"/></svg>`;

const CSS = `
.compact .src{padding:7px 14px;margin-top:7px}.compact .thumb{width:50px;height:54px}.compact .file{width:28px}.compact .src b{font-size:23px;line-height:1.25}.compact .src small{font-size:19px;line-height:1.25}.compact .src em{font-size:22px;padding:10px 18px}.compact .label{margin:12px 0 0;font-size:22px}
*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,-apple-system,"Helvetica Neue",sans-serif}
html,body{background:transparent;color:#fff;overflow:hidden}
.app{display:grid;place-items:center;flex:none;border-radius:24%;background:#fff;box-shadow:0 0 0 2px #8fdcff}
.app img{width:76%}
.panel{background:linear-gradient(160deg,#0a2a7a,#061a5c 55%,#04124a);border:2px solid #3f7ff0;border-radius:40px;box-shadow:0 0 28px rgba(18,168,245,.45)}
.bar{display:flex;align-items:center;gap:20px;font-size:38px;font-weight:600}
.bar .push{margin-left:auto}
.ui{width:44px;height:44px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round}
.ask{background:linear-gradient(100deg,#0b5bd8,#1673ee);border-radius:24px;padding:28px 34px;font-size:30px;line-height:1.35}
.reply{border:1.5px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);border-radius:26px;padding:26px 28px;font-size:29px;line-height:1.4}
.src{display:flex;align-items:center;gap:22px;border:1.5px solid rgba(255,255,255,.12);border-radius:18px;padding:14px 16px;margin-top:10px}
.thumb{display:grid;place-items:center;width:64px;height:70px;border-radius:12px;background:#fff;flex:none}
.file{width:36px}
.src b{display:block;font-size:26px;font-weight:600}
.src small{display:block;font-size:22px;color:#b9ceff}
.src em{margin-left:auto;font-style:normal;font-size:26px;background:rgba(143,220,255,.14);border-radius:12px;padding:16px 24px;white-space:nowrap}
.label{color:#b9ceff;font-size:27px;margin:22px 0 4px}
.glass{display:grid;place-content:center;justify-items:center;gap:22px;border-radius:56px;background:linear-gradient(145deg,#fff,#dcebff);border:3px solid #8fdcff;box-shadow:0 14px 34px rgba(11,91,216,.3),inset 0 0 40px rgba(143,220,255,.5);color:#061a5c;font-weight:600;text-align:center;line-height:1.15}
`;

const chat = `<div class="panel compact" style="position:absolute;left:12px;top:12px;width:876px;height:901px;padding:24px 30px">
  <div class="bar">${icon(76)}Cura<span class="push">${search}</span><img src="${faces[0]}" style="width:76px;height:76px;border-radius:50%"></div>
  <div class="ask" style="margin:20px 0 16px 190px;padding:18px 30px;font-size:27px">What’s our updated onboarding process for new hires?</div>
  <div style="display:flex;gap:18px;align-items:flex-start">${icon(76)}<div class="reply" style="flex:1;font-size:25px;padding:18px 22px;line-height:1.38">Here’s the latest onboarding process based on your internal documentation.
    <ol style="margin:8px 0 0 28px"><li>Send welcome email and provision accounts</li><li>Complete required training modules</li><li>Schedule team introductions</li><li>Review 30-60-90 day plan</li></ol>
    <div class="label">Sources (3)</div>
    ${source("#0b5bd8", "PDF", "Employee Onboarding Guide", "PDF • Updated Feb 2, 2024", "Page 3")}
    ${source("#1673ee", "DOC", "IT Account Setup Process", "DOC • Updated Jan 20, 2024", "Page 1")}
    ${source("#0a2a7a", "DOC", "New Hire Checklist", "DOC • Updated Feb 6, 2024", "Page 2")}
  </div></div>
  <div style="position:absolute;left:24px;right:24px;bottom:18px;display:flex;align-items:center;gap:20px;border:1.5px solid #3f7ff0;border-radius:60px;padding:12px 14px 12px 34px;font-size:27px;color:#b9ceff">Ask a question about your team’s knowledge…<span style="margin-left:auto;width:68px;height:68px;border-radius:50%;background:#8fdcff;color:#061a5c;display:grid;place-items:center;font-size:36px">→</span></div>
</div>`;

const summary = `<div style="position:absolute;inset:0;perspective:2200px">
  <div class="panel compact" style="position:absolute;left:270px;top:40px;width:600px;height:840px;padding:24px 28px;transform:rotateY(-13deg) rotate(-2deg)">
    <div class="bar">${icon(64)}Cura<span class="push">${search}</span></div>
    <div class="ask" style="margin:18px 0 14px 50px;font-size:23px;padding:18px 22px">Summarize our Q3 product strategy.</div>
    <div class="reply" style="font-size:23px;padding:18px 20px">Here’s a summary based on your documents and team discussions…
      ${[100, 74, 87, 70].map((w) => `<div style="height:14px;width:${w}%;border-radius:9px;background:rgba(185,206,255,.35);margin-top:13px"></div>`).join("")}
      <div class="label">Sources (4)</div>
      ${source("#0b5bd8", "DOC", "Product Strategy Q3", "PDF • Aug 2024", "Page 1")}
      ${source("#1673ee", "PDF", "Q3 Planning Notes", "DOC • Aug 2024", "Page 4")}
      ${source("#0a2a7a", "PPT", "Executive Review", "PDF • Aug 2024", "Page 2")}
    </div>
  </div>
  <div class="panel" style="position:absolute;left:24px;top:660px;width:470px;padding:30px;border-color:#8fdcff;border-radius:30px">
    <div class="bar" style="font-size:31px">${icon(56)}Key takeaways</div>
    ${["Launch goes to market in Q3", "Focus on mid-market segment", "Expand self-serve capabilities"].map((t) => `<div style="display:flex;align-items:center;gap:18px;font-size:24px;margin-top:22px"><span style="width:24px;height:24px;border-radius:50%;background:#fff;border:7px solid #12a8f5"></span>${t}</div>`).join("")}
  </div>
</div>`;

const node = (x, y, colour, label) =>
  `<div class="glass" style="position:absolute;left:${x}px;top:${y}px;width:156px;height:156px;border-radius:36px">${file(colour, label).replace('class="file"', 'style="width:70px"')}</div>`;
const connected = `<svg viewBox="0 0 900 600" style="position:absolute;inset:0;fill:none;stroke:#12a8f5;stroke-width:6;filter:drop-shadow(0 0 8px #8fdcff)">
  <path d="M450 300C360 300 340 110 260 110M450 300C560 300 560 150 690 150M450 300C340 300 310 470 190 470M450 300C550 300 590 480 700 480"/></svg>
  ${node(120, 30, "#0b5bd8", "PDF")}${node(630, 70, "#1673ee", "TEAM")}${node(70, 390, "#0a2a7a", "DOC")}${node(630, 400, "#12a8f5", "CHAT")}
  <div style="position:absolute;left:356px;top:206px">${icon(188)}</div>`;

const permissions = `<div class="panel" style="position:absolute;left:60px;top:30px;width:780px;height:540px;padding:28px;display:grid;gap:18px">
  ${[["Product Team", "Can edit"], ["Marketing", "Can view"], ["Customer Support", "Can view"], ["Executives", "Can view"]]
    .map(([team, can]) => `<div class="src" style="margin:0;padding:0 22px;gap:26px"><span style="display:grid;place-items:center;width:70px;height:70px;border-radius:16px;background:#0b5bd8"><svg class="ui" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg></span><b style="font-size:33px">${team}</b><em style="font-size:28px">${can} ▾</em></div>`)
    .join("")}
</div>`;

const people = `${faces.map((f, i) => `<img src="${f}" style="position:absolute;left:${40 + i * 155}px;top:55px;width:190px;height:190px;border-radius:50%;border:10px solid #cfe3ff;box-shadow:0 10px 26px rgba(11,91,216,.25);z-index:${i}">`).join("")}
  <div style="position:absolute;left:760px;top:165px;z-index:9;width:96px;height:96px;border-radius:50%;background:#061a5c;border:6px solid #8fdcff;display:grid;place-items:center;font-size:58px;line-height:1">+</div>`;

const tile = (colour, label, title, tilt) =>
  `<div style="position:absolute;inset:0;perspective:900px"><div class="glass" style="position:absolute;left:38px;top:26px;width:284px;height:244px;font-size:35px;transform:rotateY(${tilt}deg) rotate(${tilt / 3}deg)">${file(colour, label).replace('class="file"', 'style="width:68px;margin:auto"')}<span>${title}</span></div></div>`;

// [name, width, height, markup]
const ART = [
  ["logo", 200, 200, `<div style="position:absolute;inset:6px">${icon(188)}</div>`],
  ["chat", 900, 925, chat],
  ["summary", 900, 948, summary],
  ["connected", 900, 600, connected],
  ["permissions", 900, 600, permissions],
  ["team", 900, 300, people],
  ["documents", 360, 296, tile("#0b5bd8", "PDF", "Company<br>documents", -22)],
  ["notes", 360, 329, tile("#12a8f5", "TXT", "Team notes", 22)],
  ["resources", 360, 298, tile("#0a2a7a", "DOC", "Team<br>resources", -22)],
];

const profile = await mkdtemp(join(tmpdir(), "art-"));
const chrome = spawn(process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--remote-debugging-port=9334", `--user-data-dir=${profile}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tab;
for (let i = 0; i < 60 && !tab; i++) {
  await sleep(300);
  try {
    tab = (await (await fetch("http://127.0.0.1:9334/json")).json()).find((t) => t.type === "page");
  } catch {}
}
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const waiting = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  waiting.get(m.id)?.(m.result);
};
const send = (method, params = {}) =>
  new Promise((r) => {
    waiting.set(++id, r);
    ws.send(JSON.stringify({ id, method, params }));
  });

const { frameTree } = await send("Page.getFrameTree");
await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
for (const [name, width, height, html] of ART) {
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
  await send("Page.setDocumentContent", { frameId: frameTree.frame.id, html: `<!doctype html><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=block"><style>${CSS}</style><body style="width:${width}px;height:${height}px;position:relative">${html}</body>` });
  await sleep(700);
  await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => 1)", awaitPromise: true });
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  const i = await sharp(Buffer.from(data, "base64")).webp({ quality: 88 }).toFile(`${out}/cura-${name}.webp`);
  console.log(`cura-${name}`, `${i.width}x${i.height}`, `${Math.round(i.size / 1024)} KB`);
}
chrome.kill();
await sleep(500);
await rm(profile, { recursive: true, force: true, maxRetries: 5 });
process.exit(0);

// Creates public/og-image.png (1200 × 630), the picture shown when your link
// is shared on Facebook, WhatsApp, LinkedIn etc. Run again after changing your
// name in src/data/site.ts:   npm run og
// Uses Microsoft Edge or Google Chrome already installed on your computer.
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import { existsSync, readFileSync } from "node:fs";
import { site } from "../src/data/site.ts";

const p = (rel) => fileURLToPath(new URL(rel, import.meta.url));
// Fonts are embedded as data URLs so the browser can always load them.
const font = (rel) =>
  `data:font/woff2;base64,${readFileSync(p(`../node_modules/@fontsource-variable/${rel}`)).toString("base64")}`;

const html = `<!doctype html><html><head><style>
@font-face{font-family:D;src:url(${font("teko/files/teko-latin-wght-normal.woff2")});font-weight:300 700}
@font-face{font-family:B;src:url(${font("dm-sans/files/dm-sans-latin-wght-normal.woff2")});font-weight:100 1000}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#121212;color:#fff;font-family:B;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
.top{display:flex;justify-content:space-between;font-size:22px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#a3a3a3;border-top:2px solid #333;padding-top:18px}
h1{font-family:D;font-weight:700;font-size:170px;line-height:.85;text-transform:uppercase;max-width:900px}
h1 span{color:#c8f31d}
.dot{position:absolute;right:-90px;bottom:-90px;width:320px;height:320px;border-radius:50%;background:#c8f31d}
.foot{font-size:30px;font-weight:500;max-width:760px;color:#e5e5e5}
</style></head><body>
<div class="top"><span>${site.tagline}</span><span>${site.city}, ${site.country}</span></div>
<h1>${site.name}<span>*</span></h1>
<p class="foot">UX research, product design and design systems for web and mobile.</p>
<div class="dot"></div>
</body></html>`;

const candidates = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const executablePath = candidates.find((c) => existsSync(c));
if (!executablePath) throw new Error("Couldn't find Edge or Chrome. Install one, or make the 1200×630 image by hand.");

const browser = await chromium.launch({ executablePath });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: p("../public/og-image.png") });
await browser.close();
console.log("wrote public/og-image.png");

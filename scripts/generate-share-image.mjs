import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { WEDDING_DATA } from "../src/data/weddingData.js";

const ROOT = process.cwd();
const OUT_PNG = path.join(ROOT, "public", "assets", "images", "whatsapp-share-envelope.png");
const OUT_JPG = path.join(ROOT, "public", "assets", "images", "whatsapp-share-envelope.jpg");

const bride = WEDDING_DATA.bride.name;
const groom = WEDDING_DATA.groom.name;
const dateFormatted = WEDDING_DATA.wedding.dateFormatted;
const venueName = WEDDING_DATA.wedding.venueAddress || WEDDING_DATA.wedding.venueName;

function toDataUri(relPath, mime) {
  const full = path.join(ROOT, "public", relPath.replace(/^\//, ""));
  const buf = fs.readFileSync(full);
  return `data:${mime};base64,${buf.toString("base64")}`;
}

const blushImg = toDataUri("/assets/images/opening-blush.jpg", "image/jpeg");
const flourishImg = toDataUri("/assets/images/gold-flourish.webp", "image/webp");
const lotusImg = toDataUri("/assets/images/Pastel-Gold-Lotus-Emblem.webp", "image/webp");
const fontDisplay = toDataUri("/assets/fonts/marcellus-400-latin.woff2", "font/woff2");
const fontScript = toDataUri("/assets/fonts/cormorant-garamond-400-600var-latin.woff2", "font/woff2");
const fontScriptItalic = toDataUri("/assets/fonts/cormorant-garamond-400-italic-latin.woff2", "font/woff2");
const fontSans = toDataUri("/assets/fonts/karla-300-600var-latin.woff2", "font/woff2");

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'Marcellus';
    font-style: normal;
    font-weight: 400;
    src: url('${fontDisplay}') format('woff2');
  }
  @font-face {
    font-family: 'Cormorant Garamond';
    font-style: normal;
    font-weight: 400 600;
    src: url('${fontScript}') format('woff2');
  }
  @font-face {
    font-family: 'Cormorant Garamond';
    font-style: italic;
    font-weight: 400;
    src: url('${fontScriptItalic}') format('woff2');
  }
  @font-face {
    font-family: 'Karla';
    font-style: normal;
    font-weight: 300 600;
    src: url('${fontSans}') format('woff2');
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #e7b0a4;
    font-family: 'Karla', sans-serif;
  }

  .canvas {
    position: relative;
    width: 1200px;
    height: 630px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 38px 64px;
    background:
      radial-gradient(circle at 50% 45%, rgba(255, 240, 232, 0.72), rgba(226, 168, 156, 0.94));
  }

  /* Soft blush-pink embossed floral backdrop */
  .bg-blur {
    position: absolute;
    inset: -30px;
    background: url('${blushImg}') center / cover no-repeat;
    filter: blur(22px) saturate(1.08) brightness(1.03);
    opacity: 0.42;
  }

  /* Outer luxury border */
  .frame-border {
    position: absolute;
    inset: 18px;
    border: 1.5px solid rgba(176, 130, 82, 0.5);
    border-radius: 18px;
    pointer-events: none;
  }
  .frame-border-inner {
    position: absolute;
    inset: 25px;
    border: 1px solid rgba(110, 38, 50, 0.16);
    border-radius: 13px;
    pointer-events: none;
  }

  /* Sparkle accents */
  .sparkle {
    position: absolute;
    z-index: 3;
    fill: #fff4cc;
    filter: drop-shadow(0 0 6px rgba(255, 224, 138, 0.95));
  }

  /* Centered Invitation Card */
  .card {
    position: relative;
    z-index: 2;
    width: 960px;
    padding: 40px 64px;
    border-radius: 22px;
    background: rgba(253, 248, 239, 0.93);
    border: 1.5px solid rgba(188, 146, 92, 0.55);
    box-shadow:
      0 28px 64px -18px rgba(84, 24, 34, 0.32),
      inset 0 0 0 6px rgba(253, 248, 239, 0.7),
      inset 0 0 0 7px rgba(188, 146, 92, 0.25);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .lotus {
    width: 66px;
    height: auto;
    margin-bottom: 10px;
    opacity: 0.9;
  }

  .overline {
    font-family: 'Marcellus', serif;
    font-size: 14px;
    letter-spacing: 0.36em;
    text-transform: uppercase;
    color: #8c5a4a;
    margin-bottom: 10px;
  }

  .flourish {
    width: 260px;
    height: auto;
    margin-bottom: 16px;
    opacity: 0.92;
  }

  .names {
    font-family: 'Cormorant Garamond', serif;
    font-size: 74px;
    font-weight: 500;
    line-height: 1.05;
    color: #6e2632;
    letter-spacing: 0.01em;
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 20px;
  }
  .names .amp {
    font-style: italic;
    font-size: 56px;
    color: #b4843e;
  }

  .divider {
    width: 140px;
    height: 1.5px;
    background: linear-gradient(90deg, transparent, #c4964c, transparent);
    margin: 22px 0 18px;
  }

  .date {
    font-family: 'Marcellus', serif;
    font-size: 30px;
    color: #5b252e;
    letter-spacing: 0.04em;
    margin-bottom: 8px;
  }

  .venue {
    font-family: 'Karla', sans-serif;
    font-size: 16px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #7c584e;
    margin-bottom: 24px;
  }

  .cta-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 11px 28px;
    border-radius: 9999px;
    background: linear-gradient(135deg, #7d2936, #5d1b25);
    color: #fdf4ea;
    font-family: 'Marcellus', serif;
    font-size: 13px;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    box-shadow: 0 8px 20px -6px rgba(93, 27, 37, 0.5);
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="bg-blur"></div>
    <div class="frame-border"></div>
    <div class="frame-border-inner"></div>

    <!-- Decorative gold sparkles -->
    <svg class="sparkle" style="left:82px;top:64px;width:22px;height:22px" viewBox="0 0 24 24"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"/></svg>
    <svg class="sparkle" style="left:70px;bottom:68px;width:18px;height:18px" viewBox="0 0 24 24"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"/></svg>
    <svg class="sparkle" style="right:82px;top:64px;width:20px;height:20px" viewBox="0 0 24 24"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"/></svg>
    <svg class="sparkle" style="right:74px;bottom:70px;width:18px;height:18px" viewBox="0 0 24 24"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"/></svg>

    <div class="card">
      <img class="lotus" src="${lotusImg}" alt="" />
      <p class="overline">Wedding Invitation</p>
      <img class="flourish" src="${flourishImg}" alt="" />

      <h1 class="names">
        <span>${bride}</span>
        <span class="amp">&amp;</span>
        <span>${groom}</span>
      </h1>

      <div class="divider"></div>

      <p class="date">${dateFormatted}</p>
      <p class="venue">${venueName}</p>

      <div class="cta-pill">Tap Link to Open Invitation</div>
    </div>
  </div>
</body>
</html>`;

const tmpHtml = path.join(ROOT, ".tmp-share-card.html");
fs.writeFileSync(tmpHtml, html, "utf8");

const candidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
];
const browser = candidates.find((p) => fs.existsSync(p));
if (!browser) {
  throw new Error("Chrome or Edge executable not found to render share image.");
}

const fileUrl = `file:///${tmpHtml.replace(/\\/g, "/")}`;
execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--window-size=1200,630",
    `--screenshot=${OUT_PNG}`,
    fileUrl
  ],
  { stdio: "inherit" }
);

fs.unlinkSync(tmpHtml);

execFileSync(
  "python",
  [
    "-c",
    `from PIL import Image; im = Image.open(r'${OUT_PNG}').convert('RGB'); im.save(r'${OUT_JPG}', 'JPEG', quality=80, optimize=True, progressive=True)`
  ],
  { stdio: "inherit" }
);

fs.unlinkSync(OUT_PNG);
const stats = fs.statSync(OUT_JPG);
console.log(`Generated ${OUT_JPG} (${Math.round(stats.size / 1024)} KB)`);

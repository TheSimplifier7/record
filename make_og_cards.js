#!/usr/bin/env node
/* =========================================================================
   make_og_cards.js  ·  2 January 2027 (D-125)  ·  HALLMARK

   Renders studio-grade, zero-C2PA ['IHDR','IDAT','IEND'] 1200 x 630 Open
   Graph / X summary_large_image cards featuring the live 4-tool The
   Sovereign Desk Suite on TVC:GOLD 30m (molten-gold Sovereign beam +
   BEAR · 3,624 capsule, Hinge walls, Gate thread, Ratchet silk ribbon):
     - assets/og-desk-v3.png  (mirrored to og-desk-v3.png)
     - assets/og-lab-v3.png   (mirrored to og-lab-v3.png)

   Also exports matching X Pinned Manifesto (1600 x 900) and X Profile
   Header Banner (1500 x 500, left avatar safe-zone clear) plates to
   ~/Desktop/00_REVIEW_NOW/47_D125_X_Sovereign_Cards/ when --export-x is
   passed (or Desktop review directory exists).

   BRAND LAW: zero em dashes, zero en dashes, zero exclamation marks, zero
   retired "The Fan" or "six tools" strings, zero forecasts.
   ========================================================================= */
"use strict";
const cp = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const zlib = require("zlib");

const HERE = __dirname;
const CHROME_BIN = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FFMPEG_BIN = fs.existsSync(path.join(os.homedir(), ".local/bin/ffmpeg"))
  ? path.join(os.homedir(), ".local/bin/ffmpeg")
  : "ffmpeg";
const DESKTOP_REVIEW = path.join(os.homedir(), "Desktop/00_REVIEW_NOW/47_D125_D126_X_Cards_and_Visual_Atlas");

const CHART_URI = "file://" + path.join(HERE, "pure_light_hero_2026-12-15-poster.webp");
const AVATAR_URI = "file://" + path.join(HERE, fs.existsSync(path.join(HERE, "assets/founder-avatar-96.webp")) ? "assets/founder-avatar-96.webp" : "mark.jpg");

const fontCss = [
  ["Barlow Condensed", 700, "barlow-condensed-latin-700-normal.woff2"],
  ["Barlow Condensed", 600, "barlow-condensed-latin-600-normal.woff2"],
  ["Barlow", 700, "barlow-latin-700-normal.woff2"],
  ["Barlow", 600, "barlow-latin-600-normal.woff2"],
  ["Barlow", 500, "barlow-latin-500-normal.woff2"],
  ["Barlow", 400, "barlow-latin-400-normal.woff2"],
  ["IBM Plex Mono", 600, "ibm-plex-mono-latin-600-normal.woff2"],
  ["IBM Plex Mono", 500, "ibm-plex-mono-latin-500-normal.woff2"],
].filter(([, , f]) => fs.existsSync(path.join(HERE, f)))
  .map(([fam, wt, f]) => `@font-face{font-family:"${fam}";font-weight:${wt};font-style:normal;src:url("file://${path.join(HERE, f)}") format("woff2");}`)
  .join("\n");

/* Pure zero-C2PA PNG chunk stripper -> strictly ['IHDR','IDAT','IEND'] */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function mkChunk(typeStr, dataBuf) {
  const t = Buffer.from(typeStr, "ascii");
  const len = Buffer.alloc(4); len.writeUInt32BE(dataBuf.length, 0);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, dataBuf])), 0);
  return Buffer.concat([len, t, dataBuf, crc]);
}
function stripPngPure(inFile, outFile) {
  const raw = fs.readFileSync(inFile);
  if (raw.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") throw new Error("Not PNG: " + inFile);
  let pos = 8, ihdr = null;
  const idats = [];
  while (pos < raw.length) {
    const ln = raw.readUInt32BE(pos);
    const ct = raw.subarray(pos + 4, pos + 8).toString("ascii");
    const cd = raw.subarray(pos + 8, pos + 8 + ln);
    pos += 12 + ln;
    if (ct === "IHDR") ihdr = cd;
    else if (ct === "IDAT") idats.push(cd);
    else if (ct === "IEND") break;
  }
  if (!ihdr || !idats.length) throw new Error("Corrupt PNG: " + inFile);
  const recomp = zlib.deflateSync(zlib.inflateSync(Buffer.concat(idats)), { level: 9 });
  const pure = Buffer.concat([
    Buffer.from("89504e470d0a1a0a", "hex"),
    mkChunk("IHDR", ihdr),
    mkChunk("IDAT", recomp),
    mkChunk("IEND", Buffer.alloc(0)),
  ]);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, pure);
  return { w: ihdr.readUInt32BE(0), h: ihdr.readUInt32BE(4), bytes: pure.length };
}

function renderHtmlPng(htmlDoc, w, h, outPaths) {
  const plainText = htmlDoc.replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
  if (/—|–|!|\bThe Fan\b|\bsix tools\b/i.test(plainText)) {
    throw new Error("Brand Law violation detected in OG card copy.");
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "og_d125_"));
  try {
    const hf = path.join(tmp, "card.html");
    const rawPng = path.join(tmp, "raw.png");
    const scaledPng = path.join(tmp, "scaled.png");
    const prof = path.join(tmp, "prof");
    fs.writeFileSync(hf, htmlDoc, "utf8");
    cp.execFileSync(CHROME_BIN, [
      "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
      "--no-first-run", "--no-default-browser-check",
      `--user-data-dir=${prof}`,
      "--allow-file-access-from-files",
      `--window-size=${w},${h + 140}`,
      "--force-device-scale-factor=2",
      "--virtual-time-budget=3500",
      `--screenshot=${rawPng}`,
      `file://${hf}`,
    ], { stdio: "ignore" });
    cp.execFileSync(FFMPEG_BIN, [
      "-hide_banner", "-loglevel", "error", "-y", "-i", rawPng,
      "-vf", `crop=${w * 2}:${h * 2}:0:0,scale=${w}:${h}:flags=lanczos`,
      scaledPng,
    ]);
    let info = null;
    for (const dst of outPaths) {
      info = stripPngPure(scaledPng, dst);
      console.log(`OG_OK ${path.relative(HERE, dst).startsWith("..") ? dst : path.relative(HERE, dst)} -> ${info.w}x${info.h} (${info.bytes.toLocaleString()} B, pure IHDR/IDAT/IEND)`);
    }
    return info;
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

/* 1200 x 630 Open Graph / X summary_large_image Studio Card */
function buildOgCardHtml(spec) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
${fontCss}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden;background:#07111F;color:#F3EDE2;font-family:"Barlow",sans-serif;-webkit-font-smoothing:antialiased}
.card{position:relative;width:1200px;height:630px;display:flex;flex-direction:column;
  background:radial-gradient(62% 72% at 14% 0%,rgba(232,184,79,.08),transparent 62%),linear-gradient(180deg,#0A1628 0%,#07111F 100%);
  border-top:3px solid #E8B84F}
.hdr{height:64px;padding:0 36px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(243,237,226,.11);background:rgba(5,12,24,.45)}
.brand{display:flex;align-items:center;gap:14px}
.brand img{width:38px;height:38px;border-radius:50%;object-fit:cover;border:1.5px solid #E8B84F}
.brand b{font:700 20px/1 "Barlow Condensed",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#F3EDE2}
.meta{font:500 13px/1 "IBM Plex Mono",monospace;letter-spacing:.09em;text-transform:uppercase;color:#9FB0C7}
.meta span{color:#E8B84F;margin-left:10px}
.body{flex:1;display:grid;grid-template-columns:505px 1fr;min-height:0}
.left{padding:28px 34px 24px 36px;display:flex;flex-direction:column;justify-content:space-between;border-right:1px solid rgba(243,237,226,.1)}
.kicker{font:600 12.5px/1.2 "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:#E8B84F;margin-bottom:14px}
h1{font:700 56px/.95 "Barlow Condensed",sans-serif;letter-spacing:.01em;text-transform:uppercase;color:#F3EDE2;white-space:nowrap}
h1 em{display:block;font-style:normal;color:#E8B84F;margin-top:4px}
.sub{margin-top:16px;font:400 18.5px/1.38 "Barlow",sans-serif;color:#CBD5E1}
.rows{margin-top:20px;border-top:1px solid rgba(243,237,226,.12)}
.row{display:grid;grid-template-columns:126px 1fr;gap:12px;padding:13px 0;border-bottom:1px solid rgba(243,237,226,.12);align-items:baseline}
.row b{font:600 12.5px/1.2 "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:#E8B84F}
.row span{font:500 15.5px/1.35 "Barlow",sans-serif;color:#E2E8F0}
.foot-l{display:flex;align-items:center;justify-content:space-between;gap:14px;padding-top:14px;font:500 11px/1 "IBM Plex Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#8FA4BF;white-space:nowrap}
.foot-l strong{color:#E8B84F;font-weight:600}
.right{padding:22px 26px 22px 24px;display:flex;flex-direction:column;min-height:0}
.frame{flex:1;display:flex;flex-direction:column;background:#081324;border:1px solid rgba(232,184,79,.32);border-radius:8px;overflow:hidden;box-shadow:0 20px 44px rgba(0,0,0,.55)}
.f-top{height:34px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;background:#0B182C;border-bottom:1px solid rgba(243,237,226,.1);font:600 11.5px/1 "IBM Plex Mono",monospace;letter-spacing:.09em;text-transform:uppercase}
.f-top .sym{color:#E2E8F0}
.f-top .tools{color:#E8B84F}
.f-img{flex:1;position:relative;overflow:hidden;background:#0B182C}
.f-img img{width:100%;height:100%;object-fit:cover;object-position:56% 48%;display:block}
.f-bot{height:32px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;background:#0B182C;border-top:1px solid rgba(243,237,226,.1);font:500 11px/1 "IBM Plex Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#8FA4BF}
.f-bot span:last-child{color:#E8B84F}
</style></head><body>
<div class="card">
  <div class="hdr">
    <div class="brand"><img src="${AVATAR_URI}" alt=""><b>The Simplifier</b></div>
    <div class="meta">London Metals Desk (2003 to 2013) <span>· thesimplifier7.com</span></div>
  </div>
  <div class="body">
    <div class="left">
      <div>
        <div class="kicker">${spec.kicker}</div>
        <h1>${spec.h1a}<em>${spec.h1b}</em></h1>
        <p class="sub">${spec.sub}</p>
        <div class="rows">
          <div class="row"><b>${spec.r1k}</b><span>${spec.r1v}</span></div>
          <div class="row"><b>${spec.r2k}</b><span>${spec.r2v}</span></div>
        </div>
      </div>
      <div class="foot-l"><strong>${spec.footL}</strong><span>${spec.footR}</span></div>
    </div>
    <div class="right">
      <div class="frame">
        <div class="f-top"><span class="sym">TVC:GOLD · 30M</span><span class="tools">${spec.chartTools}</span></div>
        <div class="f-img"><img src="${CHART_URI}" alt=""></div>
        <div class="f-bot"><span>${spec.chartCapL}</span><span>${spec.chartCapR}</span></div>
      </div>
    </div>
  </div>
</div>
</body></html>`;
}

/* 1600 x 900 X Pinned Manifesto 16:9 Showcase Graphic */
function buildPinned1600Html() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
${fontCss}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1600px;height:900px;overflow:hidden;background:#07111F;color:#F3EDE2;font-family:"Barlow",sans-serif;-webkit-font-smoothing:antialiased}
.card{width:1600px;height:900px;display:flex;flex-direction:column;border-top:4px solid #E8B84F;
  background:radial-gradient(58% 68% at 12% 0%,rgba(232,184,79,.09),transparent 62%),linear-gradient(180deg,#0A172B 0%,#060E1A 100%)}
.hdr{height:82px;padding:0 48px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(243,237,226,.11);background:rgba(4,10,20,.5)}
.brand{display:flex;align-items:center;gap:16px}
.brand img{width:46px;height:46px;border-radius:50%;object-fit:cover;border:2px solid #E8B84F}
.brand b{font:700 24px/1 "Barlow Condensed",sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#F3EDE2}
.meta{font:500 15px/1 "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:#9FB0C7}
.meta span{color:#E8B84F;margin-left:14px}
.body{flex:1;display:grid;grid-template-columns:620px 1fr;min-height:0}
.left{padding:42px 44px 36px 48px;display:flex;flex-direction:column;justify-content:space-between;border-right:1px solid rgba(243,237,226,.1)}
.kicker{font:600 14px/1.2 "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#E8B84F;margin-bottom:16px}
h1{font:700 76px/.94 "Barlow Condensed",sans-serif;letter-spacing:.01em;text-transform:uppercase;color:#F3EDE2}
h1 em{display:block;font-style:normal;color:#E8B84F;margin-top:6px}
.sub{margin-top:20px;font:400 22px/1.42 "Barlow",sans-serif;color:#CBD5E1}
.list{margin-top:28px;border-top:1px solid rgba(243,237,226,.12)}
.item{display:grid;grid-template-columns:175px 1fr;gap:14px;padding:15px 0;border-bottom:1px solid rgba(243,237,226,.12);align-items:baseline}
.item b{font:600 14px/1.2 "IBM Plex Mono",monospace;letter-spacing:.09em;text-transform:uppercase;color:#E8B84F}
.item span{font:500 18px/1.35 "Barlow",sans-serif;color:#E2E8F0}
.foot-l{display:flex;align-items:center;justify-content:space-between;gap:18px;padding-top:18px;font:600 13px/1 "IBM Plex Mono",monospace;letter-spacing:.09em;text-transform:uppercase;color:#8FA4BF;white-space:nowrap}
.foot-l strong{color:#E8B84F}
.right{padding:34px 38px 34px 34px;display:flex;flex-direction:column;min-height:0}
.frame{flex:1;display:flex;flex-direction:column;background:#081324;border:1.5px solid rgba(232,184,79,.36);border-radius:10px;overflow:hidden;box-shadow:0 26px 56px rgba(0,0,0,.6)}
.f-top{height:44px;padding:0 18px;display:flex;align-items:center;justify-content:space-between;background:#0B182C;border-bottom:1px solid rgba(243,237,226,.1);font:600 13.5px/1 "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase}
.f-top .tools{color:#E8B84F}
.f-img{flex:1;overflow:hidden;background:#0B182C}
.f-img img{width:100%;height:100%;object-fit:cover;object-position:55% 48%;display:block}
.f-bot{height:40px;padding:0 18px;display:flex;align-items:center;justify-content:space-between;background:#0B182C;border-top:1px solid rgba(243,237,226,.1);font:500 12.5px/1 "IBM Plex Mono",monospace;letter-spacing:.09em;text-transform:uppercase;color:#94A3B8}
.f-bot span:last-child{color:#E8B84F}
</style></head><body>
<div class="card">
  <div class="hdr">
    <div class="brand"><img src="${AVATAR_URI}" alt=""><b>The Simplifier</b></div>
    <div class="meta">10 Years · London Metals Derivatives Desk (2003 to 2013) <span>· thesimplifier7.com</span></div>
  </div>
  <div class="body">
    <div class="left">
      <div>
        <div class="kicker">4-Tool Bar-Close Desk Suite · TradingView</div>
        <h1>Stop Guessing.<em>Read The Tape.</em></h1>
        <p class="sub">Four quiet instruments built on Gold and ready for any liquid futures, FX, or index chart. Zero arrows. Zero unfinished-candle noise.</p>
        <div class="list">
          <div class="item"><b>01 The Sovereign</b><span>Flat gold territory beam separating bull floor from bear ceiling</span></div>
          <div class="item"><b>02 The Hinge</b><span>Shaded stop-loss walls where resting orders cluster</span></div>
          <div class="item"><b>03 The Gate</b><span>Two-color directional flow revealing aligned moves vs chop</span></div>
          <div class="item"><b>04 The Ratchet</b><span>Calm trailing ribbon that keeps real runners open</span></div>
        </div>
      </div>
      <div class="foot-l"><strong>3 Free Gold Drills · No Login</strong><span>EUR 0.00 Trial · 116-Drill Dojo</span></div>
    </div>
    <div class="right">
      <div class="frame">
        <div class="f-top"><span>TVC:GOLD · 30M LIVE DESK STACK</span><span class="tools">THE SOVEREIGN · HINGE · GATE · RATCHET</span></div>
        <div class="f-img"><img src="${CHART_URI}" alt=""></div>
        <div class="f-bot"><span>CONFIRMED BAR-CLOSE ONLY · FITS TRADINGVIEW ESSENTIAL</span><span>THESIMPLIFIER7.COM</span></div>
      </div>
    </div>
  </div>
</div>
</body></html>`;
}

/* 1500 x 500 X Profile Header Banner (Bottom-Left 300x240 Avatar Safe Zone Kept Clean!) */
function buildBanner1500Html() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
${fontCss}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1500px;height:500px;overflow:hidden;background:#07111F;color:#F3EDE2;font-family:"Barlow",sans-serif;-webkit-font-smoothing:antialiased}
.banner{position:relative;width:1500px;height:500px;overflow:hidden;border-top:3px solid #E8B84F;
  background:radial-gradient(48% 85% at 24% 15%,rgba(232,184,79,.08),transparent 65%),linear-gradient(90deg,#060E1A 0%,#091629 52%,#0A182D 100%)}
/* Subtle gold hairline along right-top safe edge */
.copy{position:absolute;left:285px;top:62px;width:545px;bottom:52px;display:flex;flex-direction:column;justify-content:center;z-index:3}
.kicker{font:600 13.5px/1.2 "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#E8B84F;margin-bottom:14px}
h1{font:700 66px/.94 "Barlow Condensed",sans-serif;letter-spacing:.012em;text-transform:uppercase;color:#F3EDE2}
h1 em{display:block;font-style:normal;color:#E8B84F;margin-top:4px}
.tools{margin-top:20px;padding-top:16px;border-top:1px solid rgba(232,184,79,.32);font:600 14.5px/1.2 "IBM Plex Mono",monospace;letter-spacing:.11em;text-transform:uppercase;color:#F3EDE2}
.tools span{color:#E8B84F;margin:0 8px}
.sub{margin-top:12px;font:400 18.5px/1.38 "Barlow",sans-serif;color:#B8C7D9}
.chart-wrap{position:absolute;left:855px;top:34px;right:34px;bottom:34px;border:1.5px solid rgba(232,184,79,.36);border-radius:8px;overflow:hidden;background:#081324;box-shadow:0 18px 44px rgba(0,0,0,.58);display:flex;flex-direction:column;z-index:2}
.c-top{height:30px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;background:#0B182C;border-bottom:1px solid rgba(243,237,226,.1);font:600 11px/1 "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:#CBD5E1}
.c-top span:last-child{color:#E8B84F}
.c-img{flex:1;overflow:hidden}
.c-img img{width:100%;height:100%;object-fit:cover;object-position:62% 46%;display:block}
</style></head><body>
<div class="banner">
  <div class="copy">
    <div class="kicker">London Metals Desk (2003 to 2013) · thesimplifier7.com</div>
    <h1>Your Chart.<em>The Desk&rsquo;s Read.</em></h1>
    <div class="tools">The Sovereign<span>·</span>The Hinge<span>·</span>The Gate<span>·</span>The Ratchet</div>
    <p class="sub">Bar-close TradingView tools built on Gold.<br>Zero arrows. Zero predictions.</p>
  </div>
  <div class="chart-wrap">
    <div class="c-top"><span>TVC:GOLD · 30M LIVE SUITE</span><span>BEAR · 3,624</span></div>
    <div class="c-img"><img src="${CHART_URI}" alt=""></div>
  </div>
</div>
</body></html>`;
}

const OG_SPECS = [
  {
    name: "og-desk-v3.png",
    kicker: "Gold · Silver · Indices · BTC · Bar-Close",
    h1a: "4-Tool Desk Suite",
    h1b: "+ 116-Drill Dojo",
    sub: "Read where big money just moved on confirmed candle closes. Zero arrows. Zero chart clutter.",
    r1k: "01 The Map",
    r1v: "The Sovereign, The Hinge, The Gate and The Ratchet",
    r2k: "02 Free Test",
    r2v: "3 live Gold drills (no login) + 7-day free trial",
    footL: "EUR 0.00 Today",
    footR: "TV Essential · 2-Click Cancel",
    chartTools: "SOVEREIGN · HINGE · GATE · RATCHET",
    chartCapL: "SOVEREIGN BEAM · STOP WALLS · 2-COLOR FLOW · TRAIL",
    chartCapR: "PURE TRADINGVIEW GLASS",
  },
  {
    name: "og-lab-v3.png",
    kicker: "Open-Source Pine Script v6 · Bar-Close Locked",
    h1a: "Open-Source",
    h1b: "TradingView Lab",
    sub: "Built on 30-minute Gold. Audited openly on closed candles. Every broken setup stays on the glass.",
    r1k: "01 Free Code",
    r1v: "The Furnace, The Crucible, The Assay & The Flow",
    r2k: "02 Full Suite",
    r2v: "The Sovereign, The Hinge, The Gate and The Ratchet",
    footL: "MPL 2.0 Open Code",
    footR: "Bar-Close Locked · Pure Glass",
    chartTools: "PINE V6 · CONFIRMED BAR CLOSE",
    chartCapL: "PUBLIC AUDIT TRAIL · HONEST MISS LOGGING",
    chartCapR: "THESIMPLIFIER7.COM",
  },
];

const exportDesktop = process.argv.includes("--export-x") || fs.existsSync(DESKTOP_REVIEW);
for (const spec of OG_SPECS) {
  const outs = [
    path.join(HERE, "assets", spec.name),
    path.join(HERE, spec.name),
  ];
  if (exportDesktop) outs.push(path.join(DESKTOP_REVIEW, spec.name));
  renderHtmlPng(buildOgCardHtml(spec), 1200, 630, outs);
}

if (exportDesktop) {
  renderHtmlPng(buildPinned1600Html(), 1600, 900, [
    path.join(DESKTOP_REVIEW, "X_Pinned_Manifesto_Sovereign_Suite_1600x900.png"),
  ]);
  renderHtmlPng(buildBanner1500Html(), 1500, 500, [
    path.join(DESKTOP_REVIEW, "X_Profile_Banner_Sovereign_Suite_1500x500.png"),
  ]);
}
console.log("make_og_cards: D-125 Sovereign v3 OG cards and X brand graphics complete.");

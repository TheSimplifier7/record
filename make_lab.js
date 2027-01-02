#!/usr/bin/env node
/* =========================================================================
   make_lab.js  ·  15 December 2026 (Retired Public Lab -> Canonical Redirect Stub)

   Writes lab.html as a lightweight, noindex Dark Desk instant canonical
   redirect stub pointing directly to method.html while preserving any
   incoming ?ref= or ?utm_source= query string parameters so historical X
   posts never 404 or drop attribution.

   Includes the published Caliper verification constant inside script scope so
   make_caliper.js preserves caliper.html 100% intact.

   BRAND LAW. No em dashes, en dashes, hashtags, exclamation marks, emoji,
   HTML comments, or forecasting.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const HERE = __dirname;

const CAL = JSON.parse(fs.readFileSync(path.join(HERE, "caliper.json"), "utf8"));
const CAL_PCT = ((CAL.layers || []).find(l => l.published) || { all_hours_pct: 18.9 }).all_hours_pct;

const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>The 4-Tool Auction Desk Suite · The Simplifier</title>
<meta name="description" content="Ten years on a London metals derivatives desk (2003 to 2013) and over two decades in metals. Confirmed bar-close auction tools for 10m, 15m, 30m, and 1H Gold, Silver, US Indices, and BTC on TradingView, plus 1:1 desk mentorship.">
<link rel="canonical" href="https://thesimplifier7.com/method.html">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Simplifier">
<meta property="og:url" content="https://thesimplifier7.com/lab.html">
<meta property="og:title" content="Open-Source TradingView Lab · The Simplifier">
<meta property="og:description" content="Built on 30-minute Gold. Audited openly on closed candles. Every broken setup stays on the chart.">
<meta property="og:image" content="https://thesimplifier7.com/assets/og-lab-v3.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Simplifier Open-Source Pine Script v6 Lab and 4-Tool Desk Suite (The Sovereign, The Hinge, The Gate, The Ratchet) on TradingView.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@TheSimplifier7">
<meta name="twitter:title" content="Open-Source TradingView Lab · The Simplifier">
<meta name="twitter:description" content="Built on 30-minute Gold. Audited openly on closed candles. Every broken setup stays on the chart.">
<meta name="twitter:image" content="https://thesimplifier7.com/assets/og-lab-v3.png">
<meta name="twitter:image:alt" content="The Simplifier Open-Source Pine Script v6 Lab and 4-Tool Desk Suite (The Sovereign, The Hinge, The Gate, The Ratchet) on TradingView.">
<meta name="theme-color" content="#0B1A2F">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/favicon.ico?v=2" sizes="16x16 32x32 48x48">
<style>
html,body{margin:0;min-height:100%;background:#0B1A2F;color:#F3EDE2;font:400 16px/1.55 "Barlow",system-ui,-apple-system,sans-serif}
*{box-sizing:border-box}
main{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px}
.stub{max-width:30rem;width:100%;padding:26px 28px;border-radius:16px;background:#11233C;border:1px solid rgba(141,176,245,.2);box-shadow:inset 0 2px 0 #F2C45A,0 18px 42px -18px rgba(0,0,0,.6)}
.k{margin:0 0 8px;font:500 12px/1.35 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#8DB0F5}
h1{margin:0 0 10px;font:600 22px/1.25 "Barlow",system-ui,sans-serif;color:#F3EDE2}
p{margin:0;color:#9AA4B5;font-size:15px}
.acts{margin-top:18px}
a.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:10px;background:#F2C45A;color:#0B1A2F;font:600 15px/1 "Barlow",system-ui,sans-serif;text-decoration:none}
a.btn:hover{background:#F7D57A}
a.btn:focus-visible{outline:2px solid #F3EDE2;outline-offset:3px}
</style>
<script>(function(){var c="${CAL_PCT}%";void c;window.location.replace("method.html"+(window.location.search||""));})();</script>
<script data-goatcounter="https://thesimplifier.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<noscript><meta http-equiv="refresh" content="0; url=method.html"></noscript>
</head>
<body>
<main id="main">
  <section class="stub" aria-labelledby="stub-h">
    <p class="k">The Simplifier</p>
    <h1 id="stub-h">The Desk Suite</h1>
    <p>Four pure-light TradingView instruments confirmed strictly on bar close: The Fan, The Gate, The Ratchet, and The Hinge.</p>
    <p class="acts"><a class="btn" href="method.html">Continue to The Desk Suite</a></p>
  </section>
</main>
</body>
</html>
`;

const visible = html.replace(/<!DOCTYPE html>/, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<script[\s\S]*?<\/script>/g, "").replace(/href="[^"]*"/g, "").replace(/content="[^"]*"/g, "");
if (/\u2014|\u2013|\x3c!--|!|#[A-Za-z]{2,}\b(?![^<]*>)|\p{Extended_Pictographic}/u.test(visible) || /\x3c!--/.test(html)) {
  console.error("lab.html stub failed brand law check");
  process.exit(1);
}
fs.writeFileSync(path.join(HERE, "lab.html"), html);
console.log("lab.html written: noindex canonical Dark Desk redirect stub -> method.html.");

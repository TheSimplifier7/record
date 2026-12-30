#!/usr/bin/env node
/* =========================================================================
   make_tools_page.js  ·  30 December 2026 (D-098 Owner Ruling Override)

   Under Owner Ruling D-098, the commercial storefront collapsed into ONE
   simplified 1-page website at index.html (/). tools.html stays a clean
   noindex ?ref=-preserving redirect stub to ./#open-source so old links
   never break and attribution survives intact.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");

const HERE = __dirname;
const T = JSON.parse(fs.readFileSync(path.join(HERE, "tools.json"), "utf8"));
const live = T.tools.filter(t => t.live === true);
if (!live.length) throw new Error("tools.json: no tool is live.");

const ogImg = H.OG_DESK();
const redirectJs = `(function(){try{var S=window.location.search||"",H=window.location.hash||"";if(!S&&H.indexOf("?")>=0)S=H.slice(H.indexOf("?"));var q=new URLSearchParams(S),raw=q.get("ref")||q.get("utm_source")||"";var clean=function(x){return String(x||"").trim().replace(/^[\`'".,;:!?()[\\]{}<>\\/\\\\]+|[\`'".,;:!?()[\\]{}<>\\/\\\\]+$/g,"");};var tag=clean(raw);var A={"x-bio":1,"x-pin":1,"x-post":1,"x-reply":1,"x-0800":1,"x-monograph01":1,"x-monograph02":1,"tv-sig":1,"tv-status":1,"tv-profile":1,"tv-idea":1,"tv-hub":1,"yt-bio":1,"yt-video":1,"yt-short":1,"ig-bio":1,"ig-reel":1,"substack":1,"substack-note":1,"ss-note":1,"sunday-read":1,"sub-sun-20270103":1,"sub-monograph02":1,"email-onboard":1,"email-d5":1,"email-d7":1,"email-ps":1,"vr-day0":1,"vr-day2":1,"vr-day4":1,"vr-day7":1,"vr-day7-ps":1,"tv-furnace":1};var I={"start":1,"caliper":1,"playbook-audit":1,"playbook-cta":1,"playbook-principal":1,"stripe-retry":1,"tick":1,"briefing-2c":1,"test-grok":1};if(tag&&Object.prototype.hasOwnProperty.call(A,tag)){try{sessionStorage.setItem("tsv_ref",tag);localStorage.setItem("tsv_ref",JSON.stringify({tag:tag,ts:Date.now(),exp:Date.now()+2592000000}));}catch(eS){}}else if(tag&&Object.prototype.hasOwnProperty.call(I,tag)){try{sessionStorage.setItem("tsv_ref",tag);}catch(eI){}}window.location.replace("./"+S+"#open-source");}catch(e){window.location.replace("./#open-source");}})();`;

const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Free Open-Source TradingView Tools · The Simplifier</title>
<meta name="description" content="Open-source Pine Script tools on TradingView including The Furnace, The Crucible, and The Assay.">
<link rel="canonical" href="https://thesimplifier7.com/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Simplifier">
<meta property="og:title" content="Free Open-Source TradingView Tools · The Simplifier">
<meta property="og:description" content="Open-source Pine Script tools on TradingView including The Furnace, The Crucible, and The Assay.">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@TheSimplifier7">
<meta name="twitter:title" content="Free Open-Source TradingView Tools · The Simplifier">
<meta name="twitter:description" content="Open-source Pine Script tools on TradingView including The Furnace, The Crucible, and The Assay.">
<meta name="twitter:image" content="${ogImg}">
<meta name="theme-color" content="#07111F">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/favicon.ico?v=2" sizes="16x16 32x32 48x48">
<style>
html,body{margin:0;min-height:100%;background:#07111F;color:#F3EDE2;font:400 16px/1.55 "Barlow",system-ui,-apple-system,sans-serif}
*{box-sizing:border-box}
main{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px}
.stub{max-width:30rem;width:100%;padding:26px 28px;border-radius:12px;background:#0B1A2E;border:1px solid rgba(232,184,79,.3);box-shadow:inset 0 2px 0 #E8B84F}
.k{margin:0 0 8px;font:600 11.5px/1.3 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#E8B84F}
h1{margin:0 0 10px;font:600 22px/1.25 "Barlow",system-ui,sans-serif;color:#F3EDE2}
p{margin:0;color:#CBD5E1;font-size:15px}
.acts{margin-top:18px}
a.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border-radius:8px;background:#E8B84F;color:#07111F;font:600 15px/1 "Barlow",system-ui,sans-serif;text-decoration:none}
a.btn:hover{background:#F5CC6C}
</style>
<script>${redirectJs}</script>
${H.GC_REF_HOOK}
<script data-goatcounter="https://thesimplifier.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<noscript><meta http-equiv="refresh" content="0; url=./#open-source"></noscript>
</head>
<body>
<main id="main">
  <section class="stub" aria-labelledby="stub-h">
    <p class="k">The Simplifier</p>
    <h1 id="stub-h">Free Open-Source TradingView Tools</h1>
    <p>Redirecting to our free open-source TradingView scripts on the main page.</p>
    <p class="acts"><a class="btn" href="./#open-source">Continue to Free Tools</a></p>
  </section>
</main>
</body>
</html>
`;

fs.writeFileSync(path.join(HERE, "tools.html"), html);
console.log(`tools.html: D-098 ?ref=-preserving redirect stub to ./#open-source written (${live.length} scripts live in tools.json).`);

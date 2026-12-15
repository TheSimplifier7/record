#!/usr/bin/env node
/* =========================================================================
   make_bin_page.js  ·  15 December 2026 (Retired Ledger -> Canonical Redirect Stub)

   Writes bin.html as a clean, lightweight Dark Desk canonical redirect/stub
   pointing directly to lab.html#rejected so external links never 404 while
   retiring the legacy row-by-row running log from the public site.

   Preserves any incoming ?ref= / ?utm_source= query string across the redirect
   and keeps calipier.html completely untouched.

   BRAND LAW. No em dashes, en dashes, hashtags, exclamation marks, emoji,
   HTML comments, or forecasting.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const HERE = __dirname;

const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>What Never Touches the Glass · The Lab · The Simplifier</title>
<meta name="description" content="Permanent exclusion standards and instrument architecture now live on The Lab.">
<link rel="canonical" href="https://thesimplifier7.com/lab.html#rejected">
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
<script data-goatcounter="https://thesimplifier.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<script>(function(){var to="lab.html"+(location.search||"")+"#rejected",done=0,go=function(){if(done)return;done=1;location.replace(to)};var s=document.querySelector("script[data-goatcounter]");if(s){s.addEventListener("load",function(){setTimeout(go,120)});s.addEventListener("error",go)}setTimeout(go,500)})();</script>
<noscript><meta http-equiv="refresh" content="0; url=lab.html#rejected"></noscript>
</head>
<body>
<main id="main">
  <section class="stub" aria-labelledby="stub-h">
    <p class="k">The Empirical Lab</p>
    <h1 id="stub-h">What Never Touches the Glass</h1>
    <p>Permanent exclusion standards and shipped Pure-Light instrument architecture now live on one clean page inside The Lab.</p>
    <p class="acts"><a class="btn" href="lab.html#rejected">Continue to The Lab</a></p>
  </section>
</main>
</body>
</html>
`;

const visible = html.replace(/<!DOCTYPE html>/, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<script[\s\S]*?<\/script>/g, "").replace(/href="[^"]*"/g, "").replace(/content="[^"]*"/g, "");
if (/\u2014|\u2013|\x3c!--|!|#[A-Za-z]{2,}\b(?![^<]*>)|\p{Extended_Pictographic}/u.test(visible) || /\x3c!--/.test(html)) {
  console.error("bin.html stub failed brand law check");
  process.exit(1);
}
fs.writeFileSync(path.join(HERE, "bin.html"), html);
console.log("bin.html written: canonical Dark Desk redirect stub -> lab.html#rejected.");

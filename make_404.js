/* =========================================================================
   make_404.js  ·  15 November 2026, HALLMARK

   Writes 404.html, the page GitHub Pages shows for an address that does
   not exist. A lost visitor is sent to the three places that matter: the
   daily levels, the record and the set. The page sets its base to the
   site's root, so it draws the same at any depth.

     node make_404.js

   BRAND LAW. No em dashes, hashtags, exclamation marks, emoji, forecasting.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");
const R = JSON.parse(fs.readFileSync(path.join(__dirname, "record.json"), "utf8"));

const CSS = `
.nf{max-width:var(--c-frame,72rem);margin:0 auto;padding:120px var(--c-gutter,40px) 48px;box-sizing:border-box}
.nf-in{max-width:40rem}
html body .nf h1{margin:0;font:700 clamp(44px,6vw,72px)/.95 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif!important;text-transform:uppercase!important;letter-spacing:.005em!important;color:var(--c-ink)}
.nf p{margin:20px 0 0;font-size:18px;line-height:1.6;color:var(--c-sec)}
.nf-acts{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;margin-top:32px!important}
.nf-acts a:not(.hs-btn){color:var(--c-ink);text-decoration:underline;text-decoration-color:var(--c-rule-2);text-underline-offset:4px}
@media (max-width:900px){.nf{padding-top:56px}}
`;

/* 21 Dec 2026, his word: omit <link rel="canonical" href=".../404.html">, expand alias auto-recovery preserving ?ref=
   query params and hash fragments, report exact unrecovered slug via GoatCounter (/404-miss<pathname>), and emit clean
   HTTP 200 directory redirect stubs for extensionless slugs so Bing/X/typed URLs never hit GitHub Pages 404. */
const REDIRECT_LEGACY_JS = `<script>(function(){var p=(window.location.pathname||"").toLowerCase().replace(/\\/+$/,"")||"/",q=(window.location.search||"")+(window.location.hash||""),t="";if(/^\\/(?:start|trial|suite|pricing|desk-suite|subscribe|checkout)(?:\\.html)?$/i.test(p))t="/start.html";else if(/^\\/(?:playbook|manual|guide|rules)(?:\\.html)?$/i.test(p))t="/playbook.html";else if(/^\\/(?:method|desk|fan|hinge|gate|ratchet|indicators|lab)(?:\\.html)?$/i.test(p))t="/method.html";else if(/^\\/(?:tv|furnace|assay|crucible|tradingview)(?:\\.html)?$/i.test(p))t="/tv.html";else if(/^\\/(?:mentor|mentorship|apply|coaching|1on1)(?:\\.html)?$/i.test(p))t="/mentorship.html";else if(/^\\/(?:tool|tools|free|scripts)(?:\\.html)?$/i.test(p))t="/tools.html";else if(/^\\/(?:record|archive|grades)(?:\\.html)?$/i.test(p))t="/record.html";else if(/^\\/(?:misses|wrong)(?:\\.html)?$/i.test(p))t="/misses.html";else if(/^\\/(?:levels|daily)(?:\\.html)?$/i.test(p))t="/levels.html";else if(/^\\/(?:caliper|bin|size|calculator)(?:\\.html)?$/i.test(p))t="/caliper.html";else if(/^\\/(?:welcome|onboard)(?:\\.html)?$/i.test(p))t="/welcome.html";else if(/^\\/(?:terms)(?:\\.html)?$/i.test(p))t="/terms.html";else if(/^\\/(?:privacy)(?:\\.html)?$/i.test(p))t="/privacy.html";else if(/^\\/(?:disclaimer)(?:\\.html)?$/i.test(p))t="/disclaimer.html";else if(/^\\/(?:aviso|aviso-legal|legal)(?:\\.html)?$/i.test(p))t="/aviso-legal.html";else if(/^\\/(?:adviser|advisers)(?:\\.html)?$/i.test(p))t="/advisers.html";else if(/^\\/(?:target|targets|bank)(?:\\.html)?$/i.test(p))t="/targets.html";if(t&&p!==t){window.location.replace(t+q);return;}window.goatcounter={path:function(){return "/404-miss"+(p==="/404.html"?"/direct":p);}};})();</script>`;
const head = H.leanHead({
  title: "Not here · The Simplifier",
  description: "This address does not exist. The Desk Suite, Mechanical Playbook, free tools and mentorship are one tap away.",
  canonical: "https://thesimplifier7.com/404.html",
  image: H.OG_DESK(),   /* 28 Nov 2026: the site's card; it read the record's tally card */
  alt: "The Simplifier. Gold, silver and platinum levels, graded on the close.",
  css: CSS
})
  .replace('\n<link rel="canonical" href="https://thesimplifier7.com/404.html">', "")
  .replace("<head>\n", `<head>\n<base href="/">\n<meta name="robots" content="noindex">\n${REDIRECT_LEGACY_JS}\n`);

const html = head + `
${H.band(null, "404")}
<main id="main" class="nf" tabindex="-1"><div class="nf-in">
  <h1>This page is not here</h1>
  <p>The address you followed does not exist. Nothing on the record is ever removed, so if a link to a level brought you here, the level is on the record.</p>
  <p class="nf-acts"><a class="hs-btn hs-gold" href="./" data-tv="nf-home">See the Desk Suite</a><a href="playbook.html">1-Page Mechanical Playbook</a><a href="tools.html">Free tools</a><a href="record.html">The record</a></p>
</div></main>
${H.tail(null)}
</body>
</html>
`;
if (!head.includes('<base href="/">')) throw new Error("the head did not take the base tag");
fs.writeFileSync(path.join(__dirname, "404.html"), html);

const CLEAN_STUBS = [
  ["start", "start.html", "Start 7-day free trial"],
  ["trial", "start.html", "Start 7-day free trial"],
  ["pricing", "start.html", "Desk Suite pricing"],
  ["playbook", "playbook.html", "The one-page Mechanical Playbook"],
  ["method", "method.html", "The Desk Suite"],
  ["mentorship", "mentorship.html", "1:1 Desk Mentorship"],
  ["tools", "tools.html", "Free TradingView tools"],
  ["tv", "tv.html", "TradingView scripts and Desk Suite"],
  ["furnace", "tv.html", "The Furnace on TradingView"],
  ["crucible", "tv.html", "The Crucible on TradingView"],
  ["assay", "tv.html", "The Assay on TradingView"],
  ["record", "record.html", "The public graded record"],
  ["caliper", "caliper.html", "The Caliper position sizer"],
  ["levels", "levels.html", "Daily levels archive"],
  ["misses", "misses.html", "Every public miss online"],
  ["welcome", "welcome.html", "Desk Suite welcome"],
];
for (const [slug, target, label] of CLEAN_STUBS) {
  const dir = path.join(__dirname, slug);
  fs.mkdirSync(dir, { recursive: true });
  const stubHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<title>${label} · The Simplifier</title>
<link rel="canonical" href="https://thesimplifier7.com/${target}">
<script>(function(){window.location.replace("/${target}"+(window.location.search||"")+(window.location.hash||""));})();</script>
<noscript><meta http-equiv="refresh" content="0; url=/${target}"></noscript>
</head>
<body>
<p>Redirecting to <a href="/${target}">${label}</a>.</p>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "index.html"), stubHtml);
}
console.log("404.html written + " + CLEAN_STUBS.length + " extensionless HTTP 200 redirect stubs synced.");

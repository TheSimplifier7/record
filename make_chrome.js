/* =========================================================================
   make_chrome.js  ·  15 November 2026, HALLMARK

   Writes the parts every page shares from house_parts.js into the pages
   that are kept by hand, so the menu, the phone's bar, the foot, the plans
   on method.html, the proof line and the partner block have one source.
   It rewrites only those parts and the version tags of the shared files;
   every other byte of a page is left as it is. record.html keeps its own
   foot; no row, note or grade on it is touched.

     node make_chrome.js

   Run it after changing house_parts.js, brand.css, house.js or
   refcarry.js, and after turning SPACE_LIVE on. Then run the verifiers.
   BRAND LAW. No em dashes, hashtags, exclamation marks, emoji, forecasting.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");
const R = require("./record.json");

const KEY = { "levels.html": "today", "record.html": "record", "method.html": "fan", "playbook.html": "playbook", "dojo.html": "dojo", "tools.html": "tools", "mentorship.html": "mentorship", "lab.html": "lab" };
const currentOf = block => { const m = block.match(/<a href="([^"]+)" aria-current="page">/); return m ? KEY[m[1]] || "" : ""; };
const NAV = H.band("", "x").match(/<nav class="hs-nav"[\s\S]*?<\/nav>/)[0];
const navFor = cur => NAV.replace(/<a href="([^"]+)">/g, (m, href) => KEY[href] === cur ? `<a href="${href}" aria-current="page">` : m);
const menuFor = cur => H.menu().replace(/<a href="([^"]+)"( rel="noopener")?>/g, (m, href, r) => KEY[href] === cur ? `<a href="${href}"${r || ""} aria-current="page">` : m);
const botLinks = cur => H.bot(cur).replace(/^<nav[^>]*>/, "").replace(/<\/nav>$/, "");
const WELCOME_BOT = `
  <p class="hs-buy-t">Your Desk Suite trial</p><a class="hs-btn hs-gold hs-buy-b" href="${H.aff("https://www.tradingview.com/chart/")}" target="_blank" rel="noopener" data-x="bar-welcome">Open TradingView</a>
`;
const SHARED = ["brand.css", "house.js", "refcarry.js", "terminal_optics.js", "dojo_engine.js", "plate.js", "assay-site.css", "sharp.css", "assay.css", "lamp.css", "plans.css", "og-desk-v2.png", "og-lab-v2.png", "og-desk-v3.png", "og-lab-v3.png"];
const SLOTS = {
  "welcome-space": () => H.SPACE_LIVE ? `<p class="as-both">If you already pay for the set on TradingView, do not also subscribe here. Email <a href="mailto:hello@thesimplifier7.com">hello@thesimplifier7.com</a> and I will sort it.</p>` : "",
  "faq-both": () => H.SPACE_LIVE ? `<p>${H.BOTH}</p>` : ""
};

const pages = fs.readdirSync(__dirname).filter(f => f.endsWith(".html") && f !== "index.html" && f !== "levels.html");
let changed = 0;
for (const f of pages) {
  const file = path.join(__dirname, f);
  const before = fs.readFileSync(file, "utf8");
  let t = before;
  /* 27 Nov 2026: the phone's menu rides with the band's menu, written fresh each run. */
  t = t.replace(/<nav class="hs-nav" aria-label="The site">[\s\S]*?<\/nav>(\s*<details class="hs-menu">[\s\S]*?<\/details>)?/, m => { const c = currentOf(m) || KEY[f] || ""; return navFor(c).replace(/^\s+/, "") + "\n    " + menuFor(c); });
  /* 30 Dec 2026 (D-098): top-right CTA points cleanly to ./#trial with exact Start 7-day free trial wording. */
  t = t.replace(/<div class="hs-tools">\s*<a class="hs-btn hs-(?:ghost|gold)" href="[^"]*" data-tv="(?:plans-)?([^"]*?)(?:-band)?">[^<]*<\/a>/, (m, w) => `<div class="hs-tools">\n      <a class="hs-btn hs-gold" href="./#trial" data-tv="band-${w.replace(/^band-/, "")}">${H.BUY}</a>`);
  /* 5 Dec 2026: pages still marked botnav (the old icon bar) had the trial bar's contents drawn in the icon bar's grid,
     squeezed on a phone, and kept the band's button, which pushed a 360 px phone sideways. They take the house bar
     (hs-bot) like every other page.
     7 Dec 2026, his word of 09:35: the record too. It had kept its botnav, so its phone bar carried the trial bar's
     contents in the icon bar's grid with the button cut off, and its band button pushed a 360 px phone out to 412 px.
     record.html's body carries hs-has-bot by hand (it loads neither house.js nor house.css). It read:
     if (f !== "record.html") t = t.replace('<nav class="botnav" ...>', '<nav class="hs-bot" ...>'); with "The record
     keeps its own." */
  t = t.replace('<nav class="botnav" aria-label="The site, on a phone">', '<nav class="hs-bot" aria-label="The site, on a phone">');
  /* 6 Dec 2026, the churn pass: /welcome is the page a new trial lands on, so its phone bar stops selling the trial it
     has just started and points at the next step instead, the tools on their own TradingView chart. */
  t = t.replace(/(<nav class="(?:hs-bot|botnav)" aria-label="The site, on a phone">)[\s\S]*?(<\/nav>)/, (m, a, b) => a + (f === "welcome.html" ? WELCOME_BOT : botLinks(currentOf(m) || KEY[f] || "")) + b);
  if (f !== "record.html") t = t.replace(/<footer class="hs-foot">[\s\S]*?<\/footer>/, H.fanFoot());
  if (f === "method.html") t = t.replace(/<section id="plans"[\s\S]*?<\/section>/, H.plans(R));
  t = t.replace(/<p class="as-proof" data-proof>[\s\S]*?<\/p>/g, H.proof(R));
  t = t.replace(/<aside class="as-partner" data-partner="([^"]+)" aria-labelledby="pb-[^"]+">\s*<(h[23]|p) [\s\S]*?<\/aside>/g, (m, id, tag) => H.partner(id, tag));
  t = t.replace(/(<div data-slot="([a-z-]+)">)[\s\S]*?(<\/div>)/g, (m, a, k, b) => SLOTS[k] ? a + SLOTS[k]() + b : m);
  /* 27 Nov 2026: the voices, verbatim and approved, written fresh into their aside (their own markup holds divs). */
  t = t.replace(/(<aside class="vx-slot" data-voices>)[\s\S]*?(<\/aside>)/, (m, a, b) => a + H.voices("mentorship") + b);
  t = t.split(/(<script[\s\S]*?<\/script>)/).map((seg, i) => i % 2 ? seg : seg.replace(/href="(https:\/\/www\.tradingview\.com[^"]*)"/g, (m, u) => `href="${H.aff(u)}"`)).join("");
  for (const s of SHARED) t = t.replace(new RegExp(s.replace(".", "\\.") + "\\?v=[0-9a-f]{10}", "g"), `${s}?v=${H.vOf(s)}`);
  /* 23 Dec 2026: inject pre-count.js GoatCounter referrer hook right before count.js (async or sync) on every counted page. */
  const gcRe = /<script data-goatcounter="https:\/\/thesimplifier\.goatcounter\.com\/count"(?:\s+async)?\s+src="https:\/\/gc\.zgo\.at\/count\.js"><\/script>/;
  if (f !== "record.html" && f !== "embed.html" && gcRe.test(t)) {
    t = t.replace(/<script data-gc-ref>[\s\S]*?<\/script>\n?/g, "");
    t = t.replace(gcRe, m => H.GC_REF_HOOK + "\n" + m);
  }
  if (t !== before) { fs.writeFileSync(file, t); changed++; }
}
console.log(`make_chrome: ${changed} of ${pages.length} pages written; the Paid Space is ${H.SPACE_LIVE ? "on" : "off"}.`);

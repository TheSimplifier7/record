#!/usr/bin/env node
/* =========================================================================
   make_tools_page.js  ·  21 October 2026

   tools.html: the free tools on TradingView, one page beside the record.

   Reads tools.json only. A tool shows when its live flag is true, the day it
   is live on TradingView. Each shows its title as published and the first
   paragraph of its TradingView description as published, word for word, and
   a door to it on TradingView. A tool whose paragraph is not yet in hand
   shows its title and its door alone; nothing is written in its place.

   Every TradingView door is counted, by path alone: door-tradingview/tools-<key>
   (note 37, a door used).

   BRAND LAW. No em dashes, hashtags, exclamation marks, emoji, forecasting.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");
const P = require("./page_parts.js");
const { esc, SITE, TV } = P;

const HERE = __dirname;
const T = JSON.parse(fs.readFileSync(path.join(HERE, "tools.json"), "utf8"));
const live = T.tools.filter(t => t.live === true);
const upcoming = T.tools.filter(t => Boolean(t.upcoming) && !t.live);
if (!live.length) throw new Error("tools.json: no tool is live. No page written.");
for (const t of live.concat(upcoming)) {
  if (!/^https:\/\/www\.tradingview\.com\//.test(t.url)) throw new Error(t.key + ": its door is not on tradingview.com. No page written.");
  if (!t.title || !t.name) throw new Error(t.key + ": no title. No page written.");
}

const CSS = `
html[data-theme="dark"],html[data-theme="dark"] body{background:#0B1A2F!important;color:#F3EDE2}
html[data-theme="dark"] body main :is(p,li){max-width:none!important}
html[data-theme="dark"] body main .tool p{max-width:46rem!important}
html[data-theme="dark"] body main .tools-suite-sub{max-width:48rem!important}
.tools-set{margin:0 0 22px;padding:18px 20px;border-radius:14px;background:linear-gradient(180deg,rgba(242,196,90,.06),rgba(17,35,60,.96)),#11233C;border:1px solid rgba(242,196,90,.28);display:grid;gap:12px;color:#9AA4B5;font:400 .98rem/1.55 "Barlow","Barlow Fallback",system-ui,sans-serif}
.tools-set-k{margin:0;font:500 .75rem/1.3 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#F2C45A}
.tools-set-cmp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.tools-set-col{padding:12px 14px;border-radius:10px;background:#0B1A2F;border:1px solid rgba(141,176,245,.16);display:grid;gap:4px;align-content:start}
.tools-set-col b{font:600 .92rem/1.35 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#F3EDE2}
.tools-set-col span{font:400 .9rem/1.5 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#9AA4B5}
.tools-set-acts{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}
.tools-set a:not(.hs-btn){color:#F3EDE2;font-weight:500;text-decoration:underline;text-decoration-color:rgba(141,176,245,.45);text-underline-offset:3px}
.tool-featured{border-color:rgba(242,196,90,.34);box-shadow:inset 0 2px 0 #F2C45A}
/* 15 Nov 2026, HALLMARK: at 360 px the buttons' long names pushed the cards past the screen. */
.tool{min-width:0}
.tool .go{white-space:normal;max-width:100%;text-align:left;height:auto;padding-block:10px;min-height:44px}
/* 2 Dec 2026: the Caliper's card leads, a shade raised over the rest. */
.tool-cal{border-color:rgba(141,176,245,.28);background:linear-gradient(180deg,rgba(141,176,245,.07),rgba(17,35,60,.95)),#11233C}

.cta{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin:22px 0 0}
.cta .fine{margin:0}
.tools{display:grid;gap:14px;margin:18px 0 0}
.tool{border:1px solid rgba(141,176,245,.16);border-radius:14px;background:#11233C;padding:20px 22px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px 24px;align-items:start}
.tool h2,.tool h3{margin:0;grid-column:1/2;font:600 1.22rem/1.25 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#F3EDE2}
.tool p{margin:0;grid-column:1/2;font:400 .98rem/1.58 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#9AA4B5;max-width:44rem}
.tool .go{grid-column:2/3;grid-row:1/span 2;align-self:center}
.tool .n{font:500 .74rem/1.2 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#8DB0F5;display:block;margin-bottom:6px}

/* 15 Dec 2026: Next Open-Source Pine v6 Release Spotlight right below The Caliper. */
.tools-next{margin:16px 0 6px;padding:22px;border-radius:16px;background:linear-gradient(180deg,rgba(242,196,90,.06),rgba(17,35,60,.96)),#11233C;border:1px solid rgba(242,196,90,.34);box-shadow:inset 0 2px 0 #F2C45A}
.tools-next-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding-bottom:14px;margin-bottom:16px;border-bottom:1px solid rgba(141,176,245,.16)}
.tools-next-k{margin:0;font:500 .76rem/1.3 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#8DB0F5}
.tools-next-badge{margin:0;font:500 .76rem/1.3 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;letter-spacing:.04em;color:#F2C45A}
.tools-next .tool-next{padding:0;border:0;border-radius:0;background:transparent}
.tools-next .tool-next+.tool-next{margin-top:18px;padding-top:18px;border-top:1px solid rgba(141,176,245,.14)}
.tools-next .tool-when{margin:0 0 6px;font:500 .8rem/1.4 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;color:#F2C45A}
.tools-next .tool-copy{grid-column:1/2;display:grid;gap:8px;min-width:0}
.tools-next .tool-copy h3,.tools-next .tool-copy p{grid-column:auto}
.tools-next .go{grid-row:1/2}

/* 15 Dec 2026: 4-Tool Pure-Light Desk Suite upgrade card at foot of main. */
.tools-suite{margin:32px 0 0;padding:clamp(22px,3vw,30px);border-radius:16px;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.01)),#11233C;border:1px solid rgba(141,176,245,.22);box-shadow:inset 0 2px 0 #F2C45A}
.tools-suite-k{margin:0 0 8px;font:500 .76rem/1.3 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#8DB0F5}
html body .tools-suite h2{margin:0;font:600 clamp(1.38rem,2.4vw,1.85rem)/1.18 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#F3EDE2}
.tools-suite-sub{margin:10px 0 0;font:400 1rem/1.58 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#9AA4B5}
.tools-suite-grid{margin:20px 0 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.tools-suite-item{padding:14px 16px;border-radius:12px;background:#0B1A2F;border:1px solid rgba(141,176,245,.16);display:grid;gap:6px;align-content:start}
.tools-suite-item span{font:500 .75rem/1.3 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;letter-spacing:.05em;text-transform:uppercase;color:#8DB0F5}
.tools-suite-item:first-child span{color:#F2C45A}
.tools-suite-item p{margin:0;font:400 .92rem/1.5 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#9AA4B5}
.tools-suite-acts{margin:22px 0 0;display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.tools-suite-fine{margin:14px 0 0;font:400 .88rem/1.5 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#9AA4B5}
.tools-suite-fine a{color:#F3EDE2;text-decoration:underline;text-decoration-color:rgba(141,176,245,.4);text-underline-offset:3px}
@media (max-width:680px){
  .tool{grid-template-columns:1fr}
  .tool .go,.tools-next .go{grid-column:1;grid-row:auto;justify-self:start}
  .tools-suite-grid,.tools-set-cmp{grid-template-columns:1fr}
}
`;

/* 28 Nov 2026, his copy polish of 11:18: one line each, sharper. */
const BLURB = {
  furnace: "Maps asymmetric resting stop pockets, multi-touch liquidity walls, bar-close wick-reclaim flares, and post-sweep fuel wakes from native OHLCV data with zero words on your chart.",
  week: "Maps last week's high, low and close with multi-year base rates on how often weekly edges break.",
  clockface: "Measures by the clock whether the session's high or low is statistically likely to be in.",
  atlas: "Shows historical touch probabilities for key daily levels before the session close.",
  ama: "A single clean readout of adaptive trend direction and structural position.",
  sessions: "Measures Asia, London and New York ranges against their historical norms so you spot stretched sessions early.",
  stopodds: "Shows how often a chosen stop distance actually got tagged at that hour on historical gold.",
  tether: "Marks the exact structural invalidation line where the current move is proven wrong.",
  assay: "Tests its own marks automatically on your chart, separating real structural holds from noise.",
  flow: "Reads whether 30-minute gold is pushing cleanly or pulling back, summarized in one calm word at the chart edge."
};
const names = live.map(t => t.name);
const title = "Free tools for your TradingView chart · The Simplifier";
const description = "Separate free tools on TradingView. Each adds one view of price. They do not place trades or make decisions for you.";
const img = { url: H.OG_DESK(), w: 1200, h: 630 };   /* 28 Nov 2026: the site's card; it read the record's tally card at 1920 x 1080 */

const cards = live.map(t => `<article class="tool${t.key === "furnace" ? " tool-featured" : ""}" id="${esc(t.key)}">
    <h2><span class="n">${esc(t.key === "furnace" ? "New Open-Source Pine v6 · " + t.name : t.name)}</span>${esc(t.title)}</h2>
    <p>${esc(BLURB[t.key] || t.text || "")}</p>
    <a class="btn quiet go" href="${H.aff(esc(t.url))}" data-tv="tools-${esc(t.key)}">Open ${esc(t.name)} on TradingView</a>
  </article>`).join("\n  ");

/* 2 Dec 2026, his plan for /caliper: the Caliper is the top card on the free tools page. It runs on this site, not on
   TradingView, so its card says so and its button stays on the site. */
const CALIPER = `<article class="tool tool-cal" id="caliper">
    <h2><span class="n">On this site</span>The Caliper</h2>
    <p>Position size for gold, silver and platinum from your account, your risk and your stop. Exact ounces for spot and CFD, and whole CME futures contracts with the rounding shown. Calculated in your browser.</p>
    <a class="btn go" href="caliper.html">Open The Caliper</a>
  </article>`;

/* 15 Dec 2026: upcoming open-source Pine v6 releases render right below The Caliper until live flips to true. */
const UPCOMING = upcoming.length ? `<section class="tools-next" aria-labelledby="tools-next-h">
    <div class="tools-next-top">
      <p class="tools-next-k" id="tools-next-h">Next Open-Source Pine v6 Release</p>
      <p class="tools-next-badge">Pine Script v6 · Free and Open Source</p>
    </div>
    ${upcoming.map(t => `<article class="tool tool-next" id="${esc(t.key)}">
      <div class="tool-copy">
        <p class="tool-when">Releasing ${esc(t.upcoming)}</p>
        <h3><span class="n">${esc(t.name)}</span>${esc(t.title)}</h3>
        <p>${esc(BLURB[t.key] || t.text || "")}</p>
      </div>
      <a class="hs-btn hs-ghost go" href="${H.aff(esc(t.url))}" ${H.OUT} data-tv="tools-${esc(t.key)}">Follow on TradingView for release</a>
    </article>`).join("\n    ")}
  </section>` : "";

const DESK_SUITE = `<section class="tools-suite" aria-labelledby="tools-suite-h">
    <p class="tools-suite-k">The 4-Tool Pure-Light Desk Suite</p>
    <h2 id="tools-suite-h">Four Pure-Light Instruments. Zero Words on Your Chart.</h2>
    <p class="tools-suite-sub">The Fan, The Gate, The Ratchet, and The Hinge run together on your chart as pure-light geometry: zero tables, zero text labels, zero buy or sell arrows, confirmed strictly on bar close. Fits inside TradingView Essential with a slot to spare.</p>
    <div class="tools-suite-grid">
      <div class="tools-suite-item"><span>01 · The Fan</span><p>2-hour bullion gold step-hysteresis mean, knuckle vault, and right-edge 4-state status fin.</p></div>
      <div class="tools-suite-item"><span>02 · The Gate</span><p>5-clock 30m-to-Daily flow permission beam, 0.03 ATR chop deadband, and right-edge LED spine.</p></div>
      <div class="tools-suite-item"><span>03 · The Ratchet</span><p>4.5-hour stepped structural ceiling or floor, defended-shelf glints, and bar-close trailing seam.</p></div>
      <div class="tools-suite-item"><span>04 · The Hinge</span><p>2-hour wick-snapped early-swing chamber, countdown fuse, and sole-suite MSS fracture plane.</p></div>
    </div>
    <div class="tools-suite-acts">
      <a class="hs-btn hs-gold" href="${H.SET_CHECKOUT}" data-tv="tools-trial">${H.BUY}</a>
      <a class="hs-btn hs-ghost" href="playbook.html" data-tv="tools-playbook">Read 1-Page Mechanical Playbook</a>
      <a class="hs-btn hs-ghost" href="method.html" data-tv="tools-method">See the Desk Suite</a>
    </div>
    <p class="tools-suite-fine">Built and tested on gold. Runs on any TradingView chart. Standalone. No mentorship required. 7 days free, then €99 a month, VAT included. Free chart notes continue at <a href="${P.X}" rel="noopener" data-x="tools-foot-lessons">Lessons on X</a>.</p>
  </section>`;

/* 15 Nov 2026, HALLMARK, his brief of 15 November: a route from the free tools to the paid set, and the partner block under the intro.
   19 Dec 2026, his word: side-by-side comparison bridge from free open-source scripts to the 1-Page Mechanical Playbook and 7-day trial. */
const BRIDGE = `<section class="tools-set" aria-labelledby="tools-bridge-h">
    <p class="tools-set-k" id="tools-bridge-h">Free Open-Source Scripts vs. The 4-Tool Desk Suite</p>
    <div class="tools-set-cmp">
      <div class="tools-set-col"><b>Free Open-Source Layer (Below)</b><span>Each script isolates one standalone structural or liquidity read (such as resting stop pockets in The Furnace) so you can inspect the Pine v6 code on your own chart.</span></div>
      <div class="tools-set-col"><b>4-Tool Pure-Light Desk Suite</b><span>The Fan, The Hinge, The Gate, and The Ratchet turn liquidity context into one complete bar-close execution framework inside TradingView Essential (4 tools under the 5-indicator limit).</span></div>
    </div>
    <div class="tools-set-acts">
      <a class="hs-btn hs-gold" href="${H.SET_CHECKOUT}" data-tv="tools-top-trial">${H.BUY}</a>
      <a class="hs-btn hs-ghost" href="playbook.html" data-tv="tools-top-playbook">Read 1-Page Mechanical Playbook</a>
      <a href="start.html" data-tv="tools-top-start">Compare on trial activation page</a>
    </div>
  </section>`;

const html = P.head({ title, description, canonical: SITE + "tools.html", image: img.url, imageW: img.w, imageH: img.h, extraCss: CSS }) + `
${P.band("tools-page", "tools")}
${P.hero({ eyebrow: "<span>Free and open source</span>", title: "Free tools for your TradingView chart", lede: `${["No","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve"][live.length]} free, open-source TradingView scripts engineered in Pine Script. Put them on your own TradingView chart, verify the math yourself, and decide. Confirmed on bar close. Zero buy arrows.`, under: `<a class="hs-btn hs-ghost" href="${TV}" data-tv="tools-page">Join me on TradingView</a><span>Free. Not investment advice.</span>` })}
<main><div class="wrap">
  ${BRIDGE}
  ${H.partner("tools", "h2")}
  <section class="tools" aria-label="The tools">
  ${CALIPER}
  ${UPCOMING}
  ${cards}
  </section>
  ${DESK_SUITE}
</div></main>
${H.signup("tools", { last: true })}
${P.foot({ counsel: false, current: "tools" })}`;

fs.writeFileSync(path.join(HERE, "tools.html"), html);
console.log(`tools.html: ${live.length} tools live (${names.join(", ")})` + (live.some(t => !t.text) ? `; no paragraph yet for ${live.filter(t => !t.text).map(t => t.name).join(", ")}` : "") + `; waiting: ${T.tools.filter(t => t.live !== true).map(t => t.name).join(", ") || "none"}.`);

#!/usr/bin/env node
/* =========================================================================
   make_tools_page.js  ·  20 December 2026, ARCHITECTURAL INDEX OVERHAUL

   tools.html: 2-card flagship showcase (The Furnace + The Caliper) above a
   clean 2-column hairline instrument index (01-09), open stone surfaces,
   contrast > 8:1 across every description and link.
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
html.ds-arch,html.ds-arch body{background:#FAF8F4!important;color:#243347!important}
html.ds-arch body main :is(p,li){max-width:none!important}
html.ds-arch .hs-hero{background:#07111F!important;border-bottom:2px solid #E8B84F!important}
html.ds-arch .hs-hero-in{padding:clamp(36px,4.5vw,56px) var(--c-gutter) clamp(34px,4vw,48px)!important;display:grid!important;grid-template-columns:minmax(0,7.2fr) minmax(0,4.8fr)!important;gap:24px 48px!important;align-items:end!important}
.tl-hero-stats{border-left:1px solid rgba(148,163,184,.2);padding-left:28px;display:grid;gap:16px;align-content:end}
.tl-hstat{padding-top:12px;border-top:1px solid rgba(148,163,184,.16);display:grid;gap:2px}
.tl-hstat:first-child{border-top:0;padding-top:0}
.tl-hstat span{font:600 10.5px/1.2 "IBM Plex Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#E8B84F}
.tl-hstat b{font:700 24px/1.08 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif;color:#F3EDE2;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.tl-hstat small{font:400 13px/1.4 "Barlow",system-ui,sans-serif;color:#CBD5E1}
html.ds-arch .hs-hero .hs-eyebrow{color:#E8B84F!important;font:600 11.5px/1.3 "IBM Plex Mono",monospace!important;letter-spacing:.08em!important;text-transform:uppercase!important}
html.ds-arch .hs-hero .hs-h1{color:#F3EDE2!important;font:700 clamp(2.4rem,4.8vw,3.9rem)/.93 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif!important;text-transform:uppercase!important;letter-spacing:-.028em!important}
html.ds-arch .hs-hero .hs-lede{color:#CBD5E1!important;font-size:16.5px!important;max-width:44rem!important}
html.ds-arch .hs-hero .hs-under{margin-top:20px;display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;color:#CBD5E1;font-size:14px}
html.ds-arch .hs-hero .hs-btn.hs-ghost{background:rgba(255,255,255,.06)!important;color:#F3EDE2!important;border-color:rgba(243,237,226,.3)!important}
html.ds-arch .wrap{max-width:74rem}

/* Open Hairline Comparison Strip (zero nested boxes) */
.tl-bridge{margin:0 0 clamp(32px,4vw,48px);padding:20px 0 24px;border-top:1px solid #D8D2C5;border-bottom:1px solid #D8D2C5;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px 32px;align-items:center}
.tl-bridge-k{margin:0 0 6px;font:600 11px/1.3 "IBM Plex Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#754E04}
.tl-bridge p{margin:0;font:400 15.5px/1.55 "Barlow",system-ui,sans-serif;color:#243347;max-width:44rem!important}
.tl-bridge-acts{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}

/* Top 2-Card Flagship Showcase: The Furnace + The Caliper */
.tl-sec-k{margin:0 0 8px;font:600 11px/1.3 "IBM Plex Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#754E04}
html.ds-arch body .tl-sec-h{margin:0 0 18px;font:700 clamp(1.8rem,3vw,2.5rem)/.98 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif!important;text-transform:uppercase!important;letter-spacing:-.025em!important;color:#0B1A2E!important}
.tl-flagship{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:stretch}
.tl-card{position:relative;overflow:hidden;padding:26px 26px 24px;border-radius:10px;display:flex;flex-direction:column;gap:10px;min-width:0}
.tl-card::before,.tools-suite::before{content:"";position:absolute;inset:0 0 auto 0;height:2px;background:#E8B84F;pointer-events:none;z-index:2}
.tl-card-light{background:#FFFFFF!important;border:1px solid #D8D2C5!important;box-shadow:none!important}
.tl-flagship-dark{background:#07111F!important;border:1px solid rgba(141,176,245,.2)!important;box-shadow:none!important}
.tl-idx{margin:0;font:600 11px/1.25 "IBM Plex Mono",monospace;letter-spacing:.07em;text-transform:uppercase;color:#754E04}
.tl-flagship-dark .tl-idx{color:#E8B84F}
html.ds-arch body .tl-card h2{margin:0!important;font:700 26px/1.06 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif!important;text-transform:uppercase!important;color:#0B1A2E!important}
html.ds-arch body .tl-flagship-dark h2{color:#F3EDE2!important}
.tl-card p{margin:0;font:400 15px/1.54 "Barlow",system-ui,sans-serif;color:#2D3A4B}
.tl-flagship-dark p{color:#CBD5E1}
.tl-card-acts{margin-top:auto;padding-top:10px}
html.ds-arch .tl-flagship-dark .hs-btn.hs-gold{background:#E8B84F!important;color:#07111F!important;border-color:#E8B84F!important}

/* Clean 2-Column Hairline Instrument Index (01-09, zero beige box repetition) */
.tl-index-wrap{margin-top:clamp(52px,6vw,76px)}
.tl-index{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 44px;border-top:1px solid #D8D2C5}
.tl-row{padding:22px 0;border-bottom:1px solid #D8D2C5;display:grid;gap:7px;align-content:start;min-width:0}
.tl-row-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.tl-row-num{font:600 11px/1.2 "IBM Plex Mono",monospace;letter-spacing:.07em;text-transform:uppercase;color:#754E04}
html.ds-arch body .tl-row h3{margin:0!important;font:600 18px/1.25 "Barlow",system-ui,sans-serif!important;color:#0B1A2E!important}
.tl-row p{margin:0;font:400 14.8px/1.54 "Barlow",system-ui,sans-serif;color:#2D3A4B}
.tl-row a.tl-open{margin-top:4px;justify-self:start;font:600 14px/1.3 "Barlow",system-ui,sans-serif;color:#0B1A2E!important;text-decoration:underline!important;text-decoration-color:#B8B0A0!important;text-underline-offset:4px}
.tl-row a.tl-open:hover{text-decoration-color:#0B1A2E!important}

/* Partner Block Styled as Calm Hairline Band */
html.ds-arch .as-partner{margin:clamp(44px,5vw,64px) 0 0!important;padding:22px 0!important;max-width:none!important;background:transparent!important;border:0!important;border-top:1px solid #D8D2C5!important;border-bottom:1px solid #D8D2C5!important;border-radius:0!important;box-shadow:none!important}
html.ds-arch .as-partner .as-partner-h{color:#0B1A2E!important;font-weight:600!important}
html.ds-arch .as-partner p{color:#2D3A4B!important;max-width:48rem!important}
html.ds-arch .as-partner .as-partner-d{color:#3E4D62!important}

/* Single Obsidian Suite Closing Band (zero nested cards) */
.tools-suite{position:relative;overflow:hidden;margin:clamp(44px,5vw,64px) 0 0;padding:clamp(26px,3.2vw,34px);border-radius:10px;background:#07111F;border:1px solid rgba(141,176,245,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 12px 30px -18px rgba(7,17,31,.35)}
.tools-suite-k{margin:0 0 8px;font:600 11px/1.3 "IBM Plex Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#E8B84F}
html.ds-arch body .tools-suite h2{margin:0!important;font:700 clamp(1.7rem,2.8vw,2.3rem)/1.02 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif!important;text-transform:uppercase!important;color:#F3EDE2!important}
.tools-suite-sub{margin:10px 0 0;font:400 15.5px/1.55 "Barlow",system-ui,sans-serif;color:#CBD5E1;max-width:44rem!important}
.tools-suite-list{margin:18px 0 0;padding:16px 0 0;border-top:1px solid rgba(148,163,184,.18);list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 28px}
.tools-suite-list li{font:400 14px/1.5 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.tools-suite-list b{color:#E8B84F;font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.04em;margin-right:6px}
.tools-suite-acts{margin:22px 0 0;display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.tools-suite-fine{margin:14px 0 0;font:400 13px/1.5 "Barlow",system-ui,sans-serif;color:#CBD5E1}
html.ds-arch footer.pg-foot{margin-top:32px;padding-block:20px 0}
html.ds-arch footer.pg-foot .fine{color:#3E4D62!important;font-size:13.5px}
html.ds-arch footer.pg-foot a{color:#0B1A2E!important;font-weight:600!important}
@media (max-width:860px){
  html.ds-arch .hs-hero-in{grid-template-columns:minmax(0,1fr)!important}
  .tl-hero-stats{border-left:0;padding-left:0;border-top:1px solid rgba(148,163,184,.18);padding-top:18px;grid-template-columns:repeat(2,minmax(0,1fr))}
  .tl-hstat{border-top:0;padding-top:0}
  .tl-bridge,.tl-flagship,.tl-index,.tools-suite-list{grid-template-columns:minmax(0,1fr)}
}
`;

const BLURB = {
  crucible: "Audits closed-bar stopping-volume shelves with a 48x20 half-hour UTC diurnal matrix and keeps every broken wall visible as a borderless ghost casing inside the denominator.",
  furnace: "Maps resting stop pockets, multi-touch walls, and bar-close wick-reclaim flares from native OHLCV data with zero words on your chart.",
  week: "Maps last week's high, low, and close with multi-year base rates on how often weekly edges break.",
  clockface: "Measures by the clock whether the session's high or low is statistically likely to be in.",
  atlas: "Shows historical touch probabilities for key daily levels ahead of the 17:00 New York close.",
  ama: "One clean readout of adaptive trend direction, slope steepness, and structural position.",
  sessions: "Measures Asia, London, and New York ranges against historical norms so stretched sessions stand out.",
  stopodds: "Shows how often a chosen stop distance got tagged at that hour on historical gold.",
  tether: "Marks the structural invalidation line where the current move is proven wrong on bar close.",
  assay: "Grades its own marks automatically on your chart, separating real structural holds from noise.",
  flow: "Reads whether gold is pushing cleanly or pulling back, summarized in one calm word at chart edge."
};

const furnaceTool = live.find(t => t.key === "furnace") || live[0];
const indexTools = live.filter(t => t.key !== furnaceTool.key);
const names = live.map(t => t.name);
const title = `${live.length} Open-Source TradingView Scripts · The Simplifier`;
const description = "Eleven open-source TradingView scripts, The Crucible and The Furnace the latest. Free closed-bar stopping-volume and stop-pool mapping paired with four invite-only Desk Suite tools (The Fan, The Hinge, The Gate, The Ratchet).";
const socialTitle = `${live.length} Open-Source TradingView Scripts · The Simplifier`;
const socialDescription = "Eleven open-source Pine v6 scripts, The Crucible and The Furnace the latest. Pair with the 4-tool Desk Suite.";
const img = { url: H.OG_X_CARD(), w: 1200, h: 630 };

const FLAGSHIP = `<section aria-labelledby="tl-flag-h">
    <p class="tl-sec-k">Flagship Utilities</p>
    <h2 class="tl-sec-h" id="tl-flag-h">Start With These Two</h2>
    <div class="tl-flagship">
      <article class="tl-card tl-card-light" id="${esc(furnaceTool.key)}">
        <p class="tl-idx">Open-Source Pine v6 · TradingView</p>
        <h2>${esc(furnaceTool.name)}</h2>
        <p>${esc(BLURB[furnaceTool.key] || furnaceTool.text || "")}</p>
        <div class="tl-card-acts">
          <a class="hs-btn hs-gold" href="${H.aff(esc(furnaceTool.url))}" data-tv="tools-${esc(furnaceTool.key)}">Open ${esc(furnaceTool.name)} on TradingView</a>
        </div>
      </article>
      <article class="tl-card tl-flagship-dark" id="caliper">
        <p class="tl-idx">Web Calculator · On This Site</p>
        <h2>The Caliper</h2>
        <p>Size spot, CFD, and whole CME metals contracts from your account, risk, and stop. Exact rounding calculated live in your browser.</p>
        <div class="tl-card-acts">
          <a class="hs-btn hs-gold" href="caliper.html">Open The Caliper</a>
        </div>
      </article>
    </div>
  </section>`;

const INDEX = `<section class="tl-index-wrap" aria-labelledby="tl-idx-h">
    <p class="tl-sec-k">Complete Open-Source Catalog</p>
    <h2 class="tl-sec-h" id="tl-idx-h">Ten More Pine Scripts (${live.length} Total With The Furnace)</h2>
    <div class="tl-index">
      ${indexTools.map((t, idx) => `<article class="tl-row" id="${esc(t.key)}">
        <div class="tl-row-top">
          <span class="tl-row-num">${String(idx + 1).padStart(2, "0")} · ${esc(t.name)}</span>
        </div>
        <h3>${esc(t.key === "clockface" && !t.title.endsWith("?") ? t.title + "?" : t.title)}</h3>
        <p>${esc(BLURB[t.key] || t.text || "")}</p>
        <a class="tl-open" href="${H.aff(esc(t.url))}" data-tv="tools-${esc(t.key)}">Open ${esc(t.name)} on TradingView</a>
      </article>`).join("\n      ")}
    </div>
  </section>`;

const DESK_SUITE = `<section class="tools-suite" aria-labelledby="tools-suite-h">
    <p class="tools-suite-k">The 4-Tool Desk Suite</p>
    <h2 id="tools-suite-h">Four Bar-Close Instruments. Zero Chart Text.</h2>
    <p class="tools-suite-sub">Built and tested on gold, confirmed strictly on bar close. Runs together on one chart with a slot left for The Furnace.</p>
    <ul class="tools-suite-list">
      <li><b>01 THE FAN</b>Macro Equilibrium Gravity and Elastic Stretch: 4-hour primary spine, causal 4H+ knuckle sandwiches, and daily/weekly calendar spines defining institutional tide and overextension.</li>
      <li><b>02 THE HINGE</b>3-Job Spatial Auction Map: clusters multi-pivot swings and daily/weekly pools into defended fortress backstops, blocking shelves to clear into open vacuum, and distant 3R+ harvest walls.</li>
      <li><b>03 THE GATE</b>Live Tape Sponsorship and Ignition: EMA 50 trend, volatility-coil expansion, and 15m/1H/4H/1D/1W alignment lighting a molten beam on real sponsorship and a recessed grey wire in chop.</li>
      <li><b>04 THE RATCHET</b>Wave Possession and Anti-Choke Carry Rail: double-smoothed Ultra-Long Macro Ribbon and unmitigated Dual-Line Knuckles enforcing strict polarity possession and unclipped multi-session carry.</li>
    </ul>
    <div class="tools-suite-acts">
      <a class="hs-btn hs-gold" href="${H.SET_CHECKOUT}" data-tv="tools-trial">${H.BUY}</a>
      <a class="hs-btn hs-ghost" href="playbook.html" data-tv="tools-playbook">Read 1-Page Playbook</a>
      <a class="hs-btn hs-ghost" href="method.html" data-tv="tools-method">Full specifications</a>
    </div>
    <p class="tools-suite-fine">7 days free, then \u20ac99 a month, VAT included. Free chart notes continue at <a href="${P.X}" rel="noopener" data-x="tools-foot-lessons">Lessons on X</a>.</p>
  </section>`;

const BRIDGE = `<section class="tl-bridge" aria-labelledby="tools-bridge-h">
    <div>
      <p class="tl-bridge-k" id="tools-bridge-h">Free Open-Source Layer vs. The Desk Suite</p>
      <p>Eleven open-source TradingView scripts, The Crucible and The Furnace the latest. Free stopping-volume and stop-pool mapping paired with the four invite-only Desk Suite tools for directional permission and wave-carry invalidation.</p>
    </div>
    <div class="tl-bridge-acts">
      <a class="hs-btn hs-gold" href="${H.SET_CHECKOUT}" data-tv="tools-top-trial">${H.BUY}</a>
      <a class="hs-btn hs-ghost" href="playbook.html" data-tv="tools-top-playbook">1-Page Playbook</a>
    </div>
  </section>`;

const HERO_HTML = `<div class="hs-hero"><div class="hs-hero-in">
  <div>
    <p class="hs-eyebrow"><span>Free and open source</span></p>
    <h1 class="hs-h1">Free tools for your TradingView chart</h1>
    <p class="hs-lede">${["No","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve"][live.length]} free, open-source Pine Script tools. Load them on your own chart, verify the math yourself, and decide. Confirmed on bar close.</p>
    <div class="hs-under"><a class="hs-btn hs-ghost" href="${TV}" data-tv="tools-page">Join me on TradingView</a><span>Free. Not investment advice.</span></div>
  </div>
  <div class="tl-hero-stats" aria-label="Open-source proof">
    <div class="tl-hstat"><span>Open-Source Catalog</span><b>${live.length} Live Pine v6 Scripts</b><small>Inspect every line on TradingView</small></div>
    <div class="tl-hstat"><span>Community Proof</span><b>1,440+ Verified Boosts</b><small>The Assay (640) &amp; The Furnace (339)</small></div>
  </div>
</div></div>`;

const html = P.head({ title, description, socialTitle, socialDescription, canonical: SITE + "tools.html", image: img.url, imageW: img.w, imageH: img.h, extraCss: CSS, arch: true }) + `
${P.band("tools-page", "tools")}
${HERO_HTML}
<main><div class="wrap">
  ${BRIDGE}
  ${FLAGSHIP}
  ${INDEX}
  ${H.partner("tools", "h2")}
  ${DESK_SUITE}
</div></main>
${H.signup("tools", { last: true })}
${P.foot({ counsel: false, current: "tools" })}`;

fs.writeFileSync(path.join(HERE, "tools.html"), html);
console.log(`tools.html: ${live.length} tools live (${names.join(", ")}); architectural 2-flagship + 9-row hairline index written.`);

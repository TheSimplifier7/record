#!/usr/bin/env node
/* =========================================================================
   make_briefing.js  ·  29 December 2026 (D-077B / D-076B)

   Writes briefing.html, the native 2-question "Gold Structural Briefing:
   Desk Intake" velvet-rope qualification gate on thesimplifier7.com.
   Routes beginners / impulse-entry learners to the zero-cost Foundation
   Protocol, signal-hunters to the Non-Predictive Methodology note,
   qualified Desk Suite candidates to the 7-day trial + briefing intake,
   and Principal Mentorship inquiries (EUR 6,000) to priority intake.

     node make_briefing.js

   BRAND LAW. No em dashes, en dashes, exclamation marks, emojis, or HTML comments.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");

const BRIEFING_TALLY_URL = "https://tally.so/r/EkVxJA";
const CRUCIBLE_TV_URL = H.aff("https://www.tradingview.com/u/TheSimplifier7/#published-scripts");

const CSS = `
html.ds-arch,html.ds-arch body.br-body{background:#FAF8F4!important;color:#243347!important;margin:0;font:400 16px/1.58 "Barlow","Barlow Fallback",system-ui,-apple-system,sans-serif}
html body [hidden]{display:none!important}
html body main.br,html body main.br *{-webkit-box-sizing:border-box;box-sizing:border-box}
html body main.br :is(p,li,dd){max-width:none!important}
.br{overflow-x:clip;margin-top:0!important;padding:0 0 64px!important}
.br-wrap{max-width:64rem;margin:0 auto;padding-inline:clamp(16px,3.6vw,38px)}
.br-strip{background:#07111F;border-bottom:1px solid rgba(204,163,113,.30)}
.br-strip-in{max-width:64rem;margin:0 auto;padding:8px clamp(16px,3.6vw,38px);display:flex;align-items:center;gap:8px;font:500 10.5px/1.35 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;letter-spacing:.06em;color:#F3EDE2;overflow-wrap:anywhere}
.br-strip-dot{flex:none;width:7px;height:7px;border-radius:50%;background:#E8B84F;box-shadow:0 0 0 3px rgba(232,184,79,.22)}
.br-hero{padding:clamp(28px,4.2vw,48px) 0 clamp(28px,4vw,42px);background:#0B1A2E;border-bottom:3px solid #E8B84F}
.br-eyebrow{margin:0 0 8px;font:600 11.5px/1.3 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#E8B84F}
html.ds-arch body .br-hero h1{margin:0;font:700 clamp(2.1rem,4.6vw,3.4rem)/.96 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif!important;letter-spacing:-.02em!important;text-transform:uppercase!important;color:#F3EDE2!important;text-wrap:balance}
.br-sub{margin:14px 0 0;font:400 clamp(1rem,1.35vw,1.12rem)/1.56 "Barlow",system-ui,sans-serif;color:#CBD5E1;max-width:48rem!important}
.br-stage{padding:clamp(28px,4vw,44px) 0 0}
.br-grid{display:grid;gap:24px}
.br-qbox{background:#FFFFFF;border:1px solid #D8D2C5;border-top:3px solid #0B1A2E;padding:clamp(20px,3vw,28px)}
.br-qmeta{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:0 0 8px;font:600 11px/1.3 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#754E04}
html.ds-arch body .br-qbox h2{margin:0 0 18px;font:700 clamp(1.3rem,2.2vw,1.65rem)/1.18 "Barlow",system-ui,sans-serif!important;color:#0B1A2E!important}
.br-opts{display:grid;gap:10px}
html.ds-arch body button.br-opt{position:relative;display:grid;grid-template-columns:36px minmax(0,1fr);gap:12px;align-items:start;width:100%;padding:14px 16px;text-align:left;background:#FAF8F4!important;border:1.5px solid #D6CFC1!important;color:#1E293B!important;cursor:pointer;transition:border-color .16s ease,background-color .16s ease}
html.ds-arch body button.br-opt:hover{border-color:#0B1A2E!important;background:#F2EFE8!important}
html.ds-arch body button.br-opt[aria-checked="true"]{border-color:#0B1A2E!important;background:#0B1A2E!important;color:#F3EDE2!important;box-shadow:inset 4px 0 0 #E8B84F!important}
html.ds-arch body button.br-opt .br-code{font:600 12.5px/1.35 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.06em;color:#754E04!important;padding-top:2px}
html.ds-arch body button.br-opt[aria-checked="true"] .br-code{color:#E8B84F!important}
html.ds-arch body button.br-opt .br-txt{font:400 15.2px/1.52 "Barlow",system-ui,sans-serif;color:#1E293B!important}
html.ds-arch body button.br-opt[aria-checked="true"] .br-txt{color:#F3EDE2!important}
.br-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 18px;padding-top:4px}
.br-hint{margin:0;font:500 12.5px/1.4 "IBM Plex Mono",ui-monospace,monospace;color:#475569}
html body button.br-submit{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 26px;border:0;background:#E8B84F!important;color:#07111F!important;font:700 15.5px/1 "Barlow",system-ui,sans-serif!important;letter-spacing:.01em;cursor:pointer}
html body button.br-submit:hover{background:#F4CA68!important}
.br-err{margin:0;padding:12px 14px;background:#FFF7ED;border:1px solid #C2410C;font:500 14px/1.45 "Barlow",system-ui,sans-serif;color:#7C2D12}

.br-outcome{margin-top:28px;padding:clamp(24px,3.2vw,34px);background:#0B1A2E;color:#F3EDE2;border-left:5px solid #E8B84F}
.br-outcome.is-foundation{background:#FFFFFF;color:#1E293B;border:1px solid #0B1A2E;border-left:5px solid #0F766E}
.br-outcome.is-nonpred{background:#FFFFFF;color:#1E293B;border:1px solid #D8D2C5;border-left:5px solid #9F1239}
.br-out-k{margin:0 0 8px;font:600 11.5px/1.3 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase;color:#E8B84F}
.br-outcome.is-foundation .br-out-k{color:#0F766E}
.br-outcome.is-nonpred .br-out-k{color:#9F1239}
html.ds-arch body .br-outcome h3{margin:0 0 12px;font:700 clamp(1.55rem,2.6vw,2.15rem)/1.06 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif!important;text-transform:uppercase!important;color:#F3EDE2!important}
html.ds-arch body .br-outcome.is-foundation h3,html.ds-arch body .br-outcome.is-nonpred h3{color:#0B1A2E!important}
.br-outcome p{margin:0 0 12px;font:400 15.5px/1.58 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.br-outcome.is-foundation p,.br-outcome.is-nonpred p{color:#243347}
.br-outcome strong,.br-outcome b{color:#FFFFFF;font-weight:600}
.br-outcome.is-foundation strong,.br-outcome.is-foundation b,.br-outcome.is-nonpred strong,.br-outcome.is-nonpred b{color:#0B1A2E}
.br-steps{margin:16px 0 18px;padding:0;list-style:none;border-top:1px solid #D8D2C5}
.br-steps li{padding:14px 0;border-bottom:1px solid #D8D2C5;display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;font:400 15px/1.55 "Barlow",system-ui,sans-serif;color:#243347}
.br-steps li b.n{font:600 13px/1.4 "IBM Plex Mono",ui-monospace,monospace;color:#0F766E}
.br-cta-row{display:flex;flex-wrap:wrap;gap:12px 14px;align-items:center;margin-top:18px}
html.ds-arch body .br-outcome a.hs-btn.hs-gold{background:#E8B84F!important;color:#07111F!important;border:1px solid #E8B84F!important;text-decoration:none!important}
html.ds-arch body .br-outcome a.hs-btn.hs-gold:hover{background:#F4CA68!important;color:#07111F!important}
html.ds-arch body .br-outcome a.hs-btn.hs-ghost{background:rgba(255,255,255,.08)!important;color:#F3EDE2!important;border:1.5px solid rgba(243,237,226,.55)!important;text-decoration:none!important}
html.ds-arch body .br-outcome a.hs-btn.hs-ghost:hover{background:rgba(255,255,255,.15)!important;color:#FFFFFF!important}
html.ds-arch body .br-outcome.is-foundation a.hs-btn.hs-ghost,html.ds-arch body .br-outcome.is-nonpred a.hs-btn.hs-ghost{background:#FAF8F4!important;color:#0B1A2E!important;border:1.5px solid #0B1A2E!important}
.br-fine{margin:18px 0 0;padding-top:14px;border-top:1px solid rgba(148,163,184,.24);font:400 13px/1.5 "IBM Plex Mono",ui-monospace,monospace;color:#94A3B8}
.br-outcome.is-foundation .br-fine,.br-outcome.is-nonpred .br-fine{border-top-color:#D8D2C5;color:#475569}
@media (max-width:600px){
  .br-opt{grid-template-columns:30px minmax(0,1fr);padding:12px}
  .br-actions{flex-direction:column;align-items:stretch}
  html body button.br-submit{width:100%}
  .br-cta-row .hs-btn{width:100%;justify-content:center}
}
`;

const Q1 = [
  ["1A", "I am new to structured technical execution or currently learning how to read charts before risking live capital."],
  ["1B", "I understand chart basics, though I still struggle with mid-candle impulse entries and do not yet trade a written bar-close ruleset."],
  ["1C", "I manage an active live account with defined per-trade risk and want to tighten structural entries, session filtering, and stop progression."],
  ["1D", "I manage substantial personal or commercial capital and evaluate markets from a principal risk and portfolio preservation standpoint."]
];

const Q2 = [
  ["2A", "Practical guidance on setting up TradingView and building a foundational beginner routine."],
  ["2B", "Short-term Gold price targets or intraday buy and sell alerts for this week."],
  ["2C", "Stress-testing current Gold market structure and evaluating whether the Desk Suite (EUR 99/mo Founding Cohort, 7-day trial) fits my execution process."],
  ["2D", "Reviewing current Gold macro structure alongside potential fit for 1:1 Principal Mentorship (EUR 6,000, capped at five or fewer seats)."]
];

const JS = `<script>
(function(){
  "use strict";
  var TALLY_BASE = ${JSON.stringify(BRIEFING_TALLY_URL)};
  var q1 = "", q2 = "";

  function getRefTag(){
    try {
      if (window.Refcarry && typeof window.Refcarry.resolveTag === "function") {
        return window.Refcarry.resolveTag(window.location.search) || "site";
      }
    } catch (e) {}
    return "site";
  }

  function fireBeacon(name, title){
    var tag = getRefTag();
    try {
      if (window.Refcarry && typeof window.Refcarry.fireEvent === "function") {
        window.Refcarry.fireEvent(name, title, tag);
        return;
      }
    } catch (e1) {}
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        var cleanTag = tag && tag !== "site" ? tag : "direct";
        window.goatcounter.count({ path: "ev/" + name + "/" + cleanTag, title: title, event: true });
      }
    } catch (e2) {}
  }

  function buildTallyUrl(tier){
    var u = new URL(TALLY_BASE);
    var tag = getRefTag();
    u.searchParams.set("tier", tier);
    u.searchParams.set("ref", tag);
    u.searchParams.set("utm_source", tag);
    u.searchParams.set("utm_medium", "site");
    return u.toString();
  }

  function bindGroup(groupId, onPick){
    var grp = document.getElementById(groupId);
    if (!grp) return;
    grp.addEventListener("click", function(ev){
      var btn = ev.target && ev.target.closest ? ev.target.closest("button.br-opt") : null;
      if (!btn) return;
      var val = btn.getAttribute("data-val") || "";
      var all = grp.querySelectorAll("button.br-opt");
      for (var i = 0; i < all.length; i++) {
        all[i].setAttribute("aria-checked", all[i] === btn ? "true" : "false");
      }
      onPick(val);
      var err = document.getElementById("br-err");
      if (err) err.hidden = true;
    });
  }

  function showOnly(panelId){
    var ids = ["out-foundation", "out-nonpred", "out-suite", "out-principal"];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) el.hidden = (ids[i] !== panelId);
    }
    var target = document.getElementById(panelId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      if (target.focus) target.focus({ preventScroll: true });
    }
  }

  document.addEventListener("DOMContentLoaded", function(){
    bindGroup("br-q1", function(v){ q1 = v; });
    bindGroup("br-q2", function(v){ q2 = v; });

    var btn = document.getElementById("br-route-btn");
    if (!btn) return;
    btn.addEventListener("click", function(){
      var err = document.getElementById("br-err");
      if (!q1 || !q2) {
        if (err) {
          err.textContent = "Select one option under Question 1 and one option under Question 2 to route your desk intake.";
          err.hidden = false;
        }
        return;
      }
      if (err) err.hidden = true;

      if (q2 === "2B") {
        showOnly("out-nonpred");
        fireBeacon("briefing-routed-nonpredictive", "Briefing routed: Non-Predictive Methodology");
        return;
      }
      if (q1 === "1A" || q1 === "1B" || q2 === "2A") {
        showOnly("out-foundation");
        fireBeacon("briefing-routed-foundation", "Briefing routed: Foundation Protocol");
        return;
      }
      if (q2 === "2C") {
        var tallySuite = document.getElementById("br-tally-suite");
        if (tallySuite) tallySuite.href = buildTallyUrl("desk_suite_cohort");
        var trialSuite = document.getElementById("br-trial-suite");
        if (trialSuite) {
          var tag = getRefTag();
          var destRef = (tag && tag !== "site") ? tag : "briefing-2c";
          trialSuite.href = "start.html?ref=" + encodeURIComponent(destRef);
        }
        showOnly("out-suite");
        fireBeacon("briefing-qualified-suite", "Briefing qualified: Desk Suite Founding Cohort");
        return;
      }
      var tallyPrin = document.getElementById("br-tally-principal");
      if (tallyPrin) tallyPrin.href = buildTallyUrl("principal_1on1_6k");
      showOnly("out-principal");
      fireBeacon("briefing-qualified-principal", "Briefing qualified: Principal Mentorship 6k");
    });
  });
})();
</script>`;

const html = H.leanHead({
  title: "Gold Structural Briefing: Desk Intake · The Simplifier",
  description: "Two-question intake routing for Bradley's fifteen-minute Gold Structural Briefing across bar-close execution workflow, the Desk Suite, and Principal Mentorship.",
  canonical: "https://thesimplifier7.com/briefing.html",
  image: H.OG_DESK(),
  alt: "The Simplifier 4-Tool Auction Suite and Gold Structural Briefing Desk Intake.",
  css: CSS,
  arch: true
}).replace('<body class="cp hs-has-bot ds-arch">', '<body class="cp hs-has-bot ds-arch br-body">') + `
${H.band(null, "briefing")}
<main id="main" class="br" tabindex="-1">
  <div class="br-strip" role="region" aria-label="Briefing intake rules">
    <div class="br-strip-in">
      <span class="br-strip-dot" aria-hidden="true"></span>
      <span>GOLD STRUCTURAL BRIEFING · 15-MINUTE DESK INTAKE · CONFIRMED BAR-CLOSE EXECUTION ONLY</span>
    </div>
  </div>

  <section class="br-hero" aria-labelledby="br-h1">
    <div class="br-wrap">
      <p class="br-eyebrow">Desk Routing · London Metals Discipline</p>
      <h1 id="br-h1">Gold Structural Briefing: Desk Intake</h1>
      <p class="br-sub">This fifteen-minute session with Bradley is reserved for active market participants reviewing structural Gold positioning and bar-close execution workflow. Select the two descriptions below that match your current desk so we route you to the right room.</p>
    </div>
  </section>

  <section class="br-stage" aria-label="Two-question desk qualification">
    <div class="br-wrap">
      <div class="br-grid">
        <div class="br-qbox">
          <div class="br-qmeta"><span>Question 01 · Execution Posture</span><span>Select One</span></div>
          <h2 id="br-q1-h">Which description best reflects how you currently execute Gold or macro markets?</h2>
          <div class="br-opts" id="br-q1" role="radiogroup" aria-labelledby="br-q1-h">
            ${Q1.map(([code, txt]) => `<button type="button" class="br-opt" role="radio" aria-checked="false" data-val="${code}"><span class="br-code">${code}</span><span class="br-txt">${H.esc(txt)}</span></button>`).join("\n            ")}
          </div>
        </div>

        <div class="br-qbox">
          <div class="br-qmeta"><span>Question 02 · Briefing Objective</span><span>Select One</span></div>
          <h2 id="br-q2-h">What is the primary outcome you want from this fifteen-minute Gold conversation?</h2>
          <div class="br-opts" id="br-q2" role="radiogroup" aria-labelledby="br-q2-h">
            ${Q2.map(([code, txt]) => `<button type="button" class="br-opt" role="radio" aria-checked="false" data-val="${code}"><span class="br-code">${code}</span><span class="br-txt">${H.esc(txt)}</span></button>`).join("\n            ")}
          </div>
        </div>

        <p id="br-err" class="br-err" role="alert" hidden></p>

        <div class="br-actions">
          <p class="br-hint">Deterministic routing · Zero third-party tracking pixels · Two clicks</p>
          <button type="button" id="br-route-btn" class="br-submit">Route My Desk Intake</button>
        </div>
      </div>

      <section id="out-foundation" class="br-outcome is-foundation" tabindex="-1" aria-labelledby="out-f-h" hidden>
        <p class="br-out-k">Recommended Starting Point · EUR 0 Foundation Track</p>
        <h3 id="out-f-h">Recommended Starting Point: The Foundation Protocol</h3>
        <p>Based on your selections, booking a live desk review right now would put the cart ahead of the horse. On an institutional metals desk, capital exposure comes only after confirmed bar-close discipline becomes automatic. Rather than putting you into a commercial conversation prematurely, we have opened our complete zero-cost training track for you today:</p>
        <ol class="br-steps">
          <li><b class="n">01</b><span><b>Complete the 5 Interactive Bar-Close Drills:</b> Open the 1-Page Playbook (<a href="playbook.html">thesimplifier7.com/playbook.html</a>) to train patience at the candle close.</span></li>
          <li><b class="n">02</b><span><b>Configure TradingView Paper Trading:</b> Load our open-source stopping-volume tool (The Crucible) on Gold (10m, 30m, or 1H) and log twenty confirmed-close paper trades before committing live funds.</span></li>
        </ol>
        <p>Once you are executing a consistent written plan on confirmed closes, return to this page at any time to schedule a desk briefing.</p>
        <div class="br-cta-row">
          <a class="hs-btn hs-gold" href="playbook.html">Open 1-Page Playbook &amp; 5 Drills</a>
          <a class="hs-btn hs-ghost" href="${CRUCIBLE_TV_URL}" ${H.OUT}>Load The Crucible Free on TradingView</a>
        </div>
        <p class="br-fine">Keep your capital protected while building bar-close reflexes first. Zero obligation.</p>
      </section>

      <section id="out-nonpred" class="br-outcome is-nonpred" tabindex="-1" aria-labelledby="out-np-h" hidden>
        <p class="br-out-k">Desk Operating Boundary · Non-Predictive Execution</p>
        <h3 id="out-np-h">Non-Predictive Desk Methodology</h3>
        <p>Our desk does not issue weekly Gold price forecasts, live trade calls, or intraday buy and sell alerts. Everything we publish and run on TradingView audits confirmed bar-close liquidity auctions after institutional flow commits.</p>
        <p>If you want to inspect how a bar-close bullion desk audits stopping volume and resting stop pools without forecasting, start with our free open-source tools and the 1-Page Institutional Auction Playbook below.</p>
        <div class="br-cta-row">
          <a class="hs-btn hs-gold" href="playbook.html">Read 1-Page Auction Playbook</a>
          <a class="hs-btn hs-ghost" href="${CRUCIBLE_TV_URL}" ${H.OUT}>Inspect The Crucible on TradingView</a>
        </div>
        <p class="br-fine">Education and charting tools only. Never trade signals or financial advice.</p>
      </section>

      <section id="out-suite" class="br-outcome" tabindex="-1" aria-labelledby="out-s-h" hidden>
        <p class="br-out-k">Qualified Desk Candidate · Founding 50 Allocation</p>
        <h3 id="out-s-h">Desk Suite Founding Cohort Room</h3>
        <p>Your execution posture matches the 4-tool Desk Suite workflow (<b>The Fan</b>, <b>The Hinge</b>, <b>The Gate</b>, and <b>The Ratchet</b> on confirmed 10m to 1H bar closes). You can activate the 7-day trial directly in under a minute, or submit a brief 15-minute Gold Structural Briefing intake request for Bradley to review.</p>
        <div class="br-cta-row">
          <a id="br-trial-suite" class="hs-btn hs-gold" href="start.html?ref=briefing-2c">Start 7-Day Free Trial (EUR 99/mo Founding)</a>
          <a id="br-tally-suite" class="hs-btn hs-ghost" href="${BRIEFING_TALLY_URL}?tier=desk_suite_cohort" target="_blank" rel="noopener">Request 15-Min Gold Briefing</a>
        </div>
        <p class="br-fine">EUR 0 for 7 days · Locks EUR 99/mo VAT-included Founding Cohort while active · Cancel in one click before day 8.</p>
      </section>

      <section id="out-principal" class="br-outcome" tabindex="-1" aria-labelledby="out-p-h" hidden>
        <p class="br-out-k">Priority Principal Intake · Capped at 5 Seats or Fewer</p>
        <h3 id="out-p-h">Principal Mentorship Inquiry (EUR 6,000)</h3>
        <p>Twelve weeks of private 1:1 desk instruction directly with Bradley from Andalusia (twenty-four 60-minute sessions, full 4-tool Desk Suite included, plus the 116-drill Senior Mentee Dojo vault). Written terms are reviewed before any commitment.</p>
        <div class="br-cta-row">
          <a id="br-tally-principal" class="hs-btn hs-gold" href="${BRIEFING_TALLY_URL}?tier=principal_1on1_6k" target="_blank" rel="noopener">Open Priority Principal Briefing Intake</a>
          <a class="hs-btn hs-ghost" href="mentorship.html">Review Full 1:1 Mentorship Terms</a>
        </div>
        <p class="br-fine">Bradley reviews every Principal inquiry personally and replies within two working days.</p>
      </section>
    </div>
  </section>
</main>
${JS}
${H.tail(null)}
</body>
</html>
`;

if (/—|–|<!--|!\s/.test(html.replace(/<!DOCTYPE html>/, ""))) {
  console.error("briefing.html carries an em dash, an en dash, an exclamation mark or an HTML comment. Nothing written.");
  process.exit(1);
}
fs.writeFileSync(path.join(__dirname, "briefing.html"), html);
console.log("briefing.html written cleanly (" + Buffer.byteLength(html) + " bytes).");

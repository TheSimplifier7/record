#!/usr/bin/env node
/* Writes index.html from record.json, daily.json and daily.js. The numbers are not typed by hand.
   Run after the record or daily.json changes: node make_home.js
   It does not edit record.json, daily.json or any historical row.

   12 November 2026, notes 69 and 70. The daily series: a level for gold, silver and platinum on every trading
   day, on X at 08:00 CET, each graded on that day's close; the weekly series ended on the close of Friday
   6 November and is kept whole on record.html. The page runs: the promise and the one thing to press, the
   count, today's levels, the last days graded, the standing offer, The Fan, a member, who I am, five questions.
   The email form is gone with The Monday Level. 16 Nov 2026, his word: the list stays open, and its box is back at
   the foot of the page, above the footer (H.signup in house_parts.js). 18 Nov 2026, his word: no levels to lead
   with anywhere on the front page, so the box (it sends the week graded) stays on levels.html only.

   Drawn in the calm layer (brand.css, note 70): Barlow at 400 and 500 for words, IBM Plex Mono for figures,
   hairlines and no shadow, sentence case, spacing on 4, 8, 12, 16, 24, 32, 48, 64, 96. Gold is a level's line
   and nothing else. The page asks for brand.css alone.

   It read, until 12 November 2026: titles in Barlow Condensed at 700, a raised card under a shadow, the portrait
   in the band, and The Fan's line on gold drawn across the first screen. The line is on the card under a link
   to this page now, and not here. */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");
const D = require("./daily.js");
const HERE = __dirname;
const R = JSON.parse(fs.readFileSync(path.join(HERE, "record.json"), "utf8"));
const DAILY = JSON.parse(fs.readFileSync(path.join(HERE, "daily.json"), "utf8"));
const esc = H.esc;
const t = R.tally;

const dprobs = D.problems(DAILY);
if (dprobs.length) { console.error("daily.json cannot be drawn:\n  " + dprobs.join("\n  ") + "\nindex.html not written."); process.exit(1); }
const M = D.model(DAILY);

const X = D.X;
const CARD = H.OG_DESK();   /* 28 Nov 2026: the site's card (make_og_cards.js); it read card_daily.jpg, the levels card */
const TITLE = "Your chart, the desk\u2019s read · Gold, silver and platinum · The Simplifier";
/* 28 Nov 2026, his copy polish of 11:18: six structural TradingView tools, the five core tools plus The Gate, as on og-desk-v2.png. */
const DESC = `Gold, silver and platinum from a former London metals derivatives desk: open-source Pine Script v6 tools, the full Desk Suite of structural TradingView tools, 7 days free then €99 a month, and 1:1 desk mentorship by application.`;
const CW = "Why a card? So the licence carries on after day 7 without you coming back. Nothing is charged for 7 days. Cancel before day 8 from your billing page, or send me one message on X, and you pay nothing.";
/* 15 Nov 2026, HALLMARK, his brief of 15 November (R2 reopened): the gold buttons sell the trial, and Follow on TradingView
   lives in the foot. It read: Follow on TradingView, and before that, Follow on X for the morning levels. The Paid Space line
   under the hero's button shows only once TradingView has approved the Space (SPACE_LIVE in house_parts.js).
   15 Nov 2026, his word, late: the hero's button goes straight to the Stripe checkout with the terms beside it, and the
   hallmark under it links to the record. It read: Try the set free for 7 days, to method.html#plans, then Read the record. */
const trial = where => `<a class="hs-btn hs-gold" href="method.html#plans" data-tv="${where}">Try the set free for 7 days</a>`;
const spaceLine = H.SPACE_LIVE ? `\n      <p class="hm-or"><a href="${H.SPACE}" ${H.OUT} data-tv="home-hero-tv">Or subscribe on TradingView</a></p>` : "";

const NUMW = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const SET = H.SET_TOOLS, SETL = NUMW[SET.length], SETW = SETL.replace(/^./, c => c.toUpperCase());
const HERO = SET.find(x => x.name === "The Ratchet") || SET[0];
/* 15 Nov 2026, HALLMARK quick fixes. The FAQ read "Seven open-source TradingView
   tools" as typed; it now counts the live tools in tools.json, as tools.html does. */
const TOOLS_LIVE = JSON.parse(fs.readFileSync(path.join(HERE, "tools.json"), "utf8")).tools.filter(x => x.live === true).length;
const toolsWord = (NUMW[TOOLS_LIVE] || String(TOOLS_LIVE)).replace(/^./, c => c.toUpperCase());
const FAQ = [
  ["What is the set?", `${SETW} TradingView indicators, ${SET.map(x => x.name).join(", ").replace(/, ([^,]*)$/, " and $1")}, at €99 a month, VAT included. They draw on your own chart and leave every decision with you.${H.SPACE_LIVE ? " " + H.BOTH : ""} <a href="method.html">See what they show</a>`],
  ["Do I need TradingView?", `Yes, for the ${SETL} tools. You need your own TradingView account. The free plan can run them, subject to its limit on indicators per chart. You give your TradingView username at checkout, never your password.`],
  ["How do I cancel the trial?", "From the billing page linked at the foot of every page, or with one message to me on X. Cancel before day 8 and you pay nothing."],
  ["Is the mentorship part of the subscription?", `No. It is personal teaching over twelve weeks, priced on the call and put in writing before payment. <a href="mentorship.html">Read about the mentorship</a>`],
  ["What do I get free?", `${toolsWord} open-source TradingView tools, free to add to your own chart. <a href="tools.html">See the free tools</a>`],
  ["Do you publish your own levels?", `Yes. Three levels every trading day, posted on X before the London open, each graded on that day's close with the wrong ones kept. ${H.proof(R).replace(/^<p class="as-proof" data-proof>|<\/p>$/g, "")} Held means the close stayed on the side I named. It is not a trade result. This is structural analysis. It is not a recommendation to buy or sell. I develop and sell The Fan, the indicator these levels are read from.`]
];

/* Until the first day of the daily series is graded, the proof on this page is the weekly series: its last five
   weeks, every level and its grade, read from record.json. Once a day is on file the daily table takes its place. */
const WORD = { pass: ["held", "Held"], miss: ["wrong", "Wrong"], pending: ["open", "Open"] };
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function weeklyLast(n) {
  const dates = [...new Set(R.rows.map(r => r.named))].sort().reverse().slice(0, n);
  const cell = r => !r ? '<span class="dy-mut">No level</span>'
    : `<span class="dy-cell"><span class="dy-fig">${esc(r.level)}</span>${WORD[r.grade] ? `<span class="dy-g dy-${WORD[r.grade][0]}">${WORD[r.grade][1]}</span>` : '<span class="dy-mut">Never reached</span>'}</span>`;
  return `<div class="dy dy-last"><table><thead><tr><th scope="col">Week of</th>${D.ORDER.map(m => `<th scope="col">${m}</th>`).join("")}</tr></thead><tbody>${dates.map(d => {
    const by = {}; R.rows.filter(r => r.named === d).forEach(r => { if (!by[r.metal]) by[r.metal] = r; });
    const dt = new Date(d + "T12:00:00Z"), label = dt.getUTCDate() + " " + MON[dt.getUTCMonth()];
    const page = "week-" + d + ".html";
    return `<tr><th scope="row">${fs.existsSync(path.join(HERE, page)) ? `<a href="${page}">${label}</a>` : label}</th>${D.ORDER.map(m => `<td>${cell(by[m])}</td>`).join("")}</tr>`;
  }).join("")}</tbody></table></div>`;
}
const hasDays = M.days.length > 0;
/* 15 Nov 2026, HALLMARK quick fixes. The heading read "The last five days" while
   the daily series had two days on file. It now counts what it shows: the first
   days of the series until there are five, then the last five. */
const daysShown = Math.min(5, M.days.length);
const daysHead = daysShown >= 5 ? "The last five days" : daysShown === 1 ? "The first day" : `The first ${NUMW[daysShown]} days`;
const SEAL = H.recordSeal(R);   /* the record's seal, as ASSAY keys it: plate.js draws the rosette under the levels from it */

/* The calm page itself (the grid, the titles, the first screen) is brand.css; this is only what the front page alone carries. */
const CSS = `
.hm-shot img{border-radius:8px}
.hm-hero .hm-in{align-items:center}
.hm-set{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:48px 32px}
.hm-tool .hm-plate{margin:0 0 16px}
.hm-tool h3{margin:0 0 8px;font:500 20px/1.3 var(--c-ui);color:var(--c-ink)}
.hm-tool p{margin:0 0 8px;font-size:16px;line-height:1.55;color:var(--c-ink)}
.hm-tool p.hm-not{color:var(--c-mut);font-size:15px}
.hm-set+.hm-links{margin-top:32px}
.hm-tool:last-child:nth-child(odd){grid-column:1/-1}
.hm-tool figcaption{margin-top:8px;font-size:12px;color:var(--c-mut)}
.hm-gets{display:grid;gap:32px;margin-top:40px}
.hm-tool p.hm-win{font-weight:500;font-size:17px}
.hm-fit{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px}
.hm-fit h3{margin:0 0 8px;font:500 20px/1.3 var(--c-ui);color:var(--c-ink)}
.hm-fit p{margin:0;font-size:17px;line-height:1.6;color:var(--c-sec)}
@media (max-width:900px){.hm-fit{grid-template-columns:1fr}}
.hm-gets h3{margin:0 0 8px;font:500 20px/1.3 var(--c-ui);color:var(--c-ink)}
.hm-gets p{margin:0;max-width:40rem;font-size:17px;line-height:1.6;color:var(--c-sec)}
.hm-steps{margin:16px 0 0;padding-left:1.2em;max-width:40rem;font-size:17px;line-height:1.6;color:var(--c-sec)}
.hm-steps li+li{margin-top:6px}
#price .hm-big b{font:700 1.4em/1 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif;color:var(--c-ink)}
@media (max-width:900px){.hm-set{grid-template-columns:1fr;gap:40px}}

/* The Fan */
.hm-fan .hm-in>div{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:start}
.hm-fan .hm-side p{max-width:26rem;font-size:17px}
.hm-plans{list-style:none;margin:32px 0 0;padding:0;border-top:1px solid var(--c-rule)}
.hm-plans li{display:grid;grid-template-columns:1fr auto;gap:4px 16px;padding:16px 0;border-bottom:1px solid var(--c-rule)}
.hm-plans .p{font:500 16px/1.4 var(--c-fig);color:var(--c-ink);text-align:right;white-space:nowrap}
.hm-plans .p span{font:400 14px/1.4 var(--c-ui);color:var(--c-mut);margin-left:8px}
.hm-plans p{grid-column:1/-1;margin:0;font-size:15px;line-height:1.5;max-width:none}
.hm-fan .hm-acts{margin-top:16px}
.hm-trial{margin-top:32px!important;font-size:17px;line-height:1.5;color:var(--c-ink)}
.hm-fan .hm-fine{margin-top:20px}
.hm-plate{margin:0}
.hm-plate a{display:block}
.hm-plate img{display:block;width:100%;height:auto;border-radius:8px;border:1px solid var(--c-rule)}
.hm-plate figcaption{margin-top:12px;font-size:13px;line-height:1.5;color:var(--c-mut)}

/* a member */
.hm-voice blockquote{margin:0}
.hm-voice blockquote p{font:400 clamp(1.375rem,2.2vw,1.625rem)/1.42 var(--c-ui);color:var(--c-ink);max-width:28em;text-wrap:pretty}
.hm-who{margin-top:24px;font-size:15px}
.hm-ba{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px;margin-top:40px;padding-top:24px;border-top:1px solid var(--c-rule);max-width:40rem}
.hm-ba p{font-size:15px;line-height:1.55}
.hm-ba b{display:block;margin-bottom:4px;font-weight:400;color:var(--c-mut);font-size:14px}
.hm-voice .hm-fine{margin-top:24px}

/* five questions */
.hm-faq{border-top:1px solid var(--c-rule)}
.hm-faq details{border-bottom:1px solid var(--c-rule)}
.hm-faq summary{cursor:pointer;list-style:none;position:relative;padding:20px 40px 20px 0;font:500 17px/1.4 var(--c-ui);color:var(--c-ink)}
.hm-faq summary::-webkit-details-marker{display:none}
.hm-faq summary::before,.hm-faq summary::after{content:"";position:absolute;right:4px;top:50%;width:13px;height:1px;background:var(--c-sec);transition:transform .15s ease}
.hm-faq summary::after{transform:rotate(90deg)}
.hm-faq details[open] summary::after{transform:rotate(0)}
.hm-faq details p{padding:0 40px 24px 0;font-size:16px;line-height:1.6;max-width:40rem}

.hm-close .hm-acts{margin-top:32px}
.hm-or{margin:12px 0 0;font-size:15px}
.hm-or a{color:var(--c-sec)}
#who .hm-acts{margin-top:24px}

/* 15 Nov 2026, HALLMARK: the head set as a poster in the brand's own face, as on the set page; the byline under his face */
html body .hm-hero h1.hm-h1{max-width:9.6em;font:700 clamp(48px,6.4vw,92px)/.92 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif!important;letter-spacing:.005em!important;text-transform:uppercase!important;text-wrap:balance}
.hm-hero{overflow:hidden}
.hm-hero .hm-say{max-width:30em}
.hm-by{display:flex;align-items:center;gap:16px;margin-top:32px;max-width:34em}
.hm-by img{flex:none;width:64px;height:64px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1.5px var(--c-gold-lo),0 0 0 4px var(--c-bg)}
.hm-by p{margin:0;font-size:15px;line-height:1.5;color:var(--c-sec)}
.hm-by b{display:block;font:500 17px/1.3 var(--c-ui);color:var(--c-ink)}
.hm-hero .hm-acts{margin-top:32px}
.hm-terms{font-size:15px;line-height:1.5;color:var(--c-sec)}
.hm-rec a.as-hall{text-decoration:none;transition:border-color .2s}
.hm-rec a.as-hall:hover,.hm-rec a.as-hall:focus-visible{border-color:var(--c-gold)}

@media (max-width:900px){
  html body .hm-hero h1.hm-h1{font-size:clamp(40px,11.4vw,64px)!important}
  .hm-by{margin-top:24px}
  .hm-fan .hm-in>div{display:block}
  .hm-plate{margin-top:40px}
  .hm-ba{gap:20px;margin-top:32px}
}
` + D.CSS;
const CSS10 = `
.hm10 .hm-hero{padding:72px 0 56px}
/* 4 Dec 2026, P1, his ruling of 02:03: the proof strip sits in the hero, a full-width row under the copy and the chart
   on a desk, and between the copy and the chart on a phone, so all four lines show before the chart. */
.hm-hero .hm-strip{grid-column:1/-1;margin-top:48px}
.hm10 .hm-hero h1.hm-h1{max-width:11em}
.hm10 .hm-say{margin-top:20px;max-width:34em}
.hm10 .hm-acts{margin-top:24px}
.hm-remora-wrap{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:24px;align-items:start}
.hm-portrait{margin:0;border-radius:16px;overflow:hidden;box-shadow:0 2px 3px rgba(0,0,0,.35),4px 26px 46px -14px rgba(0,0,0,.6)}
.hm-portrait img{display:block;width:100%;height:auto}
@media (max-width:860px){.hm-remora-wrap{grid-template-columns:1fr}.hm-portrait{max-width:420px}}
.hm-micro{margin:12px 0 0;font-size:14px;line-height:1.5;color:var(--c-mut)}
.hm-micro .hm-fig{font:500 14px var(--c-fig);color:var(--c-ink)}
.hm-strip a{color:inherit;text-decoration:underline;text-decoration-color:var(--c-rule-2);text-underline-offset:4px}
html .hm-strip ul{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px 28px;align-items:start}
.hm-strip li{line-height:1.45}
.hm-asof-t{font-family:var(--c-ui)!important;font-size:14px!important}
.hm-asof{display:block;margin-top:4px;font:400 13px/1.4 var(--c-fig);color:var(--c-mut)}
.hm-cal{position:relative;z-index:1;padding:24px 0 8px}
.hm-cal-row{display:flex;align-items:center;justify-content:space-between;gap:16px 28px;padding:18px 22px!important}
.hm-cal-row p{margin:0;font-size:16px;line-height:1.5;color:var(--c-sec);max-width:44rem}
.hm-cal-row b{font-weight:500;color:var(--c-ink)}
.hm-cal-row .hs-btn{flex:none;min-height:44px}
.hm-cmp{position:relative;overflow:hidden;border-radius:10px;border:1px solid var(--c-rule);background:#0B1A2F;--x:50%}
.hm-cmp img{display:block;width:100%;height:auto}
.hm-cmp-off{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--x)) 0 0)}
.hm-cmp-off img{width:100%;height:100%;object-fit:cover}
.hm-cmp-bar{position:absolute;top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;background:var(--c-ink);box-shadow:0 0 0 1px rgba(11,26,47,.5)}
.hm-cmp-l{position:absolute;bottom:12px;padding:5px 10px;border-radius:6px;background:rgba(11,26,47,.78);font:500 13px/1 var(--c-ui);color:var(--c-ink)}
.hm-cmp-ll{left:12px}.hm-cmp-lr{right:12px}
.hm-cmp input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize}
.hm-cmp input:focus-visible+*{outline:none}
.hm-cmp:focus-within{outline:2px solid var(--c-ink);outline-offset:3px}
.hm-cmp-cap{margin:10px 0 0;font-size:13px;line-height:1.5;color:var(--c-mut)}
.hm-binc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.hm-binc a{display:grid;gap:6px;padding:18px 20px!important;color:var(--c-sec)!important;text-decoration:none!important}
.hm-binc a:hover span:last-child{text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--c-rule-2)}
.hm-binn{font:500 36px/1 var(--c-fig);color:var(--c-ink)}
.hm-lab-more{margin:16px 0 0;font-size:15px;color:var(--c-sec)}
.hm-lab-more a{color:var(--c-ink);text-decoration:underline;text-decoration-color:var(--c-rule-2);text-underline-offset:4px}
.hm-walk video{display:block;width:100%;height:auto;border-radius:8px;border:1px solid var(--c-rule);background:#0B1A2F}
${process.env.PLATE === "1" ? ".hm-standin{display:flex;align-items:center;justify-content:center;aspect-ratio:16/9;border:2px dashed #F0604A;border-radius:8px;padding:24px;text-align:center;font-size:15px;color:#F3A397}" : ""}
@media (max-width:860px){.hm-cal-row{flex-direction:column;align-items:flex-start}.hm-cal-row .hs-btn{width:100%;justify-content:center}.hm-binc{grid-template-columns:1fr;gap:10px}.hm-binc a{grid-template-columns:auto 1fr;align-items:baseline;gap:14px}.hm-binn{font-size:28px}}
.hm-pull{margin:28px 0 0;padding:2px 0 2px 18px;border-left:2px solid var(--c-gold)}
.hm-pull p{margin:0;font-size:21px;line-height:1.45;font-weight:500;color:var(--c-ink)}
.hm-pull footer{margin-top:8px;font-size:14px;color:var(--c-mut)}
.hm-pull a{color:inherit;text-decoration:underline;text-decoration-color:var(--c-rule-2);text-underline-offset:4px}
.hm-fromx{display:none;align-items:center;gap:10px;margin:16px 0 0;font-size:15px;color:var(--c-sec)}
.hm-fromx img{width:28px;height:28px;border-radius:50%;border:1px solid var(--c-rule-2)}
html.from-x .hm-fromx{display:flex}
.hm-shot{margin:0}
.hm-shot img{display:block;width:100%;height:auto;border-radius:8px;border:1px solid var(--c-rule)}
.hm-shot figcaption,.hm-card figcaption{margin-top:10px;font-size:13px;line-height:1.5;color:var(--c-mut)}
.hm-strip ul{list-style:none;margin:0;padding:20px 0;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 24px;border-top:1px solid var(--c-rule);border-bottom:1px solid var(--c-rule);font-size:15px;color:var(--c-ink)}
.hm-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 20px}
.hm-card figure{margin:0 0 12px}
.hm-card img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;object-position:72% 50%;border-radius:8px;border:1px solid var(--c-rule)}
.hm-card h3{margin:0 0 6px;font:500 18px/1.3 var(--c-ui);color:var(--c-ink)}
.hm-card p{margin:0;font-size:15px;line-height:1.5;color:var(--c-sec)}
.hm-row+.hm-fine{margin-top:20px}
.hm-claim{margin:0 0 14px;font:500 22px/1.3 var(--c-ui);color:var(--c-ink);text-wrap:balance}
.hm-mk{margin-top:40px}
.hm-mk-h{margin:0;font:500 20px/1.3 var(--c-ui);color:var(--c-ink)}
.hm-mk-tabs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px;max-width:560px;margin:16px 0 0}
.hm-mk-tabs button{min-height:44px;padding:0 4px;white-space:nowrap;border:1px solid rgba(255,255,255,.12);border-radius:8px;background:rgba(11,26,47,.82);color:var(--c-sec);font:500 15px/1 var(--c-ui);letter-spacing:.02em;cursor:pointer}
.hm-mk-tabs button[aria-selected="true"]{color:var(--c-ink);background:#1B3558;border-color:rgba(255,255,255,.32)}
.hm-mk-tabs button:focus-visible{outline:2px solid var(--c-ink);outline-offset:2px}
.hm-mk-p{margin:16px 0 0}
.hm-mk-p img{display:block;width:100%;height:auto;border-radius:8px;border:1px solid var(--c-rule)}
.hm-mk-p figcaption{margin:8px 0 0;font-size:14px;line-height:1.5;color:var(--c-mut)}
.hm-mk+.hm-pb{margin-top:24px}
@media (max-width:420px){.hm-mk-tabs button{font-size:13px;letter-spacing:0}}
.hm-card .hm-join{margin:0 0 6px;font-size:13px;line-height:1.4;color:var(--c-mut)}
.hm-steps{margin:0;padding-left:1.2em;font-size:18px;line-height:1.6;color:var(--c-ink)}
.hm-steps li+li{margin-top:8px}
.hm-story p{margin:0 0 12px;max-width:40rem;font-size:19px;line-height:1.55;color:var(--c-ink)}
.hm-card-price{max-width:30rem;padding:28px;border:1px solid var(--c-rule-2);border-radius:12px;background:var(--c-raise)}
.hm-card-price h3{margin:0;font:500 18px/1.3 var(--c-ui);color:var(--c-ink)}
.hm-card-price .hm-p{margin:12px 0 16px;font-size:17px;color:var(--c-sec)}
.hm-card-price .hm-p b{font:700 44px/1 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif;color:var(--c-ink);margin-right:6px}
.hm-card-price ul{margin:0;padding-left:1.1em;font-size:16px;line-height:1.6;color:var(--c-ink)}
.hm-card-price ul li+li{margin-top:4px}
.hm-free{margin-top:20px;font-size:16px;color:var(--c-sec)}
.hm-final .hm-big{margin:0}
/* 25 Nov 2026, his word of 00:55: glass on every thing. The chart, the cards, the price and the last block are panes of the
   levels card's glass (brand.css .gl), each over the record's rosette (plate.js), lit where the reader points or scrolls. */
.hm-shot.gl{padding:12px 12px 14px}
.hm-shot.gl img{border:0;box-shadow:0 0 0 1px rgba(255,255,255,.06)}
.hm-shot.gl figcaption{margin-top:10px;padding:0 4px}
.hm-row{gap:20px}
.hm-card.gl{padding:10px 10px 18px;border-radius:14px}
.hm-card.gl figure{margin:0 0 14px}
.hm-card.gl img{border:0;box-shadow:0 0 0 1px rgba(255,255,255,.06)}
.hm-card.gl :is(h3,p){padding:0 6px}
.hm-card-price.gl{max-width:32rem;padding:32px;border:0;border-radius:16px;background-color:var(--c-glass);background-image:var(--c-glass-sheen)}
.hm-pane.gl{max-width:36rem;padding:32px}
.hm-strip{position:relative;z-index:1}
/* 27 Nov 2026: the three-tier funnel. The headline's second line in the line's gold; the Remora pane; three tiers on glass, the
   Desk Suite's the one bright button; Jim's words on glass inside the mentorship section. */
.hm11 .hm-hero h1.hm-h1{max-width:12em}
.hm-gold{color:var(--c-gold)}
.hm11 .hm-h1 .hm-gold,.hm-remora .hm-shark .hm-gold{display:block}
.hm-alt{display:inline-block;margin-left:20px;font-size:16px;color:var(--c-ink);text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(243,237,226,.35)}
.hm-remora{max-width:40rem}
.hm-remora p{margin:0 0 14px;font-size:19px;line-height:1.55;color:var(--c-ink)}
.hm-remora p:last-child{margin-bottom:0}
.hm-remora .hm-shark{margin:0 0 20px;font:700 clamp(32px,3.4vw,44px)/1.02 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif;letter-spacing:.005em;text-transform:uppercase;color:var(--c-ink)}
.hm11 .hm-wide .hm-in>div{display:block}
.hm11 .hm-wide .hm-side{margin-bottom:32px}
.hm-tiers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:stretch}
.hm-tier{display:flex;flex-direction:column;padding:30px 28px 26px}
.hm-tier h3{margin:0;font:500 19px/1.3 var(--c-ui);color:var(--c-ink)}
.hm-tier .hm-tp{margin:10px 0 14px;font-size:15px;color:var(--c-sec)}
.hm-tier .hm-tp b{display:block;margin-bottom:4px;font:700 44px/1 "Barlow Condensed","Barlow Condensed Fallback","Arial Narrow",sans-serif;color:var(--c-ink)}
.hm-tier .hm-tw{margin:0 0 10px;font-size:16px;line-height:1.5;color:var(--c-ink)}
.hm-tier .hm-tf{margin:0 0 18px;font-size:14px;line-height:1.5;color:var(--c-sec)}
.hm-tier .hm-tc{margin:auto 0 0}
.hm-tier .hm-tc .hs-btn{width:100%;justify-content:center}
.hm-tier .hm-micro{margin-top:10px;font-size:13px;min-height:2.9em}
.hm-pb{margin:6px 0 18px;font-size:16px}.hm-pb a{color:var(--c-ink);text-decoration:underline;text-decoration-color:rgba(243,237,226,.35);text-underline-offset:4px}
.hm-tier .hm-day1{margin:-8px 0 14px;font-size:15px;color:var(--c-sec)}
.hm-job{margin:6px 0 0;display:grid;grid-template-columns:auto;gap:2px 0;font-size:14px;line-height:1.5}
.hm-job dt{margin:8px 0 0;font-weight:500;color:var(--c-ink)}
.hm-job dt:first-child{margin-top:0}
.hm-job dd{margin:0;color:var(--c-sec)}
.hm-tier .hm-solo{margin:-4px 0 14px;font-size:15px;font-weight:500;color:var(--c-ink)}
.hm-proof{margin:8px 0 0}
.hm-tier .hm-math{margin:-4px 0 14px;font-size:14px;line-height:1.5;color:var(--c-sec)}
/* 7 Dec 2026: the home video's cover shows his face and the chart with no player bar over them; one play button in the
   middle, and the player's own controls once it plays. Without script the player keeps its controls. */
.hm-vid{position:relative}.hm-vid video{display:block;width:100%;height:auto}
.hm-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 20px 0 16px;border:0;border-radius:999px;background:rgba(243,237,226,.94);color:#0B1A2F;font:500 16px/1 var(--c-ui);cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.3)}
.hm-play:focus-visible{outline:2px solid #F3EDE2;outline-offset:3px}
.hm-play-i{width:0;height:0;border-left:12px solid #0B1A2F;border-top:7px solid transparent;border-bottom:7px solid transparent}
.hm-found{margin:12px 0 16px;padding:2px 0 2px 12px;border-left:2px solid var(--c-rule-2);font-size:15px;line-height:1.5;color:var(--c-sec)}.hm-found b{font-weight:500;color:var(--c-ink)}
.hm-tier-main::after{content:"";position:absolute;left:24px;right:24px;top:0;height:2px;background:var(--c-gold);border-radius:0 0 2px 2px}
.hm-jim{margin:0;padding:32px 32px 26px;max-width:44rem}
.hm-jim blockquote{margin:0}
.hm-jim p{margin:0 0 14px;font-size:17px;line-height:1.6;color:var(--c-ink)}
.hm-jim .hm-vq{margin:0 0 18px;font:500 24px/1.35 var(--c-ui);color:var(--c-ink)}
.hm-jim figcaption{margin-top:6px;font-size:15px;color:var(--c-gold)}
.hm-jim+.hm-fine{max-width:44rem}
.hm-mentor{margin-top:28px;max-width:40rem}
.hm-mentor-solo{margin-top:0}
.hm-intro{margin:0 0 24px;font-size:18px;line-height:1.55;color:var(--c-ink)}
.hm-annual{margin:12px 0 0;font-size:14px;line-height:1.5;color:var(--c-sec)}
.hm-annual b{color:var(--c-ink)}
#pricing .vx{margin-top:24px}
.hm-mentor p{margin:0 0 12px;font-size:18px;line-height:1.55;color:var(--c-ink)}
.hm-mentor .hm-acts{margin-top:20px;display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}
.hm-or2{font-size:15px;color:var(--c-sec)}
.hm-final .hm-acts{display:flex;flex-wrap:wrap;align-items:center;gap:12px 0}
.hm-furnace{max-width:44rem}
.hm-furnace-k{margin:0 0 12px;font:500 12.5px/1.35 var(--c-fig);letter-spacing:.05em;text-transform:uppercase;color:#8DB0F5}
.hm-furnace p{margin:0 0 14px;font-size:17px;line-height:1.58;color:var(--c-ink)}
.hm-furnace .hm-furnace-sub{font-size:15.5px;color:var(--c-sec)}
.hm-furnace .hm-acts{margin-top:20px}
@media (max-width:900px){
  .hm10 .hm-hero{padding:24px 0 32px}
  .hm-hero .hm-in{display:flex;flex-direction:column}
  .hm-hero .hm-copy{order:1}
  .hm-hero .hm-strip{order:2;margin-top:28px}
  .hm-hero .hm-shot{order:3}
  .hm-hero .hm-strip ul{padding:16px 0}
  .hm-alt{display:block;margin:14px 0 0;text-align:center}
  .hm-tiers{grid-template-columns:none;gap:16px}
  .hm-tier{padding:22px 20px 20px}
  .hm-remora p{font-size:17px}
  .hm-jim{padding:24px 20px 20px}
  .hm-jim .hm-vq{font-size:21px}
  .hm-jim p{font-size:16px}
  .hm-mentor p{font-size:17px}
  .hm-mentor .hm-acts .hs-btn{width:100%;justify-content:center}
  .hm10 .hm-hero h1.hm-h1{font-size:clamp(36px,10.6vw,56px)!important}
  .hm10 .hm-say{margin-top:14px;font-size:17px;line-height:1.5}
  .hm10 .hm-acts .hs-btn{width:100%}
  .hm-shot{margin:32px calc(-1 * var(--c-gutter)) 0}
  .hm-shot img{aspect-ratio:4/5;object-fit:cover;object-position:75% 50%;border-radius:0;border-left:0;border-right:0}
  .hm-shot figcaption{padding:0 var(--c-gutter)}
  html .hm-strip ul{grid-template-columns:1fr 1fr;font-size:14px;gap:16px 20px}
  .hm-row{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:78%;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 calc(-1 * var(--c-gutter));padding:0 var(--c-gutter) 8px;scroll-padding:0 var(--c-gutter)}
  .hm-card{scroll-snap-align:start}
  .hm-card img{aspect-ratio:4/5}
  .hm-story p{font-size:17px}
  .hm-shot.gl{margin:28px 0 0;padding:8px 8px 12px}
  /* 4 Dec 2026: on a phone the hero chart shows whole, as TradingView drew it, so its attribution stays in view
     (it was cropped to 4:5 at 75% across, which cut off the TradingView mark). */
  .hm-shot.gl img{aspect-ratio:auto;object-fit:contain;border-radius:8px}
  .hm-shot.gl figcaption{padding:0 4px}
  .hm-row{padding:4px var(--c-gutter) 24px}
  .hm-card-price.gl,.hm-pane.gl{padding:24px}
}
`;


/* 18 Nov 2026, the team's report (to-10-report.md) and design brief, by his word: the front page does one job, start
   7-day trials of the set. Its copy is the report's, word for word, except where a figure did not check out (see the
   pull request): the 2011 margin hikes were five in eight trading days, TradingView's free plan runs two indicators a
   chart, and he was on the desk from 2003, not since. One button wording, every button a plain Stripe link with its
   own click name. Mentorship, the record and the levels sit in the foot (and one line under the desk story). */
/* 21 Nov 2026, his word of 21:59: "sounds great to add a joining the set tab on the site". A tool that is live on TradingView and
   on its way into the set shows here, after the set's own cards, marked Joining the set, and is not counted in the set's
   number until it moves into H.SET_TOOLS with its page on method.html. The Gate went live, invite-only, at 22:04 Madrid. Its
   chart is his own publication chart, gold 10 minute on TradingView, 19 and 20 November 2026; its question is the one on its
   TradingView page. It read, until then, the five cards and the line: Gold, 15 November 2026 and 18 November 2026. */
/* 27 Nov 2026: The Gate moved into H.SET_TOOLS on his word; JOINING read:
const JOINING = [
  { id: "gate", name: "The Gate", img: "set_gate_gold_10m_2026-11-20", h: 503, when: "10 minute, 19 and 20 November 2026",
    alt: "The Gate on Bradley's gold 10 minute chart on TradingView, 19 and 20 November 2026",
    q: "Do the bigger clocks agree with the turn on your chart, and where is the line that proves the trade wrong?" }
]; */
const JOINING = [];
const BTN = where => `<a class="hs-btn hs-gold" href="${H.SET_CHECKOUT}" data-tv="home-${where}">${H.BUY}</a>`;
const MICRO = "Nothing charged for 7 days. Cancel before day 8 and pay nothing.";
/* 27 Nov 2026, 10:18, his word: Jim's words only as he approved them, never spliced (H.VOICES, the grid H.voices). The
   block that ran here from PR 44 rearranged his answers and added lines; it is gone. */
/* 27 Nov 2026, 10:18: one name for what the Desk Suite holds: the core tools plus The Gate, joining the suite until he says
   subscribers have it. */
const SUITE = (function () {
  const n = SET.map(x => x.name);
  const list = n.slice(0, -1).join(", ") + " and " + n[n.length - 1];
  /* 4 Dec 2026, his word (01:10): no number in body copy; "the full Desk Suite" with the six names listed.
     4 Dec 2026, 22:20, his product ruling: the Desk Suite is four core tools, and the copy says so. */
  return JOINING.length ? `the four core tools, ${list}, plus ${JOINING.map(x => x.name).join(" and ")} as it joins` : `the four core tools, ${list}`;
})();
const FREE = JSON.parse(fs.readFileSync(path.join(HERE, "tools.json"), "utf8")).tools.filter(x => x.live === true);
const FREE_LATEST = FREE.length ? FREE[FREE.length - 1].name : "";
const TESTIMONIALS = [];   /* real ones only, with their permission; the block shows once one is here */
/* 1 Dec 2026, his overhaul brief: the one press line, checked that day against the article itself. Kunkafa News,
   "Gold Gives Back Nearly Two-Thirds of Monday's Rally", Kareem Farid, 24 November 2026, embeds his X post with
   these words. No other name from the article goes on the site. */
const KUNKAFA = { outlet: "Kunkafa News", date: "24 November 2026", url: "https://kunkafa.com/news/gold-gives-back-mondays-rebound",
  quote: "People don't panic out of what they own. They get sold out of what they rent." };
/* 2 Dec 2026, his Stage 2 brief (08:33): the trust strip. Each item checked that morning.
   The desk: ten years from 2003, his own public line ("Ten years on a London metals derivatives desk"; lab.html, since 2003).
   Kunkafa: the 24 Nov piece by Kareem Farid embeds posts from Ole S. Hansen, Don Durrett, Oliver Gross and him; his word of
   2 Dec puts the two names on the strip (his 1 Dec ruling kept them off). The Assay: 586 on its TradingView page, read
   2 Dec 2026; the count carries its date and changes only here. */
const ASSAY = { n: 586, date: "2 December 2026", url: "https://www.tradingview.com/script/2MWmSDgx-The-Assay-TheSimplifier7/" };
/* 15 Dec 2026: Open-Source Engineering companion card for The Furnace, ready to swap url to its script page on Friday 18 Dec 2026 at 14:00 CET. */
const FURNACE = { url: "https://www.tradingview.com/script/K4788dnV-The-Furnace-Thermodynamic-Stop-Pool-Liquidity-Engine/", release: "Live on TradingView" };
/* Media slots (media.json): a slot with no src stays off the page. PLATE=1 fills stand-ins for his review only; a plate
   build is never committed (verify_record refuses the stand-in class). */
const MEDIA = JSON.parse(fs.readFileSync(path.join(__dirname, "media.json"), "utf8"));
const PLATE = process.env.PLATE === "1";
const WALK = MEDIA.hero_walkthrough, BA = MEDIA.before_after;
const BAON = !!(BA.before && BA.after && BA.date) || PLATE;
/* 4 Dec 2026, his rulings of 21:41 and 23:13: the market switcher proves "Runs on any TradingView chart." Five captures
   from one session, all four tools on default settings. It stays off the page until every capture is in (image, its
   height, timeframe and time); a capture's image is three webp sizes, -640, -1200 and -2400, cut from his export. */
const MK = (MEDIA.markets && MEDIA.markets.items) || [];
const MKON = MK.length > 1 && MK.every(x => x.img && x.h && x.tf && x.at);
for (const x of MK) if (x.img && !["640", "1200", "2400"].every(w => fs.existsSync(path.join(__dirname, `${x.img}-${w}.webp`)))) throw new Error(`make_home: the ${x.sym} capture is missing one of its three sizes. Nothing written.`);
const MKID = x => x.sym.toLowerCase().replace(/[^a-z0-9]/g, "");
const MKHTML = !MKON ? "" : `<div class="hm-mk" data-mk>
        <h3 class="hm-mk-h" id="mk-h">Runs on any TradingView chart. Zero chart-color tweaking required.</h3>
        <div class="hm-mk-tabs" role="tablist" aria-labelledby="mk-h">${MK.map((x, i) => `<button type="button" role="tab" id="mk-t-${MKID(x)}" aria-controls="mk-p-${MKID(x)}" aria-selected="${i ? "false" : "true"}" tabindex="${i ? "-1" : "0"}">${esc(x.sym)}</button>`).join("")}</div>
        ${MK.map((x, i) => `<figure class="hm-mk-p" role="tabpanel" id="mk-p-${MKID(x)}" aria-labelledby="mk-t-${MKID(x)}"${i ? " hidden" : ""}><img src="${x.img}-1200.webp" data-zoom="${x.img}-2400.webp" srcset="${x.img}-640.webp 640w, ${x.img}-1200.webp 1200w" sizes="(min-width: 900px) 660px, 92vw" width="1200" height="${x.h}" alt="The four Desk Suite tools on Bradley's ${esc(x.name || x.sym)} ${esc(x.tf)} chart on TradingView, captured ${esc(x.at)}" loading="lazy" decoding="async"><figcaption>${esc(x.name || x.sym)}, ${esc(x.tf)}, captured ${esc(x.at)}. All four tools on default settings. Past chart, not a live trade. Chart by TradingView.</figcaption></figure>`).join("\n        ")}
      </div>
      <script>(function(){var r=document.querySelector("[data-mk]");if(!r)return;var t=[].slice.call(r.querySelectorAll("[role=tab]"));function go(b,f){t.forEach(function(x){var on=x===b;x.setAttribute("aria-selected",on?"true":"false");x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute("aria-controls"));if(p)p.hidden=!on});if(f)b.focus()}t.forEach(function(b,i){b.addEventListener("click",function(){go(b)});b.addEventListener("keydown",function(e){var k=e.key,n=k==="ArrowRight"?i+1:k==="ArrowLeft"?i-1:k==="Home"?0:k==="End"?t.length-1:-9;if(n===-9)return;e.preventDefault();go(t[(n+t.length)%t.length],1)})})})();</script>`;
/* The lab band reads bin.json, the lab's own file, with its own labels: In the bin, On the bench, Shipped. */
/* 4 Dec 2026, his ruling of 21:41: the proof strip under Three ways in, from the public graded record (record.json, its
   own tally, never typed) and The Assay's boosts with their date. */
const REC = JSON.parse(fs.readFileSync(path.join(__dirname, "record.json"), "utf8"));
const RT = REC.tally, RN = REC.rows.length;
const RD = REC.rows.map(r => r.named).filter(Boolean).sort(), RG = REC.rows.map(r => r.graded_on_close).filter(Boolean).sort();
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const monthOf = d => MONTHS[+d.slice(5, 7) - 1];
const RSPAN = `${monthOf(RD[0])} to ${monthOf(RG[RG.length - 1])} ${RG[RG.length - 1].slice(0, 4)}`;
if (RT.held + RT.wrong !== RT.resolved || RT.resolved + RT.never_reached + RT.open !== RN) throw new Error("make_home: record.json's tally does not add up to its rows. Nothing written.");
const BINJ = JSON.parse(fs.readFileSync(path.join(__dirname, "bin.json"), "utf8"));
const BINL = Object.fromEntries(BINJ.filters.map(f => [f.key, f.label]));
const BINC = k => BINJ.entries.filter(e => e.filter === k).length;
/* 4 Dec 2026, 22:06: The Fan's Reads line is his rule, not a prediction, in his words.
   4 Dec 2026, 21:59: the One Job lines on the Desk Suite cards. The Fan, The Hinge, The Gate and The Ratchet are his
   words from his one-page Mechanical Playbook. 22:20: The Keel and The Method left the suite. */
/* 4 Dec 2026, 22:35: the lines moved into H.SET_TOOLS (job) so method.html reads the same words. */
const JOBDL = x => x.job ? `<dl class="hm-job"><dt>One job</dt><dd>${esc(x.job[0])}</dd><dt>Reads</dt><dd>${esc(x.job[1])}</dd><dt>Wrong when</dt><dd>${esc(x.job[2])}</dd></dl>` : `<p>${esc(x.q)}</p>`;
const FAQ10 = [
  ["Will I be surprised by a charge on day 8?", "No. Before you start, the trial box shows the date of the first charge. Cancel before that date from the billing link at the foot of every page, or with one message to me on X, and nothing is charged."],
  ["Do I need TradingView?", "Yes, your own TradingView account. All four invite-only scripts unlock automatically on your username within 60 seconds. On TradingView's free plan, which shows two indicators on a chart, start with The Gate and The Ratchet. Essential shows five, so all four core tools run together on one chart with a slot to spare."],
  ["Why a card for a free trial?", "So your tools keep running on day 8 if you stay. Cancel before then and nothing is charged."],
  ["How fast do I get access?", "Automatically within 60 seconds under TradingView Invite-Only Scripts, 24 hours a day."],
  ["How do I cancel?", `Cancel from the billing link at the foot of every page, or with one message to me on X.`],
  ["Does it make the decisions for me?", "No. Nothing on the chart says buy or sell. You read it, you decide."],
  ["Which markets?", "Built and tested on gold. Runs on any TradingView chart."],
  ["What is the difference between the Desk Suite and mentorship?", "The Desk Suite puts the four Pure-Light tools on your own chart for €99 a month (Founding 50 rate, stepping to €149 a month after Seat 50 or 1 February 2027). Mentorship is me teaching you to read the market and build a written desk protocol one to one: 24 private sessions over twelve weeks (€6,000 plus VAT where applicable, full Desk Suite included during mentorship), strictly by application."]
];
/* 21 Nov 2026, his word of 19:57 ("i don't use the record anymore") and 20:18 (showcase the lab): the line under the desk story points
   to the lab. It read: Every level I name is graded in public on the close: <a href="record.html">the record</a>. */
/* 27 Nov 2026, his brief of 02:17 (Website Overhaul, the 3-Tier Institutional Funnel): the front page matches the X banner,
   YOUR CHART. THE DESK'S READ., puts the Remora philosophy under the hero, sets out three ways in (the Empirical Lab, free;
   the Desk Suite, €99 a month; 1:1 Desk Mentorship, by application), and puts Jim's words inside the mentorship section.
   This reopens the 18 Nov ruling that kept mentorship in the foot. Figures held to his public word: the London desk ran
   2003 to 2013 (his X bio of 24 Nov) and he has traded for over two decades (mentorship.html), so the brief's "23 years of
   London metals derivatives plumbing" reads as ten years on the desk and two decades of trading. No em dashes (brand law).
   The page it replaced opened: Read gold, silver and platinum the way a desk does. */
/* The Desk Suite section's lead line. 5 Dec 2026, 00:07, his trader research audit put "Zero repainting. Confirmed on bar
   close." above the intro (the intro read "... Zero clutter. Confirmed on bar close. Zero buy arrows."). 6 Dec 2026, 13:34,
   his ruling: "Zero repainting." comes off, so the site makes no claim that needs a replay check of every higher-timeframe
   line; the line is "Confirmed on bar close." on its own. */
const MAIN = `<main id="main" class="hm hm10 hm11" tabindex="-1">

<section class="hm-hero gl-stage as-field" aria-labelledby="hm-h1">
  <div class="hm-in">
    <div class="hm-copy">
      <h1 class="hm-h1" id="hm-h1">Your chart. <span class="hm-gold">The desk&rsquo;s read.</span></h1>
      <p class="hm-fromx"><img src="mark.jpg" width="28" height="28" alt="" decoding="async">From @TheSimplifier7 on X</p>
      <p class="hm-say">Ten years on a London metals derivatives desk and over two decades in metals, distilled into empirical 30-minute gold research, institutional TradingView tools and 1:1 desk mentorship. No buy arrows. No macro fairy tales.</p>
      <p class="hm-acts">${BTN("hero")}<a class="hs-btn hs-ghost" href="playbook.html" data-tv="home-hero-playbook">Read 1-Page Playbook</a></p>
      <p class="hm-micro"><b class="hm-fig">€0</b> today · 60-second automated activation · <b class="hm-fig">€99</b>/mo Founding 50 rate from day 8 (steps to €149/mo after Seat 50 or 1 Feb 2027). Looking for private 1:1 instruction? <a href="mentorship.html" data-tv="home-lane2-mentorship">1:1 Desk Mentorship (€6,000 + VAT)</a>.</p>
    </div>
    ${WALK.src ? `<figure class="hm-shot hm-walk gl">
      <div class="hm-vid"><video controls preload="none" playsinline poster="${esc(WALK.poster)}" width="1280" height="720"><source src="${esc(WALK.src)}" type="video/mp4">${WALK.captions ? `<track kind="captions" src="${esc(WALK.captions)}" srclang="en" label="English" default>` : ""}</video><button type="button" class="hm-play" hidden data-x="home-walk-play"><span class="hm-play-i" aria-hidden="true"></span>Play${WALK.length ? ", " + esc(WALK.length) : ""}</button></div>
      <script>(function(){var f=document.querySelector(".hm-walk");if(!f)return;var v=f.querySelector("video"),b=f.querySelector(".hm-play");if(!v||!b)return;v.removeAttribute("controls");b.hidden=false;b.addEventListener("click",function(){v.setAttribute("controls","");b.remove();var p=v.play();if(p&&p.catch)p.catch(function(){})})})();</script>
      <figcaption>${esc(WALK.label)}${WALK.length ? ", " + esc(WALK.length) : ""}. Past chart, not a live trade. Chart by TradingView.</figcaption>
    </figure>` : PLATE ? `<figure class="hm-shot hm-walk gl plate-stand"><div class="hm-standin"><span>Stand-in: your 60 to 90 second walkthrough, his face and voice, a live 30-minute gold chart</span></div><figcaption>${esc(WALK.label)}. His own chart and voice.</figcaption></figure>` : `<figure class="hm-shot gl" data-plate data-seal="${SEAL}">
      <img src="${HERO.img}-1200.webp" data-zoom="${HERO.img}-2400.webp" srcset="${HERO.img}-640.webp 640w, ${HERO.img}-1200.webp 1200w" sizes="(min-width: 900px) 520px, 100vw" width="1200" height="${HERO.h}" alt="Bradley's gold chart on TradingView, ${esc(HERO.cap.replace(/^Gold, /, ""))}" decoding="async" fetchpriority="high">
      <figcaption>${esc(HERO.cap.replace(/^Gold, [^,]*, /, ""))}. Past chart, not a live trade. Chart by TradingView.</figcaption>
    </figure>`}
    <div class="hm-strip" role="region" aria-label="Who and how"><ul>
    <li>London metals derivatives desk<span class="hm-asof">2003 to 2013</span></li><li><a href="${KUNKAFA.url}" rel="noopener" data-x="home-strip-kunkafa">Quoted in ${KUNKAFA.outlet} alongside Ole S. Hansen and Don Durrett</a><span class="hm-asof">${KUNKAFA.date}</span></li><li><a href="${H.aff(ASSAY.url)}" ${H.OUT} data-tv="home-strip-assay">${ASSAY.n} TradingView boosts on The Assay</a><span class="hm-asof">${ASSAY.date}</span></li><li>Automated 60-second activation<span class="hm-asof hm-asof-t">under TradingView Invite-Only Scripts</span></li>
    </ul></div>
  </div>
</section>


<section class="hm-sec hm-wide gl-stage" id="pricing" aria-labelledby="pricing-h">
  <div class="hm-in"><div>
    <div class="hm-side" data-plate-copy><h2 id="pricing-h">Three ways in</h2></div>
    <div class="hm-main">
      <div class="hm-tiers" data-plate data-seal="${SEAL}">
        <article class="hm-tier gl">
          <h3>Open-Source Tools</h3>
          <p class="hm-tp"><b>Free</b></p>
          <p class="hm-tw">${NUMW[FREE.length] ? NUMW[FREE.length].replace(/^./, c => c.toUpperCase()) : FREE.length} open-source TradingView scripts${FREE_LATEST ? `, ${esc(FREE_LATEST)} the latest` : ""}, The Caliper position-sizing engine on this site, and the Sunday Desk Note by email.</p>
          <p class="hm-tf">For traders who want to verify our bar-close engineering on their own TradingView chart before they spend a euro.</p>
          <p class="hm-tc"><a class="hs-btn hs-ghost" href="tools.html" data-tv="home-tier-tools">Explore free tools</a></p>
          <p class="hm-micro">No card, no sign-up. <a href="caliper.html" data-x="home-tier-caliper">The Caliper</a> · <a href="https://thesimplifier.substack.com" target="_blank" rel="noopener" data-tv="home-tier-substack">Sunday Substack Article</a></p>
        </article>
        <article class="hm-tier hm-tier-main gl">
          <h3>The Desk Suite</h3>
          <p class="hm-tp"><b>€99</b> a month, VAT included</p>${H.FOUNDING.open ? `
          <p class="hm-found">${H.foundingHtml()}</p>` : ""}
          <p class="hm-tw">On your own TradingView chart in 60 seconds: ${SUITE}. Fits inside TradingView Essential (4 of 5 indicator slots).</p>
          <p class="hm-tf">For active self-directed traders who want pure-light bar-close structure on their charts.</p>
          <p class="hm-solo">Standalone. No mentorship required.</p>
          <p class="hm-day1">Day 1: <a href="playbook.html" data-tv="home-tier-playbook">the ungated 1-page Mechanical Playbook</a>.</p>
          <p class="hm-tc">${BTN("tier")}</p>
          <p class="hm-micro">7 days free (€0 today). Cancel before day 8 and pay nothing. 14-day withdrawal right.</p>${H.ANNUAL.live && H.ANNUAL.url ? `
          <p class="hm-annual"><b>${esc(H.ANNUAL.price)}</b> ${esc(H.ANNUAL.per)}. ${esc(H.ANNUAL.note)} <a href="${H.ANNUAL.url}" data-tv="home-tier-annual">Pay yearly</a></p>` : ""}
        </article>
        <article class="hm-tier gl">
          <h3>1:1 Desk Mentorship</h3>
          <p class="hm-tp"><b>€6,000</b> plus VAT where applicable</p>
          <p class="hm-math">24 private sessions over twelve weeks, €250 a session, plus VAT</p>
          <p class="hm-tw">Private, one to one, with me: written desk protocol, volatility risk sizing, and bar-close Remora execution. Full Desk Suite included during mentorship. Strictly capped at 4 seats per year.</p>
          <p class="hm-tf">Ten-minute application, personal reply within 2 working days, short fit call, and written terms before payment.</p>
          <p class="hm-tc"><a class="hs-btn hs-ghost" href="mentorship.html" data-tv="home-tier-mentorship">Apply for 1:1 mentorship</a></p>
          <p class="hm-micro">Questions first? <a href="mailto:hello@thesimplifier7.com" data-x="home-tier-mail">hello@thesimplifier7.com</a></p>
        </article>
      </div>
    </div>
  </div></div>
</section>

<section class="hm-strip hm-proof" aria-label="The record">
  <div class="hm-in"><ul>
    <li><a href="record.html" data-x="home-proof-record">${RN} levels named before the move</a><span class="hm-asof">${RSPAN}</span></li><li>${RT.held} held, ${RT.wrong} wrong on the weekly close<span class="hm-asof hm-asof-t">${RT.never_reached} never reached, counted for neither side</span></li><li><a href="misses.html" data-x="home-proof-misses">Every miss kept public</a><span class="hm-asof hm-asof-t">${RT.wrong} on the misses page, as written</span></li><li><a href="${H.aff(ASSAY.url)}" ${H.OUT} data-tv="home-proof-assay">${ASSAY.n} TradingView boosts on The Assay</a><span class="hm-asof">${ASSAY.date}</span></li>
  </ul></div>
</section>
<section class="hm-cal" aria-label="The Caliper">
  <div class="hm-in"><div class="hm-cal-row gl">
    <p><b>Free on this site: The Caliper.</b> Position size for gold, silver and platinum from your account, your risk and your stop, with the rounding shown.</p>
    <a class="hs-btn hs-ghost" href="caliper.html" data-x="home-caliper">Open The Caliper</a>
  </div></div>
</section>
${BAON ? `
<section class="hm-sec" id="moment" aria-labelledby="moment-h">
  <div class="hm-in"><div>
    <div class="hm-side"><h2 id="moment-h">Same chart. Same thirty minutes.</h2><p>Drag the line. On the left, gold as anyone sees it. On the right, the same window with the Desk Suite on it.</p></div>
    <div class="hm-main">
      <div class="hm-cmp${PLATE && !BA.before ? " plate-stand" : ""}" data-cmp>
        <img class="hm-cmp-on" src="${PLATE && !BA.after ? "PLATE_AFTER" : esc(BA.after)}" alt="Gold, 30 minute, with the Desk Suite on the chart${BA.date ? ", " + esc(BA.date) : ""}" width="1280" height="700" loading="lazy" decoding="async">
        <div class="hm-cmp-off"><img src="${PLATE && !BA.before ? "PLATE_BEFORE" : esc(BA.before)}" alt="The same gold 30 minute window with no tools on it" width="1280" height="700" loading="lazy" decoding="async"></div>
        <span class="hm-cmp-bar" aria-hidden="true"></span>
        <span class="hm-cmp-l hm-cmp-ll">Your chart</span><span class="hm-cmp-l hm-cmp-lr">The desk&rsquo;s read</span>
        <input type="range" min="0" max="100" value="50" aria-label="Compare the chart without and with the Desk Suite">
      </div>
      <p class="hm-cmp-cap">Gold, 30 minute${BA.date ? ", " + esc(BA.date) : ""}. Past chart, not a live trade. Charts by TradingView.</p>
    </div>
  </div></div>
</section>` : ""}

<section class="hm-sec gl-stage as-field" id="remora" aria-labelledby="remora-h">
  <div class="hm-in"><div>
    <div class="hm-side" data-plate-copy><h2 id="remora-h">The Remora philosophy</h2></div>
    <div class="hm-main hm-remora-wrap"><div class="hm-pane hm-remora gl" data-plate data-seal="${SEAL}">
      <p class="hm-shark">Sharks move the market. <span class="hm-gold">Remoras get paid.</span></p>
      <p>Desks don&rsquo;t trade stories. They move size on collateral, margin and liquidity, and that size leaves its mark in structure and trend.</p>
      <p>You don&rsquo;t need to be the shark. Read the structure and the trend, wait for the sharks to show their hand, and swim alongside them.</p>
      <blockquote class="hm-pull"><p>&ldquo;${esc(KUNKAFA.quote)}&rdquo;</p><footer>Quoted in <a href="${KUNKAFA.url}" rel="noopener" data-x="home-remora-kunkafa">${KUNKAFA.outlet}</a>, ${KUNKAFA.date}</footer></blockquote>
    </div>
    <figure class="hm-portrait"><img src="terrace_2026-12-02-620.webp" srcset="terrace_2026-12-02-400.webp 400w, terrace_2026-12-02-620.webp 620w" sizes="(min-width: 900px) 300px, 100vw" width="620" height="775" loading="lazy" decoding="async" alt="Bradley van Eden at a table on his terrace in Andalusia in the evening sun, laptop and coffee in front of him, the sea behind."></figure>
    </div>
  </div></div>
</section>


<section class="hm-sec gl-stage" id="set" aria-labelledby="set-h">
  <div class="hm-in"><div>
    <div class="hm-side" data-plate-copy><h2 id="set-h">The Desk Suite</h2></div>
    <div class="hm-main">
      <p class="hm-claim">Confirmed on bar close. Zero words on your chart.</p>
      <p class="hm-intro">The Desk Suite: four orthogonal pure-light TradingView instruments built to read together on one chart with zero tables, zero text labels, and zero buy or sell arrows. Built and tested on gold. Runs on default settings across any TradingView chart. Each instrument answers one structural question and shows where a thesis is wrong before you commit risk.</p>
      <div class="hm-row" data-plate data-seal="${SEAL}">
        ${SET.map(x => `<article class="hm-card gl">
          <figure><img src="${x.img}-640.webp" data-zoom="${x.img}-2400.webp" srcset="${x.img}-640.webp 640w, ${x.img}-1200.webp 1200w" sizes="(min-width: 900px) 220px, 78vw" width="1200" height="${x.h}" alt="${esc(x.alt || (x.name + " on Bradley's gold chart on TradingView"))}" loading="lazy" decoding="async"></figure>
          <h3>${esc(x.name)}</h3>
          ${JOBDL(x)}
        </article>`).join("\n        ")}
        ${JOINING.map(x => `<article class="hm-card gl hm-joining" id="${x.id}">
          <figure><img src="${x.img}-640.webp" data-zoom="${x.img}-2400.webp" srcset="${x.img}-640.webp 640w, ${x.img}-1200.webp 1200w" sizes="(min-width: 900px) 220px, 78vw" width="1200" height="${x.h}" alt="${esc(x.alt)}" loading="lazy" decoding="async"></figure>
          <p class="hm-join">Joining the suite</p>
          <h3>${esc(x.name)}</h3>
          <p>${esc(x.q)}</p>
        </article>`).join("\n        ")}
      </div>
      <p class="hm-fine">${JOINING.length ? "Gold, 15 and 18 November 2026; " + JOINING.map(x => x.name + ", " + x.when).join("; ") : [...new Set(SET.map(x => x.cap))].join("; ")}. Past charts, not live trades. Charts by TradingView.</p>
      ${MKHTML}
      <p class="hm-pb"><a href="playbook.html" data-x="home-playbook">Read the 1-page Mechanical Playbook</a></p>
      <p class="hm-acts">${BTN("set")}</p>
    </div>
  </div></div>
</section>

<section class="hm-sec gl-stage" id="furnace" aria-labelledby="furnace-h">
  <div class="hm-in"><div>
    <div class="hm-side" data-plate-copy><h2 id="furnace-h">Open-Source Engineering: The Furnace</h2><p>Public Pine Script v6 liquidity and stop-pool architecture, built to stack cleanly beneath the 4-tool Desk Suite.</p></div>
    <div class="hm-main">
      <div class="hm-pane hm-furnace gl" data-plate data-seal="${SEAL}">
        <p class="hm-furnace-k">Open-Source Pine v6 · ${esc(FURNACE.release)}</p>
        <p>The Furnace maps asymmetric resting stop pockets, multi-touch liquidity walls, bar-close wick-reclaim flares, and post-sweep fuel plumes directly from native OHLCV data. Zero tables, zero text labels, and full compatibility with TradingView Free and Essential.</p>
        <p class="hm-furnace-sub">Stacking it with the Desk Suite? Enable &ldquo;Copper-Ember Thermal Palette&rdquo; in The Furnace settings so warm thermal tiers shift from bullion gold to furnace copper and stack directly underneath The Fan with zero gold collision.</p>
        <p class="hm-acts"><a class="hs-btn hs-ghost" href="${H.aff(FURNACE.url)}" ${H.OUT} data-tv="home-furnace-tv">Open The Furnace on TradingView</a><a href="tools.html" data-x="home-furnace-tools">Explore all 10 free tools</a></p>
      </div>
    </div>
  </div></div>
</section>

<section class="hm-sec" id="how" aria-labelledby="how-h">
  <div class="hm-in"><div>
    <div class="hm-side"><h2 id="how-h">How the trial works</h2></div>
    <div class="hm-main">
      <ol class="hm-steps">
        <li>Start the 7-day trial with your TradingView username (€0 charged today).</li>
        <li>All four invite-only scripts unlock automatically on your chart within 60 seconds.</li>
        <li>Keep the €99/mo Founding 50 rate, or cancel in two clicks before day 8 and pay nothing.</li>
      </ol>
      <p class="hm-acts">${BTN("how")}</p>
    </div>
  </div></div>
</section>

<section class="hm-sec" id="desk" aria-labelledby="desk-h">
  <div class="hm-in"><div>
    <div class="hm-side"><h2 id="desk-h">From the desk</h2></div>
    <div class="hm-main">
      <div class="hm-story">
        <p>May 2011, silver. Five CME margin hikes hit in eight trading days. Nothing changed about the macro story that week, only the cost of holding leverage. The room sounded like a slaughterhouse with the doors welded shut.</p>
        <p>The traders who survived were not the ones with the loudest thesis. They knew their invalidation before they entered, sized for expanded volatility, and took the exit without praying.</p>
        <p>Today I trade my own book from Andalusia with that exact discipline. The Desk Suite puts those same habits directly onto your chart.</p>
      </div>
      <p class="hm-links"><a href="${H.LESSONS}" rel="noopener" data-x="home-desk-lesson">Today's lesson is on X</a></p>
      <p class="hm-fine">Inspect the four pure-light instruments on <a href="method.html">the Desk Suite page</a> or test our <a href="tools.html">free open-source tools</a>.</p>
    </div>
  </div></div>
</section>

${H.signup("home-mid", { last: false })}

${TESTIMONIALS.length ? `
<section class="hm-sec" id="voices" aria-labelledby="voices-h">
  <div class="hm-in"><div>
    <div class="hm-side"><h2 id="voices-h">From traders using it</h2></div>
    <div class="hm-main">${TESTIMONIALS.map(([q, who]) => `<blockquote><p>${esc(q)}</p><footer>${esc(who)}</footer></blockquote>`).join("")}<p class="hm-fine">Their experience, not a promise of your result.</p></div>
  </div></div>
</section>` : ""}

<section class="hm-sec" id="faq" aria-labelledby="faq-h">
  <div class="hm-in"><div>
    <div class="hm-side"><h2 id="faq-h">Questions</h2></div>
    <div class="hm-main">
      <div class="hm-faq">
        ${FAQ10.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n        ")}
      </div>
      <p class="hm-fine">Questions come to me, not a help desk. <a href="mailto:hello@thesimplifier7.com">hello@thesimplifier7.com</a></p>
    </div>
  </div></div>
</section>

<section class="hm-sec hm-final gl-stage as-field" id="start" aria-labelledby="final-h">
  <div class="hm-in"><div>
    <div class="hm-side" data-plate-copy><h2 id="final-h">Your chart, the desk's read.</h2></div>
    <div class="hm-main"><div class="hm-pane gl" data-plate data-seal="${SEAL}">
      <p class="hm-big">Built and tested on gold. Runs on any TradingView chart. The Desk Suite, 7 days free, then €99 a month.</p>
      <p class="hm-acts">${BTN("final")}</p>
      <p class="hm-micro">${MICRO}</p>
    </div></div>
  </div></div>
</section>

<script src="plate.js?v=${H.vOf("plate.js")}" defer></script>${BAON ? `
<script>(function(){var c=document.querySelector("[data-cmp]");if(!c)return;var r=c.querySelector("input");function set(){c.style.setProperty("--x",r.value+"%")}r.addEventListener("input",set);set();})();</script>` : ""}
<script>(function(){try{var m=/[?&]ref=(x-bio|x-pin|x-post|x-reply|x-0800)(?:&|$)/.exec(location.search);if(m)document.documentElement.classList.add("from-x")}catch(e){}})();</script>
</main>`;

/* Any #anchor that is not on this page goes to the record, where the old front page's anchors now live. The page's
   own ids are read from the page itself, so a new section never bounces there. */
const IDS = Array.from(new Set(["main"].concat((MAIN.match(/\sid="([^"]+)"/g) || []).map(x => x.slice(5, -1)))));
const KEEP = "{" + IDS.map(id => JSON.stringify("#" + id) + ":1").join(",") + "}";

const html = H.leanHead({ title: TITLE, description: DESC, canonical: "https://thesimplifier7.com/", image: CARD,
  alt: "The Simplifier: Your chart. The desk\u2019s read. The Desk Suite of structural TradingView tools, built and tested on gold, open-source tools and 1:1 desk mentorship.", css: CSS + CSS10,
  pre: '<script>(function(){var h=location.hash;var keep=' + KEEP + ';if(h==="#mentorship"){location.replace("mentorship.html"+location.search);return}if(h&&!keep[h])location.replace("record.html"+location.search+h);})();</script>' }) + `
${H.band(null, "home")}
${MAIN}
${H.tail("home")}
</body>
</html>
`;

if (/—|<!--|!\s|–/.test(html.replace(/<!DOCTYPE html>/, ""))) { console.error("homepage has an em dash, an en dash, an exclamation or an HTML comment"); process.exit(1); }
/* 27 Nov 2026, 10:18, his word: the email he sends on Saturdays keeps its name, The Monday Level, and goes out ahead of
   Monday's open; no other Monday on the front page (the old Monday lines graded on Friday stay retired). It read:
   if (/monday/i.test(html)) ... the front page still says Monday */
/* 10:31: the email is now The Sunday Desk Note; only Monday's open remains. */
/* 1 Dec 2026: and the Kunkafa article's own address, which carries the word in its slug; it is a link, not a line. */
if (/monday/i.test(html.replace(/Monday's open/g, "").split(KUNKAFA.url).join(""))) { console.error("the front page still says Monday"); process.exit(1); }
fs.writeFileSync(path.join(HERE, "index.html"), html);
console.log("index.html written: the daily series since " + DAILY.start + ", " + M.days.length + " trading day(s) on file; the weekly series " + t.held + " held, " + t.wrong + " wrong.");

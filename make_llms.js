#!/usr/bin/env node
/* =========================================================================
   make_llms.js  ·  20 December 2026, HALLMARK

   Writes llms.txt in the site root for AI search crawlers and language models,
   indexing strictly live public pages and the 10 shipped open-source Pine v6
   scripts from tools.json (zero unshipped codenames, zero Brand Law issues).

     node make_llms.js

   BRAND LAW. No em dashes, en dashes, hashtags, exclamation marks, emoji,
   forecasting, unshipped codenames, or former employer names.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");

const HERE = __dirname;
const TOOLS_DATA = JSON.parse(fs.readFileSync(path.join(HERE, "tools.json"), "utf8"));
const LIVE_TOOLS = (TOOLS_DATA.tools || []).filter(t => t.live === true);

const clean = s => String(s || "")
  .replace(/\u2014/g, ": ")
  .replace(/\u2013/g, " to ")
  .replace(/!/g, ".")
  .replace(/\s+/g, " ")
  .trim();

const lines = [
  "# The Simplifier (thesimplifier7.com)",
  "",
  "> Ten years on a London metals derivatives desk (2003 to 2013) and over two decades in metals. Bar-close liquidity and structural execution tools for 6m and 10m Gold, Silver and Platinum on TradingView, plus 1:1 desk mentorship by Bradley van Eden (@TheSimplifier7).",
  "",
  "## Core Public Pages",
  "",
  "- [Home](https://thesimplifier7.com/): Ten open-source TradingView scripts (The Furnace the latest) mapping resting stop pools, paired with four invite-only Desk Suite tools (The Sovereign, The Hinge, The Gate, The Ratchet) for directional permission and trailing bar-close invalidation, plus 1:1 desk mentorship.",
  "- [1-Page Mechanical Playbook](https://thesimplifier7.com/playbook.html): Ungated operational rules explaining how The Sovereign, The Hinge, The Gate, and The Ratchet work together on confirmed bar closes.",
  "- [Start 7-Day Free Trial](https://thesimplifier7.com/start.html): Activate the 4-tool Pure-Light Desk Suite on TradingView with automated ~45s invite-only access (EUR 0 for 7 days, locks EUR 99/mo Founding rate at EUR 3.30/day for the first 15 desks before the EUR 149/mo step).",
  "- [From TradingView Bridge](https://thesimplifier7.com/tv.html): How the 10 free open-source TradingView scripts connect to the 4-tool Desk Suite, Mechanical Playbook, and 1:1 mentorship.",
  "- [1:1 Desk Mentorship](https://thesimplifier7.com/mentorship.html): Twelve weeks of private desk instruction (24 private 60-minute sessions, EUR 6,000 plus VAT where applicable, strictly capped at 4 seats per year by application).",
  "- [Free Open-Source Tools](https://thesimplifier7.com/tools.html): Full index of live open-source Pine Script v6 indicators on TradingView.",
  "- [Desk Suite Specifications](https://thesimplifier7.com/method.html): Instrument architecture for The Sovereign, The Gate, The Ratchet, and The Hinge (fits TradingView Essential).",
  "- [The Caliper](https://thesimplifier7.com/caliper.html): Free CME futures, CFD, and spot metals position-sizing calculator.",
  "- [The Graded Record](https://thesimplifier7.com/record.html): Static historical archive of publicly graded weekly gold, silver, and platinum levels with every wrong call kept online.",
  "",
  "## The 4-Tool Pure-Light Desk Suite (Invite-Only on TradingView)",
  ""
];

for (const tool of H.SET_TOOLS) {
  lines.push(`- **${clean(tool.name)}**: ${clean(tool.job[0])}`);
}

lines.push(
  "",
  `## Live Open-Source Pine Script v6 Tools on TradingView (${LIVE_TOOLS.length} Shipped Scripts)`,
  ""
);

for (const tool of LIVE_TOOLS) {
  const title = clean(tool.title || tool.name);
  const desc = clean(tool.text || "");
  lines.push(`- [${title}](${tool.url}): ${desc}`);
}

lines.push(
  "",
  "## Standards & Disclaimers",
  "",
  "- Philosophy: Remora execution discipline. Wait for institutional flow to commit first and act only on confirmed bar closes. Zero price forecasts, zero buy or sell alert signals, zero charts cluttered with tables or text labels.",
  "- Disclosure: Education and charting tools only. Not investment advice. Trading involves risk and you can lose money. Past charts do not predict future prices.",
  "- Contact: hello@thesimplifier7.com | X: https://x.com/TheSimplifier7 | Substack: https://thesimplifier.substack.com",
  ""
);

const out = lines.join("\n");
const badChecks = [
  ["em dash", /\u2014/],
  ["en dash", /\u2013/],
  ["exclamation mark", /!/],
  ["HTML comment", /<!--/],
  ["unshipped codename", /\b(?:Volume\s+Assay|Project\s+0\d|The\s+Sieve|The\s+Anvil|The\s+Bellows|The\s+Sounding)\b/i]
];
for (const [label, re] of badChecks) {
  if (re.test(out)) {
    throw new Error(`make_llms.js refused to write llms.txt: found ${label}`);
  }
}

fs.writeFileSync(path.join(HERE, "llms.txt"), out, "utf8");
console.log(`llms.txt written (${LIVE_TOOLS.length} live open-source scripts indexed, ${out.length} bytes).`);

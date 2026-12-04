#!/usr/bin/env node
/* =========================================================================
   make_css.js  ·  5 December 2026, HALLMARK

   One stylesheet request per page instead of five or six (his word of
   4 December, 22:06: combine the render-blocking stylesheets). For every
   page, a run of local stylesheet links next to each other in the head is
   merged, in the same order, into one file named after its content
   (site-<hash>.css), lightly minified: comments out, runs of whitespace
   folded. The link keeps the list of sources in data-css, so the next run
   rebuilds the bundle from the sources and a change to brand.css or any
   other source reaches every page. Bundles no page uses are removed.

   Left alone: index.html and levels.html (one stylesheet each, and
   verify_daily.js redraws them byte for byte), the record and its week
   pages (the record keeper's), and the card templates. Run it after
   make_chrome.js and the page builders, before make_sitemap.js.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const HERE = __dirname;
const SKIP = f => f === "index.html" || f === "levels.html" || f === "record.html" || /^week-/.test(f) || /card/.test(f);
const LINK = /<link rel="stylesheet" href="([A-Za-z0-9._-]+\.css)(?:\?v=[0-9a-f]{10})?"(?: data-css="([^"]+)")?>/;
const GAP = /^(?:\s|<script[^>]*\b(?:async|defer)\b[^>]*>\s*<\/script>|<link rel="(?:preload|icon|apple-touch-icon)"[^>]*>)*$/;
/* Quoted strings (content, data URIs, font names) pass through untouched; only the CSS around them is folded. */
const mini = css => css.replace(/\/\*[\s\S]*?\*\//g, "").split(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/)
  .map((part, i) => i % 2 ? part : part.replace(/\s+/g, " ").replace(/\s*([{};,])\s*/g, "$1").replace(/;}/g, "}"))
  .join("").trim();
const used = new Set();
let pagesDone = 0;
for (const f of fs.readdirSync(HERE).filter(x => x.endsWith(".html") && !SKIP(x))) {
  const file = path.join(HERE, f);
  const html = fs.readFileSync(file, "utf8");
  const end = html.indexOf("</head>");
  if (end < 0) continue;
  const head = html.slice(0, end);
  /* the head's local stylesheet links, with their positions */
  const links = [];
  const re = new RegExp(LINK.source, "g");
  let m;
  while ((m = re.exec(head))) links.push({ at: m.index, len: m[0].length, src: m[2] ? m[2].split(" ") : [m[1]], bundle: !!m[2] });
  if (!links.length) continue;
  /* runs: links with only whitespace, async or deferred scripts, or preload and icon links between them */
  const runs = [];
  for (const l of links) {
    const last = runs.length && runs[runs.length - 1][runs[runs.length - 1].length - 1];
    if (last && GAP.test(head.slice(last.at + last.len, l.at))) runs[runs.length - 1].push(l); else runs.push([l]);
  }
  let out = head, shift = 0, changed = false;
  for (const run of runs) {
    const src = run.flatMap(l => l.src);
    if (src.length < 2) continue;
    for (const s of src) if (!fs.existsSync(path.join(HERE, s))) throw new Error(f + ": " + s + " is not in the repo. Nothing written.");
    const body = src.map(s => "/* " + s + " */\n" + mini(fs.readFileSync(path.join(HERE, s), "utf8"))).join("\n") + "\n";
    const name = "site-" + crypto.createHash("sha1").update(body).digest("hex").slice(0, 10) + ".css";
    const p = path.join(HERE, name);
    if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== body) fs.writeFileSync(p, body);
    used.add(name);
    const tag = `<link rel="stylesheet" href="${name}" data-css="${src.join(" ")}">`;
    const a = run[0].at + shift, z = run[run.length - 1].at + run[run.length - 1].len + shift;
    /* the first link becomes the bundle; the others go, the gaps between them stay */
    let seg = out.slice(a, z), first = true;
    seg = seg.replace(new RegExp(LINK.source, "g"), () => { if (first) { first = false; return tag; } return ""; });
    out = out.slice(0, a) + seg + out.slice(z);
    shift += seg.length - (z - a);
    changed = true;
  }
  if (changed) {
    const next = out + html.slice(end);
    if (next !== html) { fs.writeFileSync(file, next); pagesDone++; }
  }
}
/* a page already merged keeps its bundle in use */
for (const f of fs.readdirSync(HERE).filter(x => x.endsWith(".html"))) {
  const h = fs.readFileSync(path.join(HERE, f), "utf8");
  for (const mm of h.matchAll(/href="(site-[0-9a-f]{10}\.css)"/g)) used.add(mm[1]);
}
let gone = 0;
for (const f of fs.readdirSync(HERE).filter(x => /^site-[0-9a-f]{10}\.css$/.test(x))) if (!used.has(f)) { fs.unlinkSync(path.join(HERE, f)); gone++; }
console.log(`make_css: ${pagesDone} pages written, ${used.size} bundles in use, ${gone} old bundles removed.`);

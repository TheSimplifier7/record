#!/usr/bin/env node
/* =========================================================================
   make_playbook.js  ·  4 December 2026, HALLMARK

   Writes his one-page Mechanical Playbook (playbook_parts.js) into the
   welcome page, as Day 1, and into playbook.html, the public page the home
   page's Desk Suite section links to. Both carry the same text and the same
   one-page print sheet. Run it before make_chrome.js.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const { BODY, CSS } = require("./playbook_parts.js");
const HERE = __dirname;
const STYLE = `<style id="pb-css">${CSS}.pb-ponly{display:none}@media print{.pb-ponly{display:block!important}}</style>`;
function put(file, heading, printOnly) {
  const p = path.join(HERE, file);
  const html = fs.readFileSync(p, "utf8");
  const re = /<section class="wl-read wl-book" id="playbook"[^>]*>[\s\S]*?<\/section>/;
  if (!re.test(html)) throw new Error(file + ": the playbook section is missing. Nothing written.");
  const sec = `<section class="wl-read wl-book" id="playbook" aria-labelledby="${heading && !printOnly ? "pb-h" : "pb-title"}">\n${heading ? `    <h2 id="pb-h"${printOnly ? ' class="pb-ponly"' : ""}>${heading}</h2>\n` : ""}${BODY.replace(/^\n/, "")}</section>`;
  let next = html.replace(re, () => sec);
  next = /<style id="pb-css">[\s\S]*?<\/style>/.test(next) ? next.replace(/<style id="pb-css">[\s\S]*?<\/style>/, () => STYLE) : next.replace("</head>", STYLE + "\n</head>");
  if (next !== html) fs.writeFileSync(p, next);
  return next !== html;
}
const a = put("welcome.html", "Day 1: the one-page Mechanical Playbook");
/* On playbook.html the page title is the h1; the sheet carries its own title only when printed. */
const b = put("playbook.html", "The one-page Mechanical Playbook", true);
console.log("playbook: welcome " + (a ? "written" : "unchanged") + ", playbook.html " + (b ? "written" : "unchanged"));

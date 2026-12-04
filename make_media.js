#!/usr/bin/env node
/* =========================================================================
   make_media.js  ·  2 December 2026, HALLMARK

   Fills the welcome page's quick-start video slot from media.json and checks
   every media slot the site has (the home page's walkthrough and before/after
   pair are read by make_home.js). A slot with no src stays empty: nothing is
   shown in its place. PLATE=1 draws a stand-in for his review only; a plate
   build is never committed.

   His rules: video is his own face and voice; charts are his TradingView
   exports on the 30 minute floor, with TradingView's attribution visible.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const HERE = __dirname;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const M = JSON.parse(fs.readFileSync(path.join(HERE, "media.json"), "utf8"));
const PLATE = process.env.PLATE === "1";

const okRef = (v, what) => {
  if (!v) return;
  if (/^https:\/\/[^\s"<>]+$/.test(v)) return;
  if (/^[A-Za-z0-9._-]+$/.test(v) && fs.existsSync(path.join(HERE, v))) return;
  throw new Error("media.json: " + what + " is neither an https address nor a file in the repo (" + v + "). Nothing written.");
};
for (const [k, slot] of Object.entries(M)) {
  if (k === "about") continue;
  for (const f of ["src", "poster", "captions", "before", "after"]) okRef(slot[f], k + "." + f);
}
const BA = M.before_after;
if ((BA.before || BA.after) && !(BA.before && BA.after && BA.date)) throw new Error("media.json: the before/after pair needs both images and their date. Nothing written.");
if (BA.timeframe && !/^(30m|[1-9]\d*h|[1-9]\d*[DWM]|[3-9]\d+m|[1-9]\d{2,}m)$/.test(BA.timeframe)) throw new Error("media.json: the before/after timeframe is under the 30 minute floor. Nothing written.");

const W = M.welcome_quickstart;
const block = W.src ? `<section class="wl-read wl-video" aria-labelledby="wl-video-h">
    <h2 id="wl-video-h">${esc(W.label)}</h2>
    <video controls preload="none" playsinline${W.poster ? ` poster="${esc(W.poster)}"` : ""} width="1280" height="720"><source src="${esc(W.src)}" type="video/mp4">${W.captions ? `<track kind="captions" src="${esc(W.captions)}" srclang="en" label="English" default>` : ""}</video>
    <p class="wl-video-cap">${W.length ? esc(W.length) + ". " : ""}Recorded on my own chart.</p>
  </section>`
  : PLATE ? `<section class="wl-read wl-video plate-stand" aria-label="Stand-in"><h2>${esc(W.label)}</h2><div class="wl-standin">Stand-in: your 3-minute quick-start video</div></section>` : "";
/* 4 Dec 2026, his ruling of 21:41: the full walkthrough lives on YouTube, unlisted, for the welcome page. Nothing loads
   from YouTube until the reader presses play; then it plays from youtube-nocookie.com (privacy.html says so). */
const Y = M.welcome_walkthrough || {};
if (Y.youtube && !/^[A-Za-z0-9_-]{11}$/.test(Y.youtube)) throw new Error("media.json: welcome_walkthrough.youtube is not a YouTube video id. Nothing written.");
/* 4 Dec 2026, 23:13: an optional poster, a still from his own video kept in the repo, so the box shows him and the
   chart before play and still loads nothing from YouTube. Empty: the plain navy box. */
okRef(Y.poster, "welcome_walkthrough.poster");
const yblock = Y.youtube ? `<section class="wl-read wl-video" aria-labelledby="wl-yt-h">
    <h2 id="wl-yt-h">${esc(Y.label)}</h2>
    <button type="button" class="wl-yt${Y.poster ? " wl-yt-poster" : ""}" data-yt="${esc(Y.youtube)}"${Y.poster ? ` style="background-image:url('${esc(Y.poster)}')"` : ""} aria-label="Play ${esc(Y.label)}${Y.length ? ", " + esc(Y.length) : ""}"><span class="wl-yt-play" aria-hidden="true"></span><span class="wl-yt-t">Play${Y.length ? ", " + esc(Y.length) : ""}</span></button>
    <p class="wl-video-cap">On YouTube. Nothing loads from YouTube until you press play.</p>
    <script>(function(){var b=document.querySelector(".wl-yt");if(!b)return;b.addEventListener("click",function(){var f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+b.getAttribute("data-yt")+"?autoplay=1&rel=0";f.title=${JSON.stringify(esc(Y.label))};f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.className="wl-yt-f";b.replaceWith(f)});})();</script>
  </section>` : "";
const YSTYLE = `.wl-yt,.wl-yt-f{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;aspect-ratio:16/9;margin-top:12px;border:1px solid var(--c-rule,rgba(255,255,255,.08));border-radius:10px;background:#0F2039;color:#F3EDE2;font:500 17px/1 Barlow,system-ui,sans-serif;cursor:pointer}.wl-yt-play{width:0;height:0;border-style:solid;border-width:11px 0 11px 18px;border-color:transparent transparent transparent #F3EDE2}.wl-yt-f{display:block;border:0}.wl-yt-poster{background-size:cover;background-position:center}.wl-yt-poster .wl-yt-t,.wl-yt-poster .wl-yt-play{filter:drop-shadow(0 1px 6px rgba(0,0,0,.7))}`;
const STYLE = `<style id="wl-video-css">.wl-video{border-top:0!important;padding-top:4px}.wl-video video{display:block;width:100%;height:auto;margin-top:12px;border-radius:10px;border:1px solid var(--c-rule);background:#0B1A2F}.wl-video-cap{margin:8px 0 0;font-size:14px;color:var(--c-mut)}.wl-standin{display:flex;align-items:center;justify-content:center;aspect-ratio:16/9;margin-top:12px;border:2px dashed #F0604A;border-radius:10px;color:#F3A397;font-size:15px}</style>`;

const file = path.join(HERE, "welcome.html");
let html = fs.readFileSync(file, "utf8");
const re = /<div data-slot="welcome-quickstart">[\s\S]*?<\/div>(?=\s*<h2>Set up your trial<\/h2>)/;
if (!re.test(html)) throw new Error("welcome.html: the quick-start slot is missing. Nothing written.");
const both = yblock + block;
const next = html.replace(re, `<div data-slot="welcome-quickstart">${both}</div>`)
  .replace(/<style id="wl-video-css">[\s\S]*?<\/style>/, "")
  .replace("</head>", (both ? STYLE.replace("</style>", (yblock ? YSTYLE : "") + "</style>") : "") + "</head>");
if (next !== html) fs.writeFileSync(file, next);
console.log("media: walkthrough " + (M.hero_walkthrough.src ? "on" : "empty") + ", quick-start " + (W.src ? "on" : "empty") + ", YouTube walkthrough " + (Y.youtube ? "on" : "empty") + ", before/after " + (BA.before ? "on, " + BA.date : "empty") + (PLATE ? " (plate stand-ins)" : "") + ".");

/* =========================================================================
   house.js  ·  THE HOUSE  ·  22 October 2026  ·  note 53 on the record

   What the head of every page beside the record does once it is open:
   1. THE STRIP. The count, from record.json's tally, by the record's rule:
      graded is held and wrong together, a hit is counted once as held,
      never reached and open count for neither side. Removed is 0: nothing
      on the record has been removed, which its edit history and the
      Internet Archive show (notes 40 and 49). The close that grades the
      open lines is Friday 23:00 in Madrid, from the open rows' own dates;
      the reader's clock only says how far away it is. If record.json does
      not load, the strip stays hidden. Nothing is typed.
   2. THE SWITCH. White by day and navy at night, following the device; the
      switch holds the reader's own choice, the same "theme" the record
      holds. A choice that matches the device is forgotten.
   3. THE COUNTER (note 37). A TradingView door used, by path alone:
      door-tradingview/<where>; a plan button, plan-click/<plan>; and from
      12 November 2026 a door to X, door-x/<where>. Nothing else.
   No cookie, no address, nothing sent but the counter's one event.
   ========================================================================= */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement;
  try { if (document.querySelector(".hs-bot")) document.body.classList.add("hs-has-bot"); } catch (e) {}

  /* 2. THE SWITCH */
  try {
    var sw = $("hs-theme"), word = $("hs-theme-word"), meta = document.querySelector('meta[name="theme-color"]');
    var mq = null; try { mq = window.matchMedia("(prefers-color-scheme: dark)"); } catch (e) {}
    var device = function () { return true; }; /* 29 Oct 2026, note 63: the ground is dark for everyone unless the reader chose light (the founder's ruling of 29 October 2026). It read: !!(mq && mq.matches) */
    var dark = function () { var t = root.getAttribute("data-theme"); return t ? t === "dark" : device(); };
    var keep = function (v) { try { if (v) localStorage.setItem("theme", v); else localStorage.removeItem("theme"); } catch (e) {} };
    var paint = function () {
      var d = dark();
      if (word) word.textContent = d ? "Light" : "Dark";
      if (sw) sw.setAttribute("aria-label", d ? "Switch to the light ground" : "Switch to the dark ground");
      if (meta) meta.setAttribute("content", "#0B1A2E"); /* 12 Nov 2026, note 70: the browser's own bar takes the ground. It read: d ? "#14244a" : "#0f1e3a" */
    };
    if (sw) sw.addEventListener("click", function () {
      var next = dark() ? "light" : "dark";
      if ((next === "dark") === device()) { root.setAttribute("data-theme", "dark"); keep(null); } else { root.setAttribute("data-theme", next); keep(next); }
      paint();
    });
    if (mq) { if (mq.addEventListener) mq.addEventListener("change", paint); else if (mq.addListener) mq.addListener(paint); }
    paint();
  } catch (e) {}

  /* 3. THE COUNTER */
  try {
    var ev = function (p, t) {
      var go = function () { try { window.goatcounter.count({ path: p, title: t, event: true }); } catch (e) {} };
      if (window.goatcounter && typeof window.goatcounter.count === "function") { go(); return; }
      var s = document.querySelector("script[data-goatcounter]");
      if (s) s.addEventListener("load", function () { if (window.goatcounter && typeof window.goatcounter.count === "function") go(); }, { once: true });
    };
    document.addEventListener("click", function (e) {
      /* 12 Nov 2026, note 70: a door to X used, by path alone: door-x/<where>. The follow buttons and the links to a day's post carry data-x. */
      var x = e.target && e.target.closest ? e.target.closest("a[data-x]") : null;
      if (x) { ev("door-x/" + (x.getAttribute("data-x") || ""), "A door used: X"); return; }
      var a = e.target && e.target.closest ? e.target.closest("a[data-tv], a[data-plan]") : null;
      if (!a) return;
      var plan = a.getAttribute("data-plan") || "";
      var tv = a.getAttribute("data-tv") || "";
      var to = a.getAttribute("href") || "";
      /* 15 Nov 2026, HALLMARK: each click is named by where it goes, so the funnel reads in steps: to-plans, then
         plan-click (the checkout opened), then welcome.html (a trial started). Every link carrying data-tv used to count
         as door-tradingview, the buttons to the plans included. */
      if (plan || /^buy-/.test(tv) || /^https:\/\/buy\.stripe\.com\//.test(to)) ev("plan-click/" + (plan || tv), "Checkout opened. Not a completed trial.");
      else if (/^https:\/\/www\.tradingview\.com\//.test(to)) ev((/aff_id=/.test(to) && !/\/u\/|\/script\/|\/scripts\//.test(to) ? "door-partner/" : "door-tradingview/") + tv, "A door used: TradingView");
      else if (/method\.html#plans/.test(to)) ev("to-plans/" + tv, "A step to the plans");
      else if (/mentorship\.html/.test(to)) ev("to-mentorship/" + tv, "A step to mentorship");
      else if (tv) ev("door/" + tv, "A door used");
    }, true);
  } catch (e) {}

  /* 15 Nov 2026, HALLMARK, his brief of 15 November. Every link to TradingView opens in a new tab and is marked sponsored,
     the record's own pages included, without touching a row or a note. (The Black Friday swap of 23 Nov to 2 Dec 08:59
     Madrid ended with its window and was taken out on 2 Dec 2026.) */
  try {
    var tvs = document.querySelectorAll('a[href^="https://www.tradingview.com"]');
    for (var i = 0; i < tvs.length; i++) { tvs[i].setAttribute("target", "_blank"); tvs[i].setAttribute("rel", "sponsored noopener"); }
  } catch (e) {}

  /* 1. THE STRIP */
  var strip = $("hs-strip");
  if (!strip || !window.fetch) return;
  var madridOffsetMin = function (d) {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", timeZoneName: "longOffset" }).formatToParts(d);
      var tz = ""; for (var i = 0; i < parts.length; i++) if (parts[i].type === "timeZoneName") tz = parts[i].value;
      var m = tz.match(/([+-])(\d{2}):?(\d{2})?/); if (!m) return 120;
      return (m[1] === "-" ? -1 : 1) * (parseInt(m[2], 10) * 60 + parseInt(m[3] || "0", 10));
    } catch (e) { return 120; }
  };
  var closeAfter = function (iso) {
    var d = new Date(iso + "T12:00:00Z"); if (isNaN(d)) return null;
    var add = (5 - d.getUTCDay() + 7) % 7; if (add === 0) add = 7;
    d.setUTCDate(d.getUTCDate() + add);
    /* note 60: 17:00 in New York, by New York's own clock. WAS:
    var guess = new Date(d.toISOString().slice(0, 10) + "T23:00:00Z");
    return new Date(guess.getTime() - madridOffsetMin(guess) * 60000); */
    var iso = d.toISOString().slice(0, 10), g = new Date(iso + "T21:00:00Z"), ny = -240;
    try {
      var p = new Intl.DateTimeFormat("en-GB", { timeZone: "America/New_York", timeZoneName: "longOffset" }).formatToParts(g), z = "";
      for (var k = 0; k < p.length; k++) if (p[k].type === "timeZoneName") z = p[k].value;
      var mm = z.match(/([+-])(\d{2}):?(\d{2})?/); if (mm) ny = (mm[1] === "-" ? -1 : 1) * (parseInt(mm[2], 10) * 60 + parseInt(mm[3] || "0", 10));
    } catch (e) {}
    return new Date(Date.parse(iso + "T17:00:00Z") - ny * 60000);
  };
  var DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  fetch("record.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j || !j.tally) return;
    var t = j.tally, held = +t.held, wrong = +t.wrong, nr = +t.never_reached, open = +t.open;
    if (![held, wrong, nr, open].every(isFinite)) return;
    $("hs-graded").textContent = held + wrong; $("hs-held").textContent = held; $("hs-wrong").textContent = wrong;
    $("hs-nr").textContent = nr; $("hs-open").textContent = open;
    var cl = (j.rows || []).filter(function (r) { return r.grade === "pending" && r.named; }).map(function (r) { return closeAfter(r.named); }).filter(Boolean).sort(function (a, b) { return a - b; });
    if (cl.length) {
      var c = cl[0], local = new Date(c.getTime() + madridOffsetMin(c) * 60000);
      $("hs-when").textContent = DAY[local.getUTCDay()] + " " + local.getUTCDate() + " " + MON[local.getUTCMonth()] + " · " + String(local.getUTCHours()).padStart(2, "0") + ":" + String(local.getUTCMinutes()).padStart(2, "0") + " " + (madridOffsetMin(c) === 60 ? "CET" : "CEST");   /* note 60. This read: " · 23:00 " + ... */
      var tick = function () {
        var ms = c.getTime() - Date.now();
        if (ms <= 0) { $("hs-cd").textContent = "· close printed, grade pending"; return; }
        var m = Math.floor(ms / 60000), d = Math.floor(m / 1440), hh = Math.floor((m % 1440) / 60), mm = m % 60;
        $("hs-cd").textContent = "· in " + (d ? d + "d " : "") + hh + "h " + (mm < 10 ? "0" : "") + mm + "m";
      };
      tick(); setInterval(tick, 30000);
      $("hs-next").hidden = false;
    }
    strip.classList.add("on");
  }).catch(function () {});
})();

/* 27 Nov 2026: the phone's menu closes after a tap on a link, on Escape, or on a tap outside it. */
(function () {
  function shut(except) { document.querySelectorAll("details.hs-menu[open]").forEach(function (d) { if (d !== except) d.removeAttribute("open"); }); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".hs-menu-p a");
    if (a) { shut(null); return; }
    shut(e.target.closest ? e.target.closest("details.hs-menu") : null);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") shut(null); });
})();

/* 1 Dec 2026: the session clock in the header. Gold's sessions on New York hours, the same as Gold's Sessions publishes
   them: Asia 18:00 to 03:00, London 03:00 to 08:00, New York 08:00 to 17:00; the daily break 17:00 to 18:00; closed from
   Friday 17:00 to Sunday 18:00. New York time carries its own summer and winter shift, so the clock moves when the tool does.
   Exchange holidays are not known here. The time shown beside it is Madrid's. */
function goldSession(wd, t) {
  if (wd === "Sat" || (wd === "Sun" && t < 1080) || (wd === "Fri" && t >= 1020)) return ["Gold closed", false];
  if (t >= 1020 && t < 1080) return ["Daily break", false];
  if (t >= 1080 || t < 180) return ["Asia session", true];
  if (t < 480) return ["London session", true];
  return ["New York session", true];
}
(function () {
  if (typeof document === "undefined") return;
  var el = document.querySelector(".hs-clock");
  if (!el || typeof Intl === "undefined") return;
  var S = el.querySelector(".hs-clock-s"), T = el.querySelector(".hs-clock-t");
  var ny = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  function part(p, k) { for (var i = 0; i < p.length; i++) if (p[i].type === k) return p[i].value; return ""; }
  function tick() {
    var now = new Date(), p = ny.formatToParts(now), r = goldSession(part(p, "weekday"), (+part(p, "hour") % 24) * 60 + +part(p, "minute"));
    S.textContent = r[0];
    T.textContent = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }) + " Madrid";
    el.classList.toggle("on", r[1]);
    el.setAttribute("aria-label", r[0] + ", " + T.textContent);
  }
  try { tick(); setInterval(tick, 30000); el.hidden = false; } catch (e) {}
})();

/* THE ZOOM, 5 December 2026. Every Desk Suite chart that carries data-zoom opens full size: the reader clicks the chart,
   it opens over the page from a 2400 px file, fitted to the screen; Zoom in enlarges it and it scrolls. Esc, Close or a
   click outside shuts it, and focus goes back to the chart. The big file loads only when it is opened. */
(function () {
  if (typeof document === "undefined") return;
  var imgs = document.querySelectorAll("img[data-zoom]");
  if (!imgs.length || typeof HTMLDialogElement === "undefined") return;
  var st = document.createElement("style");
  st.textContent = [
    "html body button.zm{display:block;width:100%;padding:0;margin:0;border:0;background:none;cursor:zoom-in;border-radius:inherit;font:inherit;color:inherit}",
    "html body button.zm img{display:block}",
    "html body button.zm:focus-visible{outline:2px solid #F3EDE2;outline-offset:3px}",
    "html body dialog.zm-d{position:fixed;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#07101E;color:#F3EDE2}",
    "html body dialog.zm-d::backdrop{background:rgba(7,16,30,.7)}",
    "html body dialog.zm-d[open]{display:flex;flex-direction:column}",
    ".zm-d .zm-bar{display:flex;gap:20px;align-items:center;justify-content:space-between;padding:12px 18px;font:400 15px/1.4 Barlow,system-ui,sans-serif}",
    ".zm-d .zm-cap{margin:0;color:#B8C3D4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".zm-d .zm-act{display:flex;gap:18px;flex:none}",
    ".zm-d .zm-act button{min-height:44px;padding:0 4px;border:0;background:none;font:inherit;color:#F3EDE2;text-decoration:underline;text-decoration-color:rgba(243,237,226,.35);text-underline-offset:4px;cursor:pointer}",
    ".zm-d .zm-box{flex:1;min-height:0;overflow:auto;display:flex;align-items:center;justify-content:center;padding:0 18px 18px}",
    ".zm-d .zm-box img{max-width:100%;max-height:100%;width:auto;height:auto;cursor:zoom-in;border-radius:6px}",
    ".zm-d.zm-full .zm-box{display:block}",
    ".zm-d.zm-full .zm-box img{max-width:none;max-height:none;cursor:zoom-out}"
  ].join("\n");
  document.head.appendChild(st);
  var d = document.createElement("dialog"); d.className = "zm-d"; d.setAttribute("aria-label", "Chart, full size");
  d.innerHTML = '<div class="zm-bar"><p class="zm-cap"></p><div class="zm-act"><button type="button" class="zm-size">Zoom in</button><button type="button" class="zm-x">Close</button></div></div><div class="zm-box"><img alt=""></div>';
  document.body.appendChild(d);
  var big = d.querySelector(".zm-box img"), cap = d.querySelector(".zm-cap"), size = d.querySelector(".zm-size"), back = null;
  var box = d.querySelector(".zm-box");
  /* Zoomed, the chart is 2400 px on a desk and three screens wide on a phone, and the view opens on the latest bars,
     which TradingView draws about 85 percent across and in the upper part of the snapshot. */
  function full(on) {
    d.classList.toggle("zm-full", on); size.textContent = on ? "Zoom out" : "Zoom in";
    if (!on) { big.style.width = ""; return; }
    var w = Math.min(2400, Math.max(1200, box.clientWidth * 3));
    big.style.width = w + "px";
    box.scrollTop = 0; box.scrollLeft = Math.max(0, w * 0.85 - box.clientWidth / 2);
  }
  function open(img, btn) {
    back = btn; full(false);
    big.src = img.getAttribute("data-zoom"); big.alt = img.alt;
    cap.textContent = img.alt;
    d.showModal();
  }
  d.querySelector(".zm-x").addEventListener("click", function () { d.close(); });
  size.addEventListener("click", function () { full(!d.classList.contains("zm-full")); });
  big.addEventListener("click", function () { full(!d.classList.contains("zm-full")); });
  d.addEventListener("click", function (e) { if (e.target === d || e.target === d.querySelector(".zm-box")) d.close(); });
  d.addEventListener("close", function () { big.removeAttribute("src"); if (back) back.focus(); });
  Array.prototype.forEach.call(imgs, function (img) {
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "zm"; btn.setAttribute("aria-label", "Enlarge: " + img.alt);
    img.parentNode.insertBefore(btn, img); btn.appendChild(img);
    btn.addEventListener("click", function () { open(img, btn); });
  });
})();

/* 20 Dec 2026: Smart mobile sticky trial bar via IntersectionObserver.
   Suppresses bottom sticky bar on start.html & mentorship.html (CSS + guard), and on all other pages
   automatically hides nav.hs-bot whenever an inline Start 7-day free trial button is visible in viewport. */
(function () {
  if (typeof document === "undefined" || typeof IntersectionObserver === "undefined") return;
  function initStickyObserver() {
    var bot = document.querySelector("nav.hs-bot");
    if (!bot) return;
    if (document.body && (document.body.classList.contains("st-body") || document.body.classList.contains("mt-body"))) {
      bot.classList.add("hs-bot-hidden");
      return;
    }
    var mainEl = document.querySelector("main") || document.body;
    var candidates = mainEl.querySelectorAll('a[href*="buy.stripe.com"], a[href^="start.html"], button.st-cta');
    var ctas = [];
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (bot.contains(el)) continue;
      if (/start 7-day free trial/i.test(el.textContent || "")) ctas.push(el);
    }
    if (!ctas.length) return;
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        var en = entries[j];
        if (en.isIntersecting && en.intersectionRatio >= 0.1) visible.add(en.target);
        else visible.delete(en.target);
      }
      bot.classList.toggle("hs-bot-hidden", visible.size > 0);
    }, { threshold: [0, 0.1, 0.5] });
    for (var k = 0; k < ctas.length; k++) io.observe(ctas[k]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initStickyObserver);
  else initStickyObserver();
})();

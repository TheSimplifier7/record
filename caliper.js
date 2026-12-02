/* caliper.js · 2 December 2026, HALLMARK

   The Caliper's arithmetic and its page, in one file: make_caliper.js and test_caliper.js load the same functions the
   reader's browser runs, so the numbers printed at build time and the numbers on screen cannot drift apart.

   The arithmetic, nothing else:
     risk in dollars     = account x risk % / 100
     exact ounces        = risk / stop distance in dollars per ounce
     whole contracts     = exact ounces / ounces in one contract, rounded down
     at risk at that     = whole contracts x ounces in one contract x stop
     one more adds       = ounces in one contract x stop, and that as a % of the account
   A figure that cannot be worked out (an empty or broken input) is never shown: the reader sees what to fix instead,
   never NaN, never Infinity.

   His word, 2 Dec 2026, 04:13 Madrid: the share link leaves the account size out, so "Your account size never leaves
   your screen" stays true when a link is shared. The address after # holds the risk, the metal and the stops only,
   and it is written only once the reader changes a field. The account size is kept in this browser's own storage
   (tsv_caliper_account) so the page remembers it next time; it is never sent, never put in a link, and a browser
   that refuses storage simply starts from $100,000. GoatCounter counts the page by its path alone; the part after #
   never reaches the server, the counter or another site's Referer.

   BRAND LAW. No em dashes, hashtags, exclamation marks, emoji, forecasting. */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else if (root) { root.Caliper = api; if (root.document) api.boot(root); }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var DEFAULTS = { acct: 100000, pct: 1, metal: "gold", stop: 25 };
  var LIMITS = { acct: [1, 1e10], pct: [0.01, 10], stop: [0.0001, 1e6] };
  var STORE = "tsv_caliper_account";
  var SITE = "thesimplifier7.com/caliper";

  /* A number as a reader types it: 100,000 or $25 or 1.5% all read; anything else is null. */
  function num(v) {
    if (typeof v === "number") return isFinite(v) ? v : null;
    if (typeof v !== "string") return null;
    var t = v.replace(/[\s,$%]/g, "");
    if (!/^(\d+(\.\d*)?|\.\d+)$/.test(t)) return null;
    var n = parseFloat(t);
    return isFinite(n) ? n : null;
  }

  /* The message a reader sees when a field cannot be used, or "" when it can. */
  function problem(field, v) {
    var lim = LIMITS[field];
    if (v === null || v === undefined) return { acct: "Enter your account size in US dollars", pct: "Enter your risk per trade", stop: "Enter your stop distance in dollars per ounce" }[field];
    if (v < lim[0] || v > lim[1]) return { acct: "Enter an account size of at least $1", pct: "Between 0.01% and 10%", stop: "Enter a stop distance above zero" }[field];
    return "";
  }

  /* Whole contracts that fit, rounded down. The small allowance stops 39.99999999999999 ounces, a floating point
     shadow of 40, from losing a contract that does fit. */
  function whole(x) { return Math.floor(x + 1e-9 * Math.max(1, x)); }

  function size(acct, pct, stop, contracts) {
    var risk = acct * pct / 100, oz = risk / stop;
    return {
      risk: risk, oz: oz,
      rows: (contracts || []).map(function (c) {
        var n = whole(oz / c.oz);
        return { code: c.code, name: c.name, oz: c.oz, n: n, at: n * c.oz * stop, next: c.oz * stop, nextPct: c.oz * stop / acct * 100 };
      })
    };
  }

  function fixed(n, d) { return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function usd(n) { return "$" + fixed(n, 2); }
  /* As many decimals as the number needs, two to four, so 0.025% never prints as 0.03%. */
  function upto(n, lo, hi) {
    for (var d = lo; d <= hi; d++) { var t = fixed(n, d); if (Math.abs(parseFloat(t.replace(/,/g, "")) - n) < 1e-9 * Math.max(1, Math.abs(n))) return t; }
    return fixed(n, hi);
  }
  function pct(n) { return upto(n, 2, 4) + "%"; }
  /* Ounces to the hundredth, the finest step most spot and CFD accounts take; under one ounce, up to four places. */
  function oz(n) { return (n < 1 ? upto(n, 2, 4) : fixed(n, 2)) + " oz"; }
  function plain(n) { return upto(n, 0, 4); }

  /* The address after #: risk, metal and stops. Never the account size, even if an old link carries one. */
  function encode(st, metals) {
    var p = ["r=" + plain(st.pct), "m=" + st.metal];
    for (var i = 0; i < metals.length; i++) { var k = metals[i].key, s = st.stops[k]; if (s !== null && s !== undefined) p.push(k + "=" + plain(s)); }
    return p.join("&").replace(/,/g, "");
  }
  function decode(hash, metals) {
    var out = { stops: {} }, keys = metals.map(function (m) { return m.key; });
    String(hash || "").replace(/^#/, "").split("&").forEach(function (kv) {
      var i = kv.indexOf("="); if (i < 1) return;
      var k = kv.slice(0, i), v = decodeURIComponent(kv.slice(i + 1));
      if (k === "r") { var r = num(v); if (r !== null && !problem("pct", r)) out.pct = r; }
      else if (k === "m") { if (keys.indexOf(v) >= 0) out.metal = v; }
      else if (keys.indexOf(k) >= 0) { var s = num(v); if (s !== null && !problem("stop", s)) out.stops[k] = s; }
    });
    return out;
  }

  /* Copy summary: three plain lines for a group chat or a trading journal. */
  function summary(st, res, metal) {
    var parts = res.rows.map(function (r) { return r.n > 0 ? r.n + " " + r.code : r.code + " under 1"; });
    return metal.name + ", " + pct(st.pct) + " risk = " + usd(res.risk) + ", stop " + usd(st.stops[st.metal]) + "/oz\n" +
      oz(res.oz) + " spot/CFD" + (parts.length ? ", " + parts.join(", ") : "") + "\n" + SITE;
  }

  /* ---------- the page ---------- */
  function boot(win) {
    var doc = win.document;
    var start = function () {
      var rootEl = doc.querySelector("[data-caliper]");
      var dataEl = doc.getElementById("cl-data");
      if (!rootEl || !dataEl) return;
      var D; try { D = JSON.parse(dataEl.textContent); } catch (e) { return; }
      var metals = D.metals, byKey = {};
      metals.forEach(function (m) { byKey[m.key] = m; });
      var $ = function (s) { return rootEl.querySelector(s); };
      var st = { acct: DEFAULTS.acct, pct: DEFAULTS.pct, metal: DEFAULTS.metal, stops: { gold: DEFAULTS.stop } };
      try { var saved = num(win.localStorage.getItem(STORE)); if (saved !== null && !problem("acct", saved)) st.acct = saved; } catch (e) {}
      var fromHash = decode(win.location.hash, metals);
      if (fromHash.pct !== undefined) st.pct = fromHash.pct;
      if (fromHash.metal) st.metal = fromHash.metal;
      if (Object.keys(fromHash.stops).length) st.stops = fromHash.stops;

      var inA = $("#cl-a"), inR = $("#cl-r"), inS = $("#cl-s");
      var radios = rootEl.querySelectorAll('input[name="cl-m"]');
      var others = rootEl.querySelectorAll("[data-other]");
      var touched = false, bad = {}, speak = 0;

      function show(el, on) { if (el) el.hidden = !on; }
      function say(id, msg) {
        var p = doc.getElementById(id + "-e"), input = doc.getElementById(id);
        if (p) { p.textContent = msg || ""; p.hidden = !msg; }
        if (input) { if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid"); }
      }
      function paintInputs() {
        inA.value = fixed(st.acct, st.acct % 1 ? 2 : 0);
        inR.value = fixed(st.pct, 2);
        inS.value = st.stops[st.metal] !== undefined && st.stops[st.metal] !== null ? fixed(st.stops[st.metal], 2) : "";
        for (var i = 0; i < radios.length; i++) radios[i].checked = radios[i].value === st.metal;
        for (var j = 0; j < others.length; j++) {
          var k = others[j].getAttribute("data-other");
          show(others[j], k !== st.metal);
          var o = others[j].querySelector("input");
          o.value = st.stops[k] !== undefined && st.stops[k] !== null && k !== st.metal ? fixed(st.stops[k], 2) : "";
        }
      }
      function set(sel, text) { var el = rootEl.querySelector(sel); if (el) el.textContent = text; }
      function ladderRows(res) {
        return res.rows.map(function (r) {
          return '<tr' + (r.n === 0 ? ' class="cl-zero"' : "") + '><th scope="row">' + r.name + ' <span>(' + r.code + ')</span><em>' + fixed(r.oz, 0) + ' oz each</em></th>' +
            '<td class="cl-oze">' + fixed(r.oz, 0) + '</td><td data-l="Contracts"><b>' + r.n + '</b></td><td data-l="At risk"><b>' + usd(r.at) + '</b></td>' +
            '<td data-l="One more adds"><b>' + usd(r.next) + ' <span>(' + pct(r.nextPct) + ')</span></b></td></tr>';
        }).join("");
      }
      function render() {
        var stop = st.stops[st.metal];
        var errs = { acct: problem("acct", st.acct), pct: problem("pct", st.pct), stop: problem("stop", stop === undefined ? null : stop) };
        say("cl-a", bad.acct ? "Enter a number, like 100,000" : errs.acct);
        say("cl-r", bad.pct ? "Enter a number, like 1.5" : errs.pct);
        say("cl-s", bad.stop ? "Enter a number, like 25" : errs.stop);
        var ok = !errs.acct && !errs.pct && !errs.stop && !bad.acct && !bad.pct && !bad.stop;
        show($("[data-o=ready]"), ok); show($("[data-o=wait]"), !ok); show($(".cl-live"), ok);
        var eq = $("[data-o=eq]");
        if (!ok) { if (eq) { eq.hidden = true; eq.innerHTML = ""; } return null; }
        var m = byKey[st.metal], res = size(st.acct, st.pct, stop, m.contracts);
        set("[data-o=risk]", usd(res.risk)); set("[data-o=riskSub]", pct(st.pct) + " of " + usd(st.acct));
        set("[data-o=oz]", oz(res.oz)); set("[data-o=ozSub]", usd(res.risk) + " at " + usd(stop) + " an ounce");
        set("[data-o=liveRisk]", usd(res.risk)); set("[data-o=liveOz]", oz(res.oz));
        if (touched) { win.clearTimeout(speak); speak = win.setTimeout(function () { set("[data-o=spoken]", "At risk " + usd(res.risk) + ", " + oz(res.oz) + " spot or CFD"); }, 600); }
        set("[data-o=ladderH]", m.name + ", CME futures, whole contracts");
        var tb = $("[data-o=ladder]"); if (tb) tb.innerHTML = ladderRows(res);
        var filled = metals.filter(function (x) { return x.key !== st.metal && st.stops[x.key] !== undefined && st.stops[x.key] !== null; });
        if (eq) {
          eq.hidden = !filled.length;
          eq.innerHTML = filled.length ? '<h2 class="cl-k" id="cl-eq-h">The same ' + usd(res.risk) + " on " + filled.map(function (x) { return x.name.toLowerCase(); }).join(" and ") + "</h2>" +
            filled.map(function (x) {
              var r2 = size(st.acct, st.pct, st.stops[x.key], x.contracts);
              return '<div class="cl-eq-b"><div class="cl-oz"><p class="cl-k">' + x.name + ', exact ounces (spot / CFD)</p><p class="cl-ozn">' + oz(r2.oz) + '</p><p class="cl-sub">' + usd(r2.risk) + " at " + usd(st.stops[x.key]) + ' an ounce</p></div>' +
                '<div class="cl-lad"><table><caption class="cl-vh">' + x.name + ', CME futures, whole contracts</caption><thead><tr><th scope="col">Contract</th><th scope="col" class="cl-oze">Ounces each</th><th scope="col">Contracts</th><th scope="col">At risk</th><th scope="col">One more adds</th></tr></thead><tbody>' + ladderRows(r2) + "</tbody></table></div></div>";
            }).join("") : "";
        }
        return res;
      }
      function save() {
        if (!touched) return;
        try { win.history.replaceState(null, "", win.location.pathname + win.location.search + "#" + encode(st, metals)); } catch (e) {}
        try { if (!problem("acct", st.acct)) win.localStorage.setItem(STORE, String(st.acct)); } catch (e) {}
      }
      function read(input, field, apply) {
        input.addEventListener("input", function () {
          touched = true;
          var v = num(input.value);
          bad[field] = input.value.trim() !== "" && v === null;
          if (input.value.trim() === "") v = null;
          apply(v);
          render(); save();
        });
      }
      read(inA, "acct", function (v) { st.acct = v; });
      read(inR, "pct", function (v) { st.pct = v; });
      read(inS, "stop", function (v) { st.stops[st.metal] = v; });
      for (var j = 0; j < others.length; j++) (function (box) {
        var k = box.getAttribute("data-other"), input = box.querySelector("input");
        input.addEventListener("input", function () {
          touched = true;
          var v = num(input.value);
          st.stops[k] = v !== null && !problem("stop", v) ? v : null;
          render(); save();
        });
      })(others[j]);
      for (var i = 0; i < radios.length; i++) radios[i].addEventListener("change", function (ev) {
        touched = true; st.metal = ev.target.value; bad.stop = false;
        paintInputs(); render(); save();
      });

      function copy(text, btn) {
        var label = btn.getAttribute("data-label") || btn.textContent;
        btn.setAttribute("data-label", label);
        var done = function (ok) {
          set("[data-o=copied]", ok ? (btn.getAttribute("data-done") || "Copied") : "Copy did not work in this browser");
          btn.textContent = ok ? (btn.getAttribute("data-done") || "Copied") : label;
          win.setTimeout(function () { btn.textContent = label; set("[data-o=copied]", ""); }, 2200);
        };
        var fallback = function () {
          var t = doc.createElement("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
          doc.body.appendChild(t); t.select(); var ok = false; try { ok = doc.execCommand("copy"); } catch (e) {} doc.body.removeChild(t); done(ok);
        };
        try { if (win.navigator.clipboard && win.isSecureContext) { win.navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); return; } } catch (e) {}
        fallback();
      }
      function count(path) { try { if (win.goatcounter && typeof win.goatcounter.count === "function") win.goatcounter.count({ path: path, title: "The Caliper", event: true }); } catch (e) {} }
      var bSum = $("[data-act=summary]"), bLink = $("[data-act=link]");
      if (bSum) bSum.addEventListener("click", function () { var res = render(); if (!res) return; copy(summary(st, res, byKey[st.metal]), bSum); count("caliper-copy-summary"); });
      if (bLink) bLink.addEventListener("click", function () {
        var url = win.location.origin + win.location.pathname + "#" + encode(st, metals);
        copy(url, bLink); count("caliper-share-link");
      });

      /* Phone: the readout strip pins flush under the band, opaque, and fills the band's glass behind it while pinned,
         so the inputs scrolling under it never show through (his fix of 2 Dec 2026, 04:13). */
      var live = rootEl.querySelector(".cl-live"), band = doc.querySelector(".hs-band");
      var pin = function () {
        if (!live || !band) return;
        var h = band.getBoundingClientRect().height;
        rootEl.style.setProperty("--cl-band", h + "px");
        var top = live.getBoundingClientRect().top;
        live.classList.toggle("is-stuck", live.offsetHeight > 0 && Math.abs(top - h) < 1);
      };
      win.addEventListener("scroll", pin, { passive: true });
      win.addEventListener("resize", pin, { passive: true });

      paintInputs(); render(); pin();
    };
    if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", start); else start();
  }

  return { DEFAULTS: DEFAULTS, LIMITS: LIMITS, STORE: STORE, SITE: SITE, num: num, problem: problem, whole: whole, size: size,
    usd: usd, pct: pct, oz: oz, fixed: fixed, plain: plain, encode: encode, decode: decode, summary: summary, boot: boot };
});

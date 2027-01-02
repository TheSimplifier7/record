/* terminal_optics.js · 26 Dec 2026 (D-050 Real Locked-Viewport TradingView Supercharts Engine)
   32 real pixel-locked TradingView Supercharts Retina WebP plates (TVC:GOLD 10m, Dec 16 to Dec 24,
   locked scale 3,550 to 3,742, 0.00px drift, 2^5 bitmask) captured on the live D-049 suite,
   authentic TradingView Eye-Icon toggles, 5 real-pixel Porter-Duff 3D scroll assembly layers, 4 real
   zoomed Bento crossfade cards, 5-card floating constellation, and 96s walkthrough modal. */
(function () {
  "use strict";

  var REDUCED_MOTION = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Bitmask order: bit 16 = Ratchet, bit 8 = Gate, bit 4 = Fan, bit 2 = Hinge, bit 1 = Furnace */
  var TOOLS = [
    { key: "ratchet", bit: 16, name: "The Ratchet", color: "#F0604A", desc: "Smooth Macro Ribbon, Knuckles & Wave Exit" },
    { key: "gate",    bit: 8,  name: "The Gate",    color: "#E2574C", desc: "Flow Conviction, Volatility Coil & 15m-1W Stack" },
    { key: "fan",     bit: 4,  name: "The Sovereign", color: "#FFCE54", desc: "Glowing gold macro trend spine (bull floor or bear ceiling)" },
    { key: "hinge",   bit: 2,  name: "The Hinge",   color: "#8DB0F5", desc: "Defended Liquidity Fortresses & Polarity Breakers" },
    { key: "furnace", bit: 1,  name: "The Furnace", color: "#D97724", desc: "Free open-source stop pools" }
  ];

  var PRESET_KEYS = [0, 1, 3, 7, 15, 31];
  var imgCache = {};
  var preloadedAll = false;

  function toBits(mask) {
    var m = Math.max(0, Math.min(31, mask | 0));
    var s = m.toString(2);
    while (s.length < 5) s = "0" + s;
    return s;
  }

  function plateUrl(mask) {
    return "assets/tv-real/stack-" + toBits(mask) + ".webp?v=d050";
  }

  function warmUrl(url) {
    if (imgCache[url]) return imgCache[url];
    var im = new Image();
    im.decoding = "async";
    im.src = url;
    imgCache[url] = im;
    return im;
  }

  function warmNeighbors(mask) {
    warmUrl(plateUrl(mask));
    for (var i = 0; i < TOOLS.length; i++) {
      warmUrl(plateUrl(mask ^ TOOLS[i].bit));
    }
  }

  function startBackgroundWarmup() {
    if (preloadedAll) return;
    preloadedAll = true;
    /* Priority tier: full stack, bare, suite-only, furnace-only, 1-bit drops from full, and all 5 solos */
    var priority = [31, 0, 1, 30, 15, 23, 27, 29, 2, 4, 8, 16, 3, 7];
    priority.forEach(function (m) { warmUrl(plateUrl(m)); });

    /* Warm remaining 18 bitmask states quietly when browser is idle */
    var rest = [];
    for (var m = 0; m < 32; m++) {
      if (priority.indexOf(m) === -1) rest.push(m);
    }
    var idx = 0;
    function step() {
      var batch = 3;
      while (batch-- > 0 && idx < rest.length) {
        warmUrl(plateUrl(rest[idx++]));
      }
      if (idx < rest.length) {
        if ("requestIdleCallback" in window) window.requestIdleCallback(step, { timeout: 1500 });
        else setTimeout(step, 260);
      }
    }
    if ("requestIdleCallback" in window) window.requestIdleCallback(step, { timeout: 1800 });
    else setTimeout(step, 450);
  }

  function describeMask(mask) {
    if (mask === 0) {
      return {
        tag: "Bare TVC:GOLD · 10m",
        text: "Zero indicators active. Click any TradingView eye icon above to toggle individual real Pine v6 scripts."
      };
    }
    if (mask === 1) {
      return {
        tag: "Free: The Furnace Only",
        text: "Open-source copper-amber stop pools at 3,719.2, 3,690.5, 3,662.5, and the 3,567.6 defended floor."
      };
    }
    if (mask === 30) {
      return {
        tag: "Full 4-Tool Desk Suite",
        text: "All four invite-only tools active: 3,691.5 Sovereign spine, Hinge fortresses, coral Gate flow beam, and Smooth Macro Ribbon."
      };
    }
    if (mask === 31) {
      return {
        tag: "All 5 Real Scripts Active",
        text: "Full 4-tool Desk Suite stacked cleanly over free open-source Furnace stop pools with zero words on the glass."
      };
    }
    var active = [];
    for (var i = 0; i < TOOLS.length; i++) {
      if (mask & TOOLS[i].bit) active.push(TOOLS[i].name);
    }
    if (active.length === 1) {
      var solo = TOOLS.filter(function (t) { return (mask & t.bit) !== 0; })[0];
      return { tag: solo.name + " Solo", text: solo.desc + " isolated on real locked TVC:GOLD 10m candles." };
    }
    return {
      tag: active.length + " Scripts Active",
      text: active.join(" + ") + " live on locked TVC:GOLD 10m candles."
    };
  }

  /* =========================================================================
     REAL TRADINGVIEW EYE-TOGGLE STAGE ([data-tv-stage])
     Used on index.html, method.html, playbook.html, start.html
     ========================================================================= */
  function initRealTVStages() {
    var stages = [].slice.call(document.querySelectorAll("[data-tv-stage]"));
    if (!stages.length) return;
    startBackgroundWarmup();

    var controllers = [];

    stages.forEach(function (root) {
      var imgA = root.querySelector("[data-tv-img-a]");
      var imgB = root.querySelector("[data-tv-img-b]");
      var eyeBtns = [].slice.call(root.querySelectorAll("[data-tv-bit]"));
      var presetBtns = [].slice.call(root.querySelectorAll("[data-tv-preset]"));
      var statusTag = root.querySelector("[data-tv-status-tag]");
      var statusText = root.querySelector("[data-tv-status-text]");
      var countEl = root.querySelector("[data-tv-count]");
      if (!imgA || !imgB) return;

      var initMask = parseInt(root.getAttribute("data-tv-default") || "31", 10);
      if (isNaN(initMask) || initMask < 0 || initMask > 31) initMask = 31;
      var mask = initMask;
      var frontIsA = true;
      var reqId = 0;

      function updateUI() {
        root.setAttribute("data-tv-mask", toBits(mask));
        var activeCount = 0;
        eyeBtns.forEach(function (btn) {
          var bit = parseInt(btn.getAttribute("data-tv-bit"), 10);
          var on = (mask & bit) !== 0;
          if (on) activeCount++;
          btn.setAttribute("aria-pressed", on ? "true" : "false");
          var row = btn.closest("[data-tv-row]");
          if (row) row.setAttribute("data-on", on ? "true" : "false");
        });
        presetBtns.forEach(function (btn) {
          var pm = parseInt(btn.getAttribute("data-tv-preset"), 10);
          btn.setAttribute("aria-pressed", pm === mask ? "true" : "false");
        });
        var desc = describeMask(mask);
        if (statusTag) statusTag.textContent = desc.tag;
        if (statusText) statusText.textContent = desc.text;
        if (countEl) countEl.textContent = activeCount + "/5 ON";
      }

      function swapTo(nextMask) {
        var clamped = Math.max(0, Math.min(31, nextMask | 0));
        if (clamped === mask && imgA.getAttribute("src")) {
          updateUI();
          return;
        }
        mask = clamped;
        updateUI();
        warmNeighbors(mask);

        var url = plateUrl(mask);
        var myReq = ++reqId;
        var incoming = frontIsA ? imgB : imgA;
        var outgoing = frontIsA ? imgA : imgB;

        function commitSwap() {
          if (myReq !== reqId) return;
          incoming.classList.add("is-front");
          outgoing.classList.remove("is-front");
          frontIsA = !frontIsA;
        }

        if (incoming.getAttribute("src") === url && incoming.complete && incoming.naturalWidth > 0) {
          commitSwap();
          return;
        }
        incoming.onload = commitSwap;
        incoming.src = url;
        if (incoming.complete && incoming.naturalWidth > 0) {
          commitSwap();
        }
      }

      eyeBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var bit = parseInt(btn.getAttribute("data-tv-bit"), 10);
          if (!isNaN(bit)) swapTo(mask ^ bit);
        });
      });

      presetBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var pm = parseInt(btn.getAttribute("data-tv-preset"), 10);
          if (!isNaN(pm)) swapTo(pm);
        });
      });

      updateUI();
      warmNeighbors(mask);
      controllers.push({ root: root, setMask: swapTo });
    });

    /* Keyboard 0-5 shortcuts for the stage currently in viewport */
    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!/^[0-5]$/.test(e.key)) return;
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector("dialog[open]")) return;
      var target = controllers[0];
      if (!target) return;
      for (var i = 0; i < controllers.length; i++) {
        var r = controllers[i].root.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) { target = controllers[i]; break; }
      }
      target.setMask(PRESET_KEYS[parseInt(e.key, 10)] || 0);
    });
  }

  /* =========================================================================
     PINNED SCROLL-CHOREOGRAPHED 3D REAL-PIXEL LAYER ASSEMBLY (#assembly)
     5 real Porter-Duff transparent TradingView indicator plates glide through
     3D Z-space and lock subpixel-exact onto the real 00000 TradingView candles.
     ========================================================================= */
  function initScrollAssembly() {
    var sec = document.querySelector("[data-assembly-section]");
    if (!sec) return;
    var stage = sec.querySelector("[data-assembly-stage]");
    var plateEls = [].slice.call(sec.querySelectorAll("[data-asm-layer]"));
    var stepEls = [].slice.call(sec.querySelectorAll("[data-asm-step]"));
    var progEl = sec.querySelector("[data-asm-progress]");
    var readoutEl = sec.querySelector("[data-asm-readout]");
    if (!stage || plateEls.length < 5) return;

    var LABELS = [
      "01 · THE SOVEREIGN LOCKED · REAL 3,691.5 4H BULLION SPINE",
      "02 · + THE HINGE LOCKED · REAL 3,726 & 3,568 FORTRESS ZONES",
      "03 · + THE GATE LOCKED · REAL CORAL FLOW BEAM & CHOP MUTE",
      "04 · + THE RATCHET LOCKED · REAL SMOOTH MACRO RIBBON & KNUCKLES",
      "05 · + THE FURNACE LOCKED · REAL 3,719, 3,690.5 & 3,567.6 POOLS"
    ];
    var ORDER = ["fan", "hinge", "gate", "ratchet", "furnace"];

    var manualIdx = -1;
    var lastProgress = -1;

    function applyProgress(prog) {
      /* Floor at 0.22 so Layer 01 (The Sovereign) is always painted at full clarity on initial load and full-page scroll */
      var pClamped = Math.max(0.22, Math.min(1, prog));
      if (Math.abs(pClamped - lastProgress) < 0.002) return;
      lastProgress = pClamped;
      var activeIdx = Math.min(4, Math.floor(((pClamped - 0.02) / 0.98) * 4.999));

      var tiltEnv = REDUCED_MOTION ? 0 : Math.sin(pClamped * Math.PI);
      var rx = (3.4 * tiltEnv).toFixed(2);
      var ry = (-4.0 * tiltEnv).toFixed(2);
      stage.style.transform = "rotateX(" + rx + "deg) rotateY(" + ry + "deg)";

      if (progEl) progEl.style.transform = "scaleX(" + Math.max(0.2, pClamped).toFixed(3) + ")";
      if (readoutEl) readoutEl.textContent = LABELS[activeIdx];

      stepEls.forEach(function (el, idx) {
        el.setAttribute("data-active", idx === activeIdx ? "true" : "false");
        el.setAttribute("data-locked", idx <= activeIdx ? "true" : "false");
      });

      plateEls.forEach(function (img) {
        var kind = img.getAttribute("data-asm-layer");
        var idx = ORDER.indexOf(kind);
        var local = idx === 0 ? 1 : Math.max(0, Math.min(1, (pClamped - (0.20 + (idx - 1) * 0.19)) / 0.17));
        var eased = 1 - Math.pow(1 - local, 3);
        var ty = REDUCED_MOTION ? 0 : ((1 - eased) * -14);
        var sc = REDUCED_MOTION ? 1 : (1 + (1 - eased) * 0.025);
        img.style.opacity = eased.toFixed(3);
        img.style.transform = "translate3d(0," + ty.toFixed(1) + "px,0) scale(" + sc.toFixed(4) + ")";
      });
    }

    function updateFromScroll() {
      if (manualIdx >= 0) {
        applyProgress((manualIdx + 0.92) / 5);
        return;
      }
      if (window.innerWidth < 980) {
        applyProgress(1);
        return;
      }
      var rect = sec.getBoundingClientRect();
      /* Smoothly animate from 0.22 (when section enters lower viewport) to 1.00 (as section scrolls through) */
      var startY = window.innerHeight * 0.45;
      var span = Math.max(1, rect.height - window.innerHeight * 0.35);
      var raw = (startY - rect.top) / span;
      applyProgress(0.22 + Math.max(0, Math.min(1, raw)) * 0.78);
    }

    stepEls.forEach(function (el, idx) {
      el.addEventListener("click", function () {
        manualIdx = idx;
        lastProgress = -1;
        applyProgress((idx + 0.94) / 5);
        if (window.innerWidth >= 980) {
          var rect = sec.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.3 || rect.bottom < window.innerHeight * 0.5) {
            sec.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
          }
          setTimeout(function () { manualIdx = -1; }, 900);
        }
      });
    });

    updateFromScroll();
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        updateFromScroll();
      });
    }, { passive: true });
    window.addEventListener("resize", function () {
      lastProgress = -1;
      updateFromScroll();
    });
  }

  /* =========================================================================
     4-INSTRUMENT REAL-CHART BENTO DECK (#instruments)
     Pixel-locked real TradingView zoomed crops with Bare vs. Active toggle
     and subtle 3D architectural card tilt.
     ========================================================================= */
  function initRealBentoDeck() {
    var deck = document.querySelector("[data-inst-deck]");
    if (!deck) return;
    var cards = [].slice.call(deck.querySelectorAll("[data-tilt-card]"));

    cards.forEach(function (card) {
      var btn = card.querySelector("[data-bento-toggle]");
      if (btn) {
        var setState = function (showActive) {
          card.setAttribute("data-bento-active", showActive ? "true" : "false");
          btn.setAttribute("aria-pressed", showActive ? "true" : "false");
          var lbl = btn.querySelector("span");
          if (lbl) lbl.textContent = showActive ? "Active · Hide" : "Bare · Show";
        };
        btn.addEventListener("click", function () {
          setState(card.getAttribute("data-bento-active") !== "true");
        });
      }

      if (!REDUCED_MOTION) {
        card.addEventListener("mousemove", function (e) {
          var r = card.getBoundingClientRect();
          var nx = ((e.clientX - r.left) / Math.max(1, r.width)) - 0.5;
          var ny = ((e.clientY - r.top) / Math.max(1, r.height)) - 0.5;
          card.style.transform =
            "perspective(900px) rotateX(" + (-ny * 5.5).toFixed(2) + "deg) " +
            "rotateY(" + (nx * 6.5).toFixed(2) + "deg) translateY(-3px)";
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "";
        });
      }
    });
  }

  /* =========================================================================
     SQUARESPACE-CLEAN 5-CARD FLOATING CONSTELLATION (#start)
     60fps GPU-only dual-sine drift + cursor parallax + scroll velocity lean.
     ========================================================================= */
  function initKineticFields() {
    var fields = [].slice.call(document.querySelectorAll("[data-float-field]"));
    if (!fields.length || REDUCED_MOTION) return;

    var stateList = fields.map(function (field) {
      var nodes = [].slice.call(field.querySelectorAll("[data-float-node]")).map(function (el, idx) {
        return {
          el: el,
          ampX: parseFloat(el.getAttribute("data-amp-x") || "6"),
          ampY: parseFloat(el.getAttribute("data-amp-y") || "9"),
          depth: parseFloat(el.getAttribute("data-depth") || "1"),
          baseRx: parseFloat(el.getAttribute("data-rx") || "3"),
          baseRy: parseFloat(el.getAttribute("data-ry") || "-4"),
          phase: idx * 1.45 + 0.5
        };
      });
      var st = { field: field, nodes: nodes, visible: true, tx: 0, ty: 0, cx: 0, cy: 0 };
      field.addEventListener("mousemove", function (e) {
        var r = field.getBoundingClientRect();
        st.tx = (((e.clientX - r.left) / Math.max(1, r.width)) - 0.5) * 2;
        st.ty = (((e.clientY - r.top) / Math.max(1, r.height)) - 0.5) * 2;
      });
      field.addEventListener("mouseleave", function () { st.tx = 0; st.ty = 0; });
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (ents) {
          st.visible = ents[0] ? ents[0].isIntersecting : true;
        }, { threshold: 0.01 });
        io.observe(field);
      }
      return st;
    });

    var lastScrollY = window.scrollY || 0;
    var scrollVel = 0;
    window.addEventListener("scroll", function () {
      var ny = window.scrollY || 0;
      scrollVel = Math.max(-22, Math.min(22, (ny - lastScrollY) * 0.4));
      lastScrollY = ny;
    }, { passive: true });

    var t0 = performance.now();
    function tick(now) {
      var t = (now - t0) / 1000;
      scrollVel *= 0.88;
      var desktop = window.innerWidth >= 1020;

      for (var i = 0; i < stateList.length; i++) {
        var f = stateList[i];
        if (!f.visible) continue;
        f.cx += (f.tx - f.cx) * 0.075;
        f.cy += (f.ty - f.cy) * 0.075;
        for (var j = 0; j < f.nodes.length; j++) {
          var nd = f.nodes[j];
          if (!desktop) {
            nd.el.style.transform = "";
            continue;
          }
          var ox = Math.sin(t * 0.65 + nd.phase) * nd.ampX + Math.cos(t * 0.38 + nd.phase * 1.3) * (nd.ampX * 0.3);
          var oy = Math.cos(t * 0.58 + nd.phase * 1.1) * nd.ampY + Math.sin(t * 0.34 + nd.phase) * (nd.ampY * 0.28) - scrollVel * nd.depth * 0.55;
          var px = f.cx * 16 * nd.depth;
          var py = f.cy * 12 * nd.depth;
          var rx = nd.baseRx - f.cy * 5.5 * nd.depth;
          var ry = nd.baseRy + f.cx * 7.5 * nd.depth;
          nd.el.style.transform =
            "translate3d(" + (ox + px).toFixed(2) + "px," + (oy + py).toFixed(2) + "px,0) " +
            "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* =========================================================================
     SPLIT-PANE LEFT CONTRAST CANVAS ("Eliminated · Typical Retail Stack")
     Contrasts neon retail oscillator slop directly against real TradingView
     capture on the right pane.
     ========================================================================= */
  function drawRetailClutter(cv) {
    if (!cv) return;
    var r = cv.getBoundingClientRect();
    var w = Math.max(260, Math.round(r.width || cv.clientWidth || 560));
    var h = Math.max(180, Math.round(r.height || cv.clientHeight || 320));
    var dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 2));
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    var ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var N = 110;
    var A = [[0,3686],[16,3674],[32,3664],[46,3650],[60,3645],[72,3649],[84,3644],[96,3634],[109,3617.5]];
    var cl = new Array(N), ai = 0, i;
    for (i = 0; i < N; i++) {
      while (ai < A.length - 2 && i >= A[ai + 1][0]) ai++;
      var t = (i - A[ai][0]) / Math.max(1, A[ai + 1][0] - A[ai][0]);
      cl[i] = A[ai][1] + (A[ai + 1][1] - A[ai][1]) * t + Math.sin(i * 1.4) * 2.1 + Math.cos(i * 2.7) * 1.1;
    }
    function ema(a, n) {
      var o = new Array(a.length), k = 2 / (n + 1), p = a[0], j;
      for (j = 0; j < a.length; j++) { p = j ? a[j] * k + p * (1 - k) : a[0]; o[j] = p; }
      return o;
    }
    var aw = 58, pt = 14, pl = 8, oh = Math.round(h * 0.24), pw = w - pl - aw, ph = h - pt - oh - 16;
    var pr = pl + pw, pBot = pt + ph;
    var yOf = function (v) { return pt + ((3696 - v) / 84) * ph; };
    var step = pw / N, xOf = function (idx) { return pl + (idx + 0.5) * step; };
    var sn = function (v) { return Math.round(v) + 0.5; };

    ctx.fillStyle = "#131722";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    ctx.font = '500 9.5px "IBM Plex Mono",monospace';
    ctx.textBaseline = "middle";
    for (var tp = 3620; tp <= 3690; tp += 10) {
      var ty = sn(yOf(tp));
      ctx.beginPath(); ctx.moveTo(pl, ty); ctx.lineTo(pr, ty); ctx.stroke();
      ctx.fillStyle = "#787B86";
      ctx.fillText(tp.toLocaleString("en-US") + ".0", pr + 5, ty);
    }

    [
      [4, 28, 3690, 3670, "rgba(255,64,129,0.22)", "rgba(255,64,129,0.62)"],
      [28, 56, 3668, 3648, "rgba(171,71,188,0.18)", "rgba(171,71,188,0.55)"],
      [54, 88, 3654, 3640, "rgba(0,230,118,0.18)", "rgba(0,230,118,0.55)"],
      [64, 106, 3648, 3620, "rgba(41,182,246,0.16)", "rgba(41,182,246,0.50)"]
    ].forEach(function (z) {
      ctx.fillStyle = z[4];
      ctx.fillRect(xOf(z[0]), yOf(z[2]), xOf(z[1]) - xOf(z[0]), yOf(z[3]) - yOf(z[2]));
      ctx.strokeStyle = z[5];
      ctx.strokeRect(sn(xOf(z[0])), sn(yOf(z[2])), Math.round(xOf(z[1]) - xOf(z[0])), Math.round(yOf(z[3]) - yOf(z[2])));
    });

    [[ema(cl, 5), "#00E676"], [ema(cl, 13), "#FFEA00"], [ema(cl, 26), "#FF4081"], [ema(cl, 44), "#00B0FF"]].forEach(function (e) {
      ctx.strokeStyle = e[1]; ctx.lineWidth = 1.6; ctx.beginPath();
      for (var k = 0; k < N; k++) {
        var ex = xOf(k), ey = yOf(e[0][k]);
        if (!k) ctx.moveTo(ex, ey); else ctx.lineTo(ex, ey);
      }
      ctx.stroke();
    });

    var bw = Math.max(2, Math.floor(step * 0.64));
    for (var ci = 0; ci < N; ci++) {
      var o = ci ? cl[ci - 1] : cl[0] + 1.5, c = cl[ci], bull = c >= o, cx = sn(xOf(ci));
      ctx.strokeStyle = bull ? "#26A69A" : "#EF5350";
      ctx.beginPath(); ctx.moveTo(cx, sn(yOf(Math.max(o, c) + 2.4))); ctx.lineTo(cx, sn(yOf(Math.min(o, c) - 2.4))); ctx.stroke();
      ctx.fillStyle = bull ? "#26A69A" : "#EF5350";
      ctx.fillRect(Math.round(xOf(ci) - bw / 2), Math.round(Math.min(yOf(o), yOf(c))), bw, Math.max(2, Math.round(Math.abs(yOf(c) - yOf(o)))));
    }

    [[14, 1], [36, 1], [58, 1], [70, 1], [82, 1], [98, 1], [104, -1]].forEach(function (f) {
      var fx = xOf(f[0]), fy = yOf(cl[f[0]]) + (f[1] > 0 ? 12 : -12);
      ctx.fillStyle = f[1] > 0 ? "#00E676" : "#FF5252";
      ctx.beginPath();
      if (f[1] > 0) { ctx.moveTo(fx, fy - 6); ctx.lineTo(fx - 4.5, fy + 2); ctx.lineTo(fx + 4.5, fy + 2); }
      else { ctx.moveTo(fx, fy + 6); ctx.lineTo(fx - 4.5, fy - 2); ctx.lineTo(fx + 4.5, fy - 2); }
      ctx.closePath(); ctx.fill();
    });

    var bx = pr - 114, by = pt + 6;
    ctx.fillStyle = "rgba(18,22,33,0.92)";
    ctx.fillRect(bx, by, 106, 56);
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.strokeRect(sn(bx), sn(by), 106, 56);
    ctx.font = '600 8.5px "IBM Plex Mono",monospace';
    [["TREND", "MIXED", "#FFEA00"], ["RSI", "OVERSOLD", "#00E676"], ["SIGNAL", "BUY DIP", "#00E676"], ["TRAPS", "5/5 HIT", "#FF5252"]].forEach(function (rw, idx) {
      ctx.fillStyle = "#9598A1"; ctx.fillText(rw[0], bx + 7, by + 11 + idx * 12);
      ctx.fillStyle = rw[2]; ctx.fillText(rw[1], bx + 52, by + 11 + idx * 12);
    });

    var ot = pBot + 8;
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath(); ctx.moveTo(0, sn(ot)); ctx.lineTo(w, sn(ot)); ctx.stroke();
    ctx.fillStyle = "rgba(171,71,188,0.12)";
    ctx.fillRect(pl, ot + oh * 0.2, pw, oh * 0.6);
    [["#CE93D8", 0.34, 1.3], ["#4FC3F7", 0.56, 1.1]].forEach(function (o) {
      ctx.strokeStyle = o[0]; ctx.lineWidth = o[2]; ctx.beginPath();
      for (var k = 0; k < N; k++) {
        var ox = xOf(k), oy = ot + oh * (0.5 + 0.34 * Math.sin(k * o[1]));
        if (!k) ctx.moveTo(ox, oy); else ctx.lineTo(ox, oy);
      }
      ctx.stroke();
    });
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.beginPath(); ctx.moveTo(sn(pr), 0); ctx.lineTo(sn(pr), h); ctx.stroke();
  }

  /* =========================================================================
     96-SECOND LIVE DESK WALKTHROUGH <dialog> MODAL
     Plays mastered MP4 + synced WebVTT captions; falls back cleanly to real
     TradingView stack WebP chapters if video fails to load.
     ========================================================================= */
  function initWalkthrough() {
    var dlg = document.querySelector("[data-walkthrough-modal]");
    var openBtn = document.getElementById("hm-watch-open");
    if (!dlg || !openBtn || typeof HTMLDialogElement === "undefined") return;

    var closeBtn = dlg.querySelector("[data-walk-close]");
    var vidWrap = dlg.querySelector("[data-walk-video-wrap]");
    var stageWrap = dlg.querySelector("[data-walk-stage]");
    var fbImg = dlg.querySelector("[data-walk-img]");
    var capK = dlg.querySelector("[data-walk-k]");
    var capT = dlg.querySelector("[data-walk-text]");
    var clk = dlg.querySelector("[data-walk-clock]");
    var bar = dlg.querySelector("[data-walk-fill]");
    var playBtn = dlg.querySelector("[data-walk-play]");
    var chBtns = [].slice.call(dlg.querySelectorAll("[data-walk-step]"));

    var CHAPTERS = [
      { mask: 0,  k: "00:00 TO 00:15 · BARE TVC:GOLD 10M", t: "Raw Dec 16 to Dec 24 Gold candles with zero indicators. Retail dip-buyers guess blind through the multi-day sell-off." },
      { mask: 1,  k: "00:15 TO 00:30 · FREE: THE FURNACE", t: "Real copper-amber stop pools at 3,719.2, 3,690.5, 3,662.5, and the 3,567.6 lower floor hit live." },
      { mask: 3,  k: "00:30 TO 00:45 · + THE HINGE", t: "Clustered liquidity zones frame the 3,719 to 3,726 supply barrier and the 3,567 to 3,574 defended fortress floor." },
      { mask: 7,  k: "00:45 TO 01:00 · + THE SOVEREIGN", t: "Dead-flat golden 4-hour primary spine caps the Dec 18 and Dec 21 rallies cleanly at 3,691.5." },
      { mask: 15, k: "01:00 TO 01:15 · + THE GATE", t: "2-color directional flow beam flips coral off 3,663 into 3,568 in full Red + Red alignment with The Ratchet." },
      { mask: 31, k: "01:15 TO 01:30 · + THE RATCHET", t: "Ultra-Long Smooth Macro Ribbon and unmitigated horizontal knuckles trail cleanly down from 3,683 to 3,612." }
    ];

    var mp4Failed = false, mp4Mounted = false;
    var elapsed = 0, playing = false, rafId = 0, lastTs = 0, curStep = -1;

    function fmtClock(sec) {
      var s = Math.max(0, Math.min(90, Math.floor(sec)));
      var m = Math.floor(s / 60), r = s % 60;
      return "0" + m + ":" + (r < 10 ? "0" : "") + r + " / 01:30";
    }
    function renderChapter(stepIdx) {
      var idx = Math.max(0, Math.min(5, stepIdx));
      if (idx !== curStep) {
        curStep = idx;
        if (capK) capK.textContent = CHAPTERS[idx].k;
        if (capT) capT.textContent = CHAPTERS[idx].t;
        if (fbImg) fbImg.src = plateUrl(CHAPTERS[idx].mask);
        chBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", parseInt(b.getAttribute("data-walk-step"), 10) === idx ? "true" : "false");
        });
      }
    }
    function stopLoop() {
      playing = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (playBtn) playBtn.textContent = elapsed >= 89.9 ? "Replay 90s Read" : "Resume";
    }
    function tick(ts) {
      if (!playing || !dlg.open) return;
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.25, (ts - lastTs) / 1000);
      lastTs = ts;
      elapsed = Math.min(90, elapsed + dt);
      var step = Math.min(5, Math.floor(elapsed / 15));
      if (step !== curStep) renderChapter(step);
      if (clk) clk.textContent = fmtClock(elapsed);
      if (bar) bar.style.width = ((elapsed / 90) * 100).toFixed(2) + "%";
      if (elapsed >= 90) { stopLoop(); return; }
      rafId = requestAnimationFrame(tick);
    }
    function startLoop(reset) {
      if (reset || elapsed >= 89.9) elapsed = 0;
      playing = true;
      lastTs = 0;
      if (playBtn) playBtn.textContent = "Pause";
      renderChapter(Math.min(5, Math.floor(elapsed / 15)));
      if (clk) clk.textContent = fmtClock(elapsed);
      if (bar) bar.style.width = ((elapsed / 90) * 100).toFixed(2) + "%";
      rafId = requestAnimationFrame(tick);
    }
    function fallbackToRealPlates() {
      mp4Failed = true;
      if (vidWrap) vidWrap.hidden = true;
      if (stageWrap) stageWrap.hidden = false;
      startLoop(true);
    }
    function launchVideoOrFallback() {
      if (mp4Failed || !vidWrap) { fallbackToRealPlates(); return; }
      if (stageWrap) stageWrap.hidden = true;
      vidWrap.hidden = false;
      var v = vidWrap.querySelector("video");
      if (!mp4Mounted || !v) {
        mp4Mounted = true;
        vidWrap.innerHTML =
          '<video class="ds-walk-video" controls autoplay playsinline preload="metadata" poster="assets/hero-walkthrough-poster.jpg">' +
          '<source src="assets/hero-walkthrough-90s.mp4" type="video/mp4">' +
          '<track kind="captions" src="assets/hero-walkthrough-90s.vtt" srclang="en" label="English" default>' +
          '</video>';
        v = vidWrap.querySelector("video");
        if (v) {
          v.addEventListener("error", fallbackToRealPlates);
          var srcEl = v.querySelector("source");
          if (srcEl) srcEl.addEventListener("error", fallbackToRealPlates);
          v.addEventListener("loadedmetadata", function () {
            try { if (v.textTracks && v.textTracks.length) v.textTracks[0].mode = "showing"; } catch (e) {}
          });
        }
      }
      if (v) {
        try {
          if (v.textTracks && v.textTracks.length) v.textTracks[0].mode = "showing";
          var prm = v.play();
          if (prm && typeof prm.catch === "function") prm.catch(function () {});
        } catch (e) {}
      }
    }

    openBtn.addEventListener("click", function () {
      if (!dlg.open) dlg.showModal();
      curStep = -1;
      setTimeout(launchVideoOrFallback, 15);
      try {
        if (window.goatcounter && typeof window.goatcounter.count === "function") {
          window.goatcounter.count({ path: "modal/watch-90s-desk-read", title: "90s Desk Read modal opened", event: true });
        }
      } catch (e) {}
    });
    if (closeBtn) closeBtn.addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () {
      stopLoop();
      var v = vidWrap && vidWrap.querySelector("video");
      if (v) { try { v.pause(); } catch (e) {} }
      openBtn.focus();
    });
    if (playBtn) playBtn.addEventListener("click", function () { if (playing) stopLoop(); else startLoop(false); });
    chBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var s = parseInt(b.getAttribute("data-walk-step"), 10) || 0;
        elapsed = s * 15;
        curStep = -1;
        renderChapter(s);
        if (clk) clk.textContent = fmtClock(elapsed);
        if (bar) bar.style.width = ((elapsed / 90) * 100).toFixed(2) + "%";
        if (!playing) startLoop(false);
      });
    });
  }

  /* =========================================================================
     23 Dec 2026: 5-SETUP FULL-STACK (4 DESK SUITE + FURNACE) 1R -> 3R POSITION
     SIMULATOR ([data-pb-audit])
     Uses 5 real locked-scale TradingView Supercharts before/after pairs
     (1600x928, zero cartoons, zero C2PA, pixel-calibrated to the real right Y-axis).
     ========================================================================= */
  function initPlaybookAudit() {
    var root = document.querySelector("[data-pb-audit]");
    if (!root) return;
    startBackgroundWarmup();

    var SETUPS = [
      {
        "id": 1,
        "clock": "SETUP 1 OF 5 · TVC:GOLD (15M) · 18 Dec 02:30 UTC",
        "archetype": "Setup 1 of 5 · With-Trend Ribbon-Kiss / Knuckle (-2 · Wave Ride)",
        "question": "Gold 15m closed at 3,683.43 (18 Dec 02:30 UTC) on the exact t=0 bar where The Ratchet fired a Smooth Macro Ribbon-Kiss / Knuckle reclaim (-2) WITH the 4H Fan Spine (3,691.75) and lit Gate flow beam. Project your outer-Ribbon stop.",
        "beforeImg": "assets/playbook-sim/setup1_before.webp",
        "afterImg": "assets/playbook-sim/setup1_after.webp",
        "winningSide": "short",
        "realizedWaveR": 2.1,
        "exitBars": 96,
        "exitPrice": 3651.82,
        "winBars": 96,
        "loseBars": 2,
        "fmtDec": 2,
        "entry": 3683.43,
        "longStop": 3672.41,
        "longSeam": 3673.49,
        "longTarget": 3716.49,
        "longTarget5": 3738.53,
        "shortStop": 3698.45,
        "shortSeam": 3697.37,
        "shortTarget": 3638.35,
        "shortTarget5": 3608.3,
        "longRiskAtr": 1.22,
        "shortRiskAtr": 1.66,
        "decX": 49.267,
        "maskX": 49.491,
        "exitX": 89.007,
        "endX": 93.975,
        "entryY": 42.045,
        "exitY": 64.801,
        "longStopY": 49.98,
        "longSeamY": 49.199,
        "longTargetY": 18.243,
        "longTarget5Y": 2.375,
        "shortStopY": 31.228,
        "shortSeamY": 32.009,
        "shortTargetY": 74.497,
        "shortTarget5Y": 96.132,
        "blindSpot": "fading or missing an exact t=0 with-trend Ribbon-Kiss ignition",
        "winTitle": "SHORT rode +2.10R to confirmed outer Macro Ribbon close exit (3,651.82) in 96 bars.",
        "lossTitle": "Missed or fought confirmed SHORT Ribbon-Kiss ignition (+2.10R wave to 3,651.82).",
        "winBullets": [
          "<b>Exact t=0 With-Trend Ignition (-2):</b> The Ratchet fired a Smooth Macro Ribbon-Kiss / Knuckle reclaim on confirmed close at 3,683.43 WITH the 4H Fan Spine (3,691.75) and lit Gate flow beam.",
          "<b>Outer-Ribbon Protective Stop (1.66 ATR):</b> Initial -1.0R tucked directly above the upper outer Macro Ribbon seam (3,697.37 -> 3,698.45), zero wide guesswork.",
          "<b>Wave-Carry Exit on Outer Ribbon Close:</b> Held bar by bar with zero fixed cap until confirmed outer Wide Macro Ribbon close exit at 3,651.82 (+2.10R in 96 bars)."
        ],
        "lossBullets": [
          "<b>Why LONG looked tempting:</b> Prior pullback bars into the Ribbon tempted fading instead of waiting for with-trend ignition.",
          "<b>Which tools aligned SHORT:</b> 4H Fan Spine (3,691.75), open Hinge liquidity lane, lit Gate flow beam, and exact t=0 Ratchet trigger (-2).",
          "<b>The Sniper rule:</b> Strike strictly at t=0 with the 4H Fan Spine, tuck -1R outside the outer Macro Ribbon, and ride to confirmed Ribbon close exit."
        ]
      },
      {
        "id": 2,
        "clock": "SETUP 2 OF 5 · TVC:GOLD (15M) · 2 Dec 10:00 UTC",
        "archetype": "Setup 2 of 5 · With-Trend Ribbon-Kiss / Knuckle (+2 · Wave Ride)",
        "question": "Gold 15m closed at 3,624.00 (2 Dec 10:00 UTC) on the exact t=0 bar where The Ratchet fired a Smooth Macro Ribbon-Kiss / Knuckle reclaim (+2) WITH the 4H Fan Spine (3,611.88) and lit Gate flow beam. Project your outer-Ribbon stop.",
        "beforeImg": "assets/playbook-sim/setup2_before.webp",
        "afterImg": "assets/playbook-sim/setup2_after.webp",
        "winningSide": "long",
        "realizedWaveR": 8.49,
        "exitBars": 96,
        "exitPrice": 3741.39,
        "winBars": 96,
        "loseBars": 2,
        "fmtDec": 2,
        "entry": 3624.0,
        "longStop": 3610.18,
        "longSeam": 3611.09,
        "longTarget": 3665.47,
        "longTarget5": 3693.11,
        "shortStop": 3633.28,
        "shortSeam": 3632.36,
        "shortTarget": 3596.17,
        "shortTarget5": 3577.62,
        "longRiskAtr": 1.82,
        "shortRiskAtr": 1.22,
        "decX": 49.267,
        "maskX": 49.491,
        "exitX": 89.007,
        "endX": 93.975,
        "entryY": 65.123,
        "exitY": 27.901,
        "longStopY": 69.507,
        "longSeamY": 69.217,
        "longTargetY": 51.974,
        "longTarget5Y": 43.208,
        "shortStopY": 62.182,
        "shortSeamY": 62.472,
        "shortTargetY": 73.947,
        "shortTarget5Y": 79.83,
        "blindSpot": "fading or missing an exact t=0 with-trend Ribbon-Kiss ignition",
        "winTitle": "LONG rode +8.49R to confirmed outer Macro Ribbon close exit (3,741.39) in 96 bars.",
        "lossTitle": "Missed or fought confirmed LONG Ribbon-Kiss ignition (+8.49R wave to 3,741.39).",
        "winBullets": [
          "<b>Exact t=0 With-Trend Ignition (+2):</b> The Ratchet fired a Smooth Macro Ribbon-Kiss / Knuckle reclaim on confirmed close at 3,624.00 WITH the 4H Fan Spine (3,611.88) and lit Gate flow beam.",
          "<b>Outer-Ribbon Protective Stop (1.82 ATR):</b> Initial -1.0R tucked directly under lower outer Macro Ribbon seam (3,611.09 -> 3,610.18), zero wide guesswork.",
          "<b>Wave-Carry Exit on Outer Ribbon Close:</b> Held bar by bar with zero fixed cap until confirmed outer Wide Macro Ribbon close exit at 3,741.39 (+8.49R in 96 bars)."
        ],
        "lossBullets": [
          "<b>Why SHORT looked tempting:</b> Prior pullback bars into the Ribbon tempted fading instead of waiting for with-trend ignition.",
          "<b>Which tools aligned LONG:</b> 4H Fan Spine (3,611.88), open Hinge liquidity lane, lit Gate flow beam, and exact t=0 Ratchet trigger (+2).",
          "<b>The Sniper rule:</b> Strike strictly at t=0 with the 4H Fan Spine, tuck -1R outside the outer Macro Ribbon, and ride to confirmed Ribbon close exit."
        ]
      },
      {
        "id": 3,
        "clock": "SETUP 3 OF 5 · COMEX:GC1 (15M) · 2 Dec 10:00 UTC",
        "archetype": "Setup 3 of 5 · Smooth Macro Ribbon Shelf Reload (LONG · Wave Ride)",
        "question": "Gold Fut 15m pulled back, physically defended the Tight Macro Ribbon (3,650.39, 0.00 ATR) inside outer Wide (3,637.44), and closed back with the 4H Fan (3,612.81) and lit Gate flow beam at 3,649.20. Project your stop.",
        "beforeImg": "assets/playbook-sim/setup3_before.webp",
        "afterImg": "assets/playbook-sim/setup3_after.webp",
        "winningSide": "long",
        "realizedWaveR": 9.41,
        "exitBars": 96,
        "exitPrice": 3767.9,
        "winBars": 96,
        "loseBars": 2,
        "fmtDec": 2,
        "entry": 3649.2,
        "longStop": 3636.59,
        "longSeam": 3637.44,
        "longTarget": 3687.03,
        "longTarget5": 3712.25,
        "shortStop": 3652.37,
        "shortSeam": 3650.39,
        "shortTarget": 3639.69,
        "shortTarget5": 3633.35,
        "longRiskAtr": 1.79,
        "shortRiskAtr": 0.45,
        "decX": 49.867,
        "maskX": 50.093,
        "exitX": 90.106,
        "endX": 95.136,
        "entryY": 65.032,
        "exitY": 27.538,
        "longStopY": 69.015,
        "longSeamY": 68.748,
        "longTargetY": 53.083,
        "longTarget5Y": 45.117,
        "shortStopY": 64.03,
        "shortSeamY": 64.657,
        "shortTargetY": 68.037,
        "shortTarget5Y": 70.04,
        "blindSpot": "fading or missing a confirmed Macro Ribbon shelf reload",
        "winTitle": "LONG rode +9.41R to confirmed outer Macro Ribbon close exit (3,767.90) in 96 bars.",
        "lossTitle": "Missed or fought confirmed LONG Macro Ribbon shelf reload (+9.41R wave to 3,767.90).",
        "winBullets": [
          "<b>Smooth Macro Ribbon Shelf Defense:</b> Pullback tested within 0.00 ATR of inner Tight Ribbon (3,650.39), held outer Wide (3,637.44), and closed back with trend at 3,649.20.",
          "<b>Outer-Ribbon Stop (1.79 ATR):</b> Initial -1.0R tucked under lower outer Macro Ribbon seam (3,637.44 -> 3,636.59) with aligned 4H Fan (3,612.81) and lit Gate flow beam.",
          "<b>Dynamic Wave-Carry Exit:</b> Held cleanly until the first confirmed bar closed back across the outer Wide Macro Ribbon at 3,767.90 (+9.41R in 96 bars)."
        ],
        "lossBullets": [
          "<b>Why SHORT or hesitation tempted traders:</b> The routine pullback into the Macro Ribbon looked like trend exhaustion.",
          "<b>Which tools confirmed LONG:</b> 4H Fan Spine (3,612.81), open Hinge liquidity runway, and lit Gate flow stayed aligned.",
          "<b>The Sniper rule:</b> Never reload in mid-air; reload strictly once the Macro Ribbon shelf holds and reclaims with trend."
        ]
      },
      {
        "id": 4,
        "clock": "SETUP 4 OF 5 · COMEX:GC1 (10M) · 18 Dec 08:00 UTC",
        "archetype": "Setup 4 of 5 · Counter-Fan Trap Against 4H Spine (Stand Down 0.00R)",
        "question": "Gold Fut 10m closed at 3,691.60 (18 Dec 08:00 UTC) as The Ratchet reclaimed 3,689.70 AGAINST the prevailing 4H Fan Spine (3,714.87). Long, Short, or Stand Down?",
        "beforeImg": "assets/playbook-sim/setup4_before.webp",
        "afterImg": "assets/playbook-sim/setup4_after.webp",
        "winningSide": "flat",
        "realizedWaveR": -1.0,
        "exitBars": 6,
        "exitPrice": 3680.05,
        "winBars": 6,
        "loseBars": 6,
        "fmtDec": 2,
        "entry": 3691.6,
        "longStop": 3680.05,
        "longSeam": 3680.65,
        "longTarget": 3726.26,
        "longTarget5": 3749.37,
        "shortStop": 3697.75,
        "shortSeam": 3697.14,
        "shortTarget": 3673.16,
        "shortTarget5": 3660.87,
        "longRiskAtr": 2.29,
        "shortRiskAtr": 1.22,
        "decX": 62.04,
        "maskX": 62.382,
        "exitX": 65.846,
        "endX": 95.028,
        "entryY": 49.273,
        "exitY": 57.304,
        "longStopY": 57.304,
        "longSeamY": 56.883,
        "longTargetY": 25.182,
        "longTarget5Y": 9.121,
        "shortStopY": 45.002,
        "shortSeamY": 45.422,
        "shortTargetY": 62.086,
        "shortTarget5Y": 70.628,
        "blindSpot": "taking counter-Fan triggers against the prevailing 4H Spine",
        "winTitle": "STAND DOWN (0.00R SAVED): Refused counter-Fan LONG lure fighting 4H Spine (3,714.87).",
        "lossTitle": "COUNTER-FAN PROCESS FAULT (-1.00R): Fighting the prevailing 4H Fan Spine (3,714.87) failed.",
        "winBullets": [
          "<b>Snipers Only Trade With The 4H Fan:</b> The 4H Fan Spine (3,714.87) firmly opposed this LONG reclaim at 3,691.60.",
          "<b>Counter-Trend Impatience Veto:</b> A Ratchet reclaim (3,689.70) fighting macro 4H gravity is a trap, never an A+ setup.",
          "<b>Capital Preserved (0.00R):</b> Standing flat avoided a counter-trend stop sweep and kept dry powder for with-trend ignition."
        ],
        "lossBullets": [
          "<b>Why LONG looked tempting:</b> Local candle momentum reclaimed 3,689.70, making the counter-trend bounce look loud.",
          "<b>Which tool vetoed it:</b> The prevailing 4H Fan Spine (3,714.87) stood squarely against the move.",
          "<b>The Sniper rule:</b> Only strike Ribbon-Kiss and horizontal knuckle triggers aligned WITH the prevailing 4H Fan Spine."
        ]
      },
      {
        "id": 5,
        "clock": "SETUP 5 OF 5 · CME_MINI:ES1 (15M) · 23 Dec 14:30 UTC",
        "archetype": "Setup 5 of 5 · Cross-Market Default Settings (S&P 500 15m · +2)",
        "question": "Identical Gold default settings on S&P 500 15m: exact t=0 Smooth Macro Ribbon-Kiss (+2) at 7,411.00 WITH the 4H Fan Spine (7,267.29) and lit Gate flow beam. Strike or Stand Down?",
        "beforeImg": "assets/playbook-sim/setup5_before.webp",
        "afterImg": "assets/playbook-sim/setup5_after.webp",
        "winningSide": "long",
        "realizedWaveR": 1.48,
        "exitBars": 96,
        "exitPrice": 7494.75,
        "winBars": 96,
        "loseBars": 2,
        "fmtDec": 2,
        "entry": 7411.0,
        "longStop": 7354.35,
        "longSeam": 7355.58,
        "longTarget": 7580.95,
        "longTarget5": 7694.24,
        "shortStop": 7423.45,
        "shortSeam": 7422.22,
        "shortTarget": 7373.65,
        "shortTarget5": 7348.75,
        "longRiskAtr": 5.55,
        "shortRiskAtr": 1.22,
        "decX": 50.0,
        "maskX": 50.227,
        "exitX": 90.35,
        "endX": 94.553,
        "entryY": 53.904,
        "exitY": 18.382,
        "longStopY": 77.931,
        "longSeamY": 77.411,
        "longTargetY": -18.177,
        "longTarget5Y": -66.231,
        "shortStopY": 48.624,
        "shortSeamY": 49.143,
        "shortTargetY": 69.744,
        "shortTarget5Y": 80.305,
        "blindSpot": "fading or missing an exact t=0 with-trend Ribbon-Kiss ignition",
        "winTitle": "LONG rode +1.48R to confirmed outer Macro Ribbon close exit (7,494.75) in 96 bars.",
        "lossTitle": "Missed or fought confirmed LONG Ribbon-Kiss ignition (+1.48R wave to 7,494.75).",
        "winBullets": [
          "<b>Exact t=0 With-Trend Ignition (+2):</b> The Ratchet fired a Smooth Macro Ribbon-Kiss / Knuckle reclaim on confirmed close at 7,411.00 WITH the 4H Fan Spine (7,267.29) and lit Gate flow beam.",
          "<b>Outer-Ribbon Protective Stop (5.55 ATR):</b> Initial -1.0R tucked directly under lower outer Macro Ribbon seam (7,355.58 -> 7,354.35), zero wide guesswork.",
          "<b>Wave-Carry Exit on Outer Ribbon Close:</b> Held bar by bar with zero fixed cap until confirmed outer Wide Macro Ribbon close exit at 7,494.75 (+1.48R in 96 bars)."
        ],
        "lossBullets": [
          "<b>Why SHORT looked tempting:</b> Prior pullback bars into the Ribbon tempted fading instead of waiting for with-trend ignition.",
          "<b>Which tools aligned LONG:</b> 4H Fan Spine (7,267.29), open Hinge liquidity lane, lit Gate flow beam, and exact t=0 Ratchet trigger (+2).",
          "<b>The Sniper rule:</b> Strike strictly at t=0 with the 4H Fan Spine, tuck -1R outside the outer Macro Ribbon, and ride to confirmed Ribbon close exit."
        ]
      }
    ];

    var modeBtns = [].slice.call(root.querySelectorAll("[data-pb-mode]"));
    var auditPane = root.querySelector("[data-pb-pane='audit']");
    var sandboxPane = root.querySelector("[data-pb-pane='sandbox']");
    var imgA = root.querySelector("[data-pba-img-a]");
    var imgB = root.querySelector("[data-pba-img-b]");
    var clockEl = root.querySelector("[data-pba-clock]");
    var archEl = root.querySelector("[data-pbs-archetype]");
    var dotsWrap = root.querySelector("[data-pbs-dots]");
    var qEl = root.querySelector("[data-pba-q]");
    var stepA = root.querySelector("[data-pbs-step-a]");
    var stepB = root.querySelector("[data-pbs-step-b]");
    var stepC = root.querySelector("[data-pbs-step-c]");
    var btnLong = root.querySelector("[data-pbs-pick='long']");
    var btnShort = root.querySelector("[data-pbs-pick='short']");
    var btnFlat = root.querySelector("[data-pbs-pick='flat']");
    var runBtn = root.querySelector("[data-pbs-run]");
    var projEl = root.querySelector("[data-pbs-proj]");
    var pillEl = root.querySelector("[data-pbs-pill]");
    var resTitleEl = root.querySelector("[data-pbs-res-title]");
    var coachEl = root.querySelector("[data-pbs-coach]");
    var flipBtn = root.querySelector("[data-pbs-flip]");
    var nextBtn = root.querySelector("[data-pbs-next]");
    var scoreEl = root.querySelector("[data-pba-score]");
    var finalNoteEl = root.querySelector("[data-pbs-final-note]");
    var ctaLink = root.querySelector("[data-pbs-cta]");
    var replayBtn = root.querySelector("[data-pbs-replay]");
    var veilEl = root.querySelector("[data-pbs-veil]");
    var posWrap = root.querySelector("[data-pbs-pos]");
    var swingLine = root.querySelector("[data-pbs-swing-line]");
    var swingTick = root.querySelector("[data-pbs-swing-tick]");
    var swingRing = root.querySelector("[data-pbs-swing-ring]");
    var rewardEl = root.querySelector("[data-pbs-reward]");
    var riskEl = root.querySelector("[data-pbs-risk]");
    var entryEl = root.querySelector("[data-pbs-entry]");
    var exitLine = root.querySelector("[data-pbs-exit-line]");
    var tick3r = root.querySelector("[data-pbs-tick-3r]");
    var tick5r = root.querySelector("[data-pbs-tick-5r]");
    var tagReward = root.querySelector("[data-pbs-tag-reward]");
    var tagRisk = root.querySelector("[data-pbs-tag-risk]");
    var tagEntry = root.querySelector("[data-pbs-tag-entry]");
    if (!imgA || !imgB || !btnLong || !btnShort || !runBtn) return;

    var idx = 0;
    var selectedSide = "";
    var displaySide = "";
    var revealed = false;
    var startedTracked = false;
    var frontA = true;
    var curSrc = imgA.getAttribute("src") || "";
    var outcomes = [null, null, null, null, null];
    var rHistory = [0, 0, 0, 0, 0];

    /* Warm setup1..5 WebP plates quietly */
    SETUPS.forEach(function (s) { warmUrl(s.beforeImg); warmUrl(s.afterImg); });

    function fireGC(path, title) {
      try {
        if (window.goatcounter && typeof window.goatcounter.count === "function") {
          window.goatcounter.count({ path: path, title: title, event: true });
        }
      } catch (e) {}
    }

    function fmtPx(val, dec) {
      var d = typeof dec === "number" ? dec : 2;
      return Number(val).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    }

    function clampPct(v, lo, hi) {
      return Math.max(lo, Math.min(hi, v));
    }

    function swapImage(url, altText) {
      if (url === curSrc) return;
      curSrc = url;
      var inc = frontA ? imgB : imgA;
      var out = frontA ? imgA : imgB;
      if (altText) inc.setAttribute("alt", altText);
      function done() {
        inc.classList.add("is-front");
        out.classList.remove("is-front");
        frontA = !frontA;
      }
      if (inc.getAttribute("src") === url && inc.complete && inc.naturalWidth > 0) { done(); return; }
      inc.onload = done;
      inc.src = url;
      if (inc.complete && inc.naturalWidth > 0) done();
    }

    function updateDots() {
      if (!dotsWrap) return;
      var ds = [].slice.call(dotsWrap.querySelectorAll(".pbs-dot"));
      ds.forEach(function (d, i) {
        if (outcomes[i] === "win") d.setAttribute("data-st", "win");
        else if (outcomes[i] === "loss") d.setAttribute("data-st", "loss");
        else if (i === idx && stepC && stepC.hidden) d.setAttribute("data-st", "cur");
        else d.setAttribute("data-st", "todo");
      });
    }

    function renderPositionBox(st, side, forceWin) {
      if (!posWrap || !rewardEl || !riskEl || !entryEl) return;
      if (!side || side === "flat") {
        posWrap.hidden = true;
        if (exitLine) exitLine.hidden = true;
        if (tick3r) tick3r.hidden = true;
        if (tick5r) tick5r.hidden = true;
        return;
      }
      var isLong = side === "long";
      var leftPct = st.decX;
      var fullW = Math.max(14, st.endX - st.decX);
      var entryY = st.entryY;
      var stopY = isLong ? st.longStopY : st.shortStopY;
      var seamY = isLong ? (typeof st.longSeamY === "number" ? st.longSeamY : stopY) : (typeof st.shortSeamY === "number" ? st.shortSeamY : stopY);
      var stopPx = isLong ? st.longStop : st.shortStop;
      var isPostWave = (revealed || forceWin) && (side === st.winningSide) && (st.winningSide !== "flat") && (typeof st.exitX === "number") && (typeof st.exitY === "number");
      var widthPct = isPostWave ? Math.max(5.5, Math.min(fullW, st.exitX - leftPct)) : fullW;
      var waveEndY = isPostWave
        ? st.exitY
        : clampPct(isLong ? (typeof st.longTarget5Y === "number" ? st.longTarget5Y : st.longTargetY) : (typeof st.shortTarget5Y === "number" ? st.shortTarget5Y : st.shortTargetY), 3.5, 95.5);

      var rewTop = Math.min(entryY, waveEndY);
      var rewH = Math.max(2.4, Math.abs(entryY - waveEndY));
      var rskTop = Math.min(entryY, stopY);
      var rskH = Math.max(1.8, Math.abs(entryY - stopY));

      var dlX = Math.max(4.0, leftPct - 2.8);
      if (swingLine && swingRing) {
        swingLine.style.left = dlX.toFixed(3) + "%";
        swingLine.style.width = Math.max(0.8, leftPct - dlX).toFixed(3) + "%";
        swingLine.style.top = stopY.toFixed(3) + "%";
        swingLine.hidden = false;
        swingRing.style.left = dlX.toFixed(3) + "%";
        swingRing.style.top = seamY.toFixed(3) + "%";
        swingRing.hidden = false;
        if (swingTick) {
          swingTick.style.left = dlX.toFixed(3) + "%";
          swingTick.style.top = Math.min(stopY, seamY).toFixed(3) + "%";
          swingTick.style.height = Math.max(0.4, Math.abs(stopY - seamY)).toFixed(3) + "%";
          swingTick.hidden = false;
        }
      }

      rewardEl.classList.toggle("is-open-wave", !isPostWave);
      rewardEl.style.left = leftPct.toFixed(3) + "%";
      rewardEl.style.width = widthPct.toFixed(3) + "%";
      rewardEl.style.top = rewTop.toFixed(3) + "%";
      rewardEl.style.height = rewH.toFixed(3) + "%";

      riskEl.style.left = leftPct.toFixed(3) + "%";
      riskEl.style.width = widthPct.toFixed(3) + "%";
      riskEl.style.top = rskTop.toFixed(3) + "%";
      riskEl.style.height = rskH.toFixed(3) + "%";

      entryEl.style.left = leftPct.toFixed(3) + "%";
      entryEl.style.width = widthPct.toFixed(3) + "%";
      entryEl.style.top = entryY.toFixed(3) + "%";

      if (exitLine) {
        if (isPostWave) {
          var exTop = Math.min(entryY, waveEndY, stopY);
          var exBot = Math.max(entryY, waveEndY, stopY);
          exitLine.style.left = st.exitX.toFixed(3) + "%";
          exitLine.style.top = Math.max(2, exTop - 1.5).toFixed(3) + "%";
          exitLine.style.height = Math.min(96, Math.max(10, exBot - exTop + 3.0)).toFixed(3) + "%";
          exitLine.hidden = false;
        } else {
          exitLine.hidden = true;
        }
      }

      var t3Y = isLong ? st.longTargetY : st.shortTargetY;
      var t5Y = isLong ? st.longTarget5Y : st.shortTarget5Y;
      if (tick3r) {
        if (typeof t3Y === "number" && t3Y > 3.5 && t3Y < 94.5) {
          tick3r.style.left = leftPct.toFixed(3) + "%";
          tick3r.style.width = widthPct.toFixed(3) + "%";
          tick3r.style.top = t3Y.toFixed(3) + "%";
          tick3r.hidden = false;
        } else tick3r.hidden = true;
      }
      if (tick5r) {
        if (typeof t5Y === "number" && t5Y > 3.5 && t5Y < 94.5) {
          tick5r.style.left = leftPct.toFixed(3) + "%";
          tick5r.style.width = widthPct.toFixed(3) + "%";
          tick5r.style.top = t5Y.toFixed(3) + "%";
          tick5r.hidden = false;
        } else tick5r.hidden = true;
      }

      var compact = window.innerWidth < 600;
      var tagLeft = (leftPct + 0.6).toFixed(3) + "%";
      if (tagReward) {
        if (isPostWave) {
          var wR = Number(st.realizedWaveR || 3.0);
          var eb = Number(st.exitBars || st.winBars || 0);
          tagReward.textContent = compact
            ? ("DL EXIT +" + wR.toFixed(2) + "R")
            : ("DUAL-LINE EXIT · +" + wR.toFixed(2) + "R (" + eb + " BARS · " + fmtPx(st.exitPrice, st.fmtDec) + ")");
        } else {
          tagReward.textContent = compact
            ? "WAVE RIDE (DL EXIT)"
            : "WAVE RIDE (3R / 5R+ · EXIT ON DUAL-LINE CLOSE)";
        }
        tagReward.style.left = tagLeft;
        tagReward.style.top = Math.max(2.5, Math.min(88, isLong ? (rewTop + 1.2) : (rewTop + rewH - (compact ? 6.8 : 5.2)))).toFixed(3) + "%";
      }
      if (tagRisk) {
        var dlW = isLong ? "UNDER DUAL-LINE" : "ABOVE DUAL-LINE";
        tagRisk.textContent = compact
          ? ("-1R DL " + fmtPx(stopPx, st.fmtDec))
          : ("STOP -1.0R · " + dlW + " (" + fmtPx(stopPx, st.fmtDec) + ")");
        tagRisk.style.left = tagLeft;
        tagRisk.style.top = Math.max(2.5, Math.min(90, isLong ? (rskTop + rskH + 0.8) : (rskTop - (compact ? 6.4 : 4.8)))).toFixed(3) + "%";
      }
      if (tagEntry) {
        tagEntry.textContent = compact ? fmtPx(st.entry, st.fmtDec) : ("ENTRY · " + fmtPx(st.entry, st.fmtDec));
        tagEntry.style.left = (Math.max(4, leftPct - (compact ? 17.5 : 15.5))).toFixed(3) + "%";
        tagEntry.style.top = entryY.toFixed(3) + "%";
      }
      posWrap.hidden = false;
    }

    function renderSetup() {
      var st = SETUPS[idx];
      selectedSide = "";
      displaySide = "";
      revealed = false;
      if (clockEl) clockEl.textContent = st.clock;
      if (archEl) archEl.textContent = st.archetype;
      if (qEl) { qEl.textContent = st.question; qEl.hidden = false; }
      btnLong.setAttribute("aria-pressed", "false");
      btnShort.setAttribute("aria-pressed", "false");
      if (btnFlat) btnFlat.setAttribute("aria-pressed", "false");
      runBtn.disabled = true;
      runBtn.textContent = "Run Dual-Line Wave Reveal \u2192";
      if (projEl) projEl.textContent = "Tap Long Sniper, Short Sniper, or Stand Down (0R) to project your Dual-Line Band -1R stop and open wave-ride zone onto the real price scale.";
      if (stepA) stepA.hidden = false;
      if (stepB) stepB.hidden = true;
      if (stepC) stepC.hidden = true;
      if (veilEl) {
        veilEl.style.left = (st.maskX + 1.4).toFixed(2) + "%";
        veilEl.hidden = false;
      }
      renderPositionBox(st, "", false);
      swapImage(st.beforeImg, "Real TradingView Supercharts capture of " + st.clock + " before resolution");
      updateDots();
    }

    function pickSide(side) {
      if (revealed) return;
      var st = SETUPS[idx];
      selectedSide = side;
      displaySide = side;
      if (!startedTracked) {
        startedTracked = true;
        fireGC("playbook-sim/start", "Playbook 5-Setup Sniper Simulator Started");
      }
      btnLong.setAttribute("aria-pressed", side === "long" ? "true" : "false");
      btnShort.setAttribute("aria-pressed", side === "short" ? "true" : "false");
      if (btnFlat) btnFlat.setAttribute("aria-pressed", side === "flat" ? "true" : "false");
      runBtn.disabled = false;

      if (side === "flat") {
        runBtn.textContent = "Stand Down & Reveal Bars \u2192";
        if (projEl) projEl.textContent = "STAND DOWN (0.00R) armed: refusing risk against prevailing Fan structure. Reveal subsequent bars to verify.";
        renderPositionBox(st, "", false);
        return;
      }

      runBtn.textContent = "Run Dual-Line Wave Reveal \u2192";
      var stopPx = side === "long" ? st.longStop : st.shortStop;
      var riskPts = Math.abs(st.entry - stopPx);
      var riskAtr = side === "long" ? st.longRiskAtr : st.shortRiskAtr;
      var dlLbl = side === "long" ? "under lower Dual-Line seam" : "above upper Dual-Line seam";
      if (projEl) {
        projEl.textContent = (side === "long" ? "LONG SNIPER" : "SHORT SNIPER") + " projected: Entry " + fmtPx(st.entry, st.fmtDec) +
          " · -1R Stop " + fmtPx(stopPx, st.fmtDec) + " (" + dlLbl + ", " + Number(riskAtr).toFixed(2) + " ATR / " + fmtPx(riskPts, st.fmtDec) +
          " risk) · Wave Ride until confirmed close across Dual-Line Band.";
      }
      renderPositionBox(st, side, false);
    }

    function revealSetup() {
      if (!selectedSide || revealed) return;
      var st = SETUPS[idx];
      revealed = true;
      var isWin = selectedSide === st.winningSide;
      var wR = Number(st.realizedWaveR || 0);
      var rGain = 0;
      if (st.winningSide === "flat") {
        rGain = isWin ? 0.0 : -1.0;
      } else {
        rGain = isWin ? wR : (selectedSide === "flat" ? 0.0 : -1.0);
      }
      outcomes[idx] = isWin ? "win" : "loss";
      rHistory[idx] = rGain;
      if (veilEl) veilEl.hidden = true;
      swapImage(st.afterImg, "Real TradingView Supercharts capture of " + st.clock + " after wave-ride resolution");
      renderPositionBox(st, selectedSide, false);
      if (stepA) stepA.hidden = true;
      if (pillEl) {
        if (st.winningSide === "flat" && isWin) {
          pillEl.setAttribute("data-out", "flat");
          pillEl.textContent = "0.00R CAPITAL SAVED · COUNTER-FAN TRAP REFUSED";
        } else if (isWin) {
          pillEl.setAttribute("data-out", "win");
          pillEl.textContent = "+" + wR.toFixed(2) + "R DUAL-LINE WAVE EXIT (" + st.exitBars + " BARS)";
        } else if (selectedSide === "flat") {
          pillEl.setAttribute("data-out", "loss");
          pillEl.textContent = "MISSED +" + wR.toFixed(2) + "R WITH-TREND WAVE (0.00R)";
        } else {
          pillEl.setAttribute("data-out", "loss");
          pillEl.textContent = st.winningSide === "flat" ? "COUNTER-FAN PROCESS FAULT (-1.00R)" : "-1.00R STOPPED OUT AT DUAL-LINE";
        }
      }
      if (resTitleEl) resTitleEl.textContent = isWin ? st.winTitle : st.lossTitle;
      if (coachEl) {
        var bullets = isWin ? st.winBullets : st.lossBullets;
        coachEl.innerHTML = bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("");
      }
      if (flipBtn) {
        flipBtn.hidden = isWin || st.winningSide === "flat";
        flipBtn.setAttribute("aria-pressed", "false");
        if (st.winningSide !== "flat") {
          flipBtn.textContent = "View Winning +" + wR.toFixed(1) + "R Wave (" + st.winningSide.toUpperCase() + ")";
        }
      }
      if (nextBtn) nextBtn.textContent = idx < SETUPS.length - 1 ? "Next Setup \u2192" : "View 5-Setup Scorecard \u2192";
      if (stepB) stepB.hidden = false;
      updateDots();
    }

    function showScorecard() {
      var wins = 0, netR = 0, missed = [];
      for (var i = 0; i < SETUPS.length; i++) {
        netR += Number(rHistory[i] || 0);
        if (outcomes[i] === "win") wins++;
        else missed.push(SETUPS[i].blindSpot);
      }
      var sign = netR >= 0 ? "+" : "";
      if (clockEl) clockEl.textContent = "SCORECARD · 5 REAL SNIPER WAVE-RIDE SETUPS COMPLETE";
      if (archEl) archEl.textContent = "5 of 5 Setups Audited · Dual-Line Band Stop & Wave-Ride Summary";
      if (qEl) qEl.hidden = true;
      if (stepA) stepA.hidden = true;
      if (stepB) stepB.hidden = true;
      if (scoreEl) scoreEl.textContent = wins + "/5 Hit · " + sign + netR.toFixed(2) + "R Net (Realized Dual-Line Exits)";
      if (finalNoteEl) {
        if (missed.length === 0) {
          finalNoteEl.textContent = "Clean 5/5 Sniper sweep (" + sign + netR.toFixed(2) + "R realized). You struck strictly at exact t=0 with-trend Dual-Line ignitions, refused the counter-Fan crossover trap, and rode every wave cleanly to Dual-Line close exit.";
        } else {
          finalNoteEl.textContent = "Recurring blind spot spotted: " + missed.slice(0, 2).join(" and ") +
            ". Put all four Desk Suite tools directly on your live TradingView chart so with-trend bar-close structure governs every entry and Dual-Line exit.";
        }
      }
      if (stepC) stepC.hidden = false;
      updateDots();
      if (window.Refcarry && typeof window.Refcarry.fireEvent === "function") {
        window.Refcarry.fireEvent("playbook-sim-complete", "Playbook 5-Setup Sniper Scorecard Complete");
      } else {
        fireGC("ev/playbook-sim-complete/direct", "Playbook 5-Setup Sniper Scorecard Complete");
      }
    }

    btnLong.addEventListener("click", function () { pickSide("long"); });
    btnShort.addEventListener("click", function () { pickSide("short"); });
    if (btnFlat) btnFlat.addEventListener("click", function () { pickSide("flat"); });
    runBtn.addEventListener("click", revealSetup);
    if (flipBtn) {
      flipBtn.addEventListener("click", function () {
        var st = SETUPS[idx];
        var showingWin = displaySide === st.winningSide;
        displaySide = showingWin ? selectedSide : st.winningSide;
        renderPositionBox(st, displaySide, !showingWin);
        flipBtn.setAttribute("aria-pressed", showingWin ? "false" : "true");
        var wR = Number(st.realizedWaveR || 3).toFixed(1);
        flipBtn.textContent = showingWin
          ? ("View Winning +" + wR + "R Wave (" + st.winningSide.toUpperCase() + ")")
          : ("Back to Your Position (" + selectedSide.toUpperCase() + ")");
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (idx < SETUPS.length - 1) { idx++; renderSetup(); }
        else showScorecard();
      });
    }
    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        idx = 0;
        outcomes = [null, null, null, null, null];
        rHistory = [0, 0, 0, 0, 0];
        renderSetup();
      });
    }
    if (ctaLink) {
      ctaLink.addEventListener("click", function () {
        if (window.Refcarry && typeof window.Refcarry.fireEvent === "function") {
          window.Refcarry.fireEvent("playbook-to-start", "Playbook 5-Setup Scorecard Trial CTA Click");
        } else {
          fireGC("ev/playbook-to-start/direct", "Playbook 5-Setup Scorecard Trial CTA Click");
        }
      });
    }
    modeBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.getAttribute("data-pb-mode");
        modeBtns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        if (auditPane) auditPane.hidden = m !== "audit";
        if (sandboxPane) sandboxPane.hidden = m !== "sandbox";
      });
    });

    renderSetup();
  }

  function init() {
    initRealTVStages();
    initPlaybookAudit();
    initScrollAssembly();
    initRealBentoDeck();
    initKineticFields();
    initWalkthrough();

    var sr = document.getElementById("hm-split-retail");
    if (sr) {
      drawRetailClutter(sr);
      window.addEventListener("resize", function () { drawRetailClutter(sr); });
    }
    var splitToggle = document.querySelector("[data-split-toggle]");
    var splitImg = document.getElementById("hm-split-pure-img");
    if (splitToggle && splitImg) {
      var showFull = true;
      splitToggle.addEventListener("click", function () {
        showFull = !showFull;
        splitImg.src = showFull ? plateUrl(31) : plateUrl(0);
        splitToggle.setAttribute("aria-pressed", showFull ? "true" : "false");
        splitToggle.textContent = showFull ? "Show Bare Candles" : "Show Full Desk Suite";
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

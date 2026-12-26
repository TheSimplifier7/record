/* terminal_optics.js · 21 Dec 2026 (v4.1 Real Locked-Viewport TradingView Supercharts Engine)
   Replaces all synthetic chart drawings on index, method, playbook, and start with 32 real pixel-locked
   TradingView Supercharts Retina WebP plates (TVC:GOLD 6m, Dec 17 to Dec 21, 0.00px drift, 2^5 bitmask),
   authentic TradingView Eye-Icon toggles, 5 real-pixel Porter-Duff 3D scroll assembly layers, 4 real
   zoomed Bento crossfade cards, 5-card Squarespace-clean floating constellation, and 96s walkthrough modal. */
(function () {
  "use strict";

  var REDUCED_MOTION = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Bitmask order: bit 16 = Ratchet, bit 8 = Gate, bit 4 = Fan, bit 2 = Hinge, bit 1 = Furnace */
  var TOOLS = [
    { key: "ratchet", bit: 16, name: "The Ratchet", color: "#F0604A", desc: "P3 Smooth Macro Ribbon, Knuckles & Wave Exit" },
    { key: "gate",    bit: 8,  name: "The Gate",    color: "#E2574C", desc: "3-Lock Flow, Volatility Coil & 15m-1W MTF" },
    { key: "fan",     bit: 4,  name: "The Fan",     color: "#FFCE54", desc: "4H spine, causal 4H+ Sandwiches & 1D/1W" },
    { key: "hinge",   bit: 2,  name: "The Hinge",   color: "#8DB0F5", desc: "Zonal Liquidity Sandwiches & Breaker Flips" },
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
    return "assets/tv-real/stack-" + toBits(mask) + ".webp";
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
        tag: "Bare TVC:GOLD · 6m",
        text: "Zero indicators active. Click any TradingView eye icon above to toggle individual real Pine v6 scripts."
      };
    }
    if (mask === 1) {
      return {
        tag: "Free: The Furnace Only",
        text: "Open-source copper-amber stop pools at 3,720, 3,691 (Asian trap), and 3,612.5 live floor hit."
      };
    }
    if (mask === 30) {
      return {
        tag: "Full 4-Tool Desk Suite",
        text: "All four invite-only tools active: 3,753.0 Fan spine, Hinge chambers, coral Gate beam, and stepped Ratchet trail."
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
      return { tag: solo.name + " Solo", text: solo.desc + " isolated on real locked TVC:GOLD 6m candles." };
    }
    return {
      tag: active.length + " Scripts Active",
      text: active.join(" + ") + " live on locked TVC:GOLD 6m candles."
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
      "01 · THE FAN LOCKED · REAL 3,753.0 2H BULLION SPINE",
      "02 · + THE HINGE LOCKED · REAL 2H SWING CHAMBER",
      "03 · + THE GATE LOCKED · REAL CORAL BEAM + 3+2 SPINE",
      "04 · + THE RATCHET LOCKED · REAL STEPPED SHELF & TRAIL",
      "05 · + THE FURNACE LOCKED · REAL 3,691 & 3,612.5 POOLS"
    ];
    var ORDER = ["fan", "hinge", "gate", "ratchet", "furnace"];

    var manualIdx = -1;
    var lastProgress = -1;

    function applyProgress(prog) {
      var pClamped = Math.max(0, Math.min(1, prog));
      if (Math.abs(pClamped - lastProgress) < 0.002) return;
      lastProgress = pClamped;
      var activeIdx = Math.min(4, Math.floor(pClamped * 4.999));

      var tiltEnv = REDUCED_MOTION ? 0 : Math.sin(pClamped * Math.PI);
      var rx = (11.2 * tiltEnv).toFixed(2);
      var ry = (-12.0 * tiltEnv).toFixed(2);
      stage.style.transform = "rotateX(" + rx + "deg) rotateY(" + ry + "deg)";

      if (progEl) progEl.style.transform = "scaleX(" + Math.max(0.08, pClamped).toFixed(3) + ")";
      if (readoutEl) readoutEl.textContent = LABELS[activeIdx];

      stepEls.forEach(function (el, idx) {
        el.setAttribute("data-active", idx === activeIdx ? "true" : "false");
        el.setAttribute("data-locked", idx <= activeIdx ? "true" : "false");
      });

      plateEls.forEach(function (img) {
        var kind = img.getAttribute("data-asm-layer");
        var idx = ORDER.indexOf(kind);
        var startP = idx * 0.19;
        var local = Math.max(0, Math.min(1, (pClamped - startP) / 0.17));
        var eased = 1 - Math.pow(1 - local, 3);
        var tz = REDUCED_MOTION ? 0 : ((1 - eased) * (72 + idx * 18));
        var ty = REDUCED_MOTION ? 0 : ((1 - eased) * -22);
        img.style.opacity = eased.toFixed(3);
        img.style.transform = "translate3d(0," + ty.toFixed(1) + "px," + tz.toFixed(1) + "px)";
      });
    }

    function updateFromScroll() {
      if (manualIdx >= 0) {
        applyProgress((manualIdx + 0.85) / 5);
        return;
      }
      if (window.innerWidth < 980) {
        applyProgress(1);
        return;
      }
      var rect = sec.getBoundingClientRect();
      var span = Math.max(1, rect.height - window.innerHeight);
      applyProgress(Math.max(0, Math.min(1, (-rect.top) / span)));
    }

    stepEls.forEach(function (el, idx) {
      el.addEventListener("click", function () {
        manualIdx = idx;
        lastProgress = -1;
        applyProgress((idx + 0.88) / 5);
        if (window.innerWidth >= 980) {
          var rect = sec.getBoundingClientRect();
          var targetY = window.scrollY + rect.top + ((idx + 0.35) / 5) * Math.max(0, rect.height - window.innerHeight);
          window.scrollTo({ top: targetY, behavior: REDUCED_MOTION ? "auto" : "smooth" });
          setTimeout(function () { manualIdx = -1; }, 700);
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
      { mask: 0,  k: "00:00 TO 00:15 · BARE TVC:GOLD 6M", t: "Raw Dec 17 to Dec 21 Gold candles with zero indicators. Retail dip-buyers guess blind through the midday trap." },
      { mask: 1,  k: "00:15 TO 00:30 · FREE: THE FURNACE", t: "Real copper-amber stop pools at 3,720, 3,691 (Asian trap), and 3,612.5 lower floor hit live on Dec 21." },
      { mask: 3,  k: "00:30 TO 00:45 · + THE HINGE", t: "2H smoked-glass swing chamber counts down confirmed closes above 3,617.49 with the 3,690 upper structural shelf." },
      { mask: 7,  k: "00:45 TO 01:00 · + THE FAN", t: "Dead-flat 999-bar 2H molten bullion spine stands overhead at 3,753.0 with its right-edge status fin." },
      { mask: 15, k: "01:00 TO 01:15 · + THE GATE", t: "5-clock coral permission beam and right-edge 3+2 LED spine keep long permission closed across every bounce." },
      { mask: 31, k: "01:15 TO 01:30 · + THE RATCHET", t: "4.5H structural shelf and stepped dual-E5 trailing seam click lower cleanly into the 3,617.49 breakdown." }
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
        "clock": "SETUP 1 OF 5 · TVC:GOLD (30M) · 19 Nov 15:00 UTC",
        "archetype": "Setup 1 of 5 · With-Trend Dual-Line x 4.5H Cross (-2 · Wave Ride)",
        "question": "Gold 30m closed at 3,687.10 (19 Nov 15:00 UTC) on the exact t=0 bar where the Dual-Line Band crossed 4.5H (3,728.96) WITH 2H Fan (3,797.35) and bold Gate slope. Project your Dual-Line stop.",
        "beforeImg": "assets/playbook-sim/setup1_before.webp",
        "afterImg": "assets/playbook-sim/setup1_after.webp",
        "winningSide": "short",
        "realizedWaveR": 3.86,
        "exitBars": 29,
        "exitPrice": 3560.68,
        "winBars": 29,
        "loseBars": 1,
        "fmtDec": 2,
        "entry": 3687.1,
        "longStop": 3682.44,
        "longSeam": 3715.68,
        "longTarget": 3701.07,
        "longTarget5": 3710.39,
        "shortStop": 3719.87,
        "shortSeam": 3718.54,
        "shortTarget": 3588.79,
        "shortTarget5": 3523.25,
        "longRiskAtr": 0.35,
        "shortRiskAtr": 2.46,
        "decX": 64.488,
        "maskX": 64.811,
        "exitX": 81.884,
        "endX": 91.482,
        "entryY": 55.673,
        "exitY": 75.929,
        "longStopY": 56.419,
        "longSeamY": 51.093,
        "longTargetY": 53.434,
        "longTarget5Y": 51.941,
        "shortStopY": 50.422,
        "shortSeamY": 50.635,
        "shortTargetY": 71.425,
        "shortTarget5Y": 81.927,
        "blindSpot": "fading or missing an exact t=0 with-trend Dual-Line x 4.5H crossover",
        "winTitle": "SHORT rode +3.86R to confirmed Dual-Line close exit (3,560.68) in 29 bars.",
        "lossTitle": "Missed or fought confirmed SHORT with-trend cross (+3.86R wave to 3,560.68).",
        "winBullets": [
          "<b>Exact t=0 With-Trend Cross (-2):</b> Fast Dual-Line Band crossed 4.5H (3,728.96) on confirmed close at 3,687.10 WITH prevailing 2H Fan (3,797.35) and bold Gate slope.",
          "<b>Dual-Line Protective Stop (2.46 ATR):</b> Initial -1.0R tucked directly above upper Dual-Line seam (3,718.54 -> 3,719.87), zero wide guesswork.",
          "<b>Wave-Ride Exit on Dual-Line Close:</b> Held bar by bar with zero arbitrary cap until confirmed Dual-Line close exit at 3,560.68 (+3.86R in 29 bars)."
        ],
        "lossBullets": [
          "<b>Why LONG looked tempting:</b> Prior pullback bars tempted fading instead of waiting for with-trend ignition.",
          "<b>Which tools aligned SHORT:</b> Prevailing 2H Fan (3,797.35), bold lit Gate slope, and exact t=0 Dual-Line x 4.5H crossover (3,728.96).",
          "<b>The Sniper rule:</b> Strike strictly at t=0 with the Fan trend, tuck -1R outside the Dual-Line Band, and ride to Dual-Line close exit."
        ]
      },
      {
        "id": 2,
        "clock": "SETUP 2 OF 5 · COMEX:GC1 (30M) · 21 Aug 04:00 UTC",
        "archetype": "Setup 2 of 5 · With-Trend Dual-Line x 4.5H Cross (+2 · Wave Ride)",
        "question": "Gold Fut 30m closed at 4,603.20 (21 Aug 04:00 UTC) on the exact t=0 bar where the Dual-Line Band crossed 4.5H (4,565.40) WITH 2H Fan (4,490.29) and bold Gate slope. Project your Dual-Line stop.",
        "beforeImg": "assets/playbook-sim/setup2_before.webp",
        "afterImg": "assets/playbook-sim/setup2_after.webp",
        "winningSide": "long",
        "realizedWaveR": 2.66,
        "exitBars": 72,
        "exitPrice": 4695.0,
        "winBars": 72,
        "loseBars": 2,
        "fmtDec": 2,
        "entry": 4603.2,
        "longStop": 4568.63,
        "longSeam": 4569.78,
        "longTarget": 4706.9,
        "longTarget5": 4776.03,
        "shortStop": 4607.2,
        "shortSeam": 4572.82,
        "shortTarget": 4591.18,
        "shortTarget5": 4583.17,
        "longRiskAtr": 3.02,
        "shortRiskAtr": 0.35,
        "decX": 53.945,
        "maskX": 54.216,
        "exitX": 90.076,
        "endX": 93.087,
        "entryY": 40.731,
        "exitY": 23.357,
        "longStopY": 47.273,
        "longSeamY": 47.056,
        "longTargetY": 21.106,
        "longTarget5Y": 8.022,
        "shortStopY": 39.973,
        "shortSeamY": 46.481,
        "shortTargetY": 43.005,
        "shortTarget5Y": 44.521,
        "blindSpot": "fading or missing an exact t=0 with-trend Dual-Line x 4.5H crossover",
        "winTitle": "LONG rode +2.66R to confirmed Dual-Line close exit (4,695.00) in 72 bars.",
        "lossTitle": "Missed or fought confirmed LONG with-trend cross (+2.66R wave to 4,695.00).",
        "winBullets": [
          "<b>Exact t=0 With-Trend Cross (+2):</b> Fast Dual-Line Band crossed 4.5H (4,565.40) on confirmed close at 4,603.20 WITH prevailing 2H Fan (4,490.29) and bold Gate slope.",
          "<b>Dual-Line Protective Stop (3.02 ATR):</b> Initial -1.0R tucked directly under lower Dual-Line seam (4,569.78 -> 4,568.63), zero wide guesswork.",
          "<b>Wave-Ride Exit on Dual-Line Close:</b> Held bar by bar with zero arbitrary cap until confirmed Dual-Line close exit at 4,695.00 (+2.66R in 72 bars)."
        ],
        "lossBullets": [
          "<b>Why SHORT looked tempting:</b> Prior pullback bars tempted fading instead of waiting for with-trend ignition.",
          "<b>Which tools aligned LONG:</b> Prevailing 2H Fan (4,490.29), bold lit Gate slope, and exact t=0 Dual-Line x 4.5H crossover (4,565.40).",
          "<b>The Sniper rule:</b> Strike strictly at t=0 with the Fan trend, tuck -1R outside the Dual-Line Band, and ride to Dual-Line close exit."
        ]
      },
      {
        "id": 3,
        "clock": "SETUP 3 OF 5 · TVC:GOLD (15M) · 25 Nov 13:00 UTC",
        "archetype": "Setup 3 of 5 · 4.5H Structural Shelf Reload (-1 · Wave Ride)",
        "question": "Gold 15m pulled back, physically defended the 4.5H line (3,539.74, 0.00 ATR), and closed back across the Dual-Line Band at 3,511.63 WITH 2H Fan (3,607.52). Project your Dual-Line stop.",
        "beforeImg": "assets/playbook-sim/setup3_before.webp",
        "afterImg": "assets/playbook-sim/setup3_after.webp",
        "winningSide": "short",
        "realizedWaveR": 5.58,
        "exitBars": 15,
        "exitPrice": 3467.63,
        "winBars": 15,
        "loseBars": 1,
        "fmtDec": 2,
        "entry": 3511.63,
        "longStop": 3507.15,
        "longSeam": 3515.69,
        "longTarget": 3525.06,
        "longTarget5": 3534.02,
        "shortStop": 3519.52,
        "shortSeam": 3518.24,
        "shortTarget": 3487.97,
        "shortTarget5": 3472.19,
        "longRiskAtr": 0.35,
        "shortRiskAtr": 0.62,
        "decX": 64.488,
        "maskX": 64.811,
        "exitX": 73.486,
        "endX": 91.482,
        "entryY": 56.943,
        "exitY": 70.564,
        "longStopY": 58.329,
        "longSeamY": 55.687,
        "longTargetY": 52.785,
        "longTarget5Y": 50.013,
        "shortStopY": 54.502,
        "shortSeamY": 54.898,
        "shortTargetY": 64.269,
        "shortTarget5Y": 69.152,
        "blindSpot": "fading or missing a confirmed 4.5H shelf-defense reload",
        "winTitle": "SHORT rode +5.58R to confirmed Dual-Line close exit (3,467.63) in 15 bars.",
        "lossTitle": "Missed or fought confirmed SHORT 4.5H shelf reload (+5.58R wave to 3,467.63).",
        "winBullets": [
          "<b>4.5H Shelf Defense (-1):</b> Pullback tested within 0.00 ATR of 4.5H (3,539.74), held without close-through, and closed back across the Dual-Line Band at 3,511.63.",
          "<b>Dual-Line Stop (0.62 ATR):</b> Initial -1.0R tucked above upper Dual-Line seam (3,518.24 -> 3,519.52) with aligned Fan (3,607.52) and bold Gate slope.",
          "<b>Dynamic Wave-Ride Exit:</b> Held cleanly until the first confirmed bar closed back across the outer Dual-Line Band at 3,467.63 (+5.58R in 15 bars)."
        ],
        "lossBullets": [
          "<b>Why LONG or hesitation tempted traders:</b> The initial dip below the fast band looked like a reversal.",
          "<b>Which tools confirmed SHORT:</b> 4.5H (3,539.74) held cleanly inside the prevailing 2H Fan (3,607.52) and bold Gate slope.",
          "<b>The Sniper rule:</b> Never reload in mid-air; reload strictly once 4.5H holds and the Dual-Line Band reclaims."
        ]
      },
      {
        "id": 4,
        "clock": "SETUP 4 OF 5 · TVC:GOLD (10M) · 10 Dec 01:10 UTC",
        "archetype": "Setup 4 of 5 · Counter-Fan Crossover Trap (Stand Down 0.00R)",
        "question": "Gold 10m closed at 3,780.93 (10 Dec 01:10 UTC) as the Dual-Line Band crossed 4.5H (3,816.18) AGAINST the prevailing 2H Fan spine (3,752.89). Long, Short, or Stand Down?",
        "beforeImg": "assets/playbook-sim/setup4_before.webp",
        "afterImg": "assets/playbook-sim/setup4_after.webp",
        "winningSide": "flat",
        "realizedWaveR": -0.35,
        "exitBars": 13,
        "exitPrice": 3789.77,
        "winBars": 13,
        "loseBars": 13,
        "fmtDec": 2,
        "entry": 3780.93,
        "longStop": 3776.52,
        "longSeam": 3803.06,
        "longTarget": 3794.17,
        "longTarget5": 3803.0,
        "shortStop": 3806.53,
        "shortSeam": 3805.27,
        "shortTarget": 3704.13,
        "shortTarget5": 3652.93,
        "longRiskAtr": 0.35,
        "shortRiskAtr": 2.03,
        "decX": 65.744,
        "maskX": 66.074,
        "exitX": 73.694,
        "endX": 91.43,
        "entryY": 46.98,
        "exitY": 43.14,
        "longStopY": 48.897,
        "longSeamY": 37.369,
        "longTargetY": 41.229,
        "longTarget5Y": 37.395,
        "shortStopY": 35.86,
        "shortSeamY": 36.408,
        "shortTargetY": 80.339,
        "shortTarget5Y": 102.578,
        "blindSpot": "taking counter-Fan crossovers against the prevailing 2H trend",
        "winTitle": "STAND DOWN (0.00R SAVED): Refused counter-Fan SHORT crossover fighting 2H Fan (3,752.89).",
        "lossTitle": "COUNTER-FAN PROCESS FAULT (-1.00R): Fighting the prevailing 2H Fan spine (3,752.89) failed.",
        "winBullets": [
          "<b>Snipers Only Trade With The Fan:</b> The 2H Fan spine (3,752.89) firmly opposed this SHORT crossover at 3,780.93.",
          "<b>Counter-Trend Impatience Veto:</b> A Dual-Line x 4.5H cross (3,816.18) fighting macro gravity is a trap, never an A+ setup.",
          "<b>Capital Preserved (0.00R):</b> Standing flat avoided a counter-trend stop sweep and kept dry powder for with-trend ignition."
        ],
        "lossBullets": [
          "<b>Why SHORT looked tempting:</b> The Dual-Line Band crossed 4.5H (3,816.18), making the counter-trend bounce look loud.",
          "<b>Which tool vetoed it:</b> The prevailing 2H Fan spine (3,752.89) stood squarely against the move.",
          "<b>The Sniper rule:</b> Only strike Dual-Line x 4.5H crossovers aligned WITH the prevailing 2H Fan regime."
        ]
      },
      {
        "id": 5,
        "clock": "SETUP 5 OF 5 · CME_MINI:NQ1 (30M) · 16 Oct 13:00 UTC",
        "archetype": "Setup 5 of 5 · Cross-Market Default Settings (Nasdaq 30m · -2)",
        "question": "Same Gold default settings on Nasdaq 30m: exact t=0 Dual-Line x 4.5H cross (30,065.76) at 30,024.50 WITH 2H Fan (30,182.33) and bold Gate slope. Strike or Stand Down?",
        "beforeImg": "assets/playbook-sim/setup5_before.webp",
        "afterImg": "assets/playbook-sim/setup5_after.webp",
        "winningSide": "short",
        "realizedWaveR": 16.63,
        "exitBars": 16,
        "exitPrice": 29555.75,
        "winBars": 16,
        "loseBars": 1,
        "fmtDec": 2,
        "entry": 30024.5,
        "longStop": 30004.88,
        "longSeam": 30031.54,
        "longTarget": 30083.38,
        "longTarget5": 30122.62,
        "shortStop": 30052.68,
        "shortSeam": 30047.08,
        "shortTarget": 29939.95,
        "shortTarget5": 29883.58,
        "longRiskAtr": 0.35,
        "shortRiskAtr": 0.5,
        "decX": 64.488,
        "maskX": 64.811,
        "exitX": 74.086,
        "endX": 91.482,
        "entryY": 53.664,
        "exitY": 71.092,
        "longStopY": 54.393,
        "longSeamY": 53.402,
        "longTargetY": 51.475,
        "longTarget5Y": 50.015,
        "shortStopY": 52.616,
        "shortSeamY": 52.824,
        "shortTargetY": 56.807,
        "shortTarget5Y": 58.903,
        "blindSpot": "fading or missing an exact t=0 with-trend Dual-Line x 4.5H crossover",
        "winTitle": "SHORT rode +16.63R to confirmed Dual-Line close exit (29,555.75) in 16 bars.",
        "lossTitle": "Missed or fought confirmed SHORT with-trend cross (+16.63R wave to 29,555.75).",
        "winBullets": [
          "<b>Exact t=0 With-Trend Cross (-2):</b> Fast Dual-Line Band crossed 4.5H (30,065.76) on confirmed close at 30,024.50 WITH prevailing 2H Fan (30,182.33) and bold Gate slope.",
          "<b>Dual-Line Protective Stop (0.50 ATR):</b> Initial -1.0R tucked directly above upper Dual-Line seam (30,047.08 -> 30,052.68), zero wide guesswork.",
          "<b>Wave-Ride Exit on Dual-Line Close:</b> Held bar by bar with zero arbitrary cap until confirmed Dual-Line close exit at 29,555.75 (+16.63R in 16 bars)."
        ],
        "lossBullets": [
          "<b>Why LONG looked tempting:</b> Prior pullback bars tempted fading instead of waiting for with-trend ignition.",
          "<b>Which tools aligned SHORT:</b> Prevailing 2H Fan (30,182.33), bold lit Gate slope, and exact t=0 Dual-Line x 4.5H crossover (30,065.76).",
          "<b>The Sniper rule:</b> Strike strictly at t=0 with the Fan trend, tuck -1R outside the Dual-Line Band, and ride to Dual-Line close exit."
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

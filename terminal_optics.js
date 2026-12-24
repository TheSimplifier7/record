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
    { key: "ratchet", bit: 16, name: "The Ratchet", color: "#F0604A", desc: "4.5H shelf & stepped trailing seam" },
    { key: "gate",    bit: 8,  name: "The Gate",    color: "#E2574C", desc: "5-clock coral beam & 3+2 LED spine" },
    { key: "fan",     bit: 4,  name: "The Fan",     color: "#FFCE54", desc: "Dead-flat 3,753.0 2H bullion spine" },
    { key: "hinge",   bit: 2,  name: "The Hinge",   color: "#8DB0F5", desc: "2H swing chamber & MSS plane" },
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
        id: 1,
        clock: "SETUP 1 OF 5 · TVC:GOLD (15M) · 14 DEC 13:15 UTC",
        archetype: "Setup 1 of 5 · Counter-Flow Bounce Under Coral Gate",
        question: "Gold bounces to 3,704.90 beneath the 3,753 Fan spine, 3,748 Furnace stop pool, coral Gate, and crimson Ratchet. Project your 1R:3R position at bar close.",
        beforeImg: "assets/playbook-sim/setup1_before.webp",
        afterImg: "assets/playbook-sim/setup1_after.webp",
        winningSide: "short",
        winBars: 14,
        loseBars: 5,
        fmtDec: 2,
        entry: 3704.90,
        longStop: 3686.47,
        longTarget: 3760.20,
        shortStop: 3719.55,
        shortTarget: 3660.94,
        longSwingX: 56.701,
        longSwingY: 61.556,
        longSwingPrice: 3687.86,
        longStopAnchorLabel: "Prior 15m swing low - 0.15 ATR",
        longRiskAtr: 1.99,
        shortSwingX: 67.593,
        shortSwingY: 42.094,
        shortSwingPrice: 3718.16,
        shortStopAnchorLabel: "Prior 15m swing high + 0.15 ATR",
        shortRiskAtr: 1.58,
        decX: 68.874,
        maskX: 69.220,
        endX: 91.299,
        entryY: 50.612,
        longStopY: 62.450,
        longTargetY: 15.097,
        shortStopY: 41.200,
        shortTargetY: 78.847,
        blindSpot: "counter-flow dip buying beneath a coral Gate and crimson Ratchet",
        winTitle: "SHORT hit +3.0R (3,660.94) in 14 bars with -1R anchored above the 3,718.16 prior 15m swing high.",
        lossTitle: "LONG stopped out -1.0R (3,686.47) in 5 bars before Gold dropped $44 into the 3,660 target.",
        winBullets: [
          "<b>The Gate &amp; Ratchet:</b> Coral bearish beam and stepped crimson Ratchet ceiling near 3,712 capped the rebound on bar close.",
          "<b>The Fan &amp; Furnace:</b> Overhead 3,753 Fan spine and 3,748 copper Furnace stop pool anchored macro downward gravity.",
          "<b>True Swing Stop (1.58 ATR):</b> Anchoring -1R at 3,719.55 (prior 15m swing high 3,718.16 + 0.15 ATR) absorbed noise into +3.0R."
        ],
        lossBullets: [
          "<b>Why LONG looked tempting:</b> A sharp bounce off 3,676 back into 3,705 looked like a V-bottom reclaim to counter-trend buyers.",
          "<b>Which tools vetoed it:</b> The Fan (3,753), red Hinge chamber, coral Gate, and stepped crimson Ratchet all leaned bearish.",
          "<b>The mechanical fix:</b> Anchor -1R above the confirmed prior swing high (3,718.16 -> 3,719.55) and align with the full bearish stack."
        ]
      },
      {
        id: 2,
        clock: "SETUP 2 OF 5 · TVC:GOLD (15M) · 21 DEC 06:00 UTC",
        archetype: "Setup 2 of 5 · Double-Pool Ceiling & Coral Rejection",
        question: "Gold stalls at 3,659.47 beneath the fresh 3,691 Furnace pool, 3,753 Fan spine, coral Gate, and stepped crimson Hinge. Project your 3R box.",
        beforeImg: "assets/playbook-sim/setup2_before.webp",
        afterImg: "assets/playbook-sim/setup2_after.webp",
        winningSide: "short",
        winBars: 32,
        loseBars: 5,
        fmtDec: 2,
        entry: 3659.47,
        longStop: 3647.34,
        longTarget: 3695.87,
        shortStop: 3671.75,
        shortTarget: 3622.62,
        longSwingX: 43.298,
        longSwingY: 65.787,
        longSwingPrice: 3648.35,
        longStopAnchorLabel: "Prior 15m swing low - 0.15 ATR",
        longRiskAtr: 1.80,
        shortSwingX: 64.790,
        shortSwingY: 54.931,
        shortSwingPrice: 3670.74,
        shortStopAnchorLabel: "Prior 15m swing high + 0.15 ATR",
        shortRiskAtr: 1.82,
        decX: 67.950,
        maskX: 68.291,
        endX: 91.337,
        entryY: 60.395,
        longStopY: 66.278,
        longTargetY: 42.746,
        shortStopY: 54.440,
        shortTargetY: 78.262,
        blindSpot: "buying counter-trend bounces under a fresh Furnace ceiling and coral Gate",
        winTitle: "SHORT hit +3.0R (3,622.62) in 32 bars as Gold flushed cleanly beneath the 3,691 Furnace cap.",
        lossTitle: "LONG stopped out -1.0R (3,647.34) in 5 bars as the 04:30 bounce failed back under structure.",
        winBullets: [
          "<b>The Furnace &amp; Fan:</b> Fresh Asian copper stop pool at 3,691 and 3,753 Fan spine stacked heavy overhead supply.",
          "<b>The Gate &amp; Ratchet:</b> Bright coral Gate ignition at 03:00 and stepped crimson Ratchet shelf capped the bounce at 3,665.",
          "<b>True Swing Stop (1.82 ATR):</b> Placing -1R above the 3,670.74 prior 15m swing high (3,671.75) held cleanly into 3,622.62 (+3.0R)."
        ],
        lossBullets: [
          "<b>Why LONG looked tempting:</b> Four rising candles off 3,648 looked like a clean recovery back toward the 3,691 high.",
          "<b>Which tools vetoed it:</b> The Gate fired coral bearish permission and The Ratchet failed to reclaim above 3,666 on bar close.",
          "<b>The mechanical fix:</b> Respect overhead Furnace ceilings and coral Gate rejections; place stops behind confirmed prior swings."
        ]
      },
      {
        id: 3,
        clock: "SETUP 3 OF 5 · COMEX:GC1 (15M) · 10 DEC 14:45 UTC",
        archetype: "Setup 3 of 5 · COMEX Gold Futures Stop-Sweep Rejection",
        question: "COMEX Gold Futures wick up into the stepped crimson Ratchet ceiling at 3,810 beneath the 3,882 Furnace pool, then close back at 3,788.80. Project your 3R box.",
        beforeImg: "assets/playbook-sim/setup3_before.webp",
        afterImg: "assets/playbook-sim/setup3_after.webp",
        winningSide: "short",
        winBars: 41,
        loseBars: 10,
        fmtDec: 2,
        entry: 3788.80,
        longStop: 3736.96,
        longTarget: 3944.31,
        shortStop: 3829.04,
        shortTarget: 3668.09,
        longSwingX: 20.122,
        longSwingY: 65.432,
        longSwingPrice: 3740.00,
        longStopAnchorLabel: "Prior 15m swing low - 0.15 ATR",
        longRiskAtr: 2.56,
        shortSwingX: 43.029,
        shortSwingY: 44.244,
        shortSwingPrice: 3826.00,
        shortStopAnchorLabel: "Prior 15m swing high + 0.15 ATR",
        shortRiskAtr: 1.99,
        decX: 66.556,
        maskX: 66.890,
        endX: 92.559,
        entryY: 53.409,
        longStopY: 66.180,
        longTargetY: 15.097,
        shortStopY: 43.496,
        shortTargetY: 83.148,
        blindSpot: "chasing breakout wicks rejected by a crimson Ratchet ceiling",
        winTitle: "SHORT hit +3.0R (3,668.09) in 41 bars after the 3,810 crimson Ratchet ceiling rejected the sweep.",
        lossTitle: "LONG stopped out -1.0R (3,736.96) in 10 bars as futures broke back through the 3,780 Fan step.",
        winBullets: [
          "<b>The Ratchet &amp; Hinge:</b> Stepped crimson Ratchet seam at 3,810 rejected every upper wick beneath the red Hinge fracture chamber.",
          "<b>The Furnace:</b> Upper copper stop pool at 3,882 remained untouched as repeated failures drained buying pressure.",
          "<b>True Swing Stop (1.99 ATR):</b> Anchoring -1R above the 3,826.00 prior 15m swing high (3,829.04) survived NY-open volatility to +3.0R."
        ],
        lossBullets: [
          "<b>Why LONG looked tempting:</b> Price sat just above the 3,780 Fan shelf right after an impulsive upward wick probe.",
          "<b>Which tools vetoed it:</b> The 14:45 bar closed back below the crimson Ratchet ceiling (3,810) with zero confirmed bullish reclaim.",
          "<b>The mechanical fix:</b> Never trade mid-bar breakout wicks; wait for bar-close acceptance and anchor stops outside prior swings."
        ]
      },
      {
        id: 4,
        clock: "SETUP 4 OF 5 · COMEX:GC1 (15M) · 10 DEC 08:00 UTC",
        archetype: "Setup 4 of 5 · Molten Fan Step Defense (COMEX Gold Futures)",
        question: "COMEX Gold Futures pull back straight onto the newly stepped 3,780 Fan bullion spine and confirm at 3,783.30. Which side carries 3R?",
        beforeImg: "assets/playbook-sim/setup4_before.webp",
        afterImg: "assets/playbook-sim/setup4_after.webp",
        winningSide: "long",
        winBars: 21,
        loseBars: 13,
        fmtDec: 2,
        entry: 3783.30,
        longStop: 3771.91,
        longTarget: 3817.46,
        shortStop: 3810.49,
        shortTarget: 3701.75,
        longSwingX: 7.459,
        longSwingY: 56.466,
        longSwingPrice: 3773.40,
        longStopAnchorLabel: "Prior 15m swing low - 0.15 ATR",
        longRiskAtr: 1.15,
        shortSwingX: 67.131,
        shortSwingY: 43.186,
        shortSwingPrice: 3809.00,
        shortStopAnchorLabel: "Prior 15m swing high + 0.15 ATR",
        shortRiskAtr: 2.75,
        decX: 69.725,
        maskX: 70.076,
        endX: 92.427,
        entryY: 52.773,
        longStopY: 57.020,
        longTargetY: 40.032,
        shortStopY: 42.632,
        shortTargetY: 83.195,
        blindSpot: "shorting straight into an unbroken molten Fan support step",
        winTitle: "LONG hit +3.0R (3,817.46) in 21 bars bouncing cleanly off the defended 3,780 Fan bullion spine.",
        lossTitle: "SHORT stopped out -1.0R (3,810.49) in 13 bars selling straight into the 3,780 Fan support floor.",
        winBullets: [
          "<b>The Fan (3,780):</b> Stepped molten gold 2H spine held every 15m close above 3,780, keeping primary macro gravity LONG.",
          "<b>True Swing Stop (1.15 ATR):</b> Tight structural -1R below prior swing low 3,773.40 (3,771.91) yielded fast 3R leverage to 3,817.46.",
          "<b>The Furnace:</b> Upper copper stop pool at 3,882 sat cleanly overhead as the resting liquidity target."
        ],
        lossBullets: [
          "<b>Why SHORT looked tempting:</b> Three red candles dropping from 3,825 down to 3,783 looked like an accelerating breakdown.",
          "<b>Which tool vetoed it:</b> Price landed directly on the unbroken 3,780 Fan spine with zero confirmed close below the gold rail.",
          "<b>The mechanical fix:</b> Never sell directly into an unbroken Fan spine; wait for a confirmed close through the mean or buy the defense."
        ]
      },
      {
        id: 5,
        clock: "SETUP 5 OF 5 · CME_MINI:NQ1 (15M) · 18 DEC 11:30 UTC",
        archetype: "Setup 5 of 5 · Cross-Market Default Settings (Nasdaq Futures)",
        question: "Same default settings on Nasdaq futures: stepped rising Fan (26,980), sapphire Gate, sapphire Hinge floor, and 26,060 Furnace base. Project your 3R box.",
        beforeImg: "assets/playbook-sim/setup5_before.webp",
        afterImg: "assets/playbook-sim/setup5_after.webp",
        winningSide: "long",
        winBars: 15,
        loseBars: 11,
        fmtDec: 2,
        entry: 27544.25,
        longStop: 27461.58,
        longTarget: 27792.25,
        shortStop: 27634.17,
        shortTarget: 27274.50,
        longSwingX: 62.468,
        longSwingY: 32.835,
        longSwingPrice: 27467.25,
        longStopAnchorLabel: "Prior 15m swing low - 0.15 ATR",
        longRiskAtr: 2.19,
        shortSwingX: 27.870,
        shortSwingY: 28.395,
        shortSwingPrice: 27628.50,
        shortStopAnchorLabel: "Prior 15m swing high + 0.15 ATR",
        shortRiskAtr: 2.38,
        decX: 68.874,
        maskX: 69.220,
        endX: 91.299,
        entryY: 30.715,
        longStopY: 32.991,
        longTargetY: 23.887,
        shortStopY: 28.239,
        shortTargetY: 38.142,
        blindSpot: "picking tops against full sapphire Gate, Ratchet, Hinge, and Fan alignment",
        winTitle: "LONG hit +3.0R (27,792.25) in 15 bars on Nasdaq futures using unchanged Gold default settings.",
        lossTitle: "SHORT stopped out -1.0R (27,634.17) in 11 bars fading full 5-tool sapphire alignment.",
        winBullets: [
          "<b>Full Stack Alignment:</b> Stepped rising Fan (26,980), bright sapphire Gate, defended sapphire Hinge chamber, and sapphire Ratchet trail.",
          "<b>True Swing Stop (2.19 ATR):</b> Anchoring -1R behind the 27,467.25 prior 15m swing low (27,461.58) cleared +3.0R in 15 bars.",
          "<b>Cross-Market Proof:</b> Zero parameter tuning; the exact same Gold default settings govern Nasdaq index futures cleanly."
        ],
        lossBullets: [
          "<b>Why SHORT looked tempting:</b> Sideways consolidation near 27,544 after an earlier morning surge tempted retail top-pickers.",
          "<b>Which tools vetoed it:</b> All four Desk Suite tools stayed aligned bullish with every bar close defended above the 27,467 swing shelf.",
          "<b>The mechanical fix:</b> Never fade an aligned sapphire stack until a confirmed bar closes cleanly back beneath the trailing seam."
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

    /* Warm setup1..5 WebP plates quietly */
    SETUPS.forEach(function (s) { warmUrl(s.beforeImg); warmUrl(s.afterImg); });

    function fireGC(path, title) {
      try {
        if (window.goatcounter && typeof window.goatcounter.count === "function") {
          window.goatcounter.count({ path: path, title: title, event: true });
        }
      } catch (e) {}
    }

    function fmtPx(val) {
      return Number(val).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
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

    function renderPositionBox(st, side) {
      if (!posWrap || !rewardEl || !riskEl || !entryEl) return;
      if (!side) { posWrap.hidden = true; return; }
      var isLong = side === "long";
      var leftPct = st.decX;
      var widthPct = Math.max(16, st.endX - st.decX);
      var entryY = st.entryY;
      var stopY = isLong ? st.longStopY : st.shortStopY;
      var tgtY = isLong ? st.longTargetY : st.shortTargetY;
      var stopPx = isLong ? st.longStop : st.shortStop;
      var tgtPx = isLong ? st.longTarget : st.shortTarget;
      var swX = isLong ? st.longSwingX : st.shortSwingX;
      var swY = isLong ? st.longSwingY : st.shortSwingY;

      var rewTop = Math.min(entryY, tgtY);
      var rewH = Math.max(2, Math.abs(entryY - tgtY));
      var rskTop = Math.min(entryY, stopY);
      var rskH = Math.max(1.8, Math.abs(entryY - stopY));

      if (swingLine && swingRing && typeof swX === "number" && swX > 1 && swX < leftPct - 0.3) {
        swingLine.style.left = swX.toFixed(3) + "%";
        swingLine.style.width = Math.max(0.8, leftPct - swX).toFixed(3) + "%";
        swingLine.style.top = stopY.toFixed(3) + "%";
        swingLine.hidden = false;
        swingRing.style.left = swX.toFixed(3) + "%";
        swingRing.style.top = (typeof swY === "number" ? swY : stopY).toFixed(3) + "%";
        swingRing.hidden = false;
        if (swingTick) {
          var tTop = Math.min(stopY, typeof swY === "number" ? swY : stopY);
          var tH = Math.abs(stopY - (typeof swY === "number" ? swY : stopY));
          if (tH > 0.25) {
            swingTick.style.left = swX.toFixed(3) + "%";
            swingTick.style.top = tTop.toFixed(3) + "%";
            swingTick.style.height = tH.toFixed(3) + "%";
            swingTick.hidden = false;
          } else {
            swingTick.hidden = true;
          }
        }
      } else {
        if (swingLine) swingLine.hidden = true;
        if (swingTick) swingTick.hidden = true;
        if (swingRing) swingRing.hidden = true;
      }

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

      var compact = window.innerWidth < 600;
      var tagLeft = (leftPct + 0.6).toFixed(3) + "%";
      if (tagReward) {
        tagReward.textContent = compact
          ? ("+3R " + fmtPx(tgtPx))
          : ((isLong ? "LONG" : "SHORT") + " +3.0R · " + fmtPx(tgtPx) + " (3.00 R:R)");
        tagReward.style.left = tagLeft;
        tagReward.style.top = Math.max(2.5, Math.min(88, isLong ? (rewTop + 1.2) : (rewTop + rewH - (compact ? 6.8 : 5.2)))).toFixed(3) + "%";
      }
      if (tagRisk) {
        tagRisk.textContent = compact
          ? ("-1R " + fmtPx(stopPx))
          : ("STOP -1.0R · " + fmtPx(stopPx));
        tagRisk.style.left = tagLeft;
        tagRisk.style.top = Math.max(2.5, Math.min(90, isLong ? (rskTop + rskH + 0.8) : (rskTop - (compact ? 6.4 : 4.8)))).toFixed(3) + "%";
      }
      if (tagEntry) {
        tagEntry.textContent = compact ? fmtPx(st.entry) : ("ENTRY · " + fmtPx(st.entry));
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
      runBtn.disabled = true;
      if (projEl) projEl.textContent = "Tap Long or Short to project Entry, structural -1R Stop, and +3R Target onto the real price scale.";
      if (stepA) stepA.hidden = false;
      if (stepB) stepB.hidden = true;
      if (stepC) stepC.hidden = true;
      if (veilEl) {
        veilEl.style.left = (st.maskX + 1.4).toFixed(2) + "%";
        veilEl.hidden = false;
      }
      renderPositionBox(st, "");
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
        fireGC("playbook-sim/start", "Playbook 5-Setup 3R Simulator Started");
      }
      btnLong.setAttribute("aria-pressed", side === "long" ? "true" : "false");
      btnShort.setAttribute("aria-pressed", side === "short" ? "true" : "false");
      runBtn.disabled = false;
      var stopPx = side === "long" ? st.longStop : st.shortStop;
      var tgtPx = side === "long" ? st.longTarget : st.shortTarget;
      var riskPts = Math.abs(st.entry - stopPx);
      var riskAtr = side === "long" ? st.longRiskAtr : st.shortRiskAtr;
      var ancLbl = side === "long" ? st.longStopAnchorLabel : st.shortStopAnchorLabel;
      if (projEl) {
        projEl.textContent = (side === "long" ? "LONG" : "SHORT") + " projected: Entry " + fmtPx(st.entry) +
          " · -1R Stop " + fmtPx(stopPx) + " (" + ancLbl + ", " + Number(riskAtr).toFixed(2) + " ATR / " + fmtPx(riskPts) +
          " risk) · +3R Target " + fmtPx(tgtPx) + ".";
      }
      renderPositionBox(st, side);
    }

    function revealSetup() {
      if (!selectedSide || revealed) return;
      var st = SETUPS[idx];
      revealed = true;
      var isWin = selectedSide === st.winningSide;
      outcomes[idx] = isWin ? "win" : "loss";
      if (veilEl) veilEl.hidden = true;
      swapImage(st.afterImg, "Real TradingView Supercharts capture of " + st.clock + " after 30-bar resolution");
      renderPositionBox(st, selectedSide);
      if (stepA) stepA.hidden = true;
      if (pillEl) {
        pillEl.setAttribute("data-out", isWin ? "win" : "loss");
        pillEl.textContent = isWin ? "+3.0R TARGET HIT" : "-1.0R STOPPED OUT";
      }
      if (resTitleEl) resTitleEl.textContent = isWin ? st.winTitle : st.lossTitle;
      if (coachEl) {
        var bullets = isWin ? st.winBullets : st.lossBullets;
        coachEl.innerHTML = bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("");
      }
      if (flipBtn) {
        flipBtn.hidden = isWin;
        flipBtn.setAttribute("aria-pressed", "false");
        flipBtn.textContent = "View Winning +3R Side (" + st.winningSide.toUpperCase() + ")";
      }
      if (nextBtn) nextBtn.textContent = idx < SETUPS.length - 1 ? "Next Setup \u2192" : "View 5-Setup Scorecard \u2192";
      if (stepB) stepB.hidden = false;
      updateDots();
    }

    function showScorecard() {
      var wins = 0, losses = 0, missed = [];
      for (var i = 0; i < SETUPS.length; i++) {
        if (outcomes[i] === "win") wins++;
        else { losses++; missed.push(SETUPS[i].blindSpot); }
      }
      var netR = wins * 3 - losses * 1;
      var sign = netR > 0 ? "+" : "";
      if (clockEl) clockEl.textContent = "SCORECARD · 5 REAL FULL-STACK SETUPS COMPLETE";
      if (archEl) archEl.textContent = "5 of 5 Setups Audited · 1:3 R:R Execution Summary";
      if (qEl) qEl.hidden = true;
      if (stepA) stepA.hidden = true;
      if (stepB) stepB.hidden = true;
      if (scoreEl) scoreEl.textContent = wins + "/5 Hit · " + sign + netR.toFixed(1) + "R Net at 1:3 R:R";
      if (finalNoteEl) {
        if (missed.length === 0) {
          finalNoteEl.textContent = "Clean 5/5 bar-close sweep (+15.0R simulated). You read every Gate, Ratchet, Hinge, and Furnace signal without forcing counter-flow trades. Put the live 4-tool Desk Suite on TradingView.";
        } else {
          finalNoteEl.textContent = "Recurring blind spot spotted: " + missed.slice(0, 2).join(" and ") +
            ". Put all four Desk Suite tools directly on your live TradingView chart so bar-close structure vetoes those clicks automatically.";
        }
      }
      if (stepC) stepC.hidden = false;
      updateDots();
      fireGC("playbook-sim/complete", "Playbook 5-Setup 3R Scorecard Complete");
    }

    btnLong.addEventListener("click", function () { pickSide("long"); });
    btnShort.addEventListener("click", function () { pickSide("short"); });
    runBtn.addEventListener("click", revealSetup);
    if (flipBtn) {
      flipBtn.addEventListener("click", function () {
        var st = SETUPS[idx];
        var showingWin = displaySide === st.winningSide;
        displaySide = showingWin ? selectedSide : st.winningSide;
        renderPositionBox(st, displaySide);
        flipBtn.setAttribute("aria-pressed", showingWin ? "false" : "true");
        flipBtn.textContent = showingWin
          ? "View Winning +3R Side (" + st.winningSide.toUpperCase() + ")"
          : "Back to Your -1R Position (" + selectedSide.toUpperCase() + ")";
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
        renderSetup();
      });
    }
    if (ctaLink) {
      ctaLink.addEventListener("click", function () {
        fireGC("playbook-sim/cta-click", "Playbook 5-Setup Scorecard Trial CTA Click");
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

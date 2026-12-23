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
        clock: "SETUP 1 OF 5 · TVC:GOLD (6M) · 22 DEC 11:30 UTC",
        archetype: "Setup 1 of 5 · Counter-Flow Support Trap",
        question: "Gold bounces back toward 3,592 beneath a coral Gate and stepped crimson Ratchet. Project your 1R:3R position at bar close.",
        beforeImg: "assets/playbook-sim/setup1_before.webp",
        afterImg: "assets/playbook-sim/setup1_after.webp",
        winningSide: "short",
        winBars: 15,
        loseBars: 1,
        fmtDec: 2,
        entry: 3589.46,
        longStop: 3587.21,
        longTarget: 3596.21,
        shortStop: 3595.54,
        shortTarget: 3571.21,
        decX: 59.769,
        maskX: 60.421,
        endX: 88.748,
        entryY: 42.846,
        longStopY: 46.999,
        longTargetY: 30.385,
        shortStopY: 31.607,
        shortTargetY: 76.562,
        blindSpot: "counter-flow dip buying under a coral Gate",
        winTitle: "SHORT hit +3.0R (3,571.21) in 15 bars directly into the 3,567.50 Furnace stop pool.",
        lossTitle: "LONG stopped out -1.0R (3,587.21) on the very next bar before a $22 drop.",
        winBullets: [
          "<b>The Gate &amp; Ratchet:</b> Solid coral permission beam at 3,592.3 and stepped crimson ceiling at 3,596.5 kept bearish flow intact.",
          "<b>The Hinge &amp; Fan:</b> Upper crimson Hinge chamber capped 3,612.5 with macro gravity leaning short below The Fan.",
          "<b>The Furnace:</b> Resting lower stop pool at 3,567.50 acted as the clean institutional liquidity magnet below."
        ],
        lossBullets: [
          "<b>Why LONG looked tempting:</b> A three-bar bounce off 3,583 looked like an intraday double-bottom support hold.",
          "<b>Which tools vetoed it:</b> The Gate stayed bright coral overhead at 3,592.3 and The Ratchet locked a crimson ceiling at 3,596.5.",
          "<b>The mechanical fix:</b> Never buy bounce candles beneath a coral Gate and crimson Ratchet; align with the 3,567.50 Furnace draw."
        ]
      },
      {
        id: 2,
        clock: "SETUP 2 OF 5 · TVC:GOLD (6M) · 17 DEC 16:18 UTC",
        archetype: "Setup 2 of 5 · Stop-Raid Sweep & Bar-Close Reclaim",
        question: "Gold sweeps below the 3,667 Hinge floor with defended glints, then closes back above the Ratchet. Which side aligns?",
        beforeImg: "assets/playbook-sim/setup2_before.webp",
        afterImg: "assets/playbook-sim/setup2_after.webp",
        winningSide: "long",
        winBars: 13,
        loseBars: 6,
        fmtDec: 2,
        entry: 3677.86,
        longStop: 3669.27,
        longTarget: 3703.63,
        shortStop: 3681.01,
        shortTarget: 3668.41,
        decX: 59.769,
        maskX: 60.421,
        endX: 88.748,
        entryY: 63.340,
        longStopY: 73.354,
        longTargetY: 33.298,
        shortStopY: 59.668,
        shortTargetY: 74.356,
        blindSpot: "chasing downside sweeps after a Ratchet reclaim",
        winTitle: "LONG hit +3.0R (3,703.63) in 13 bars and ran all the way to 3,720.00.",
        lossTitle: "SHORT stopped out -1.0R (3,681.01) within 6 bars as Gold squeezed $42 higher.",
        winBullets: [
          "<b>The Hinge:</b> Three white defended-shelf glints rejected the 3,667 lower chamber sweep without bearish acceptance.",
          "<b>The Ratchet:</b> Confirmed 16:18 close at 3,677.86 broke back above the crimson ceiling and flipped The Ratchet sapphire.",
          "<b>The Gate &amp; Carry:</b> Coral bearish permission cleared into neutral transition while stepped sapphire rails trailed to 3,701."
        ],
        lossBullets: [
          "<b>Why SHORT looked tempting:</b> Price had just flushed from 3,698 down to 3,661 and sat beneath recent intraday highs.",
          "<b>Which tools vetoed it:</b> The Hinge printed three defended-floor glints at 3,667 and The Ratchet flipped bullish on the 16:18 bar close.",
          "<b>The mechanical fix:</b> Wait for bar close after a stop raid; once The Ratchet flips sapphire above a defended Hinge floor, shorts are over."
        ]
      },
      {
        id: 3,
        clock: "SETUP 3 OF 5 · TVC:GOLD (6M) · 18 DEC 07:00 UTC",
        archetype: "Setup 3 of 5 · 4-Hour Muted Chop Into Gate Ignition",
        question: "After 4 hours of flat chop under muted slate deadband, a fresh coral Gate ignition glint fires at 07:00 UTC. Project your 3R box.",
        beforeImg: "assets/playbook-sim/setup3_before.webp",
        afterImg: "assets/playbook-sim/setup3_after.webp",
        winningSide: "short",
        winBars: 20,
        loseBars: 3,
        fmtDec: 2,
        entry: 3671.50,
        longStop: 3668.13,
        longTarget: 3681.61,
        shortStop: 3675.85,
        shortTarget: 3658.45,
        decX: 59.013,
        maskX: 59.656,
        endX: 88.817,
        entryY: 57.313,
        longStopY: 60.975,
        longTargetY: 46.326,
        shortStopY: 52.586,
        shortTargetY: 71.494,
        blindSpot: "fading fresh Gate permission ignitions out of sideways chop",
        winTitle: "SHORT hit +3.0R (3,658.45) in 20 bars as Gold flushed cleanly down to 3,648.00.",
        lossTitle: "LONG stopped out -1.0R (3,668.13) in 3 bars before the 4-hour box broke lower.",
        winBullets: [
          "<b>The Gate:</b> Stayed muted thin slate from 03:00 to 06:54, then fired a white specular ignition glint turning bright coral at 07:00 UTC.",
          "<b>The Ratchet &amp; Hinge:</b> Crimson Ratchet ceiling (3,684) and red Hinge fracture plane (3,681) capped every sideways rally.",
          "<b>The Furnace:</b> Upper resting stop pool remained far overhead at 3,720 with zero floor support beneath 3,670."
        ],
        lossBullets: [
          "<b>Why LONG looked tempting:</b> Range-bound traders tried to buy the bottom edge of a four-hour 3,671 support floor.",
          "<b>Which tools vetoed it:</b> The Gate broke out of deadband chop into bright coral bearish permission right on the 07:00 candle close.",
          "<b>The mechanical fix:</b> Stay flat while The Gate is muted slate, then trade WITH the first confirmed directional ignition instead of fading it."
        ]
      },
      {
        id: 4,
        clock: "SETUP 4 OF 5 · TVC:GOLD (10M) · 16 DEC 19:30 UTC",
        archetype: "Setup 4 of 5 · Pullback Defended by The Ratchet (10m Gold)",
        question: "Gold reclaims above the crimson ceiling, pulls back, and holds the new sapphire Ratchet floor on bar close. Project your 3R box.",
        beforeImg: "assets/playbook-sim/setup4_before.webp",
        afterImg: "assets/playbook-sim/setup4_after.webp",
        winningSide: "long",
        winBars: 17,
        loseBars: 2,
        fmtDec: 2,
        entry: 3641.69,
        longStop: 3630.14,
        longTarget: 3676.33,
        shortStop: 3646.32,
        shortTarget: 3627.81,
        decX: 59.769,
        maskX: 60.421,
        endX: 88.748,
        entryY: 53.111,
        longStopY: 65.393,
        longTargetY: 16.265,
        shortStopY: 48.191,
        shortTargetY: 67.873,
        blindSpot: "shorting pullbacks defended by a sapphire Ratchet floor",
        winTitle: "LONG hit +3.0R (3,676.33) in 17 bars while stepped sapphire Ratchet shelves carried the trend.",
        lossTitle: "SHORT stopped out -1.0R (3,646.32) in 2 bars as buyers broke through the 3,643 shelf.",
        winBullets: [
          "<b>The Ratchet:</b> Confirmed bar closes held cleanly above the newly flipped sapphire trailing floor at 3,635.5 without breaking.",
          "<b>The Gate:</b> Bearish coral beam terminated at 3,633 as price cleared above intermediate resistance on 10m close.",
          "<b>The Hinge:</b> Breakout above 3,642.5 flipped the crimson ceiling into a fresh sapphire floor chamber at 20:10 UTC."
        ],
        lossBullets: [
          "<b>Why SHORT looked tempting:</b> Price paused right beneath the old red Hinge horizontal line at 3,642.5 after an earlier selloff.",
          "<b>Which tools vetoed it:</b> The Ratchet had already flipped sapphire at 3,635.5 and defended the pullback on every 10m bar close.",
          "<b>The mechanical fix:</b> Respect a defended sapphire Ratchet floor; wait for a confirmed close back beneath the rail before shorting."
        ]
      },
      {
        id: 5,
        clock: "SETUP 5 OF 5 · CME_MINI:NQ1 (15M) · 18 DEC 15:00 UTC",
        archetype: "Setup 5 of 5 · Cross-Market Default Settings (Nasdaq Futures)",
        question: "Same default settings on Nasdaq futures: sapphire Gate, sapphire Ratchet, sapphire Hinge, and Furnace floor below. Project your 3R box.",
        beforeImg: "assets/playbook-sim/setup5_before.webp",
        afterImg: "assets/playbook-sim/setup5_after.webp",
        winningSide: "long",
        winBars: 19,
        loseBars: 1,
        fmtDec: 2,
        entry: 27656.25,
        longStop: 27510.47,
        longTarget: 28093.59,
        shortStop: 27769.03,
        shortTarget: 27317.91,
        decX: 59.769,
        maskX: 60.421,
        endX: 88.748,
        entryY: 55.613,
        longStopY: 67.497,
        longTargetY: 19.960,
        shortStopY: 46.419,
        shortTargetY: 83.195,
        blindSpot: "picking tops against full sapphire Gate and Ratchet alignment",
        winTitle: "LONG hit +3.0R (28,093.59) in 19 bars as Nasdaq futures trended to 28,170 on default settings.",
        lossTitle: "SHORT stopped out -1.0R (27,769.03) on the very next 15m bar as momentum expanded higher.",
        winBullets: [
          "<b>Full Stack Alignment:</b> Sapphire Gate (27,530), stepped sapphire Ratchet floor, sapphire Hinge chamber (27,450), and rising bullion Fan.",
          "<b>The Furnace:</b> Asian resting stop pool at 27,360 held cleanly underneath the entire morning base.",
          "<b>Cross-Market Proof:</b> Zero parameter tuning required; the same Gold default settings govern Nasdaq index futures cleanly."
        ],
        lossBullets: [
          "<b>Why SHORT looked tempting:</b> The 14:45 red pullback candle after a sharp NY-open spike looked overextended to top-pickers.",
          "<b>Which tools vetoed it:</b> Every Desk Suite instrument (Gate, Ratchet, Hinge, and Fan) was aligned bullish with the 14:45 low defended above 27,530.",
          "<b>The mechanical fix:</b> Never fade an aligned sapphire Gate and Ratchet wave until a confirmed bar closes back through the trailing seam."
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

      var rewTop = Math.min(entryY, tgtY);
      var rewH = Math.max(2, Math.abs(entryY - tgtY));
      var rskTop = Math.min(entryY, stopY);
      var rskH = Math.max(1.8, Math.abs(entryY - stopY));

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
      if (projEl) {
        projEl.textContent = (side === "long" ? "LONG" : "SHORT") + " projected: Entry " + fmtPx(st.entry) +
          " · -1R Stop " + fmtPx(stopPx) + " (" + fmtPx(riskPts) + " risk) · +3R Target " + fmtPx(tgtPx) + ".";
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

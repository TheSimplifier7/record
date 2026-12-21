/* terminal_optics.js · 21 Dec 2026 (v4 Kinetic Flagship · 15:06 CET)
   Authentic Pine v6 4-tool Desk Suite + Furnace optical engine (120 bars through 3,628.02 Furnace pocket hit),
   faithful dead-flat 2H macro Bullion Gold Fan spine (3,753.0 + 3,727.0 Knuckle Vault + right-edge status fin),
   3D scroll-choreographed stack assembly, 4 live animated instrument micro-canvases, zero-gravity 3D floating
   constellation fields, and lazy-loaded 96s video walkthrough modal. GPU-only (transform/opacity), zero deps. */
(function () {
  "use strict";

  var REDUCED_MOTION = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Complete Dec 21 2026 Gold sequence through 15:06 CET (120 bars):
     - Bar 12 (02:00 CET): Asian squeeze into 3,691.0 upper Furnace buy-stop pocket -> -$47 flush.
     - Bar 46 (06:00 CET): Failed retest of 3,666.5 Hinge structural plane.
     - Bar 66-68 (09:45 CET): Close-through harvest of 3,643.5 Furnace pocket down to 3,640.0.
     - Bar 70-92 (10:00-12:45 CET): 3-hour midday bull-trap (3,642 to 3,650.5, 4 trapped bounces)
       blocked by coral Gate permission beam + 3+2 LED spine and flat 3,647.0 Ratchet ceiling.
     - Bar 93-103 (12:55-13:39 CET): Breakdown to 3,637.10, stepping Hinge down to 3,655.5 and
       tightening Ratchet trail to 3,641.0.
     - Bar 104-119 (13:40-15:06 CET): Dead-cat bounce to 3,642.4 rejected cold by Gate + Ratchet,
       cascading to 3,628.02 to tag Friday's untouched 3,626.5-3,629.0 lower Furnace pocket while
       Ratchet clicks down cleanly to 3,631.5.
     - Overhead macro anchor: The Fan (The_Fan_v10_RC.pine, 999-bar 2H step-hysteresis) stands dead-flat
       horizontal at 3,753.0 with its flat 3,727.0 dotted Knuckle Vault corridor and 4-state status fin. */
  function buildTape() {
    var A = [
      [0, 3669.0], [5, 3674.5], [10, 3684.8], [12, 3684.4],
      [16, 3675.2], [20, 3668.4], [24, 3659.8], [28, 3651.2], [32, 3644.8],
      [36, 3651.4], [41, 3658.6], [46, 3663.4], [50, 3656.8], [55, 3652.4],
      [60, 3647.2], [65, 3644.4], [66, 3641.8], [68, 3640.5],
      [71, 3643.4], [74, 3646.9], [77, 3642.8], [80, 3648.6],
      [83, 3643.2], [85, 3649.1], [88, 3643.4], [90, 3647.8], [92, 3643.0],
      [95, 3640.4], [98, 3639.2], [101, 3638.0], [103, 3637.1],
      [106, 3641.2], [108, 3640.4], [111, 3636.2], [114, 3633.0], [117, 3630.2], [119, 3628.0]
    ];
    var N = 120;
    var cl = new Array(N), ai = 0, i, k;
    for (i = 0; i < N; i++) {
      while (ai < A.length - 2 && i >= A[ai + 1][0]) ai++;
      var x0 = A[ai][0], y0 = A[ai][1], x1 = A[ai + 1][0], y1 = A[ai + 1][1];
      var t = x1 === x0 ? 0 : (i - x0) / (x1 - x0);
      cl[i] = +(y0 + (y1 - y0) * t + Math.sin(i * 1.91 + 0.25) * 0.78 + Math.cos(i * 3.13) * 0.42).toFixed(2);
    }
    cl[11] = 3688.2;
    cl[12] = 3684.6;
    cl[32] = 3644.9;
    cl[46] = 3663.2;
    cl[66] = 3641.6;
    cl[68] = 3640.4;
    cl[74] = 3646.8;
    cl[80] = 3648.4;
    cl[85] = 3649.0;
    cl[90] = 3647.5;
    cl[92] = 3642.8;
    cl[94] = 3640.8;
    cl[103] = 3637.1;
    cl[107] = 3641.5;
    cl[111] = 3635.8;
    cl[115] = 3631.9;
    cl[118] = 3629.4;
    cl[119] = 3628.02;

    var bars = [];
    for (k = 0; k < N; k++) {
      var o = k === 0 ? 3667.4 : cl[k - 1];
      var c = cl[k];
      var rng = Math.abs(c - o);
      var h = +(Math.max(o, c) + 0.55 + ((k * 37) % 17) * 0.09).toFixed(2);
      var l = +(Math.min(o, c) - 0.55 - ((k * 29) % 15) * 0.09).toFixed(2);
      var v = 24 + ((k * 41) % 28) + rng * 7.0;
      if (k >= 70 && k <= 92) v *= 0.72;
      if (k === 12) { o = 3688.2; h = 3691.4; l = 3683.8; c = 3684.6; v = 144; }
      if (k === 32) { o = 3648.2; h = 3648.8; l = 3643.2; c = 3644.9; v = 114; }
      if (k === 46) { o = 3664.8; h = 3666.8; l = 3662.4; c = 3663.2; v = 108; }
      if (k === 66) { o = 3644.1; h = 3644.5; l = 3641.1; c = 3641.6; v = 128; }
      if (k === 68) { o = 3641.4; h = 3641.9; l = 3640.0; c = 3640.4; v = 134; }
      if (k === 74) { o = 3645.1; h = 3647.8; l = 3644.6; c = 3646.8; v = 84; }
      if (k === 80) { o = 3646.4; h = 3649.6; l = 3645.8; c = 3648.4; v = 86; }
      if (k === 85) { o = 3646.9; h = 3650.5; l = 3646.5; c = 3649.0; v = 92; }
      if (k === 90) { o = 3645.8; h = 3648.9; l = 3645.4; c = 3647.5; v = 80; }
      if (k === 94) { o = 3642.4; h = 3642.8; l = 3640.2; c = 3640.8; v = 118; }
      if (k === 103) { o = 3638.1; h = 3638.6; l = 3636.8; c = 3637.1; v = 124; }
      if (k === 107) { o = 3639.8; h = 3642.4; l = 3639.2; c = 3641.5; v = 88; }
      if (k === 115) { o = 3633.8; h = 3634.1; l = 3631.2; c = 3631.9; v = 122; }
      if (k === 119) { o = 3629.4; h = 3629.9; l = 3627.6; c = 3628.02; v = 148; }
      bars.push({ i: k, o: o, h: h, l: l, c: c, v: Math.round(v) });
    }
    return bars;
  }

  function ema(a, n) {
    var o = new Array(a.length), k = 2 / (n + 1), p = a[0], i;
    for (i = 0; i < a.length; i++) {
      p = i ? a[i] * k + p * (1 - k) : a[0];
      o[i] = p;
    }
    return o;
  }

  function rsi(a, n) {
    var o = new Array(a.length), ag = 0, al = 0, i;
    for (i = 0; i < a.length; i++) {
      if (!i) { o[0] = 50; continue; }
      var d = a[i] - a[i - 1], g = d > 0 ? d : 0, l = d < 0 ? -d : 0;
      if (i <= n) { ag += g / n; al += l / n; }
      else { ag = (ag * (n - 1) + g) / n; al = (al * (n - 1) + l) / n; }
      o[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    }
    return o;
  }

  function buildGeom(bars) {
    var n = bars.length, cl = bars.map(function (b) { return b.c; });
    var e14 = ema(cl, 14), e34 = ema(cl, 34);
    var gate = new Array(n), gs = new Array(n), rat = new Array(n), ratWide = new Array(n), i;
    for (i = 0; i < n; i++) {
      /* The Gate (The_Gate_v3_RC.pine): 40-bar EMA + 0.03 ATR deadband -> muted slate in chop, luminous coral when short */
      gate[i] = 0.52 * e14[i] + 0.48 * e34[i];
      gs[i] = i < 13 ? 0 : i <= 34 ? -1 : i < 46 ? 0 : -1;
      /* The Ratchet (The_Ratchet_v1_RC.pine): monotonic bar-close stepped pawl-and-stride staircase (Tight E5 & Wide E5) */
      rat[i] = i < 13 ? 3692.5 : i < 24 ? 3682.0 : i < 48 ? 3669.5 : i < 66 ? 3656.5 : i < 94 ? 3647.0 : i < 112 ? 3641.0 : 3631.5;
      ratWide[i] = rat[i] + 2.4;
    }
    return {
      /* Authentic The Fan (The_Fan_v10_RC.pine): dead-flat 2H macro bullion spine at 3,753.0 + flat 3,727.0 Knuckle Vault */
      fanMacro: 3753.0,
      fanKnuckle: 3727.0,
      gate: gate,
      gs: gs,
      rat: rat,
      ratWide: ratWide,
      /* The Hinge (The_Hinge_v3.1_RC.pine): 2H smoked-glass chamber + 3,666.5 -> 3,655.5 MSS fracture plane */
      hc1: { s: 36, e: 49, hi: 3666.5, lo: 3656.0 },
      mss1: { s: 30, e: 93, p: 3666.5, b: 46 },
      mss2: { s: 93, p: 3655.5, b: 94 },
      /* The Furnace (The_Furnace_v5.2_EP.pine): 3,691.0 trap swept, 3,643.5 harvested at 09:45, 3,626.5-3,629.0 HIT at 15:06 */
      fnTop: { s: 2, p: 3691.0, hi: 3692.8, lo: 3689.2, r: 12 },
      fnMid: { s: 28, e: 66, p: 3643.5, hi: 3644.8, lo: 3642.0, b: 66 },
      fnLow1: { s: 8, p: 3627.8, hi: 3629.0, lo: 3626.5, hit: 119 },
      def: [46, 74, 80, 85, 90, 107, 115],
      e5: ema(cl, 5),
      e13: ema(cl, 13),
      e26: ema(cl, 26),
      e50: ema(cl, 44),
      rsi: rsi(cl, 10),
      st: rsi(cl, 6)
    };
  }

  var TAPE = buildTape();
  var GEOM = buildGeom(TAPE);

  var STACK_LAYERS = [
    { furnace: false, hinge: false, fan: false, gate: false, ratchet: false, bareFocus: true },
    { furnace: true, hinge: false, fan: false, gate: false, ratchet: false },
    { furnace: true, hinge: true, fan: false, gate: false, ratchet: false },
    { furnace: true, hinge: true, fan: true, gate: false, ratchet: false },
    { furnace: true, hinge: true, fan: true, gate: true, ratchet: false },
    { furnace: true, hinge: true, fan: true, gate: true, ratchet: true }
  ];

  var PAL = {
    navy: {
      bg: "#0B1A2F",
      gr: "rgba(214,218,223,0.065)",
      sl: "rgba(214,218,223,0.14)",
      st: "#9CB4D4",
      al: "rgba(214,218,223,0.16)",
      at: "#9CB4D4",
      bf: "#3B82F6",
      bs: "#8DB0F5",
      rf: "#C94A42",
      rs: "#E2574C",
      vb: "rgba(141,176,245,0.20)",
      vr: "rgba(226,87,76,0.22)",
      /* Authentic The_Fan_v10_RC.pine 4-layer molten bullion palette */
      goldAura: "#F0932B",
      goldBody: "#F2C45A",
      goldCore: "#FFCE54",
      goldSpec: "#FFF6DC",
      goldAsh: "#D4A24C",
      sp: "#8DB0F5",
      sps: "rgba(141,176,245,0.11)",
      co: "#E2574C",
      cos: "rgba(226,87,76,0.16)",
      ra: "#F0604A",
      slc: "#9AA4B5",
      cu: "#D97724",
      cuDim: "rgba(217,119,36,0.44)",
      cr: "rgba(243,237,226,0.34)"
    },
    tv: {
      bg: "#131722",
      gr: "rgba(209,212,220,0.07)",
      sl: "rgba(209,212,220,0.14)",
      st: "#9598A1",
      al: "rgba(209,212,220,0.18)",
      at: "#9598A1",
      bf: "#26A69A",
      bs: "#26A69A",
      rf: "#EF5350",
      rs: "#EF5350",
      vb: "rgba(38,166,154,0.22)",
      vr: "rgba(239,83,80,0.22)",
      goldAura: "#F0932B",
      goldBody: "#F2C45A",
      goldCore: "#FFCE54",
      goldSpec: "#FFF6DC",
      goldAsh: "#D4A24C",
      sp: "#8DB0F5",
      sps: "rgba(141,176,245,0.11)",
      co: "#F06A6A",
      cos: "rgba(240,106,106,0.15)",
      ra: "#F0604A",
      slc: "#787B86",
      cu: "#D97724",
      cuDim: "rgba(217,119,36,0.44)",
      cr: "rgba(209,212,220,0.35)"
    }
  };

  function fmt(v) {
    return v.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
  function sn(v) {
    return Math.round(v) + 0.5;
  }
  function prep(cv, clearAlpha) {
    var r = cv.getBoundingClientRect();
    var w = Math.max(240, Math.round(r.width || cv.clientWidth || 640));
    var h = Math.max(150, Math.round(r.height || cv.clientHeight || 320));
    var dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 2));
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    var ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (clearAlpha) ctx.clearRect(0, 0, w, h);
    return { ctx: ctx, w: w, h: h };
  }

  function stepPath(ctx, arr, s0, s1, xOf, yOf, dy, endX) {
    ctx.beginPath();
    for (var i = s0; i < arr.length; i++) {
      var x = xOf(i - s1), y = yOf(arr[i]) + (dy || 0);
      if (i === s0) ctx.moveTo(x, y);
      else {
        var py = yOf(arr[i - 1]) + (dy || 0);
        if (py !== y) ctx.lineTo(x, py);
        ctx.lineTo(x, y);
      }
    }
    if (endX != null) ctx.lineTo(endX, yOf(arr[arr.length - 1]) + (dy || 0));
  }

  function layoutPills(pills, pTop, pBot) {
    pills.sort(function (a, b) { return a.y - b.y; });
    var i;
    for (i = 1; i < pills.length; i++) {
      if (pills[i].y - pills[i - 1].y < 17) pills[i].y = pills[i - 1].y + 17;
    }
    for (i = pills.length - 1; i >= 0; i--) {
      if (pills[i].y > pBot - 9) pills[i].y = pBot - 9;
      if (i > 0 && pills[i].y - pills[i - 1].y < 17) pills[i - 1].y = pills[i].y - 17;
    }
    return pills;
  }

  /* Shared coordinate layout so hero canvas AND 3D assembly layer plates align to the exact subpixel */
  function makeChartFrame(w, h, s0, ly, macroZoom) {
    var bars = TAPE.slice(s0), n = bars.length;
    var aw = 68, pl = 10, pb = 18, pt = 22;
    var pw = w - pl - aw, pr = pl + pw;
    var hasMacroBand = !macroZoom && !!ly.fan;
    var bandH = hasMacroBand ? Math.round(Math.max(46, Math.min(62, h * 0.20))) : 0;
    var plotTop = pt + bandH;
    var ph = h - plotTop - pb;
    var pBot = plotTop + ph;
    var minP = macroZoom ? 3618.0 : 3621.0;
    var maxP = macroZoom ? 3768.0 : 3696.5;
    var yOf = function (v) { return plotTop + ((maxP - v) / (maxP - minP)) * ph; };
    var fanY = macroZoom ? yOf(GEOM.fanMacro) : (pt + Math.round(bandH * 0.28));
    var knY = macroZoom ? yOf(GEOM.fanKnuckle) : (pt + Math.round(bandH * 0.72));
    var step = pw / n;
    var xOf = function (i) { return pl + (i + 0.5) * step; };
    return {
      bars: bars, n: n, s0: s0, aw: aw, pl: pl, pt: pt, pb: pb, pw: pw, pr: pr,
      plotTop: plotTop, ph: ph, pBot: pBot, minP: minP, maxP: maxP,
      hasMacroBand: hasMacroBand, bandH: bandH, macroZoom: !!macroZoom,
      yOf: yOf, xOf: xOf, step: step, fanY: fanY, knY: knY
    };
  }

  /* Draw authentic The Fan (The_Fan_v10_RC.pine): dead-flat 4-layer molten bullion spine + 3,727 Knuckle Vault + 4-state status fin */
  function drawFanLayer(ctx, f, p, pulse) {
    var fanY = f.fanY, knY = f.knY, pl = f.pl, pr = f.pr;
    var gAlpha = 0.16 + (pulse || 0) * 0.05;
    /* Downward exponential bullion gravity field + Knuckle Vault corridor */
    var corrG = ctx.createLinearGradient(0, fanY, 0, knY + 14);
    corrG.addColorStop(0, "rgba(240,147,43," + gAlpha.toFixed(3) + ")");
    corrG.addColorStop(0.55, "rgba(242,196,90,0.08)");
    corrG.addColorStop(1, "rgba(141,176,245,0.03)");
    ctx.fillStyle = corrG;
    ctx.fillRect(pl, fanY, pr - pl - 8, (knY - fanY) + 12);

    /* Flat 3,727.0 dotted slate-blue / bullion-ash Knuckle Vault lip */
    ctx.save();
    ctx.setLineDash([2, 4]);
    ctx.strokeStyle = "rgba(141,176,245,0.68)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pl, sn(knY));
    ctx.lineTo(pr - 8, sn(knY));
    ctx.stroke();
    ctx.restore();

    /* 4-Layer Molten Bullion Gold 2H Spine (Aura -> Body -> Core -> 1px Specular Highlight) */
    ctx.save();
    ctx.lineCap = "butt";
    [
      [p.goldAura, 8.5, 0.22 + (pulse || 0) * 0.08],
      [p.goldBody, 4.4, 0.56],
      [p.goldCore, 2.2, 0.96],
      [p.goldSpec, 0.9, 0.95]
    ].forEach(function (st) {
      ctx.strokeStyle = st[0];
      ctx.globalAlpha = st[2];
      ctx.lineWidth = st[1];
      ctx.beginPath();
      ctx.moveTo(pl, sn(fanY));
      ctx.lineTo(pr - 8, sn(fanY));
      ctx.stroke();
    });
    ctx.restore();

    /* Right-edge 4-State Luminous Status Fin (The_Fan_v10_RC.pine) */
    var finX = pr - 6;
    ctx.fillStyle = "rgba(240,147,43,0.34)";
    ctx.fillRect(finX - 2, Math.round(fanY - 12), 7, 26);
    ctx.fillStyle = p.goldCore;
    ctx.fillRect(finX, Math.round(fanY - 10), 3, 22);
    ctx.fillStyle = p.goldSpec;
    ctx.fillRect(finX + 1, Math.round(fanY - 8), 1, 18);

    /* Subtle right-axis scale break divider when in Intraday + Macro Horizon band mode */
    if (f.hasMacroBand) {
      var brkY = sn(f.plotTop - 2);
      ctx.save();
      ctx.setLineDash([2, 4]);
      ctx.strokeStyle = "rgba(232,184,79,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pl, brkY);
      ctx.lineTo(pr, brkY);
      ctx.stroke();
      ctx.restore();
      ctx.font = '600 9px "IBM Plex Mono",monospace';
      ctx.fillStyle = "rgba(242,196,90,0.82)";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("2H MACRO SPINE (FLAT)", pl + 4, fanY - 10);
      ctx.fillStyle = "rgba(141,176,245,0.78)";
      ctx.fillText("KNUCKLE VAULT 3,727.0", pl + 4, knY + 9);
    }
  }

  function drawHingeLayer(ctx, f, p) {
    var s0 = f.s0, n = f.n, xOf = f.xOf, yOf = f.yOf, step = f.step, pr = f.pr;
    var h0 = Math.max(0, GEOM.hc1.s - s0), h1 = Math.min(n - 1, GEOM.hc1.e - s0);
    if (h1 > h0) {
      var cx0 = xOf(h0) - step * 0.4, cx1 = xOf(h1) + step * 0.4;
      var cy0 = yOf(GEOM.hc1.hi), cy1 = yOf(GEOM.hc1.lo);
      ctx.fillStyle = p.sps;
      ctx.fillRect(cx0, cy0, cx1 - cx0, cy1 - cy0);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = "rgba(141,176,245,0.48)";
      ctx.lineWidth = 1;
      ctx.strokeRect(sn(cx0), sn(cy0), Math.round(cx1 - cx0), Math.round(cy1 - cy0));
      ctx.restore();
      /* Proportional burning countdown fuse across bottom edge of chamber */
      ctx.fillStyle = "#F3EDE2";
      ctx.fillRect(cx0, Math.round(cy1) - 1, (cx1 - cx0) * 0.68, 2);
    }
    var m1s = Math.max(0, GEOM.mss1.s - s0), m1e = Math.min(n - 1, GEOM.mss1.e - s0);
    var m1y = sn(yOf(GEOM.mss1.p)), b1 = GEOM.mss1.b - s0;
    if (m1e > m1s) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "rgba(141,176,245,0.72)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(xOf(m1s), m1y);
      ctx.lineTo(xOf(m1e), m1y);
      ctx.stroke();
      ctx.restore();
    }
    if (b1 >= 0 && b1 < n) {
      ctx.fillStyle = "rgba(141,176,245,0.36)";
      ctx.beginPath();
      ctx.arc(xOf(b1), m1y, 5, 0, 6.283);
      ctx.fill();
      ctx.fillStyle = "#F3EDE2";
      ctx.beginPath();
      ctx.arc(xOf(b1), m1y, 2, 0, 6.283);
      ctx.fill();
    }
    var m2s = Math.max(0, GEOM.mss2.s - s0), m2y = sn(yOf(GEOM.mss2.p));
    ctx.fillStyle = "rgba(141,176,245,0.13)";
    ctx.fillRect(xOf(m2s), m2y - 4, pr - xOf(m2s) - 8, 8);
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = p.sp;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(xOf(m2s), m1y);
    ctx.lineTo(xOf(m2s), m2y);
    ctx.lineTo(pr - 8, m2y);
    ctx.stroke();
    ctx.restore();
  }

  function drawGateLayer(ctx, f, p) {
    var s0 = f.s0, n = f.n, xOf = f.xOf, yOf = f.yOf, pr = f.pr, plotTop = f.plotTop;
    for (var gi = 1; gi < n; gi++) {
      var gst = GEOM.gs[s0 + gi];
      var gx0 = xOf(gi - 1), gy0 = yOf(GEOM.gate[s0 + gi - 1]);
      var gx1 = xOf(gi), gy1 = yOf(GEOM.gate[s0 + gi]);
      if (gst) {
        ctx.strokeStyle = p.cos;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(gx0, gy0);
        ctx.lineTo(gx1, gy1);
        ctx.stroke();
      }
      ctx.strokeStyle = gst ? p.co : p.slc;
      ctx.lineWidth = gst ? 2.1 : 1.5;
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx1, gy1);
      ctx.stroke();
    }
    /* Right-edge 3+2 5-pip light spine (30m/2h/4h tactical + 8h/D macro) */
    [0, 9, 18, 32, 41].forEach(function (off) {
      ctx.fillStyle = p.co;
      ctx.fillRect(pr - 6, plotTop + 14 + off, 4, 6);
    });
  }

  function drawRatchetLayer(ctx, f, p) {
    var s0 = f.s0, n = f.n, xOf = f.xOf, yOf = f.yOf, pr = f.pr, plotTop = f.plotTop;
    var rs = Math.max(s0, 12);
    ctx.save();
    stepPath(ctx, GEOM.rat, rs, s0, xOf, yOf, 0, pr - 8);
    ctx.lineTo(pr - 8, plotTop);
    ctx.lineTo(xOf(rs - s0), plotTop);
    ctx.closePath();
    ctx.fillStyle = "rgba(240,96,74,0.055)";
    ctx.fill();
    /* Dual-E5 living tension seam (Wide E5 subtle outer + Tight E5 crisp dashed red trip) */
    ctx.setLineDash([2, 4]);
    stepPath(ctx, GEOM.ratWide, rs, s0, xOf, yOf, 0, pr - 8);
    ctx.strokeStyle = "rgba(243,237,226,0.34)";
    ctx.lineWidth = 1.0;
    ctx.stroke();
    ctx.setLineDash([5, 3]);
    stepPath(ctx, GEOM.rat, rs, s0, xOf, yOf, 0, pr - 8);
    ctx.strokeStyle = p.ra;
    ctx.lineWidth = 2.0;
    ctx.stroke();
    ctx.restore();
    GEOM.def.forEach(function (idx) {
      var dl = idx - s0;
      if (dl < 0 || dl >= n) return;
      var dx = xOf(dl), dy = yOf(GEOM.rat[idx]);
      ctx.fillStyle = "rgba(243,237,226,0.32)";
      ctx.beginPath();
      ctx.arc(dx, dy, 4.5, 0, 6.283);
      ctx.fill();
      ctx.fillStyle = "#F3EDE2";
      ctx.beginPath();
      ctx.arc(dx, dy, 1.8, 0, 6.283);
      ctx.fill();
    });
  }

  function drawFurnaceLayer(ctx, f, p) {
    var s0 = f.s0, n = f.n, xOf = f.xOf, yOf = f.yOf, pr = f.pr;
    /* Upper 3,691.0 Asian squeeze buy-stop pocket + vertical copper-gold reclaim flare */
    var ft0 = Math.max(0, GEOM.fnTop.s - s0);
    var ftr = GEOM.fnTop.r - s0;
    var fx0 = xOf(ft0), yHi = yOf(GEOM.fnTop.hi), yLo = yOf(GEOM.fnTop.lo), yP = yOf(GEOM.fnTop.p);
    var gTop = ctx.createLinearGradient(0, yHi, 0, yLo);
    gTop.addColorStop(0, "rgba(217,119,36,0.10)");
    gTop.addColorStop(0.5, "rgba(217,119,36,0.30)");
    gTop.addColorStop(1, "rgba(232,184,79,0.16)");
    ctx.fillStyle = gTop;
    ctx.fillRect(fx0, yHi, pr - fx0 - 8, Math.max(4, yLo - yHi));
    ctx.strokeStyle = p.cu;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(fx0, sn(yP));
    ctx.lineTo(pr - 8, sn(yP));
    ctx.stroke();
    if (ftr >= 0 && ftr < n) {
      var rx = sn(xOf(ftr));
      var fg = ctx.createLinearGradient(0, yHi - 4, 0, yOf(3677.0));
      fg.addColorStop(0, "rgba(232,184,79,0.72)");
      fg.addColorStop(0.45, "rgba(217,119,36,0.34)");
      fg.addColorStop(1, "rgba(217,119,36,0)");
      ctx.fillStyle = fg;
      ctx.fillRect(rx - 3, yHi - 2, 6, Math.max(12, yOf(3677.0) - yHi));
    }
    /* Harvested 3,643.5 pocket terminated cleanly at 09:45 close-through */
    var fm0 = Math.max(0, GEOM.fnMid.s - s0);
    var fm1 = Math.min(n - 1, GEOM.fnMid.e - s0);
    if (fm1 > fm0) {
      var mx0 = xOf(fm0), mx1 = xOf(fm1), mHi = yOf(GEOM.fnMid.hi), mLo = yOf(GEOM.fnMid.lo), mP = yOf(GEOM.fnMid.p);
      ctx.fillStyle = "rgba(217,119,36,0.16)";
      ctx.fillRect(mx0, mHi, mx1 - mx0, Math.max(3, mLo - mHi));
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = p.cuDim;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(mx0, sn(mP));
      ctx.lineTo(mx1, sn(mP));
      ctx.stroke();
      ctx.restore();
    }
    /* Friday lower Furnace pocket (3,626.5 - 3,629.0) TAGGED LIVE at 15:06 CET (3,628.02) */
    var ps = Math.max(0, GEOM.fnLow1.s - s0), px = xOf(ps);
    var pHi = yOf(GEOM.fnLow1.hi), pLo = yOf(GEOM.fnLow1.lo), pMid = yOf(GEOM.fnLow1.p);
    var gl = ctx.createLinearGradient(0, pHi, 0, pLo);
    gl.addColorStop(0, "rgba(217,119,36,0.34)");
    gl.addColorStop(1, "rgba(217,119,36,0.12)");
    ctx.fillStyle = gl;
    ctx.fillRect(px, pHi, pr - px - 8, Math.max(4, pLo - pHi));
    ctx.strokeStyle = p.cu;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(px, sn(pMid));
    ctx.lineTo(pr - 8, sn(pMid));
    ctx.stroke();
    var hitI = GEOM.fnLow1.hit - s0;
    if (hitI >= 0 && hitI < n) {
      var hx = xOf(hitI);
      ctx.fillStyle = "rgba(232,184,79,0.42)";
      ctx.beginPath();
      ctx.arc(hx, pMid, 6, 0, 6.283);
      ctx.fill();
      ctx.fillStyle = "#FFF6DC";
      ctx.beginPath();
      ctx.arc(hx, pMid, 2.2, 0, 6.283);
      ctx.fill();
    }
  }

  function drawCandles(ctx, f, p, drawVolume) {
    var bars = f.bars, n = f.n, xOf = f.xOf, yOf = f.yOf, step = f.step, pBot = f.pBot, ph = f.ph;
    var bw = Math.max(2, Math.floor(step * 0.66));
    if (bw % 2 === 0 && bw > 2) bw--;
    if (drawVolume) {
      var vh = ph * 0.10;
      for (var vi = 0; vi < n; vi++) {
        var vb = bars[vi], bh = Math.max(2, Math.round((vb.v / 150) * vh));
        ctx.fillStyle = vb.c >= vb.o ? p.vb : p.vr;
        ctx.fillRect(Math.round(xOf(vi) - bw / 2), pBot - bh, bw, bh);
      }
    }
    for (var ci = 0; ci < n; ci++) {
      var b = bars[ci], cx = sn(xOf(ci)), bull = b.c >= b.o;
      var bt = Math.round(Math.min(yOf(b.o), yOf(b.c)));
      var bh2 = Math.max(1, Math.round(Math.abs(yOf(b.c) - yOf(b.o))));
      var bx = Math.round(xOf(ci) - bw / 2);
      ctx.strokeStyle = bull ? p.bs : p.rs;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, sn(yOf(b.h)));
      ctx.lineTo(cx, sn(yOf(b.l)));
      ctx.stroke();
      if (bull) {
        ctx.fillStyle = p.bg;
        ctx.fillRect(bx, bt, bw, bh2);
        ctx.strokeStyle = p.bs;
        ctx.strokeRect(bx + 0.5, bt + 0.5, Math.max(1, bw - 1), Math.max(1, bh2 - 1));
      } else {
        ctx.fillStyle = p.rf;
        ctx.fillRect(bx, bt, bw, bh2);
      }
    }
  }

  function drawPure(cv, opts) {
    var st = prep(cv, false), ctx = st.ctx, w = st.w, h = st.h;
    var p = PAL[opts.theme === "tv" ? "tv" : "navy"];
    var ly = opts.layers || {};
    var f = makeChartFrame(w, h, opts.startIdx || 0, ly, !!opts.macroZoom);
    var bars = f.bars, n = f.n, s0 = f.s0, last = bars[n - 1];
    var pl = f.pl, pt = f.pt, pr = f.pr, pBot = f.pBot, aw = f.aw, pw = f.pw;
    var yOf = f.yOf, xOf = f.xOf, step = f.step;

    var pills = [{ y: yOf(last.c), l: "3,628.0", bg: p.rf, fg: "#FFFFFF" }];
    if (ly.ratchet) pills.push({ y: yOf(GEOM.rat[TAPE.length - 1]), l: "3,631.5", bg: p.ra, fg: "#FFFFFF" });
    if (ly.hinge && !f.macroZoom) pills.push({ y: yOf(GEOM.mss2.p), l: "3,655.5", bg: p.sp, fg: "#0B1A2F" });
    if (ly.furnace && !f.macroZoom) pills.push({ y: yOf(GEOM.fnTop.p), l: "3,691.0", bg: p.cu, fg: "#FFFFFF" });
    if (typeof opts.hoverIdx === "number" && opts.hoverIdx >= 0 && opts.hoverIdx < n) {
      pills.push({ y: yOf(bars[opts.hoverIdx].c), l: fmt(bars[opts.hoverIdx].c), bg: "#F3EDE2", fg: "#0B1A2F" });
    }
    layoutPills(pills, f.plotTop, pBot);
    if (ly.fan) {
      pills.push({ y: f.fanY, l: "3,753.0", bg: p.goldCore, fg: "#0B1A2F" });
      if (!f.macroZoom || h >= 280) {
        pills.push({ y: f.knY, l: "3,727.0", bg: "#1B3354", fg: "#8DB0F5" });
      }
    }

    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    /* Horizontal price grid */
    var ts = f.macroZoom ? 25 : 10, ft = Math.ceil(f.minP / ts) * ts, tp;
    ctx.strokeStyle = p.gr;
    ctx.lineWidth = 1;
    ctx.font = '500 10px "IBM Plex Mono",monospace';
    ctx.fillStyle = p.at;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    for (tp = ft; tp <= f.maxP - 3; tp += ts) {
      var ty = sn(yOf(tp)), coll = false;
      if (ty < f.plotTop + 4) continue;
      ctx.beginPath();
      ctx.moveTo(pl, ty);
      ctx.lineTo(pr, ty);
      ctx.stroke();
      for (var pi = 0; pi < pills.length; pi++) {
        if (Math.abs(pills[pi].y - ty) < 13) { coll = true; break; }
      }
      if (!coll) ctx.fillText(fmt(tp), pr + 6, ty);
    }

    /* Session markers */
    var ss = pw < 360
      ? [[12, "02:00"], [66, "09:45"], [93, "13:00"], [118, "15:06"]]
      : [[12, "02:00 ASIA"], [46, "06:00"], [70, "10:00-12:45 TRAP"], [112, "15:06 HIT"]];
    ctx.font = '600 9px "IBM Plex Mono",monospace';
    ctx.textBaseline = "top";
    for (var si = 0; si < ss.length; si++) {
      var li = ss[si][0] - s0;
      if (li <= 1 || li >= n - 1) continue;
      var sx = sn(xOf(li));
      ctx.save();
      ctx.setLineDash([2, 3]);
      ctx.strokeStyle = p.sl;
      ctx.beginPath();
      ctx.moveTo(sx, f.plotTop);
      ctx.lineTo(sx, pBot);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = p.st;
      ctx.fillText(ss[si][1], sx + 4, 5);
    }

    /* Render layers in authentic visual depth order */
    if (ly.furnace) drawFurnaceLayer(ctx, f, p);
    if (ly.hinge) drawHingeLayer(ctx, f, p);
    if (ly.fan) drawFanLayer(ctx, f, p, opts.pulse || 0);
    if (ly.gate) drawGateLayer(ctx, f, p);
    if (ly.ratchet) drawRatchetLayer(ctx, f, p);

    drawCandles(ctx, f, p, true);

    /* Bare State [0]: subtle dashed gold callout frame around 3-hour midday trap */
    if (ly.bareFocus) {
      var t0 = Math.max(0, 70 - s0), t1 = Math.min(n - 1, 92 - s0);
      if (t1 > t0) {
        var tx0 = xOf(t0) - step * 0.5, tx1 = xOf(t1) + step * 0.5;
        var ty0 = yOf(3651.2), ty1 = yOf(3641.8);
        ctx.save();
        ctx.strokeStyle = "rgba(232,184,79,0.78)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.strokeRect(sn(tx0), sn(ty0), Math.round(tx1 - tx0), Math.round(ty1 - ty0));
        ctx.restore();
      }
    }

    /* Right axis divider + scale-break glyph if macro horizon active */
    ctx.strokeStyle = p.al;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sn(pr), 0);
    ctx.lineTo(sn(pr), h);
    ctx.stroke();
    if (f.hasMacroBand) {
      ctx.fillStyle = p.bg;
      ctx.fillRect(pr - 4, f.plotTop - 7, 10, 10);
      ctx.strokeStyle = "rgba(232,184,79,0.72)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pr - 3, f.plotTop - 4);
      ctx.lineTo(pr + 4, f.plotTop - 6);
      ctx.moveTo(pr - 3, f.plotTop);
      ctx.lineTo(pr + 4, f.plotTop - 2);
      ctx.stroke();
    }

    /* Hover crosshair */
    if (typeof opts.hoverIdx === "number" && opts.hoverIdx >= 0 && opts.hoverIdx < n) {
      var hx = sn(xOf(opts.hoverIdx)), hy = sn(yOf(bars[opts.hoverIdx].c));
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = p.cr;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx, f.plotTop);
      ctx.lineTo(hx, pBot);
      ctx.moveTo(pl, hy);
      ctx.lineTo(pr, hy);
      ctx.stroke();
      ctx.restore();
    }

    /* Right-axis tabular price pills */
    ctx.font = '600 10px "IBM Plex Mono",monospace';
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    pills.forEach(function (q) {
      if (q.y < pt + 6 || q.y > pBot - 4) return;
      var py = Math.round(q.y - 8);
      ctx.fillStyle = q.bg;
      ctx.fillRect(pr + 1, py, aw - 2, 16);
      ctx.fillStyle = q.fg;
      ctx.fillText(q.l, pr + 6, py + 8.5);
    });

    return { bars: bars, pl: pl, step: step, pr: pr };
  }

  /* Retail clutter comparison canvas (110 bars through 15:06 CET) */
  function drawRetail(cv) {
    var st = prep(cv, false), ctx = st.ctx, w = st.w, h = st.h, s0 = 10, bars = TAPE.slice(s0), n = bars.length;
    var aw = 62, pt = 18, pl = 8, oh = Math.round(h * 0.24), pw = w - pl - aw, ph = h - pt - oh - 18;
    var pr = pl + pw, pBot = pt + ph;
    var yOf = function (v) { return pt + ((3696.0 - v) / 72.0) * ph; };
    var step = pw / n, xOf = function (i) { return pl + (i + 0.5) * step; };

    ctx.fillStyle = "#131722";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    ctx.font = '500 9.5px "IBM Plex Mono",monospace';
    ctx.textBaseline = "middle";
    for (var tp = 3630; tp <= 3690; tp += 10) {
      var ty = sn(yOf(tp));
      ctx.beginPath();
      ctx.moveTo(pl, ty);
      ctx.lineTo(pr, ty);
      ctx.stroke();
      ctx.fillStyle = "#787B86";
      ctx.fillText(fmt(tp), pr + 5, ty);
    }

    [
      [2, 24, 3692, 3674, "rgba(255,64,129,0.20)", "rgba(255,64,129,0.60)"],
      [24, 52, 3668, 3650, "rgba(171,71,188,0.18)", "rgba(171,71,188,0.55)"],
      [54, 86, 3652, 3640, "rgba(0,230,118,0.17)", "rgba(0,230,118,0.55)"],
      [62, 106, 3649, 3628, "rgba(41,182,246,0.16)", "rgba(41,182,246,0.50)"]
    ].forEach(function (z) {
      ctx.fillStyle = z[4];
      ctx.fillRect(xOf(z[0]), yOf(z[2]), xOf(z[1]) - xOf(z[0]), yOf(z[3]) - yOf(z[2]));
      ctx.strokeStyle = z[5];
      ctx.strokeRect(sn(xOf(z[0])), sn(yOf(z[2])), Math.round(xOf(z[1]) - xOf(z[0])), Math.round(yOf(z[3]) - yOf(z[2])));
    });

    [[GEOM.e5, "#00E676"], [GEOM.e13, "#FFEA00"], [GEOM.e26, "#FF4081"], [GEOM.e50, "#00B0FF"]].forEach(function (e) {
      ctx.strokeStyle = e[1];
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (var k = 0; k < n; k++) {
        var ex = xOf(k), ey = yOf(e[0][s0 + k]);
        if (!k) ctx.moveTo(ex, ey); else ctx.lineTo(ex, ey);
      }
      ctx.stroke();
    });

    var bw = Math.max(2, Math.floor(step * 0.64));
    for (var ci = 0; ci < n; ci++) {
      var b = bars[ci], bull = b.c >= b.o, cx = sn(xOf(ci));
      ctx.strokeStyle = bull ? "#26A69A" : "#EF5350";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, sn(yOf(b.h)));
      ctx.lineTo(cx, sn(yOf(b.l)));
      ctx.stroke();
      ctx.fillStyle = bull ? "#26A69A" : "#EF5350";
      ctx.fillRect(Math.round(xOf(ci) - bw / 2), Math.round(Math.min(yOf(b.o), yOf(b.c))), bw, Math.max(1, Math.round(Math.abs(yOf(b.c) - yOf(b.o)))));
    }

    [[2, 1], [36, 1], [64, 1], [70, 1], [75, 1], [80, 1], [96, 1], [104, -1]].forEach(function (f) {
      var fb = bars[f[0]], fx = xOf(f[0]), fy = f[1] > 0 ? yOf(fb.l) + 9 : yOf(fb.h) - 9;
      ctx.fillStyle = f[1] > 0 ? "#00E676" : "#FF5252";
      ctx.beginPath();
      if (f[1] > 0) { ctx.moveTo(fx, fy - 6); ctx.lineTo(fx - 4.5, fy + 2); ctx.lineTo(fx + 4.5, fy + 2); }
      else { ctx.moveTo(fx, fy + 6); ctx.lineTo(fx - 4.5, fy - 2); ctx.lineTo(fx + 4.5, fy - 2); }
      ctx.closePath();
      ctx.fill();
    });

    var bx = pr - 116, by = pt + 8;
    ctx.fillStyle = "rgba(18,22,33,0.9)";
    ctx.fillRect(bx, by, 108, 56);
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.strokeRect(sn(bx), sn(by), 108, 56);
    ctx.font = '600 8.5px "IBM Plex Mono",monospace';
    [["TREND", "MIXED", "#FFEA00"], ["RSI", "OVERSOLD", "#00E676"], ["SIGNAL", "BUY DIP", "#00E676"], ["TRAPS", "5/5 HIT", "#FF5252"]].forEach(function (r, idx) {
      ctx.fillStyle = "#9598A1";
      ctx.fillText(r[0], bx + 7, by + 11 + idx * 12);
      ctx.fillStyle = r[2];
      ctx.fillText(r[1], bx + 52, by + 11 + idx * 12);
    });

    var ot = pBot + 8, yO = function (v) { return ot + (1 - Math.max(0, Math.min(100, v)) / 100) * oh; };
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.moveTo(0, sn(ot));
    ctx.lineTo(w, sn(ot));
    ctx.stroke();
    ctx.fillStyle = "rgba(171,71,188,0.1)";
    ctx.fillRect(pl, ot + oh * 0.2, pw, oh * 0.6);
    [[GEOM.rsi, "#CE93D8", 1.3], [GEOM.st, "#4FC3F7", 1.1]].forEach(function (o) {
      ctx.strokeStyle = o[1];
      ctx.lineWidth = o[2];
      ctx.beginPath();
      for (var i = 0; i < n; i++) {
        var ox = xOf(i), oy = yO(o[0][s0 + i]);
        if (!i) ctx.moveTo(ox, oy); else ctx.lineTo(ox, oy);
      }
      ctx.stroke();
    });
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.beginPath();
    ctx.moveTo(sn(pr), 0);
    ctx.lineTo(sn(pr), h);
    ctx.stroke();
  }

  function bind(cv, getOpts, hud) {
    var lm = null;
    var upd = function (b) {
      if (!hud || !b) return;
      var narrow = (cv.getBoundingClientRect().width || 600) < 430;
      hud.textContent = narrow
        ? ("GOLD · DEC 21 · " + fmt(b.c))
        : ("GOLD · DEC 21 · 15:06 CET · O " + fmt(b.o) + " H " + fmt(b.h) + " L " + fmt(b.l) + " C " + fmt(b.c));
    };
    var ren = function (hi) {
      var o = getOpts();
      o.hoverIdx = hi;
      lm = drawPure(cv, o);
      upd(typeof hi === "number" ? lm.bars[hi] : lm.bars[lm.bars.length - 1]);
    };
    var mv = function (cx) {
      if (!lm) return;
      var r = cv.getBoundingClientRect(), x = cx - r.left;
      if (x < lm.pl || x > lm.pr) { ren(null); return; }
      ren(Math.max(0, Math.min(lm.bars.length - 1, Math.floor((x - lm.pl) / lm.step))));
    };
    cv.addEventListener("mousemove", function (e) { mv(e.clientX); });
    cv.addEventListener("mouseleave", function () { ren(null); });
    cv.addEventListener("touchmove", function (e) {
      if (e.touches && e.touches[0]) mv(e.touches[0].clientX);
    }, { passive: true });
    ren(null);
    return ren;
  }

  function initStacks() {
    var roots = [].slice.call(document.querySelectorAll("[data-desk-stack]"));
    if (!roots.length) return;
    var controllers = [];

    roots.forEach(function (root) {
      var cv = root.querySelector("canvas");
      if (!cv) return;
      var hud = root.querySelector("[data-stack-hud]");
      var tabs = [].slice.call(root.querySelectorAll("[data-stack-state]"));
      var panels = [].slice.call(root.querySelectorAll("[data-stack-panel]"));
      var cmpBtn = root.querySelector("[data-stack-compare]");
      var zoomBtn = root.querySelector("[data-stack-zoom]");
      var state = parseInt(root.getAttribute("data-stack-default") || "5", 10);
      if (isNaN(state) || state < 0 || state > 5) state = 5;
      var macroZoom = false;

      var ren = bind(cv, function () {
        return { startIdx: 0, theme: "navy", layers: STACK_LAYERS[state] || STACK_LAYERS[5], macroZoom: macroZoom };
      }, hud);

      function sync(next, focusTab) {
        state = Math.max(0, Math.min(5, next));
        root.setAttribute("data-stack-active", String(state));
        tabs.forEach(function (btn) {
          var s = parseInt(btn.getAttribute("data-stack-state"), 10);
          var on = s === state;
          btn.setAttribute("aria-selected", on ? "true" : "false");
          btn.tabIndex = on ? 0 : -1;
          if (on && focusTab) btn.focus();
        });
        panels.forEach(function (pn) {
          var s = parseInt(pn.getAttribute("data-stack-panel"), 10);
          pn.hidden = s !== state;
        });
        if (cmpBtn) {
          var isFreeOnly = state === 1;
          cmpBtn.setAttribute("aria-pressed", isFreeOnly ? "true" : "false");
          cmpBtn.textContent = isFreeOnly ? "Free Furnace · Show Full Suite" : "Compare: Free vs. Full Suite";
        }
        ren(null);
      }

      tabs.forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
          sync(parseInt(btn.getAttribute("data-stack-state"), 10), false);
        });
        btn.addEventListener("keydown", function (e) {
          var k = e.key;
          var nIdx = k === "ArrowRight" ? idx + 1 : k === "ArrowLeft" ? idx - 1 : k === "Home" ? 0 : k === "End" ? tabs.length - 1 : -9;
          if (nIdx === -9) return;
          e.preventDefault();
          var target = tabs[(nIdx + tabs.length) % tabs.length];
          sync(parseInt(target.getAttribute("data-stack-state"), 10), true);
        });
      });

      if (cmpBtn) {
        cmpBtn.addEventListener("click", function () { sync(state === 1 ? 5 : 1, false); });
      }
      if (zoomBtn) {
        zoomBtn.addEventListener("click", function () {
          macroZoom = !macroZoom;
          zoomBtn.setAttribute("aria-pressed", macroZoom ? "true" : "false");
          zoomBtn.textContent = macroZoom ? "Scale: 2H Macro (3,753)" : "Scale: 6m + 2H Band";
          ren(null);
        });
      }

      sync(state, false);
      window.addEventListener("resize", function () { ren(null); });
      controllers.push({ root: root, sync: sync });
    });

    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!/^[0-5]$/.test(e.key)) return;
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector("dialog[open]")) return;
      var target = controllers[0];
      if (!target) return;
      for (var i = 0; i < controllers.length; i++) {
        var rect = controllers[i].root.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) { target = controllers[i]; break; }
      }
      target.sync(parseInt(e.key, 10), false);
    });
  }

  /* =========================================================================
     PINNED SCROLL-CHOREOGRAPHED 3D STACK ASSEMBLY THEATER (#assembly)
     5 transparent Z-layered Retina <canvas> plates glide in from Z-depth and
     lock onto the 120-bar Gold candles in lockstep with vertical scroll.
     ========================================================================= */
  function initScrollAssembly() {
    var sec = document.querySelector("[data-assembly-section]");
    if (!sec) return;
    var stage = sec.querySelector("[data-assembly-stage]");
    var baseCv = sec.querySelector("[data-asm-base]");
    var plateEls = [].slice.call(sec.querySelectorAll("[data-asm-layer]"));
    var stepEls = [].slice.call(sec.querySelectorAll("[data-asm-step]"));
    var progEl = sec.querySelector("[data-asm-progress]");
    var readoutEl = sec.querySelector("[data-asm-readout]");
    if (!stage || !baseCv || plateEls.length < 5) return;

    var LABELS = [
      "01 · THE FAN LOCKED · 3,753.0 FLAT 2H BULLION SPINE",
      "02 · + THE HINGE LOCKED · 3,666.5 -> 3,655.5 MSS PLANE",
      "03 · + THE GATE LOCKED · CORAL 5-CLOCK BEAM + 3+2 SPINE",
      "04 · + THE RATCHET LOCKED · 3,647.0 -> 3,631.5 TRAIL",
      "05 · + THE FURNACE LOCKED · 3,628.02 LOWER POCKET HIT"
    ];
    var ORDER = ["fan", "hinge", "gate", "ratchet", "furnace"];

    function paintPlates() {
      var st = prep(baseCv, false), ctx = st.ctx, w = st.w, h = st.h;
      var p = PAL.navy;
      var fullLy = { fan: true, hinge: true, gate: true, ratchet: true, furnace: true };
      var f = makeChartFrame(w, h, 0, fullLy, false);

      /* Base plate: obsidian background + horizontal grid + 120 bare Gold candles + right price scale */
      ctx.fillStyle = p.bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = p.gr;
      ctx.lineWidth = 1;
      ctx.font = '500 10px "IBM Plex Mono",monospace';
      ctx.fillStyle = p.at;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      for (var tp = 3630; tp <= 3690; tp += 10) {
        var ty = sn(f.yOf(tp));
        if (ty < f.plotTop + 4) continue;
        ctx.beginPath();
        ctx.moveTo(f.pl, ty);
        ctx.lineTo(f.pr, ty);
        ctx.stroke();
        ctx.fillText(fmt(tp), f.pr + 6, ty);
      }
      drawCandles(ctx, f, p, true);
      ctx.strokeStyle = p.al;
      ctx.beginPath();
      ctx.moveTo(sn(f.pr), 0);
      ctx.lineTo(sn(f.pr), h);
      ctx.stroke();
      ctx.fillStyle = p.rf;
      ctx.fillRect(f.pr + 1, Math.round(f.yOf(3628.02) - 8), f.aw - 2, 16);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '600 10px "IBM Plex Mono",monospace';
      ctx.fillText("3,628.0", f.pr + 6, Math.round(f.yOf(3628.02)) + 0.5);

      /* 5 individual transparent Z-depth layer plates */
      plateEls.forEach(function (cv) {
        var kind = cv.getAttribute("data-asm-layer");
        var ps = prep(cv, true), lctx = ps.ctx;
        var lf = makeChartFrame(ps.w, ps.h, 0, fullLy, false);
        if (kind === "fan") {
          drawFanLayer(lctx, lf, p, 0.45);
          lctx.fillStyle = p.goldCore;
          lctx.fillRect(lf.pr + 1, Math.round(lf.fanY - 8), lf.aw - 2, 16);
          lctx.fillStyle = "#0B1A2F";
          lctx.font = '600 10px "IBM Plex Mono",monospace';
          lctx.textAlign = "left";
          lctx.textBaseline = "middle";
          lctx.fillText("3,753.0", lf.pr + 6, Math.round(lf.fanY) + 0.5);
        } else if (kind === "hinge") {
          drawHingeLayer(lctx, lf, p);
          lctx.fillStyle = p.sp;
          lctx.fillRect(lf.pr + 1, Math.round(lf.yOf(3655.5) - 8), lf.aw - 2, 16);
          lctx.fillStyle = "#0B1A2F";
          lctx.font = '600 10px "IBM Plex Mono",monospace';
          lctx.textAlign = "left";
          lctx.textBaseline = "middle";
          lctx.fillText("3,655.5", lf.pr + 6, Math.round(lf.yOf(3655.5)) + 0.5);
        } else if (kind === "gate") {
          drawGateLayer(lctx, lf, p);
        } else if (kind === "ratchet") {
          drawRatchetLayer(lctx, lf, p);
          lctx.fillStyle = p.ra;
          lctx.fillRect(lf.pr + 1, Math.round(lf.yOf(3631.5) - 8), lf.aw - 2, 16);
          lctx.fillStyle = "#FFFFFF";
          lctx.font = '600 10px "IBM Plex Mono",monospace';
          lctx.textAlign = "left";
          lctx.textBaseline = "middle";
          lctx.fillText("3,631.5", lf.pr + 6, Math.round(lf.yOf(3631.5)) + 0.5);
        } else if (kind === "furnace") {
          drawFurnaceLayer(lctx, lf, p);
          lctx.fillStyle = p.cu;
          lctx.fillRect(lf.pr + 1, Math.round(lf.yOf(3691.0) - 8), lf.aw - 2, 16);
          lctx.fillStyle = "#FFFFFF";
          lctx.font = '600 10px "IBM Plex Mono",monospace';
          lctx.textAlign = "left";
          lctx.textBaseline = "middle";
          lctx.fillText("3,691.0", lf.pr + 6, Math.round(lf.yOf(3691.0)) + 0.5);
        }
      });
    }

    var manualIdx = -1;
    var lastProgress = -1;

    function applyProgress(prog) {
      var pClamped = Math.max(0, Math.min(1, prog));
      if (Math.abs(pClamped - lastProgress) < 0.002) return;
      lastProgress = pClamped;
      var activeIdx = Math.min(4, Math.floor(pClamped * 4.999));

      /* Smooth isometric tilt at mid-assembly, locking cleanly flat at 0% and 100% */
      var tiltEnv = REDUCED_MOTION ? 0 : Math.sin(pClamped * Math.PI);
      var rx = (11.5 * tiltEnv).toFixed(2);
      var ry = (-12.5 * tiltEnv).toFixed(2);
      stage.style.transform = "rotateX(" + rx + "deg) rotateY(" + ry + "deg)";

      if (progEl) progEl.style.transform = "scaleX(" + Math.max(0.08, pClamped).toFixed(3) + ")";
      if (readoutEl) readoutEl.textContent = LABELS[activeIdx];

      stepEls.forEach(function (el, idx) {
        var isCur = idx === activeIdx;
        var isLocked = idx <= activeIdx;
        el.setAttribute("data-active", isCur ? "true" : "false");
        el.setAttribute("data-locked", isLocked ? "true" : "false");
      });

      plateEls.forEach(function (cv) {
        var kind = cv.getAttribute("data-asm-layer");
        var idx = ORDER.indexOf(kind);
        /* Each layer glides from Z=+110px / Y=-22px into Z=0 / Y=0 across its 20% scroll slice */
        var startP = idx * 0.19;
        var local = Math.max(0, Math.min(1, (pClamped - startP) / 0.17));
        var eased = 1 - Math.pow(1 - local, 3);
        var tz = REDUCED_MOTION ? 0 : ((1 - eased) * (68 + idx * 18));
        var ty = REDUCED_MOTION ? 0 : ((1 - eased) * -22);
        cv.style.opacity = eased.toFixed(3);
        cv.style.transform = "translate3d(0," + ty.toFixed(1) + "px," + tz.toFixed(1) + "px)";
      });
    }

    function updateFromScroll() {
      if (manualIdx >= 0) {
        applyProgress((manualIdx + 0.85) / 5);
        return;
      }
      var rect = sec.getBoundingClientRect();
      var span = Math.max(1, rect.height - window.innerHeight);
      var raw = (-rect.top) / span;
      if (window.innerWidth < 980) {
        /* Mobile stacked mode: show all 5 layers crisply locked */
        applyProgress(1);
        return;
      }
      applyProgress(Math.max(0, Math.min(1, raw)));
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

    paintPlates();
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
      paintPlates();
      lastProgress = -1;
      updateFromScroll();
    });
  }

  /* =========================================================================
     4-CARD TACTILE ANIMATED INSTRUMENT DECK (Live 60fps Self-Animating Micro-Canvases)
     ========================================================================= */
  function initInstrumentDeck() {
    var deck = document.querySelector("[data-inst-deck]");
    if (!deck) return;
    var canvases = [].slice.call(deck.querySelectorAll("canvas[data-micro-tool]"));
    var cards = [].slice.call(deck.querySelectorAll("[data-tilt-card]"));
    if (!canvases.length) return;

    var p = PAL.navy;
    var visible = true;
    var tPhase = 0;

    function drawMicroFan(cv, t) {
      var st = prep(cv, false), ctx = st.ctx, w = st.w, h = st.h;
      ctx.fillStyle = "#081426";
      ctx.fillRect(0, 0, w, h);
      var fanY = Math.round(h * 0.28), knY = Math.round(h * 0.46), pr = w - 18;
      var pulse = 0.5 + 0.5 * Math.sin(t * 2.1);

      /* Subtle horizontal grid */
      ctx.strokeStyle = "rgba(214,218,223,0.06)";
      ctx.lineWidth = 1;
      [0.28, 0.46, 0.68, 0.86].forEach(function (fr) {
        var gy = sn(h * fr);
        ctx.beginPath(); ctx.moveTo(10, gy); ctx.lineTo(pr, gy); ctx.stroke();
      });

      /* Exponential bullion gravity field + Knuckle Vault */
      var g = ctx.createLinearGradient(0, fanY, 0, knY + 18);
      g.addColorStop(0, "rgba(240,147,43," + (0.18 + pulse * 0.08).toFixed(3) + ")");
      g.addColorStop(0.6, "rgba(242,196,90,0.07)");
      g.addColorStop(1, "rgba(141,176,245,0.01)");
      ctx.fillStyle = g;
      ctx.fillRect(10, fanY, pr - 10, (knY - fanY) + 18);

      /* Flat 3,727.0 dotted Knuckle Vault */
      ctx.save();
      ctx.setLineDash([2, 4]);
      ctx.strokeStyle = "rgba(141,176,245,0.72)";
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(10, sn(knY)); ctx.lineTo(pr - 8, sn(knY)); ctx.stroke();
      ctx.restore();

      /* 4-layer dead-flat molten bullion 2H macro spine */
      ctx.save();
      [
        [p.goldAura, 9 + pulse * 2, 0.24 + pulse * 0.09],
        [p.goldBody, 4.4, 0.62],
        [p.goldCore, 2.2, 0.96],
        [p.goldSpec, 0.9, 0.96]
      ].forEach(function (st2) {
        ctx.strokeStyle = st2[0]; ctx.globalAlpha = st2[2]; ctx.lineWidth = st2[1];
        ctx.beginPath(); ctx.moveTo(10, sn(fanY)); ctx.lineTo(pr - 8, sn(fanY)); ctx.stroke();
      });
      ctx.restore();

      /* Right-edge 4-state luminous bullion status fin */
      ctx.fillStyle = "rgba(240,147,43," + (0.28 + pulse * 0.22).toFixed(2) + ")";
      ctx.fillRect(pr - 6, fanY - 14, 7, 30);
      ctx.fillStyle = p.goldCore;
      ctx.fillRect(pr - 4, fanY - 11, 3, 24);
      ctx.fillStyle = p.goldSpec;
      ctx.fillRect(pr - 3, fanY - 9, 1, 20);

      /* Lower intraday bars drifting calmly underneath the immovable macro ceiling */
      var cnt = 30, sx = (pr - 24) / cnt;
      for (var i = 0; i < cnt; i++) {
        var cy = h * 0.68 + Math.sin(i * 0.42 + t * 0.45) * 9 + (i / cnt) * 18;
        var bull = Math.cos(i * 0.9 + t * 0.3) > 0.15;
        var bx = Math.round(14 + i * sx);
        ctx.strokeStyle = bull ? p.bs : p.rs;
        ctx.beginPath(); ctx.moveTo(sn(bx + 2), cy - 7); ctx.lineTo(sn(bx + 2), cy + 8); ctx.stroke();
        ctx.fillStyle = bull ? "#081426" : p.rf;
        ctx.fillRect(bx, Math.round(cy - 3), 4, 6);
        if (bull) { ctx.strokeStyle = p.bs; ctx.strokeRect(bx + 0.5, Math.round(cy - 3) + 0.5, 3, 5); }
      }
      ctx.font = '600 9px "IBM Plex Mono",monospace';
      ctx.fillStyle = p.goldCore; ctx.textAlign = "left";
      ctx.fillText("3,753.0 · 2H SPINE FLAT", 12, fanY - 10);
      ctx.fillStyle = "#8DB0F5";
      ctx.fillText("3,727.0 · KNUCKLE VAULT", 12, knY + 12);
    }

    function drawMicroHinge(cv, t) {
      var st = prep(cv, false), ctx = st.ctx, w = st.w, h = st.h;
      ctx.fillStyle = "#081426";
      ctx.fillRect(0, 0, w, h);
      var cyc = (t * 0.32) % 1;
      var chL = Math.round(w * 0.14), chW = Math.round(w * 0.34);
      var chT = Math.round(h * 0.22), chH = Math.round(h * 0.30);
      var mssY = chT + chH;

      /* Smoked-glass cocked chamber */
      ctx.fillStyle = "rgba(141,176,245,0.12)";
      ctx.fillRect(chL, chT, chW, chH);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = "rgba(141,176,245,0.58)";
      ctx.lineWidth = 1;
      ctx.strokeRect(sn(chL), sn(chT), chW, chH);
      ctx.restore();

      /* Burning countdown fuse across chamber base */
      var fusePct = Math.min(1, cyc * 1.6);
      ctx.fillStyle = "#F3EDE2";
      ctx.fillRect(chL, mssY - 1, Math.round(chW * fusePct), 2);

      /* Confirmed MSS fracture plane + 3-bar HELD bridge once fuse completes */
      var brkProgress = Math.max(0, Math.min(1, (cyc - 0.42) / 0.38));
      var planeX0 = chL + chW;
      var planeLen = (w - 14 - planeX0) * Math.max(0.25, brkProgress);
      ctx.fillStyle = "rgba(141,176,245," + (0.08 + brkProgress * 0.10).toFixed(3) + ")";
      ctx.fillRect(planeX0, mssY - 5, planeLen, 10);
      ctx.save();
      ctx.setLineDash([5, 3]);
      ctx.strokeStyle = "#8DB0F5";
      ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(planeX0, sn(mssY)); ctx.lineTo(planeX0 + planeLen, sn(mssY)); ctx.stroke();
      ctx.restore();

      /* Break node ivory spark */
      ctx.fillStyle = "rgba(141,176,245,0.38)";
      ctx.beginPath(); ctx.arc(planeX0, mssY, 5 + brkProgress * 2, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#F3EDE2";
      ctx.beginPath(); ctx.arc(planeX0, mssY, 2.2, 0, 6.283); ctx.fill();

      /* Candles breaking down across MSS plane */
      var cnt = 26, sx = (w - 28) / cnt;
      for (var i = 0; i < cnt; i++) {
        var x = Math.round(14 + i * sx);
        var py = i < 11 ? (chT + 14 + Math.sin(i * 0.8) * 9) : (mssY + 6 + (i - 10) * 3.1);
        var bull = i < 10 && i % 2 === 0;
        ctx.strokeStyle = bull ? p.bs : p.rs;
        ctx.beginPath(); ctx.moveTo(sn(x + 2), py - 7); ctx.lineTo(sn(x + 2), py + 8); ctx.stroke();
        ctx.fillStyle = bull ? "#081426" : p.rf;
        ctx.fillRect(x, Math.round(py - 3), 4, 7);
        if (bull) { ctx.strokeStyle = p.bs; ctx.strokeRect(x + 0.5, Math.round(py - 3) + 0.5, 3, 6); }
      }
      ctx.font = '600 9px "IBM Plex Mono",monospace';
      ctx.fillStyle = "#8DB0F5"; ctx.textAlign = "left";
      ctx.fillText("2H MSS FRACTURE · 3,655.5", 12, 16);
    }

    function drawMicroGate(cv, t) {
      var st = prep(cv, false), ctx = st.ctx, w = st.w, h = st.h;
      ctx.fillStyle = "#081426";
      ctx.fillRect(0, 0, w, h);
      var pr = w - 22, cnt = 30, sx = (pr - 16) / cnt;
      var activePips = 3 + (Math.floor(t * 0.9) % 3);

      /* 40-EMA permission beam: muted slate deadband -> luminous coral full open */
      for (var i = 1; i < cnt; i++) {
        var x0 = 12 + (i - 1) * sx, x1 = 12 + i * sx;
        var y0 = i < 10 ? h * 0.36 + Math.sin(i * 0.5) * 2 : h * 0.36 + (i - 9) * 2.4;
        var y1 = i < 9 ? h * 0.36 + Math.sin((i + 1) * 0.5) * 2 : h * 0.36 + (i - 8) * 2.4;
        var open = i >= 10;
        if (open) {
          ctx.strokeStyle = "rgba(226,87,76,0.22)";
          ctx.lineWidth = 8;
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        }
        ctx.strokeStyle = open ? p.co : p.slc;
        ctx.lineWidth = open ? 2.2 : 1.5;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      }

      /* Candles rejected beneath coral beam */
      for (var ci = 0; ci < cnt; ci++) {
        var cx = Math.round(12 + ci * sx);
        var base = ci < 10 ? h * 0.38 : h * 0.44 + (ci - 9) * 2.5 + Math.sin(ci * 1.1) * 5;
        var bull = ci % 4 === 1;
        ctx.strokeStyle = bull ? p.bs : p.rs;
        ctx.beginPath(); ctx.moveTo(sn(cx + 2), base - 6); ctx.lineTo(sn(cx + 2), base + 7); ctx.stroke();
        ctx.fillStyle = bull ? "#081426" : p.rf;
        ctx.fillRect(cx, Math.round(base - 3), 4, 6);
        if (bull) { ctx.strokeStyle = p.bs; ctx.strokeRect(cx + 0.5, Math.round(base - 3) + 0.5, 3, 5); }
      }

      /* 3+2 5-Pip LED Spine (30m / 2h / 4h + 8h / D) cascading sequentially */
      var offs = [0, 12, 24, 42, 54];
      var tfs = ["30m", "2H", "4H", "8H", "1D"];
      ctx.font = '600 8px "IBM Plex Mono",monospace';
      ctx.textAlign = "right";
      for (var k = 0; k < 5; k++) {
        var lit = k < activePips;
        var py = Math.round(h * 0.24 + offs[k]);
        ctx.fillStyle = lit ? p.co : "rgba(154,164,181,0.32)";
        ctx.fillRect(w - 14, py, 6, 8);
        ctx.fillStyle = lit ? "#F3EDE2" : "#7A8CA3";
        ctx.fillText(tfs[k], w - 18, py + 7);
      }
      ctx.textAlign = "left";
      ctx.font = '600 9px "IBM Plex Mono",monospace';
      ctx.fillStyle = p.co;
      ctx.fillText("5-CLOCK PERMISSION · CORAL", 12, 16);
    }

    function drawMicroRatchet(cv, t) {
      var st = prep(cv, false), ctx = st.ctx, w = st.w, h = st.h;
      ctx.fillStyle = "#081426";
      ctx.fillRect(0, 0, w, h);
      var pr = w - 14, cnt = 28, sx = (pr - 14) / cnt;
      var stepPhase = 2 + Math.floor((t * 0.55) % 2);
      var ySteps = [h * 0.28, h * 0.42, h * 0.56, h * 0.70];

      /* Stepped monotonic downward pawl-and-stride staircase + faint top defense shade */
      ctx.save();
      ctx.beginPath();
      for (var i = 0; i < cnt; i++) {
        var seg = Math.min(stepPhase, Math.floor(i / 7));
        var x = 12 + i * sx, y = ySteps[seg];
        if (i === 0) ctx.moveTo(x, y);
        else {
          var prevSeg = Math.min(stepPhase, Math.floor((i - 1) / 7));
          if (prevSeg !== seg) ctx.lineTo(x, ySteps[prevSeg]);
          ctx.lineTo(x, y);
        }
      }
      ctx.lineTo(pr, ySteps[Math.min(stepPhase, 3)]);
      ctx.setLineDash([5, 3]);
      ctx.strokeStyle = p.ra;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineTo(pr, 22);
      ctx.lineTo(12, 22);
      ctx.closePath();
      ctx.fillStyle = "rgba(240,96,74,0.075)";
      ctx.fill();
      ctx.restore();

      /* Candles + ivory defended-shelf glints on failed upper wick probes */
      for (var ci = 0; ci < cnt; ci++) {
        var segC = Math.min(stepPhase, Math.floor(ci / 7));
        var ceiling = ySteps[segC];
        var xC = Math.round(12 + ci * sx);
        var isProbe = ci % 7 === 3;
        var yTop = isProbe ? ceiling + 1 : ceiling + 10 + (ci % 4) * 3;
        var yBot = yTop + 10;
        ctx.strokeStyle = isProbe ? p.bs : p.rs;
        ctx.beginPath(); ctx.moveTo(sn(xC + 2), isProbe ? ceiling - 1 : yTop - 3); ctx.lineTo(sn(xC + 2), yBot + 4); ctx.stroke();
        ctx.fillStyle = p.rf;
        ctx.fillRect(xC, Math.round(yTop), 4, 8);
        if (isProbe) {
          ctx.fillStyle = "rgba(243,237,226,0.36)";
          ctx.beginPath(); ctx.arc(xC + 2, ceiling, 4.5, 0, 6.283); ctx.fill();
          ctx.fillStyle = "#F3EDE2";
          ctx.beginPath(); ctx.arc(xC + 2, ceiling, 1.8, 0, 6.283); ctx.fill();
        }
      }
      ctx.font = '600 9px "IBM Plex Mono",monospace';
      ctx.fillStyle = p.ra; ctx.textAlign = "left";
      ctx.fillText("PAWL-AND-STRIDE · 3,647 -> 3,631.5", 12, 16);
    }

    function renderAll(t) {
      canvases.forEach(function (cv) {
        var kind = cv.getAttribute("data-micro-tool");
        if (kind === "fan") drawMicroFan(cv, t);
        else if (kind === "hinge") drawMicroHinge(cv, t);
        else if (kind === "gate") drawMicroGate(cv, t);
        else if (kind === "ratchet") drawMicroRatchet(cv, t);
      });
    }

    /* 3D hover specular tilt on the 4 instrument cards (GPU transform only) */
    if (!REDUCED_MOTION) {
      cards.forEach(function (card) {
        card.addEventListener("mousemove", function (e) {
          var r = card.getBoundingClientRect();
          var nx = ((e.clientX - r.left) / Math.max(1, r.width)) - 0.5;
          var ny = ((e.clientY - r.top) / Math.max(1, r.height)) - 0.5;
          card.style.transform = "perspective(900px) rotateX(" + (-ny * 7).toFixed(2) + "deg) rotateY(" + (nx * 8).toFixed(2) + "deg) translateY(-4px)";
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "";
        });
      });
    }

    renderAll(1.2);
    if (REDUCED_MOTION) return;

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (ents) {
        visible = ents[0] ? ents[0].isIntersecting : true;
      }, { threshold: 0.05 });
      io.observe(deck);
    }

    var last = 0;
    function frame(ts) {
      if (visible && ts - last >= 33) {
        last = ts;
        tPhase += 0.033;
        renderAll(tPhase);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    window.addEventListener("resize", function () { renderAll(tPhase); });
  }

  /* =========================================================================
     ZERO-GRAVITY 3D FLOATING FIELDS (Hero Telemetry Chips + Blueprint Constellation)
     Dual-sine 60fps GPU-only orbital drift + spring-damped cursor parallax + scroll lean
     ========================================================================= */
  function initKineticFields() {
    var fields = [].slice.call(document.querySelectorAll("[data-float-field]"));
    if (!fields.length || REDUCED_MOTION) return;

    var stateList = fields.map(function (field) {
      var nodes = [].slice.call(field.querySelectorAll("[data-float-node]")).map(function (el, idx) {
        return {
          el: el,
          ampX: parseFloat(el.getAttribute("data-amp-x") || "7"),
          ampY: parseFloat(el.getAttribute("data-amp-y") || "10"),
          depth: parseFloat(el.getAttribute("data-depth") || "1"),
          baseRx: parseFloat(el.getAttribute("data-rx") || "4"),
          baseRy: parseFloat(el.getAttribute("data-ry") || "-5"),
          phase: idx * 1.37 + 0.4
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
      scrollVel = Math.max(-24, Math.min(24, (ny - lastScrollY) * 0.45));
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
        f.cx += (f.tx - f.cx) * 0.08;
        f.cy += (f.ty - f.cy) * 0.08;
        for (var j = 0; j < f.nodes.length; j++) {
          var nd = f.nodes[j];
          if (!desktop) {
            nd.el.style.transform = "";
            continue;
          }
          var ox = Math.sin(t * 0.72 + nd.phase) * nd.ampX + Math.cos(t * 0.41 + nd.phase * 1.4) * (nd.ampX * 0.35);
          var oy = Math.cos(t * 0.64 + nd.phase * 1.1) * nd.ampY + Math.sin(t * 0.36 + nd.phase) * (nd.ampY * 0.3) - scrollVel * nd.depth * 0.6;
          var px = f.cx * 18 * nd.depth;
          var py = f.cy * 14 * nd.depth;
          var rx = nd.baseRx - f.cy * 7 * nd.depth;
          var ry = nd.baseRy + f.cx * 9 * nd.depth;
          nd.el.style.transform =
            "translate3d(" + (ox + px).toFixed(2) + "px," + (oy + py).toFixed(2) + "px,0) " +
            "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* 96-Second Live Desk Walkthrough <dialog> Modal (lazy-loads MP4 + WebVTT, falls back to Retina canvas) */
  function initWalkthrough() {
    var dlg = document.querySelector("[data-walkthrough-modal]");
    var openBtn = document.getElementById("hm-watch-open");
    if (!dlg || !openBtn || typeof HTMLDialogElement === "undefined") return;

    var closeBtn = dlg.querySelector("[data-walk-close]");
    var cv = dlg.querySelector("[data-walk-canvas]");
    var vidWrap = dlg.querySelector("[data-walk-video-wrap]");
    var stageWrap = dlg.querySelector("[data-walk-stage]");
    var capK = dlg.querySelector("[data-walk-k]");
    var capT = dlg.querySelector("[data-walk-text]");
    var clk = dlg.querySelector("[data-walk-clock]");
    var bar = dlg.querySelector("[data-walk-fill]");
    var playBtn = dlg.querySelector("[data-walk-play]");
    var chBtns = [].slice.call(dlg.querySelectorAll("[data-walk-step]"));

    var CHAPTERS = [
      { k: "00:00 TO 00:15 · [0] BARE 6M CANDLES", t: "10:00 to 12:45 CET: Gold chops sideways (3,642 to 3,650.5) for three hours, trapping bare-candle dip-buyers before breaking to 3,628.02." },
      { k: "00:15 TO 00:30 · [1] FREE: THE FURNACE", t: "02:00 CET Asian squeeze sweeps 3,691.0 (-$47 flush). 09:45 harvests 3,643.5, and 15:06 tags Friday's 3,626.5 to 3,629.0 lower pocket." },
      { k: "00:30 TO 00:45 · [2] + THE HINGE", t: "06:00 CET fails its retest of the 3,666.5 Hinge plane. Breakdown steps the MSS fracture plane cleanly down to 3,655.5." },
      { k: "00:45 TO 01:00 · [3] + THE FAN", t: "The Fan's 999-bar 2H macro bullion spine stands dead-flat overhead at 3,753.0 with its 3,727.0 knuckle vault." },
      { k: "01:00 TO 01:15 · [4] + THE GATE", t: "Across all midday bounces, The Gate stays locked coral with its 3+2 right-edge LED spine refusing long permission." },
      { k: "01:15 TO 01:30 · [5] + THE RATCHET", t: "Dashed red Ratchet ceiling caps the trap at 3,647.0, clicking down cleanly to 3,641.0 and 3,631.5 on the 3,628.02 break." }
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
        chBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", parseInt(b.getAttribute("data-walk-step"), 10) === idx ? "true" : "false");
        });
      }
      if (cv) drawPure(cv, { startIdx: 0, theme: "navy", layers: STACK_LAYERS[idx] });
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
    function fallbackToCanvas() {
      mp4Failed = true;
      if (vidWrap) vidWrap.hidden = true;
      if (stageWrap) stageWrap.hidden = false;
      startLoop(true);
    }
    function launchVideoOrFallback() {
      if (mp4Failed || !vidWrap) { fallbackToCanvas(); return; }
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
          v.addEventListener("error", fallbackToCanvas);
          var srcEl = v.querySelector("source");
          if (srcEl) srcEl.addEventListener("error", fallbackToCanvas);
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
    if (playBtn) {
      playBtn.addEventListener("click", function () { if (playing) stopLoop(); else startLoop(false); });
    }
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
    window.addEventListener("resize", function () {
      if (dlg.open && mp4Failed && curStep >= 0) renderChapter(curStep);
    });
  }

  function init() {
    initStacks();
    initScrollAssembly();
    initInstrumentDeck();
    initKineticFields();
    initWalkthrough();

    var sr = document.getElementById("hm-split-retail");
    var sp = document.getElementById("hm-split-pure");
    if (sr && sp) {
      var dS = function () {
        drawRetail(sr);
        drawPure(sp, { startIdx: 10, theme: "navy", layers: STACK_LAYERS[5] });
      };
      dS();
      window.addEventListener("resize", dS);
    }

    var scv = document.getElementById("st-optics-canvas");
    if (scv) {
      var th = "navy";
      var ly = { fan: true, hinge: true, gate: true, ratchet: true, furnace: true };
      var rS = bind(scv, function () {
        return { startIdx: 0, theme: th, layers: ly };
      }, document.getElementById("st-optics-hud"));
      var tt = [].slice.call(document.querySelectorAll("[data-st-theme]"));
      tt.forEach(function (b) {
        b.addEventListener("click", function () {
          th = b.getAttribute("data-st-theme") || "navy";
          tt.forEach(function (x) {
            var on = x === b;
            x.setAttribute("aria-selected", on ? "true" : "false");
            x.tabIndex = on ? 0 : -1;
          });
          rS(null);
        });
      });
      [].slice.call(document.querySelectorAll("[data-st-layer]")).forEach(function (b) {
        b.addEventListener("click", function () {
          var k = b.getAttribute("data-st-layer");
          ly[k] = !ly[k];
          b.setAttribute("aria-pressed", ly[k] ? "true" : "false");
          rS(null);
        });
      });
      window.addEventListener("resize", function () { rS(null); });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* SlideBG — 3000 PowerPoint backgrounds
   25 curated layouts x 60 curated palettes x 2 compositions = 3000 designs.
   Every design is drawn with Canvas, so downloads are crisp at any size
   and the whole site stays tiny enough for GitHub Pages. */
(function (global) {
  'use strict';

  /* ---------- helpers ---------- */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // color = [h, s, l]
  function col(c, a) {
    return 'hsla(' + c[0] + ',' + c[1] + '%,' + c[2] + '%,' + (a == null ? 1 : a) + ')';
  }
  function circle(ctx, x, y, r, fill) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  }
  function ring(ctx, x, y, r, w, stroke) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.lineWidth = w; ctx.strokeStyle = stroke; ctx.stroke();
  }
  function poly(ctx, pts, fill) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  }
  function rrect(ctx, x, y, w, h, r, fill) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  }
  function blob(ctx, cx, cy, r, rng, fill) {
    const n = 7, pts = [];
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2;
      const rr = r * (0.78 + rng() * 0.38);
      pts.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr * 0.82]);
    }
    ctx.beginPath();
    let mx = (pts[0][0] + pts[n - 1][0]) / 2, my = (pts[0][1] + pts[n - 1][1]) / 2;
    ctx.moveTo(mx, my);
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n];
      ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  }
  function glow(ctx, x, y, r, c, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col(c, a));
    g.addColorStop(1, col(c, 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function waveLayer(ctx, W, H, baseY, amp, phase, fill) {
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += W / 48) {
      const y = baseY + Math.sin((x / W) * Math.PI * 2 + phase) * amp
              + Math.sin((x / W) * Math.PI * 5 + phase * 2) * amp * 0.28;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  }
  function dots(ctx, x0, y0, cols, rows, gap, r, fill) {
    ctx.fillStyle = fill;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      ctx.beginPath(); ctx.arc(x0 + i * gap, y0 + j * gap, r, 0, Math.PI * 2); ctx.fill();
    }
  }

  /* ---------- palettes: 30 hue pairs x light/dark = 60 ---------- */
  const HUE_PAIRS = [
    [212, 262], [190, 224], [158, 202], [266, 322], [332, 18], [22, 46],
    [46, 92], [122, 172], [2, 342], [232, 192], [282, 232], [312, 262],
    [178, 148], [202, 162], [242, 292], [352, 302], [14, 350], [36, 14],
    [56, 34], [86, 142], [142, 192], [172, 212], [196, 252], [222, 282],
    [256, 202], [292, 342], [322, 12], [10, 46], [102, 62], [152, 102]
  ];
  function makePalette(pair, dark) {
    const h1 = pair[0], h2 = pair[1], ha = (h2 + 42) % 360;
    // yellow/green accents go neon at full saturation; tame them
    const aSat = (ha > 55 && ha < 165) ? 62 : 88;
    const aLight = (ha > 40 && ha < 80) ? 46 : 58;
    if (dark) return {
      dark: true, hues: pair,
      bg1: [h1, 46, 9], bg2: [h2, 52, 17],
      primary: [h1, 86, 64], secondary: [h2, 84, 66], accent: [ha, aSat, aLight + 10],
      soft: [h1, 60, 88], deep: [h1, 50, 6]
    };
    return {
      dark: false, hues: pair,
      bg1: [h1, 72, 97], bg2: [h2, 82, 91],
      primary: [h1, 76, 54], secondary: [h2, 80, 58], accent: [ha, aSat, aLight],
      soft: [0, 0, 100], deep: [h1, 48, 22]
    };
  }
  const PALETTES = [];
  HUE_PAIRS.forEach(function (pair) {
    PALETTES.push(makePalette(pair, false));
    PALETTES.push(makePalette(pair, true));
  }); // 60

  function hueName(h) {
    if (h < 14 || h >= 345) return 'قرمز';
    if (h < 42) return 'نارنجی';
    if (h < 70) return 'زرد';
    if (h < 155) return 'سبز';
    if (h < 195) return 'فیروزه‌ای';
    if (h < 255) return 'آبی';
    if (h < 295) return 'بنفش';
    return 'صورتی';
  }

  function hueNameEn(h) {
    if (h < 14 || h >= 345) return 'Red';
    if (h < 42) return 'Orange';
    if (h < 70) return 'Yellow';
    if (h < 155) return 'Green';
    if (h < 195) return 'Teal';
    if (h < 255) return 'Blue';
    if (h < 295) return 'Purple';
    return 'Pink';
  }
  var CAT_EN = { 'مینیمال': 'Minimal', 'گرادیان': 'Gradient', 'هندسی': 'Geometric',
                 'خلاقانه': 'Creative', 'کسب‌وکار': 'Business', 'آموزشی': 'Education' };

  /* ---------- 25 layouts. Decorations hug the edges so slide text stays readable. ---------- */
  const LAYOUTS = [
    { name: 'شفق رنگی', en: 'Aurora Glow', cats: ['گرادیان', 'خلاقانه'], draw: function (ctx, W, H, p, rng) {
      glow(ctx, W * (0.82 + rng() * 0.1), H * 0.08, W * 0.55, p.primary, p.dark ? 0.55 : 0.42);
      glow(ctx, W * 0.06, H * 0.96, W * 0.5, p.secondary, p.dark ? 0.5 : 0.38);
      glow(ctx, W * 0.55, H * 1.05, W * 0.42, p.accent, 0.3);
      ring(ctx, W * 0.9, H * 0.16, H * 0.3, H * 0.006, col(p.soft, 0.35));
      dots(ctx, W * 0.045, H * 0.08, 7, 4, W * 0.022, W * 0.0032, col(p.primary, 0.45));
    } },
    { name: 'موج نرم', en: 'Soft Waves', cats: ['گرادیان', 'مینیمال'], draw: function (ctx, W, H, p, rng) {
      const ph = rng() * 6;
      waveLayer(ctx, W, H, H * 0.74, H * 0.05, ph, col(p.secondary, 0.35));
      waveLayer(ctx, W, H, H * 0.82, H * 0.045, ph + 1.6, col(p.primary, 0.55));
      waveLayer(ctx, W, H, H * 0.9, H * 0.04, ph + 3.1, col(p.primary, 0.9));
      circle(ctx, W * 0.88, H * 0.18, H * 0.055, col(p.accent, 0.9));
      ring(ctx, W * 0.88, H * 0.18, H * 0.1, H * 0.005, col(p.primary, 0.4));
    } },
    { name: 'برش قطری', en: 'Diagonal Split', cats: ['کسب‌وکار', 'هندسی'], draw: function (ctx, W, H, p, rng) {
      const x = W * (0.62 + rng() * 0.08);
      poly(ctx, [[x, 0], [W, 0], [W, H], [x - W * 0.16, H]], col(p.primary, 0.92));
      poly(ctx, [[x - W * 0.035, 0], [x, 0], [x - W * 0.195, H], [x - W * 0.23, H]], col(p.accent, 0.85));
      circle(ctx, W * 0.9, H * 0.24, H * 0.16, col(p.soft, 0.16));
      ring(ctx, W * 0.9, H * 0.24, H * 0.24, H * 0.006, col(p.soft, 0.3));
      dots(ctx, W * 0.05, H * 0.82, 8, 3, W * 0.022, W * 0.0032, col(p.primary, 0.4));
    } },
    { name: 'دایره‌های گوشه', en: 'Corner Circles', cats: ['مینیمال', 'خلاقانه'], draw: function (ctx, W, H, p, rng) {
      const r = H * (0.52 + rng() * 0.1);
      circle(ctx, W * 1.02, -H * 0.12, r, col(p.primary, 0.88));
      circle(ctx, W * 1.02, -H * 0.12, r * 0.72, col(p.secondary, 0.75));
      circle(ctx, W * 1.02, -H * 0.12, r * 0.45, col(p.accent, 0.8));
      ring(ctx, W * 0.06, H * 0.98, H * 0.3, H * 0.01, col(p.primary, 0.35));
      ring(ctx, W * 0.06, H * 0.98, H * 0.2, H * 0.006, col(p.secondary, 0.45));
      circle(ctx, W * 0.14, H * 0.14, H * 0.028, col(p.accent, 0.95));
    } },
    { name: 'مثلث‌های هندسی', en: 'Geometric Triangles', cats: ['هندسی', 'خلاقانه'], draw: function (ctx, W, H, p, rng) {
      const s = H * 0.16;
      for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
        if ((i + j) % 2) continue;
        const x = W - (i + 1) * s, y = j * s, a = 0.16 + rng() * 0.6;
        const c = [p.primary, p.secondary, p.accent][(i + j) % 3];
        if ((i * 4 + j) % 2) poly(ctx, [[x, y], [x + s, y], [x + s, y + s]], col(c, a));
        else poly(ctx, [[x, y + s], [x + s, y], [x + s, y + s]], col(c, a));
      }
      poly(ctx, [[0, H], [W * 0.3, H], [0, H * 0.68]], col(p.primary, 0.85));
      poly(ctx, [[0, H], [W * 0.2, H], [0, H * 0.8]], col(p.accent, 0.8));
    } },
    { name: 'نقطه و حلقه', en: 'Dots & Rings', cats: ['مینیمال', 'آموزشی'], draw: function (ctx, W, H, p, rng) {
      dots(ctx, W * 0.83, H * 0.1, 6, 6, W * 0.026, W * 0.004, col(p.primary, 0.5));
      dots(ctx, W * 0.05, H * 0.72, 6, 4, W * 0.026, W * 0.004, col(p.secondary, 0.45));
      ring(ctx, W * 0.88, H * 0.82, H * 0.26, H * 0.012, col(p.primary, 0.55));
      ring(ctx, W * 0.88, H * 0.82, H * 0.17, H * 0.006, col(p.accent, 0.7));
      circle(ctx, W * 0.1, H * 0.16, H * 0.045, col(p.accent, 0.9));
      ctx.fillStyle = col(p.primary, 0.85);
      ctx.fillRect(W * 0.1, H * 0.26, W * 0.07, H * 0.012);
    } },
    { name: 'حباب شیشه‌ای', en: 'Glass Bubbles', cats: ['خلاقانه', 'گرادیان'], draw: function (ctx, W, H, p, rng) {
      glow(ctx, W * 0.9, H * 0.1, W * 0.4, p.secondary, 0.4);
      glow(ctx, W * 0.05, H * 0.95, W * 0.38, p.primary, 0.38);
      const spots = [[0.86, 0.2, 0.2], [0.95, 0.52, 0.13], [0.76, 0.62, 0.09], [0.1, 0.86, 0.16], [0.22, 0.95, 0.1]];
      spots.forEach(function (s, i) {
        const x = W * s[0], y = H * s[1], r = H * s[2] * (0.9 + rng() * 0.25);
        circle(ctx, x, y, r, col(i % 2 ? p.secondary : p.primary, 0.16));
        ring(ctx, x, y, r, H * 0.004, col(p.soft, p.dark ? 0.4 : 0.75));
        circle(ctx, x - r * 0.35, y - r * 0.4, r * 0.14, col(p.soft, 0.55));
      });
    } },
    { name: 'طاق مدرن', en: 'Modern Arch', cats: ['آموزشی', 'مینیمال'], draw: function (ctx, W, H, p, rng) {
      const cx = W * 0.84, w = W * 0.3, top = H * (0.12 + rng() * 0.06);
      ctx.beginPath();
      ctx.moveTo(cx - w / 2, H); ctx.lineTo(cx - w / 2, top + w / 2);
      ctx.arc(cx, top + w / 2, w / 2, Math.PI, 0);
      ctx.lineTo(cx + w / 2, H); ctx.closePath();
      ctx.fillStyle = col(p.primary, 0.9); ctx.fill();
      ctx.beginPath();
      const w2 = w * 0.72;
      ctx.moveTo(cx - w2 / 2, H); ctx.lineTo(cx - w2 / 2, top + w / 2);
      ctx.arc(cx, top + w / 2, w2 / 2, Math.PI, 0);
      ctx.lineTo(cx + w2 / 2, H); ctx.closePath();
      ctx.fillStyle = col(p.secondary, 0.85); ctx.fill();
      circle(ctx, cx, top + w * 0.42, H * 0.07, col(p.accent, 0.95));
      dots(ctx, W * 0.05, H * 0.1, 7, 3, W * 0.022, W * 0.0032, col(p.primary, 0.4));
    } },
    { name: 'نوار کناری', en: 'Side Bar', cats: ['کسب‌وکار', 'مینیمال'], draw: function (ctx, W, H, p, rng) {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, col(p.primary)); g.addColorStop(1, col(p.secondary));
      ctx.fillStyle = g; ctx.fillRect(W * 0.93, 0, W * 0.07, H);
      ctx.fillStyle = col(p.accent); ctx.fillRect(W * 0.915, 0, W * 0.008, H);
      circle(ctx, W * 0.965, H * (0.2 + rng() * 0.1), H * 0.05, col(p.soft, 0.9));
      ring(ctx, W * 0.965, H * 0.72, H * 0.075, H * 0.008, col(p.soft, 0.55));
      dots(ctx, W * 0.05, H * 0.84, 9, 3, W * 0.022, W * 0.0032, col(p.primary, 0.38));
      ctx.fillStyle = col(p.primary, 0.9);
      ctx.fillRect(W * 0.06, H * 0.12, W * 0.055, H * 0.014);
    } },
    { name: 'موج بالایی', en: 'Top Waves', cats: ['آموزشی', 'گرادیان'], draw: function (ctx, W, H, p, rng) {
      const ph = rng() * 6;
      ctx.save(); ctx.translate(0, H); ctx.scale(1, -1);
      waveLayer(ctx, W, H, H * 0.8, H * 0.045, ph, col(p.secondary, 0.35));
      waveLayer(ctx, W, H, H * 0.87, H * 0.04, ph + 1.7, col(p.primary, 0.6));
      waveLayer(ctx, W, H, H * 0.93, H * 0.035, ph + 3.2, col(p.primary, 0.92));
      ctx.restore();
      circle(ctx, W * 0.1, H * 0.86, H * 0.05, col(p.accent, 0.92));
      ring(ctx, W * 0.9, H * 0.85, H * 0.12, H * 0.006, col(p.primary, 0.4));
    } },
    { name: 'قاب ظریف', en: 'Fine Frame', cats: ['مینیمال', 'کسب‌وکار'], draw: function (ctx, W, H, p, rng) {
      const m = H * 0.055;
      ctx.strokeStyle = col(p.primary, 0.55); ctx.lineWidth = H * 0.004;
      ctx.strokeRect(m, m, W - m * 2, H - m * 2);
      ctx.strokeStyle = col(p.accent, 0.95); ctx.lineWidth = H * 0.012;
      const L = W * 0.07;
      [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].forEach(function (c) {
        ctx.beginPath();
        ctx.moveTo(c[0] + c[2] * L, c[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(c[0], c[1] + c[3] * L * 0.62);
        ctx.stroke();
      });
      circle(ctx, W / 2, m, H * 0.016, col(p.accent));
      circle(ctx, W / 2, H - m, H * 0.016, col(p.accent));
    } },
    { name: 'کوه‌های لایه‌ای', en: 'Layered Mountains', cats: ['خلاقانه', 'آموزشی'], draw: function (ctx, W, H, p, rng) {
      const sunX = W * (0.8 + rng() * 0.08);
      circle(ctx, sunX, H * 0.2, H * 0.085, col(p.accent, 0.92));
      ring(ctx, sunX, H * 0.2, H * 0.14, H * 0.005, col(p.accent, 0.45));
      const layers = [[0.62, 0.28, p.secondary], [0.72, 0.5, p.primary], [0.84, 0.85, p.primary]];
      layers.forEach(function (lay, li) {
        ctx.beginPath(); ctx.moveTo(0, H);
        const peaks = 6;
        for (let i = 0; i <= peaks; i++) {
          const x = (i / peaks) * W;
          const y = H * lay[0] + ((i % 2) ? -H * 0.09 : H * 0.02) * (0.7 + rng() * 0.6) + li * H * 0.01;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H); ctx.closePath();
        ctx.fillStyle = col(lay[2], lay[1]); ctx.fill();
      });
    } },
    { name: 'حلقه‌های متحدالمرکز', en: 'Concentric Rings', cats: ['هندسی', 'مینیمال'], draw: function (ctx, W, H, p, rng) {
      const cx = W * 1.0, cy = H * 1.02;
      for (let i = 7; i >= 1; i--) {
        ring(ctx, cx, cy, H * 0.13 * i, H * 0.045,
          col(i % 3 === 0 ? p.accent : (i % 2 ? p.primary : p.secondary), 0.16 + (7 - i) * 0.1));
      }
      circle(ctx, W * 0.1, H * 0.15, H * 0.04, col(p.accent, 0.92));
      dots(ctx, W * 0.06, H * 0.3, 3, 6, W * 0.024, W * 0.0035, col(p.primary, 0.42));
    } },
    { name: 'خطوط موج‌دار', en: 'Wavy Lines', cats: ['خلاقانه', 'مینیمال'], draw: function (ctx, W, H, p, rng) {
      const ph = rng() * 6;
      for (let k = 0; k < 9; k++) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += W / 60) {
          const y = H * 0.62 + k * H * 0.045
            + Math.sin((x / W) * Math.PI * 3 + ph + k * 0.35) * H * 0.05;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = col(k % 3 === 2 ? p.accent : p.primary, 0.14 + k * 0.075);
        ctx.lineWidth = H * 0.006; ctx.stroke();
      }
      circle(ctx, W * 0.88, H * 0.18, H * 0.05, col(p.accent, 0.92));
    } },
    { name: 'گرادیان خالص', en: 'Pure Gradient', cats: ['گرادیان', 'مینیمال'], draw: function (ctx, W, H, p, rng) {
      const g = ctx.createLinearGradient(0, H, W, 0);
      g.addColorStop(0, col(p.primary, p.dark ? 0.95 : 0.9));
      g.addColorStop(0.55, col(p.secondary, p.dark ? 0.9 : 0.82));
      g.addColorStop(1, col(p.accent, p.dark ? 0.85 : 0.78));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      glow(ctx, W * 0.85, H * 0.05, W * 0.45, p.soft, 0.28);
      glow(ctx, W * 0.05, H * 1.0, W * 0.4, p.deep, 0.3);
      ring(ctx, W * 0.92, H * 0.88, H * 0.3, H * 0.005, col(p.soft, 0.35));
      ring(ctx, W * 0.92, H * 0.88, H * 0.2, H * 0.004, col(p.soft, 0.28));
    } },
    { name: 'لکه‌های پاستلی', en: 'Pastel Blobs', cats: ['خلاقانه', 'آموزشی'], draw: function (ctx, W, H, p, rng) {
      blob(ctx, W * 0.94, H * 0.06, H * 0.42, rng, col(p.primary, 0.75));
      blob(ctx, W * 0.86, H * 0.2, H * 0.3, rng, col(p.secondary, 0.65));
      blob(ctx, W * 0.03, H * 0.97, H * 0.38, rng, col(p.secondary, 0.7));
      blob(ctx, W * 0.13, H * 0.9, H * 0.24, rng, col(p.accent, 0.62));
      circle(ctx, W * 0.68, H * 0.14, H * 0.032, col(p.accent, 0.95));
      ring(ctx, W * 0.6, H * 0.85, H * 0.07, H * 0.007, col(p.primary, 0.5));
      dots(ctx, W * 0.45, H * 0.08, 6, 3, W * 0.022, W * 0.0032, col(p.primary, 0.4));
    } },
    { name: 'بلوک‌های سازمانی', en: 'Corporate Blocks', cats: ['کسب‌وکار', 'هندسی'], draw: function (ctx, W, H, p, rng) {
      const bw = W * 0.11, bh = H * 0.16;
      const cells = [[0.78, 0.68, p.primary, 0.92], [0.89, 0.68, p.secondary, 0.75],
                     [0.89, 0.84, p.accent, 0.9], [0.78, 0.84, p.primary, 0.45],
                     [0.67, 0.84, p.secondary, 0.4]];
      cells.forEach(function (c) {
        rrect(ctx, W * c[0], H * c[1], bw, bh, H * 0.02, col(c[2], c[3]));
      });
      ctx.fillStyle = col(p.accent); ctx.fillRect(W * 0.06, H * 0.12, W * 0.06, H * 0.014);
      dots(ctx, W * 0.06, H * 0.24, 5, 3, W * 0.022, W * 0.0032, col(p.primary, 0.4));
      ring(ctx, W * 0.94, H * 0.16, H * 0.11, H * 0.008, col(p.primary, 0.45));
    } },
    { name: 'شش‌ضلعی', en: 'Hexagons', cats: ['هندسی', 'کسب‌وکار'], draw: function (ctx, W, H, p, rng) {
      function hex(cx, cy, r, fill, stroke) {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = Math.PI / 3 * i + Math.PI / 6;
          const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = H * 0.005; ctx.stroke(); }
      }
      const r = H * 0.13;
      for (let row = 0; row < 5; row++) for (let cIdx = 0; cIdx < 4; cIdx++) {
        const x = W * 0.74 + cIdx * r * 1.74 + (row % 2) * r * 0.87;
        const y = H * 0.08 + row * r * 1.5;
        const fade = 1 - (cIdx + row) / 9;
        if ((row + cIdx) % 3 === 0) hex(x, y, r * 0.92, col(p.primary, 0.25 + fade * 0.6));
        else hex(x, y, r * 0.92, null, col(p.primary, 0.2 + fade * 0.45));
      }
      hex(W * 0.1, H * 0.85, r * 0.8, col(p.accent, 0.9));
      hex(W * 0.1, H * 0.85, r * 0.45, col(p.soft, 0.85));
    } },
    { name: 'راه‌راه قطری', en: 'Diagonal Stripes', cats: ['هندسی', 'خلاقانه'], draw: function (ctx, W, H, p, rng) {
      ctx.save();
      ctx.beginPath(); ctx.rect(W * 0.62, 0, W * 0.38, H * 0.55); ctx.clip();
      for (let i = -6; i < 16; i++) {
        ctx.save();
        ctx.translate(W * 0.62 + i * W * 0.045, 0); ctx.rotate(0.6);
        ctx.fillStyle = col(i % 4 === 0 ? p.accent : p.primary, i % 2 ? 0.75 : 0.35);
        ctx.fillRect(0, -H * 0.4, W * 0.02, H * 1.1);
        ctx.restore();
      }
      ctx.restore();
      circle(ctx, W * 0.1, H * 0.88, H * 0.09, col(p.primary, 0.9));
      ring(ctx, W * 0.1, H * 0.88, H * 0.15, H * 0.006, col(p.secondary, 0.5));
      dots(ctx, W * 0.06, H * 0.1, 6, 3, W * 0.022, W * 0.0032, col(p.primary, 0.4));
    } },
    { name: 'افق و خورشید', en: 'Horizon Sun', cats: ['آموزشی', 'مینیمال'], draw: function (ctx, W, H, p, rng) {
      const cx = W * (0.78 + rng() * 0.06), cy = H * 0.78;
      circle(ctx, cx, cy, H * 0.3, col(p.accent, 0.9));
      ctx.fillStyle = col(p.bg2, 1);
      ctx.fillRect(0, cy, W, H - cy);
      waveLayer(ctx, W, H, H * 0.8, H * 0.025, rng() * 6, col(p.secondary, 0.55));
      waveLayer(ctx, W, H, H * 0.88, H * 0.022, rng() * 6, col(p.primary, 0.85));
      ring(ctx, cx, cy, H * 0.4, H * 0.005, col(p.accent, 0.4));
      dots(ctx, W * 0.06, H * 0.12, 7, 3, W * 0.022, W * 0.0032, col(p.primary, 0.42));
    } },
    { name: 'پیکسل محو', en: 'Fading Pixels', cats: ['هندسی', 'خلاقانه'], draw: function (ctx, W, H, p, rng) {
      const s = H * 0.085;
      for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) {
        const fade = Math.max(0, 1 - (i + j) / 8);
        if (fade <= 0.05 || rng() > fade + 0.05) continue;
        const c = [p.primary, p.secondary, p.accent][Math.floor(rng() * 3)];
        rrect(ctx, W - (i + 1) * s - W * 0.02, H * 0.04 + j * s, s * 0.86, s * 0.86, s * 0.18,
          col(c, 0.15 + fade * 0.75));
      }
      ctx.fillStyle = col(p.accent); ctx.fillRect(W * 0.06, H * 0.86, W * 0.06, H * 0.014);
      ring(ctx, W * 0.12, H * 0.16, H * 0.08, H * 0.008, col(p.primary, 0.45));
    } },
    { name: 'روبان جاری', en: 'Flowing Ribbons', cats: ['خلاقانه', 'گرادیان'], draw: function (ctx, W, H, p, rng) {
      const off = rng() * H * 0.06;
      [[p.primary, 0.85, 0], [p.secondary, 0.65, H * 0.07], [p.accent, 0.55, H * 0.14]].forEach(function (rb) {
        ctx.beginPath();
        ctx.moveTo(-W * 0.05, H * 0.92 + rb[2] + off);
        ctx.bezierCurveTo(W * 0.3, H * 0.55 + rb[2], W * 0.62, H * 1.05 + rb[2], W * 1.05, H * 0.6 + rb[2]);
        ctx.lineTo(W * 1.05, H * 0.72 + rb[2]);
        ctx.bezierCurveTo(W * 0.62, H * 1.16 + rb[2], W * 0.3, H * 0.68 + rb[2], -W * 0.05, H * 1.04 + rb[2]);
        ctx.closePath(); ctx.fillStyle = col(rb[0], rb[1]); ctx.fill();
      });
      circle(ctx, W * 0.88, H * 0.16, H * 0.045, col(p.accent, 0.92));
      dots(ctx, W * 0.06, H * 0.1, 6, 3, W * 0.022, W * 0.0032, col(p.primary, 0.4));
    } },
    { name: 'مینیمال خالص', en: 'Pure Minimal', cats: ['مینیمال', 'کسب‌وکار'], draw: function (ctx, W, H, p, rng) {
      ctx.fillStyle = col(p.primary);
      ctx.fillRect(W * 0.07, H * 0.16, W * 0.045, H * 0.016);
      circle(ctx, W * 0.07 + W * 0.045 + H * 0.035, H * 0.168, H * 0.014, col(p.accent));
      ring(ctx, W * 0.93, H * 0.84, H * 0.13, H * 0.005, col(p.primary, 0.4));
      circle(ctx, W * 0.93, H * 0.84, H * 0.022, col(p.primary, 0.8));
      dots(ctx, W * 0.86, H * 0.1, 4, 3, W * 0.022, W * 0.003, col(p.secondary, 0.45));
    } },
    { name: 'شبکه فناوری', en: 'Tech Grid', cats: ['کسب‌وکار', 'هندسی'], draw: function (ctx, W, H, p, rng) {
      glow(ctx, W * 0.85, H * 0.1, W * 0.42, p.primary, p.dark ? 0.5 : 0.32);
      ctx.strokeStyle = col(p.primary, p.dark ? 0.4 : 0.3); ctx.lineWidth = H * 0.0035;
      const horizon = H * 0.68;
      for (let i = 0; i <= 12; i++) {
        ctx.beginPath();
        ctx.moveTo(W * 0.5 + (i - 6) * W * 0.035, horizon);
        ctx.lineTo(W * 0.5 + (i - 6) * W * 0.14, H);
        ctx.stroke();
      }
      for (let j = 0; j < 6; j++) {
        const y = horizon + Math.pow(j / 5, 1.7) * (H - horizon);
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      circle(ctx, W * 0.85, H * 0.18, H * 0.06, col(p.accent, 0.92));
      ring(ctx, W * 0.85, H * 0.18, H * 0.11, H * 0.005, col(p.primary, 0.55));
      dots(ctx, W * 0.06, H * 0.12, 6, 3, W * 0.022, W * 0.0032, col(p.primary, 0.45));
    } },
    { name: 'چندضلعی شفاف', en: 'Transparent Polygons', cats: ['هندسی', 'خلاقانه'], draw: function (ctx, W, H, p, rng) {
      poly(ctx, [[W * 0.66, 0], [W, 0], [W, H * 0.62], [W * 0.82, H * 0.4]], col(p.primary, 0.8));
      poly(ctx, [[W * 0.78, 0], [W, 0], [W, H * 0.4], [W * 0.9, H * 0.26]], col(p.secondary, 0.7));
      poly(ctx, [[W * 0.9, 0], [W, 0], [W, H * 0.2]], col(p.accent, 0.85));
      poly(ctx, [[0, H], [W * 0.34, H], [W * 0.16, H * 0.72], [0, H * 0.8]], col(p.secondary, 0.55));
      poly(ctx, [[0, H], [W * 0.22, H], [0, H * 0.86]], col(p.primary, 0.8));
      circle(ctx, W * 0.55, H * 0.16, H * 0.03, col(p.accent, 0.92));
    } }
  ]; // 25

  /* ---------- catalog: id 1..3000 ---------- */
  const TOTAL = LAYOUTS.length * PALETTES.length * 2; // 25*60*2 = 3000
  function designById(id) {
    const i = id - 1;
    const layoutIdx = i % LAYOUTS.length;
    const paletteIdx = Math.floor(i / LAYOUTS.length) % PALETTES.length;
    const variant = Math.floor(i / (LAYOUTS.length * PALETTES.length)); // 0 or 1
    const layout = LAYOUTS[layoutIdx], palette = PALETTES[paletteIdx];
    return {
      id: id, layoutIdx: layoutIdx, paletteIdx: paletteIdx, variant: variant,
      layout: layout, palette: palette,
      name: layout.name + ' ' + hueName(palette.hues[0]) + ' و ' + hueName(palette.hues[1]) + (palette.dark ? ' تیره' : ' روشن'),
      nameEn: layout.en + ' ' + hueNameEn(palette.hues[0]) + ' & ' + hueNameEn(palette.hues[1]) + (palette.dark ? ' Dark' : ' Light'),
      cats: layout.cats,
      catsEn: layout.cats.map(function (c) { return CAT_EN[c] || c; }),
      dark: palette.dark
    };
  }
  const CATALOG = [];
  for (let id = 1; id <= TOTAL; id++) CATALOG.push(designById(id));

  function drawDesign(ctx, W, H, design) {
    const p = design.palette;
    const rng = mulberry32(design.id * 2654435761);
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, col(p.bg1)); g.addColorStop(1, col(p.bg2));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save();
    if (design.variant === 1) { ctx.translate(W, 0); ctx.scale(-1, 1); }
    design.layout.draw(ctx, W, H, p, rng);
    ctx.restore();
    // gentle vignette for depth
    const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.72);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, p.dark ? 'rgba(0,0,0,0.28)' : 'rgba(30,30,60,0.07)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }

  global.SlideBG = {
    TOTAL: TOTAL, LAYOUTS: LAYOUTS, PALETTES: PALETTES,
    CATALOG: CATALOG, designById: designById, drawDesign: drawDesign, col: col
  };
})(typeof window !== 'undefined' ? window : globalThis);

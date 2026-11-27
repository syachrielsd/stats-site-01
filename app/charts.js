// charts.js — small canvas chart helpers, drawn by hand (no library).
// Every chart takes plain {label, v} points so views stay declarative.
// Colours come from CSS variables so charts match the page palette.

function palette() {
  const cs = getComputedStyle(document.documentElement);
  return {
    ink: cs.getPropertyValue('--ink').trim() || '#1c2430',
    muted: cs.getPropertyValue('--muted').trim() || '#5c6a7a',
    grid: cs.getPropertyValue('--grid').trim() || '#dde3ea',
    a: cs.getPropertyValue('--chart-a').trim() || '#0e7a5f',
    b: cs.getPropertyValue('--chart-b').trim() || '#c8501b',
    c: cs.getPropertyValue('--chart-c').trim() || '#2456a6',
    d: cs.getPropertyValue('--chart-d').trim() || '#b8860b',
    e: cs.getPropertyValue('--chart-e').trim() || '#6d4fa1',
    f: cs.getPropertyValue('--chart-f').trim() || '#8a97a5',
    g: cs.getPropertyValue('--chart-g').trim() || '#2e8b9a',
  };
}

const SERIES_COLOURS = ['a', 'c', 'b', 'd', 'e', 'g', 'f'];

// Prepare a canvas at the element's CSS size with device-pixel scaling.
function stage(canvas, height) {
  const w = canvas.clientWidth || 640;
  const h = height || 260;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = h + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.font = '12px system-ui, sans-serif';
  return { ctx, w, h };
}

function fmt(v, unit) {
  const s = Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2);
  return (v < 0 ? '\u2212' : '') + s.replace('-', '') + (unit || '');
}

// Line chart of a time series, with a zero line when values cross it.
export function lineChart(canvas, points, opts = {}) {
  const { ctx, w, h } = stage(canvas, opts.height);
  const p = palette();
  const padL = 44, padR = 12, padT = 14, padB = 26;
  const iw = w - padL - padR, ih = h - padT - padB;
  let min = Math.min(...points.map(d => d.v), 0);
  let max = Math.max(...points.map(d => d.v));
  if (opts.min !== undefined) min = opts.min;
  if (max === min) max = min + 1;
  max += (max - min) * 0.16; // headroom so the top point's label fits
  const y = v => padT + ih - ((v - min) / (max - min)) * ih;
  const x = i => padL + (points.length === 1 ? iw / 2 : (i / (points.length - 1)) * iw);
  ctx.strokeStyle = p.grid; ctx.fillStyle = p.muted; ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4, yy = y(v);
    ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(w - padR, yy); ctx.stroke();
    ctx.fillText(fmt(v, opts.unit), 4, yy + 4);
  }
  if (min < 0 && max > 0) {
    ctx.strokeStyle = p.muted;
    ctx.beginPath(); ctx.moveTo(padL, y(0)); ctx.lineTo(w - padR, y(0)); ctx.stroke();
  }
  ctx.strokeStyle = p.a; ctx.lineWidth = 2.5; ctx.beginPath();
  points.forEach((d, i) => { i ? ctx.lineTo(x(i), y(d.v)) : ctx.moveTo(x(i), y(d.v)); });
  ctx.stroke();
  ctx.fillStyle = p.a;
  points.forEach((d, i) => {
    ctx.beginPath(); ctx.arc(x(i), y(d.v), 3.5, 0, Math.PI * 2); ctx.fill();
    // Keep value and year labels inside the canvas at both ends.
    const lx = Math.max(2, Math.min(x(i) - 12, w - 46));
    ctx.fillStyle = p.ink;
    ctx.fillText(fmt(d.v, opts.unit), lx, y(d.v) - 9);
    ctx.fillStyle = p.muted;
    ctx.fillText(d.q, lx, h - 8);
    ctx.fillStyle = p.a;
  });
}

// Vertical bars for a short series (growth by year, poverty by year...).
export function barChart(canvas, points, opts = {}) {
  const { ctx, w, h } = stage(canvas, opts.height);
  const p = palette();
  const padL = 40, padR = 10, padT = 16, padB = 26;
  const iw = w - padL - padR, ih = h - padT - padB;
  const min = Math.min(0, ...points.map(d => d.v));
  const max = Math.max(...points.map(d => d.v));
  const y = v => padT + ih - ((v - min) / (max - min || 1)) * ih;
  const bw = Math.min(64, (iw / points.length) * 0.58);
  ctx.strokeStyle = p.grid; ctx.fillStyle = p.muted;
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4, yy = y(v);
    ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(w - padR, yy); ctx.stroke();
    ctx.fillText(fmt(v, opts.unit), 2, yy + 4);
  }
  points.forEach((d, i) => {
    const cx = padL + (iw / points.length) * (i + 0.5);
    ctx.fillStyle = d.v < 0 ? p.b : p.a;
    const top = y(Math.max(d.v, 0)), bot = y(Math.min(d.v, 0));
    ctx.fillRect(cx - bw / 2, top, bw, Math.max(2, bot - top));
    ctx.fillStyle = p.ink;
    ctx.fillText(fmt(d.v, opts.unit), cx - 13, (d.v < 0 ? bot + 14 : top - 6));
    ctx.fillStyle = p.muted;
    ctx.fillText(d.q, cx - 13, h - 8);
  });
}

// Horizontal bars for ranked lists (provinces, export goods, sectors).
export function hbarChart(canvas, points, opts = {}) {
  const rowH = 26;
  const { ctx, w, h } = stage(canvas, points.length * rowH + 8);
  const p = palette();
  const padL = Math.min(230, Math.max(120, w * 0.34));
  const max = Math.max(...points.map(d => d.v));
  ctx.fillStyle = p.ink;
  points.forEach((d, i) => {
    const yy = i * rowH + 4;
    ctx.fillStyle = p.ink;
    const label = d.label.length > 30 ? d.label.slice(0, 29) + '\u2026' : d.label;
    ctx.fillText(label, 2, yy + 13);
    ctx.fillStyle = p[SERIES_COLOURS[opts.colour || 0]] || p.a;
    if (opts.cycle) ctx.fillStyle = p[SERIES_COLOURS[i % SERIES_COLOURS.length]];
    const bw = Math.max(2, ((w - padL - 58) * d.v) / max);
    ctx.fillRect(padL, yy + 3, bw, 13);
    const val = opts.format ? opts.format(d.v) : fmt(d.v, opts.unit);
    if (padL + bw + 6 + ctx.measureText(val).width > w) {
      // No room outside the bar: put the value inside its end, in white.
      ctx.fillStyle = '#fff';
      ctx.fillText(val, padL + bw - ctx.measureText(val).width - 6, yy + 14);
    } else {
      ctx.fillStyle = p.ink;
      ctx.fillText(val, padL + bw + 6, yy + 14);
    }
  });
  canvas.setAttribute('role', 'img');
}

// Donut of shares (island populations, employment by sector).
export function donutChart(canvas, points, opts = {}) {
  const { ctx, w, h } = stage(canvas, opts.height || 250);
  const p = palette();
  const total = points.reduce((s, d) => s + d.v, 0);
  const cx = Math.min(h / 2 + 10, w * 0.3), cy = h / 2, r = Math.min(h / 2 - 12, 105);
  let ang = -Math.PI / 2;
  points.forEach((d, i) => {
    const sweep = (d.v / total) * Math.PI * 2;
    ctx.fillStyle = p[SERIES_COLOURS[i % SERIES_COLOURS.length]];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, ang, ang + sweep);
    ctx.closePath(); ctx.fill();
    ang += sweep;
  });
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--card').trim() || '#fff';
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = p.ink;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(opts.center || '', cx - 26, cy + 4);
  ctx.font = '12px system-ui, sans-serif';
  let ly = cy - (points.length * 19) / 2 + 6;
  const lx = cx + r + 22;
  points.forEach((d, i) => {
    ctx.fillStyle = p[SERIES_COLOURS[i % SERIES_COLOURS.length]];
    ctx.fillRect(lx, ly - 9, 10, 10);
    ctx.fillStyle = p.ink;
    const pct = ((d.v / total) * 100).toFixed(1);
    ctx.fillText(`${d.label} \u2014 ${pct}%`, lx + 15, ly);
    ly += 19;
  });
}

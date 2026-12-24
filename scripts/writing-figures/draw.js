'use strict';
/* Drawing kit of the Writing Task 1 pictures: every function returns HTML / SVG text. See figures.js for the numbers. */
const COLORS = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2'];   // fixed order, checked for colour blindness
const INK = '#1f2937', SOFT = '#4b5563', GRID = '#e2e5ea';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 15}" fill="${o.fill || INK}" text-anchor="${o.a || 'middle'}"${o.b ? ' font-weight="600"' : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${String(s).split('\n').map((l, i) => `<tspan x="${x}" dy="${i ? '1.2em' : 0}">${esc(l)}</tspan>`).join('')}</text>`;
const svg = (w, h, body) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const title = (s) => (s ? `<div class="t">${esc(s)}</div>` : '');
const block = (t, body) => `<div class="b">${title(t)}${body}</div>`;
const fmt = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
const legend = (names, marks) => (names.length < 2 ? '' : `<div class="lg">${names.map((n, i) => `<span>${marks ? marks(i) : `<i style="background:${COLORS[i]}"></i>`}${esc(n)}</span>`).join('')}</div>`);

/* o: { title, w, h, cats, series: [[name, values]], max, min, step, unit ('%' after the numbers), y (axis title), x, labels, stacked } */
function bars(o) {
  const w = o.w || 840, h = o.h || 380, L = o.y ? 84 : 64, R = 16, T = 18, B = o.x ? 62 : 40, min = o.min || 0, pw = w - L - R, ph = h - T - B;
  const Y = (v) => T + ph - ((v - min) / (o.max - min)) * ph; let s = '';
  for (let v = min; v <= o.max + 1e-9; v += o.step) s += `<line x1="${L}" x2="${w - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v === min ? '#9ca3af' : GRID}"/>` + text(L - 9, Y(v) + 5, fmt(v) + (o.unit || ''), { a: 'end', size: 14, fill: SOFT });
  const gw = pw / o.cats.length, n = o.stacked ? 1 : o.series.length, bw = Math.min(o.stacked ? 80 : 46, (gw * 0.74) / n);
  o.cats.forEach((c, i) => {
    const cx = L + gw * (i + 0.5); let base = min;
    s += text(cx, h - B + 23, c, { size: 14.5 });
    o.series.forEach(([, vals], k) => { const v = vals[i];
      if (o.stacked) { s += `<rect x="${cx - bw / 2}" y="${Y(base + v) + 1}" width="${bw}" height="${Math.max(0, Y(base) - Y(base + v) - 2)}" fill="${COLORS[k]}"/>` + `<rect x="${cx - 14}" y="${(Y(base) + Y(base + v)) / 2 - 9}" width="28" height="18" rx="4" fill="#fff" opacity=".88"/>` + text(cx, (Y(base) + Y(base + v)) / 2 + 5, v, { size: 14 }); base += v; return; }
      const x = cx - (bw * n) / 2 + bw * k; s += `<rect x="${x + 1}" y="${Y(v)}" width="${bw - 2}" height="${Math.max(0, Y(min) - Y(v))}" fill="${COLORS[k]}"/>`;
      if (o.labels) s += text(x + bw / 2, Y(v) - 6, fmt(v) + (o.unit || ''), { size: 13 }); });
  });
  if (o.y) s += text(20, T + ph / 2, o.y, { size: 14, fill: SOFT, rot: -90 });
  if (o.x) s += text(L + pw / 2, h - 10, o.x, { size: 14, fill: SOFT });
  return block(o.title, svg(w, h, s) + legend(o.series.map((x) => x[0])));
}
/* the same, lying down */
function hbars(o) {
  const n = o.series.length, bh = o.bh || 17, gh = bh * n + 18, w = o.w || 840, L = o.left || 120, R = 28, T = 8, ph = gh * o.cats.length, h = T + ph + (o.x ? 56 : 32), pw = w - L - R;
  const X = (v) => L + (v / o.max) * pw; let s = '';
  for (let v = 0; v <= o.max + 1e-9; v += o.step) s += `<line x1="${X(v)}" x2="${X(v)}" y1="${T}" y2="${T + ph}" stroke="${v ? GRID : '#9ca3af'}"/>` + text(X(v), T + ph + 20, fmt(v) + (o.unit || ''), { size: 13.5, fill: SOFT });
  o.cats.forEach((c, i) => { const y = T + gh * i + 9; s += text(L - 10, y + (bh * n) / 2 + 5 - (String(c).split('\n').length - 1) * 8.5, c, { a: 'end', size: 14.5 });
    o.series.forEach(([, vals], k) => { s += `<rect x="${L}" y="${y + bh * k + 1}" width="${X(vals[i]) - L}" height="${bh - 2}" fill="${COLORS[k]}"/>`; }); });
  if (o.x) s += text(L + pw / 2, h - 8, o.x, { size: 14, fill: SOFT });
  return block(o.title, svg(w, h, s) + legend(o.series.map((x) => x[0])));
}
const SHAPE = [(x, y, c) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`, (x, y, c) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="${c}"/>`,
  (x, y, c) => `<path d="M${x} ${y - 6}l6 11h-12z" fill="${c}"/>`, (x, y, c) => `<path d="M${x} ${y - 7}l7 7-7 7-7-7z" fill="${c}"/>`, (x, y, c) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="${c}" stroke-width="2.5"/>`];
const DASH = ['', '9 5', '3 4', '12 4 3 4', ''];
/* o: { title, w, h, xs, series, max, min, step, unit, y, x }; null = no value */
function lines(o) {
  const w = o.w || 840, h = o.h || 400, L = o.y ? 84 : 60, R = 26, T = 18, B = o.x ? 62 : 40, min = o.min || 0, pw = w - L - R, ph = h - T - B, pad = 14;
  const X = (i) => L + pad + ((pw - 2 * pad) * i) / (o.xs.length - 1), Y = (v) => T + ph - ((v - min) / (o.max - min)) * ph; let s = '';
  for (let v = min; v <= o.max + 1e-9; v += o.step) s += `<line x1="${L}" x2="${w - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v === min ? '#9ca3af' : GRID}"/>` + text(L - 9, Y(v) + 5, (o.dec ? v.toFixed(o.dec) : fmt(v)) + (o.unit || ''), { a: 'end', size: 14, fill: SOFT });
  o.xs.forEach((x, i) => { s += text(X(i), h - B + 23, x, { size: 14.5 }); });
  o.series.forEach(([, vals], k) => { const pts = vals.map((v, i) => (v == null ? null : [X(i), Y(v)])).filter(Boolean);
    s += `<polyline points="${pts.map((p) => p.map((q) => q.toFixed(1)).join()).join(' ')}" fill="none" stroke="${COLORS[k]}" stroke-width="2.5" stroke-dasharray="${DASH[k]}" stroke-linejoin="round"/>` + (o.plain ? '' : pts.map((p) => SHAPE[k](p[0], p[1], COLORS[k])).join('')); });
  if (o.y) s += text(20, T + ph / 2, o.y, { size: 14, fill: SOFT, rot: -90 });
  if (o.x) s += text(L + pw / 2, h - 10, o.x, { size: 14, fill: SOFT });
  return block(o.title, svg(w, h, s) + legend(o.series.map((x) => x[0]), (i) => svg(42, 16, `<line x1="1" x2="41" y1="8" y2="8" stroke="${COLORS[i]}" stroke-width="2.5" stroke-dasharray="${DASH[i]}"/>` + (o.plain ? '' : SHAPE[i](21, 8, COLORS[i])))));
}
/* parts: [[name, value, colour number?, label?]]; the name and the value stand outside, joined by a thin line */
function pie(o) {
  const w = o.w || 410, r = o.r || 92, h = o.h || r * 2 + 76, cx = w / 2, cy = h / 2, sum = o.parts.reduce((a, p) => a + p[1], 0); let at = 0, s = ''; const side = { l: [], r: [] };
  o.parts.forEach(([name, v, col, lab], i) => {
    const a0 = (at / sum) * 2 * Math.PI, a1 = ((at + v) / sum) * 2 * Math.PI, m = (a0 + a1) / 2; at += v; const P = (a, q) => [cx + q * Math.sin(a), cy - q * Math.cos(a)];
    s += `<path d="M${cx} ${cy}L${P(a0, r)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${P(a1, r)}Z" fill="${COLORS[col == null ? i : col]}" stroke="#fff" stroke-width="2"/>`;
    const p = P(m, r + 14), lines2 = (name + '\n' + (lab || v + '%')).split('\n').length; (p[0] < cx ? side.l : side.r).push({ e: P(m, r - 3), y: p[1], t: name + '\n' + (lab || v + '%'), n: lines2 });
  });
  for (const k of ['l', 'r']) { const a = side[k].sort((p, q) => p.y - q.y), gap = (p) => p.n * 17 + 3; let min = 4;
    a.forEach((p) => { p.top = Math.max(min, p.y - gap(p) / 2); min = p.top + gap(p); });
    let max = h - 2; for (let i = a.length - 1; i >= 0; i--) { a[i].top = Math.min(a[i].top, max - gap(a[i])); max = a[i].top; }
    const x = k === 'l' ? cx - r - 26 : cx + r + 26;
    a.forEach((p) => { const y = p.top + gap(p) / 2; s += `<polyline points="${p.e} ${k === 'l' ? x + 12 : x - 12},${y} ${k === 'l' ? x + 4 : x - 4},${y}" fill="none" stroke="#9ca3af"/>` + text(x, p.top + 14, p.t, { a: k === 'l' ? 'end' : 'start', size: 14 }); }); }
  return block(o.title, svg(w, h, s));
}
/* head: rows of cells; a cell is a text or [text, colspan, rowspan] */
function table(o) {
  const cell = (tag) => (c, i) => { const [t, cs, rs] = Array.isArray(c) ? c : [c]; return `<${tag}${cs > 1 ? ` colspan="${cs}"` : ''}${rs > 1 ? ` rowspan="${rs}"` : ''}${i === 0 && tag === 'td' ? ' class="f"' : ''}>${esc(t).replace(/\n/g, '<br>')}</${tag}>`; };
  return block(o.title, `<table style="width:${o.w || 840}px"><thead>${o.head.map((r) => `<tr>${r.map(cell('th')).join('')}</tr>`).join('')}</thead><tbody>${o.rows.map((r) => `<tr>${r.map(cell('td')).join('')}</tr>`).join('')}</tbody></table>`);
}
const row = (...x) => `<div class="r">${x.join('')}</div>`;

/* ── maps and diagrams ── */
const G = {
  rect: (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r || 0}" fill="${o.f || '#fff'}" stroke="${o.s === undefined ? INK : o.s}" stroke-width="${o.sw || 1.6}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x + w / 2} ${y + h / 2})"` : ''}/>`,
  box: (x, y, w, h, t, o = {}) => { const n = String(t).split('\n').length; const rot = o.rot ? ` transform="rotate(${o.rot} ${x + w / 2} ${y + h / 2})"` : ''; return `<g${rot}>` + G.rect(x, y, w, h, { ...o, rot: 0 }) + text(x + w / 2, y + h / 2 + 5 - (n - 1) * 8.5, t, { size: o.size || 14 }) + '</g>'; },
  path: (d, o = {}) => `<path d="${d}" fill="${o.f || 'none'}" stroke="${o.s === undefined ? INK : o.s}" stroke-width="${o.sw || 1.6}"${o.d ? ` stroke-dasharray="${o.d}"` : ''} stroke-linejoin="round" stroke-linecap="${o.cap || 'butt'}"/>`,
  road: (d, wd = 18) => `<path d="${d}" fill="none" stroke="#6b7280" stroke-width="${wd + 3}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#eef0f3" stroke-width="${wd}" stroke-linejoin="round"/>`,
  water: (d, wd) => `<path d="${d}" fill="${wd ? 'none' : '#cfe5fb'}" stroke="${wd ? '#cfe5fb' : '#7fb3e6'}" stroke-width="${wd || 1.6}"/>`,
  rail: (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="9"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5.5" stroke-dasharray="11 9"/>`,
  tree: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-2" y="6" width="4" height="9" fill="#7c5a3a"/><circle cy="-1" r="10" fill="#5da271"/></g>`,
  trees: (a, k) => a.map(([x, y]) => G.tree(x, y, k)).join(''),
  grass: (a) => a.map(([x, y]) => `<path d="M${x - 6} ${y - 7}L${x} ${y}L${x} ${y - 11}M${x} ${y}L${x + 6} ${y - 7}" fill="none" stroke="#4d8f5c" stroke-width="1.6"/>`).join(''),
  arrow: (d, o = {}) => `<path d="${d}" fill="none" stroke="${o.s || INK}" stroke-width="${o.sw || 1.8}" marker-end="url(#ah)"/>`,
  north: (x, y) => G.arrow(`M${x} ${y + 34}V${y}`) + text(x, y - 8, 'N', { b: 1 }),
  frame: (x, y, w, h, t, f) => text(x + w / 2, y - 10, t, { b: 1, size: 17 }) + G.rect(x, y, w, h, { f: f || '#fbfcfd' }),
  svg: (w, h, body) => block('', svg(w, h, `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker></defs>` + body))
};
const PAGE = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fff;font-family:"Segoe UI",Arial,sans-serif;color:${INK}}svg text{font-family:inherit}#fig{display:inline-flex;flex-direction:column;align-items:center;gap:22px;padding:20px 24px;background:#fff}.b{display:flex;flex-direction:column;align-items:center}.r{display:flex;gap:16px;align-items:flex-start;justify-content:center;flex-wrap:wrap;max-width:900px}.t{font-weight:600;font-size:17px;text-align:center;margin-bottom:8px;max-width:820px;white-space:pre-line}.lg{display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:center;font-size:14.5px;margin-top:6px}.lg span{display:inline-flex;align-items:center;gap:8px}.lg i{width:14px;height:14px;border-radius:3px}table{border-collapse:collapse;font-size:16px}th,td{border:1px solid #9aa3af;padding:9px 12px;text-align:center}th{background:#e8eef7;font-weight:600}td.f{font-weight:600;background:#f6f8fb}</style><div id="fig"></div>`;
module.exports = { bars, hbars, lines, pie, table, row, G, text, svg, block, PAGE, COLORS };

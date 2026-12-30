'use strict';
/*
 * IELTSX — every Reading test as a clean A4 PDF for the PDF Library page (/pdf-materials).
 *
 * No PDF file is stored anywhere: the server draws it from the saved test when a student presses Download, so a test that is
 * edited, hidden or locked in the admin panel changes its PDF at once, and the free 1 GB of storage stays empty.
 *   the passage with its picture  ->  the questions as on the paper  ->  ANSWER KEY  ->  EXPLANATIONS (English + O‘zbekcha)
 * No watermark, no logo, no links. The text is Helvetica (Arial), one of the fonts every PDF reader has, so a file is small.
 *
 *   list(ctx, user)      the cards: tests of the admin panel (Part and Full) + the hand-made Full pages, each with the plan of the test
 *   route(req, res, …)   GET /api/pdf/reading/<id>  -> the file; the same Free / Standard / Max / Ultra rule as the test itself
 *   buildPdf(paper, img) one paper -> Buffer      (paperOf(material) / paperOfPage(html) make the paper)
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const { buildData, isFull } = require('./reading-exam');

/* Published books must not be handed out as files. */
const NOT_AS_PDF = /^\s*cambridge\b/i;

/* ───────────────────────── the PDF file ───────────────────────── */
const W = 594.96, H = 841.92, LEFT = 68.2, WIDTH = 459, TOP = 769.2, BOTTOM = 70;
const HI = [0x20AC, 0, 0x201A, 0x192, 0x201E, 0x2026, 0x2020, 0x2021, 0x2C6, 0x2030, 0x160, 0x2039, 0x152, 0, 0x17D, 0, 0, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2013, 0x2014, 0x2DC, 0x2122, 0x161, 0x203A, 0x153, 0, 0x17E, 0x178];
const WIN = new Map(); for (let i = 32; i < 256; i++) { const c = i < 128 || i > 159 ? i : HI[i - 128]; if (c && c !== 127) WIN.set(String.fromCharCode(c), i); }
const SAME = { 'ʻ': '‘', 'ʼ': '’', 'ʹ': '’', '‛': '‘', '‟': '“', '‐': '-', '‑': '-', '‒': '–', '―': '—', '−': '–', '→': '->', '←': '<-', '↓': '', '≤': '<=', '≥': '>=', '≈': '~', '′': "'", '″': '"', '\u00a0': ' ', '\u2009': ' ', '\u202f': ' ', '\u200b': '', '\u00ad': '', '\ufeff': '', '●': '•', '▪': '•' };
const plain = (s) => String(s == null ? '' : s).normalize('NFC').replace(/[^\x20-\x7e]/g, (c) => {
  if (SAME[c] !== undefined) return SAME[c]; if (WIN.has(c)) return c; if (/\s/.test(c)) return ' ';
  const sub = '₀₁₂₃₄₅₆₇₈₉'.indexOf(c); if (sub >= 0) return String(sub);
  const f = c.normalize('NFKD').replace(/[\u0300-\u036f]/g, ''); return f && [...f].every((x) => WIN.has(x)) ? f : '?';
});
const code = (s) => { const b = Buffer.alloc(s.length); for (let i = 0; i < s.length; i++) b[i] = WIN.get(s[i]) || 63; return b.toString('latin1').replace(/[\\()]/g, '\\$&'); };
/* the widths of Helvetica and Helvetica-Bold (codes 32–255), in 1/1000 of the size */
const WR = '278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584 750 556 0 222 556 333 1000 556 556 333 1000 667 333 1000 0 611 0 0 222 222 333 333 350 556 1000 333 1000 500 333 944 0 500 667 278 333 556 556 556 556 260 556 333 737 370 556 584 333 737 552 400 549 333 333 333 576 537 333 333 333 365 556 834 834 834 611 667 667 667 667 667 667 1000 722 667 667 667 667 278 278 278 278 722 722 778 778 778 778 778 584 778 722 722 722 722 667 667 611 556 556 556 556 556 556 889 500 556 556 556 556 278 278 278 278 556 556 556 556 556 556 556 549 611 556 556 556 556 500 556 500'.split(' ').map(Number);
const WB = '278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584 750 556 0 278 556 500 1000 556 556 333 1000 667 333 1000 0 611 0 0 278 278 500 500 350 556 1000 333 1000 556 333 944 0 500 667 278 333 556 556 556 556 280 556 333 737 370 556 584 333 737 552 400 549 333 333 333 576 556 333 333 333 365 556 834 834 834 611 722 722 722 722 722 722 1000 722 667 667 667 667 278 278 278 278 722 722 778 778 778 778 778 584 778 722 722 722 722 667 667 611 556 556 556 556 556 556 889 556 556 556 556 556 278 278 278 278 611 611 611 611 611 611 611 549 611 611 611 611 611 556 611 556'.split(' ').map(Number);
const widthOf = (s, bold, size) => { const t = bold ? WB : WR; let n = 0; for (let i = 0; i < s.length; i++) n += t[(WIN.get(s[i]) || 63) - 32]; return n * size / 1000; };
const n2 = (n) => String(Math.round(n * 100) / 100);

class Pdf {
  constructor(title) { this.title = title; this.pages = []; this.images = []; }
  page() { this.ops = []; this.pages.push({ ops: this.ops, imgs: new Set() }); }
  text(s, x, y, size, bold, italic) { this.ops.push(`BT /F${1 + (bold ? 1 : 0) + (italic ? 2 : 0)} ${n2(size)} Tf ${n2(x)} ${n2(y)} Td (${code(s)}) Tj ET`); }
  line(x1, y1, x2, y2, w, gray) { this.ops.push(`${gray} G ${n2(w)} w ${n2(x1)} ${n2(y1)} m ${n2(x2)} ${n2(y2)} l S`); }
  rect(x, y, w, h, o) { this.ops.push(`${o.fill !== undefined ? o.fill + ' g ' : ''}${o.stroke !== undefined ? o.stroke + ' G ' + (o.w || 0.6) + ' w ' : ''}${n2(x)} ${n2(y)} ${n2(w)} ${n2(h)} re ${o.fill !== undefined ? (o.stroke !== undefined ? 'B' : 'f') : 'S'} 0 g`); }
  tri(p) { this.ops.push(`0 g ${n2(p[0])} ${n2(p[1])} m ${n2(p[2])} ${n2(p[3])} l ${n2(p[4])} ${n2(p[5])} l f`); }
  image(img, x, y, w, h) { let k = this.images.indexOf(img); if (k < 0) k = this.images.push(img) - 1; this.pages[this.pages.length - 1].imgs.add(k); this.ops.push(`q ${n2(w)} 0 0 ${n2(h)} ${n2(x)} ${n2(y)} cm /I${k} Do Q`); }
  end() {
    const objs = []; const add = (dict, stream) => { objs.push([dict, stream]); return objs.length; };
    const cat = add(''), tree = add('');
    const fonts = ['', '-Bold', '-Oblique', '-BoldOblique'].map((f, i) => `/F${i + 1} ${add(`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica${f} /Encoding /WinAnsiEncoding >>`)} 0 R`).join(' ');
    const ims = this.images.map((im) => {
      const sm = im.alpha ? add(`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceGray /BitsPerComponent 8 /Filter /FlateDecode /Length ${im.alpha.length} >>`, im.alpha) : 0;
      return add(`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /${im.cs} /BitsPerComponent 8 /Filter /${im.filter}${im.invert ? ' /Decode [1 0 1 0 1 0 1 0]' : ''}${sm ? ` /SMask ${sm} 0 R` : ''} /Length ${im.data.length} >>`, im.data);
    });
    const kids = this.pages.map((p) => {
      const z = zlib.deflateSync(Buffer.from(p.ops.join('\n'), 'latin1')); const c = add(`<< /Filter /FlateDecode /Length ${z.length} >>`, z);
      const x = [...p.imgs].map((k) => `/I${k} ${ims[k]} 0 R`).join(' ');
      return add(`<< /Type /Page /Parent ${tree} 0 R /MediaBox [0 0 ${W} ${H}] /Contents ${c} 0 R /Resources << /Font << ${fonts} >>${x ? ` /XObject << ${x} >>` : ''} >> >>`);
    });
    objs[cat - 1][0] = `<< /Type /Catalog /Pages ${tree} 0 R /Lang (en) /ViewerPreferences << /DisplayDocTitle true >> >>`;
    objs[tree - 1][0] = `<< /Type /Pages /Count ${kids.length} /Kids [${kids.map((k) => k + ' 0 R').join(' ')}] >>`;
    const info = add(`<< /Title (${code(plain(this.title))}) >>`);
    const out = [Buffer.from('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n', 'latin1')]; let at = out[0].length; const pos = [];
    const push = (b) => { b = Buffer.isBuffer(b) ? b : Buffer.from(b, 'latin1'); out.push(b); at += b.length; };
    objs.forEach(([d, s], i) => { pos.push(at); push(`${i + 1} 0 obj\n${d}\n`); if (s) { push('stream\n'); push(s); push('\nendstream\n'); } push('endobj\n'); });
    const xref = at;
    push(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${pos.map((p) => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${objs.length + 1} /Root ${cat} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    return Buffer.concat(out);
  }
}

/* ───────────────────────── pictures: JPEG as it is, PNG unpacked (no library) ───────────────────────── */
function readImage(b) {
  if (!Buffer.isBuffer(b) || b.length < 40) return null;
  if (b[0] === 0xff && b[1] === 0xd8) {
    let adobe = false;
    for (let i = 2; i + 9 < b.length;) {
      if (b[i] !== 0xff) { i++; continue; } const m = b[i + 1]; if (m === 0xff) { i++; continue; }
      if (m === 0xee && b.toString('latin1', i + 4, i + 9) === 'Adobe') adobe = true;
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) {
        const c = b[i + 9]; const w = b.readUInt16BE(i + 7), h = b.readUInt16BE(i + 5); if (!w || !h) return null;
        return { w, h, cs: c === 1 ? 'DeviceGray' : c === 4 ? 'DeviceCMYK' : 'DeviceRGB', invert: c === 4 && adobe, filter: 'DCTDecode', data: b };
      }
      if (m === 1 || (m >= 0xd0 && m <= 0xd9)) i += 2; else i += 2 + b.readUInt16BE(i + 2);
    }
    return null;
  }
  if (b.readUInt32BE(0) !== 0x89504e47) return null;
  let w = 0, h = 0, type = 0, pal = null, trns = null; const idat = [];
  for (let i = 8; i + 8 <= b.length;) {
    const len = b.readUInt32BE(i), k = b.toString('latin1', i + 4, i + 8), d = b.subarray(i + 8, i + 8 + len);
    if (k === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); type = d[9]; if (d[8] !== 8 || d[12] !== 0 || w * h > 12e6) return null; }
    else if (k === 'PLTE') pal = d; else if (k === 'tRNS') trns = d; else if (k === 'IDAT') idat.push(d);
    i += 12 + len;
  }
  const ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type]; if (!ch || !w || !h || (type === 3 && !pal)) return null;
  const row = w * ch; const raw = zlib.inflateSync(Buffer.concat(idat), { maxOutputLength: (row + 1) * h + 1024 }); const px = Buffer.alloc(row * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (row + 1)];
    for (let x = 0; x < row; x++) {
      const a = x >= ch ? px[y * row + x - ch] : 0, u = y ? px[(y - 1) * row + x] : 0, c = x >= ch && y ? px[(y - 1) * row + x - ch] : 0; let p = 0;
      if (f === 1) p = a; else if (f === 2) p = u; else if (f === 3) p = (a + u) >> 1;
      else if (f === 4) { const q = a + u - c, pa = Math.abs(q - a), pb = Math.abs(q - u), pc = Math.abs(q - c); p = pa <= pb && pa <= pc ? a : pb <= pc ? u : c; }
      px[y * row + x] = raw[y * (row + 1) + 1 + x] + p;
    }
  }
  const gray = type === 0 || type === 4; const k = gray ? 1 : 3; const col = Buffer.alloc(w * h * k); let al = type === 4 || type === 6 || (type === 3 && trns) ? Buffer.alloc(w * h, 255) : null;
  for (let i = 0; i < w * h; i++) {
    if (type === 3) { const p = px[i]; col[i * 3] = pal[p * 3]; col[i * 3 + 1] = pal[p * 3 + 1]; col[i * 3 + 2] = pal[p * 3 + 2]; if (al && p < trns.length) al[i] = trns[p]; }
    else { for (let j = 0; j < k; j++) col[i * k + j] = px[i * ch + j]; if (al) al[i] = px[i * ch + ch - 1]; }
  }
  if (al && al.every((v) => v === 255)) al = null;
  return { w, h, cs: gray ? 'DeviceGray' : 'DeviceRGB', filter: 'FlateDecode', data: zlib.deflateSync(col), alpha: al && zlib.deflateSync(al) };
}

/* ───────────────────────── text: the small HTML of the tests -> words ───────────────────────── */
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', hellip: '…', bull: '•', middot: '·', laquo: '«', raquo: '»', times: '×', deg: '°', pound: '£', euro: '€', frac12: '½', frac14: '¼', frac34: '¾', oslash: 'ø', Oslash: 'Ø', eacute: 'é', Eacute: 'É', egrave: 'è', ecirc: 'ê', aacute: 'á', agrave: 'à', acirc: 'â', atilde: 'ã', auml: 'ä', aring: 'å', aelig: 'æ', ccedil: 'ç', iacute: 'í', icirc: 'î', iuml: 'ï', ntilde: 'ñ', oacute: 'ó', ocirc: 'ô', ouml: 'ö', uacute: 'ú', ucirc: 'û', uuml: 'ü', szlig: 'ß', rarr: '→', larr: '←', darr: '↓', minus: '−', sup2: '²', sup3: '³', trade: '™', reg: '®', copy: '©', shy: '', thinsp: ' ', prime: '′', sect: '§', scaron: 'š' };
const unent = (s) => String(s == null ? '' : s).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+\d*);/gi, (m, e) => (e[0] === '#' ? String.fromCodePoint(Math.min(0x10ffff, e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1))) || 32) : ENT[e] !== undefined ? ENT[e] : m));
const strip = (h) => unent(String(h || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/ ([,.;:!?)])(?=\s|$)/g, '$1').trim();
const DOTS = '………………';
const gapHtml = (n) => ` <b>${n}</b><nb/>${DOTS} `;   // <nb/>: a space that never ends a line
const gaps = (h) => String(h || '').replace(/\{\{(\d+)\}\}/g, (m, n) => gapHtml(n)).replace(/<span class="mg-blank">(\d+)<\/span>/g, (m, n) => DOTS).replace(/ +([,.;:!?)])/g, '$1');
/* HTML -> lines of runs [{ t, b, i }]; <br>, <p>, <li>, <div> start a new line, "•" lines get a hanging indent */
function lines(html, base) {
  const b0 = !!(base && base.b), i0 = !!(base && base.i); let b = 0, i = 0; let cur = []; const out = [cur];
  const nl = () => { if (cur.length) { cur = []; out.push(cur); } };
  String(html || '').replace(/\r?\n/g, ' ').split(/(<[^>]*>)/).forEach((t) => {
    if (!t) return;
    const m = /^<\s*(\/?)\s*([a-z0-9]+)/i.exec(t);
    if (!m) { if (t[0] === '<' && t.slice(-1) === '>') return; const s = plain(unent(t)).replace(/\s+/g, ' '); if (s && (s !== ' ' || cur.length)) cur.push({ t: s, b: b0 || b > 0, i: i0 || i > 0 }); return; }
    const tag = m[2].toLowerCase(), d = m[1] ? -1 : 1;
    if (tag === 'nb') cur.push({ t: '', b: false, i: false });
    else if (tag === 'b' || tag === 'strong') b = Math.max(0, b + d); else if (tag === 'i' || tag === 'em') i = Math.max(0, i + d);
    else if (['br', 'p', 'div', 'li', 'ul', 'ol', 'tr', 'h3', 'h4'].includes(tag)) { nl(); if (tag === 'li' && d > 0) cur.push({ t: '• ', b: false, i: false }); }
  });
  return out.filter((l) => l.some((r) => r.t.trim()));
}
/* runs -> printed lines no wider than `width` */
function wrap(runs, size, width) {
  const words = []; let glue = false;
  runs.forEach((r) => { if (!r.t) { if (glue) words[words.length - 1].push({ t: '', w: 0.278 * size }); return; } r.t.split(/( +)/).forEach((w) => {
    if (!w) return; if (w[0] === ' ') { glue = false; return; }
    const p = { t: w, b: r.b, i: r.i, w: widthOf(w, r.b, size) };
    if (glue && words.length) words[words.length - 1].push(p); else words.push([p]); glue = true;
  }); });
  const out = []; let row = [], x = 0; const sp = 0.278 * size;
  words.forEach((parts) => {
    let ww = parts.reduce((s, p) => s + p.w, 0);
    if (ww > width) {   // one very long word (an address): cut it
      parts = parts.reduce((a, p) => a.concat([...p.t].map((c) => ({ t: c, b: p.b, i: p.i, w: widthOf(c, p.b, size) }))), []);
      parts.forEach((p) => { if (x + p.w > width && row.length) { out.push({ row, w: x }); row = []; x = 0; } row.push({ ...p, x }); x += p.w; }); return;
    }
    if (row.length && x + sp + ww > width + 0.01) { out.push({ row, w: x }); row = []; x = 0; }
    if (row.length) x += sp;
    parts.forEach((p) => { row.push({ ...p, x }); x += p.w; });
  });
  if (row.length) out.push({ row, w: x });
  return out;
}

/* ───────────────────────── the sheet: blocks one under another, new pages by themselves ───────────────────────── */
class Sheet {
  constructor(title) { this.pdf = new Pdf(title); this.newPage(); }
  newPage() { this.pdf.page(); this.y = TOP; this.fresh = true; }
  need(h) { if (!this.fresh && this.y - h < BOTTOM) this.newPage(); }
  gap(h) { if (!this.fresh) this.y -= h; }
  put(rows, x, size, width, center) {
    rows.forEach((l) => { const dx = center ? (width - l.w) / 2 : 0; let k = 0;
      while (k < l.row.length) {   // neighbouring words of one style go out as one string, so the text can be selected and searched
        const a = l.row[k]; if (!a.t) { k++; continue; } let s = a.t, e = a.x + a.w, j = k + 1;
        while (j < l.row.length && l.row[j].t && l.row[j].b === a.b && l.row[j].i === a.i) { s += (l.row[j].x - e > 0.1 ? ' ' : '') + l.row[j].t; e = l.row[j].x + l.row[j].w; j++; }
        this.pdf.text(s, x + dx + a.x, this.at, size, a.b, a.i); k = j;
      }
      this.at -= this.lead; });
  }
  /* a paragraph. o: size, lead, x, width, center, b, i, after, keep (points that must fit under it) */
  para(html, o) {
    o = o || {}; const size = o.size || 10, lead = o.lead || 15, x = o.x || LEFT, width = o.width || (LEFT + WIDTH - x);
    lines(html, o).forEach((runs) => {
      const bullet = !o.center && runs[0].t.trimStart()[0] === '•' ? 11 : 0;
      if (bullet) runs = [{ ...runs[0], t: runs[0].t.trimStart().slice(1).trimStart() }, ...runs.slice(1)].filter((r, k) => r.t || k);
      const rows = wrap(runs, size, width - bullet);
      rows.forEach((l, i) => {
        const left = rows.length - i;   // no single line alone at the foot or at the top of a page
        this.need((i === 0 ? Math.min(left, left === 3 ? 3 : 2) - 1 : left === 2 ? 1 : 0) * lead + (o.keep && i === 0 ? rows.length * lead + o.keep : 0));
        if (bullet && i === 0) this.pdf.text('•', x + 1, this.y, size);
        this.at = this.y; this.lead = lead; this.put([l], x + bullet, size, width, o.center); this.y -= lead; this.fresh = false;
      });
    });
    this.gap(o.after === undefined ? 9 : o.after);
  }
  height(html, size, width, lead) { return lines(html).reduce((n, r) => n + wrap(r, size, width - (r[0].t.trimStart()[0] === '•' ? 11 : 0)).length * lead, 0); }
  /* "12   text": the number in bold, the text beside it */
  item(no, html, o) {
    o = o || {}; const ind = o.ind || 27; const x = o.x || LEFT; const h = this.height(html, 10, LEFT + WIDTH - x - ind, 15);
    this.need(Math.min(h, 300) - 15 + (o.keep || 0)); this.pdf.text(plain(String(no)), x, this.y, 10, o.nb !== false); this.para(html, { x: x + ind, after: o.after === undefined ? 8.3 : o.after });
  }
  picture(img, maxW, maxH) {
    const k = Math.min(maxW / img.w, maxH / img.h, 1.2); const w = img.w * k, h = img.h * k;
    this.need(h); const top = this.fresh ? this.y + 8 : this.y + 10;
    this.pdf.image(img, LEFT + (WIDTH - w) / 2, top - h, w, h); this.y = top - h - 22; this.fresh = false;
  }
  /* rows of HTML cells with thin grey lines; the first row grey when `head` */
  table(rows, widths, o) {
    o = o || {}; const size = o.size || 9.5, lead = o.lead || 13.5, pad = o.pad || 6; const x0 = o.x || LEFT;
    const draw = (cells, head) => {
      const parts = cells.map((c, k) => lines(c, { b: head || (o.boldFirst && k === 0) }).reduce((a, r) => { const bu = r[0].t.trimStart()[0] === '•'; return a.concat(wrap(r, size, widths[k] - pad * 2)); }, []));
      const h = Math.max(1, ...parts.map((p) => p.length)) * lead + pad * 2 - (lead - size) + 1;
      if (!this.fresh && this.y + size - h < BOTTOM - 14) { this.newPage(); if (o.head && !head) draw(rows[0], true); }
      const top = this.y + size; let x = x0;
      parts.forEach((p, k) => { this.pdf.rect(x, top - h, widths[k], h, head ? { fill: 0.93, stroke: 0.78 } : { stroke: 0.78 }); this.at = top - pad - size * 0.78; this.lead = lead; this.put(p, x + pad, size, widths[k] - pad * 2); x += widths[k]; });
      this.y = top - h - size; this.fresh = false;
    };
    rows.forEach((r, i) => draw(r, !!o.head && i === 0)); this.gap(size + 9);
  }
  /* a framed list: headings, words, options */
  box(title, list) {
    const size = 10, lead = 15, pad = 10, ind = 26; const rows = list.map(([l, t]) => [l, wrap(lines(t)[0] || [{ t: ' ' }], size, WIDTH - pad * 2 - ind)]);
    const h = (title ? 20 : 0) + rows.reduce((s, r) => s + Math.max(1, r[1].length) * lead + 2, 0) + pad * 2 - 6;
    this.need(h - 10); const top = this.y + 10; this.pdf.rect(LEFT, top - h, WIDTH, h, { stroke: 0.6 });
    this.y = top - pad - 8; this.fresh = false;
    if (title) { const t = wrap([{ t: plain(strip(title)), b: true, i: false }], size, WIDTH - pad * 2); this.at = this.y; this.lead = lead; this.put(t.slice(0, 1), LEFT + pad, size, WIDTH - pad * 2, true); this.y -= 20; }
    rows.forEach(([l, r]) => { this.pdf.text(plain(l), LEFT + pad, this.y, size, true); this.at = this.y; this.lead = lead; this.put(r, LEFT + pad + ind, size, WIDTH); this.y -= Math.max(1, r.length) * lead + 2; });
    this.y = top - h - 24;
  }
}

/* ───────────────────────── the questions ───────────────────────── */
const CAPS = /\b(?:NO MORE THAN (?:ONE|TWO|THREE|FOUR|FIVE) WORDS?(?: AND\/OR (?:A NUMBER|NUMBERS))?|ONE WORD(?: ONLY)?(?: AND\/OR A NUMBER)?|TWO WORDS(?: ONLY)?|TWO|THREE|FOUR|FIVE|NB|TRUE|FALSE|YES|NO|NOT GIVEN)\b/g;
const KEYS = {
  tfng: [['TRUE', 'if the statement agrees with the information'], ['FALSE', 'if the statement contradicts the information'], ['NOT GIVEN', 'if there is no information on this']],
  ynng: [['YES', 'if the statement agrees with the claims of the writer'], ['NO', 'if the statement contradicts the claims of the writer'], ['NOT GIVEN', 'if it is impossible to say what the writer thinks about this']]
};
const span = (a, b, dash) => (a === b ? String(a) : a + dash + b);
function instruction(sh, sec, a, b) {
  let s = strip(sec.instruction); const tf = KEYS[sec.type];
  if (tf) {   // the key is printed under it as on the paper
    s = s.replace(/\s*(?:Choose|Write|Select)\s+(?:TRUE|YES)\b[\s\S]*$/, '').replace(/\s*\b(?:TRUE|YES)\s+if\b[\s\S]*$/, '').trim();
    if (!/answer sheet/i.test(s)) s += ` In boxes ${span(a, b, '–')} on your answer sheet, write`;
    s = s.replace(/[,\s]*(?:write|choose)?[:\s]*$/i, '') + ', write';
  }
  // one sentence on a line, "A, B, C or D." and "NB" stay together
  s.split(/(?<=[a-z\d)][.?!]|WORDS?\.|[A-Z]–[A-Z]\.)\s+(?=[A-Z])/).forEach((t) => sh.para(t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(CAPS, '<b>$&</b>'), { i: true, keep: 30 }));
  if (tf) { tf.forEach(([k, t]) => { sh.need(0); sh.pdf.text(k, LEFT + 28.4, sh.y, 10, true); sh.pdf.text(t, LEFT + 113.4, sh.y, 10); sh.y -= 18; sh.fresh = false; }); sh.gap(7.5); }
}
const joinGap = (it) => `${it.label || ''} ${it.after === undefined && !it.gap ? '' : gapHtml(it.id)} ${it.after || ''}`.replace(/ +([,.;:!?)])/g, '$1');
const letterRows = (list) => (list || []).map((k) => [String(k.l || k.id || ''), k.t || k.name || k.text || k.word || '']);
/* a picture with labels: its lines, arrows and texts are drawn again as they stand on the site */
function drawDiagram(sh, sec, imgs) {
  if (sec.dg) {
    const g = (re, s) => { const m = re.exec(s); return m ? m.slice(1).map(Number) : null; };
    const wh = g(/--dg-w:([\d.]+);--dg-h:([\d.]+)/, sec.dg); if (!wh) return false;
    const w = WIDTH, h = Math.min(520, w * wh[1] / wh[0]); const src = (/<img[^>]*src="([^"]*)"/.exec(sec.dg) || [])[1]; const img = imgs(unent(src || ''));
    sh.need(h); const top = sh.y + 8; const X = (p) => LEFT + w * p / 100, Y = (p) => top - h * p / 100;
    const at = g(/<img[^>]*style="left:([\d.-]+)%;top:([\d.-]+)%;width:([\d.]+)%;height:([\d.]+)%/, sec.dg);
    if (img && at) sh.pdf.image(img, X(at[0]), Y(at[1] + at[3]), w * at[2] / 100, h * at[3] / 100);
    const vb = g(/viewBox="0 0 ([\d.]+) ([\d.]+)"/, sec.dg) || wh; const vx = (v) => LEFT + w * v / vb[0], vy = (v) => top - h * v / vb[1];
    sec.dg.replace(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g, (m, a, b, c, d) => { sh.pdf.line(vx(a), vy(b), vx(c), vy(d), 0.8, 0); return m; });
    sec.dg.replace(/<polygon points="([^"]+)"/g, (m, p) => { const v = p.trim().split(/[\s,]+/).map(Number); if (v.length >= 6) sh.pdf.tri([vx(v[0]), vy(v[1]), vx(v[2]), vy(v[3]), vx(v[4]), vy(v[5])]); return m; });
    sec.dg.replace(/<div class="ix-dg-label"[^>]*style="left:([\d.]+)%;top:([\d.]+)%;width:([\d.]+)%">([\s\S]*?)<\/div>/g, (m, x, y, lw, t) => {
      const body = gaps(t.replace(/<b class="ix-dg-no">[\s\S]*?<\/b>/, '')); const width = Math.min(w * lw / 100 + 6, LEFT + w - X(+x));
      sh.at = Y(+y) - 8; sh.lead = 10.6; lines(body).forEach((r) => sh.put(wrap(r, 8, width), X(+x), 8, width)); return m; });
    sh.y = top - h - 24; sh.fresh = false; return true;
  }
  const img = imgs(sec.image); if (!img) return false;
  const k = Math.min(WIDTH / img.w, 460 / img.h); const w = img.w * k, h = img.h * k; sh.need(h); const top = sh.y + 8, x0 = LEFT + (WIDTH - w) / 2;
  sh.pdf.image(img, x0, top - h, w, h);
  (sec.labels || []).forEach((l) => { const s = String(l.id), bw = l.w ? w * l.w / 100 : 62, bh = 15; const x = Math.max(x0, Math.min(x0 + w - bw, x0 + w * l.x / 100 - bw / 2)), y = top - h * l.y / 100 - bh / 2;
    sh.pdf.rect(x, y, bw, bh, { fill: 1, stroke: 0.35 }); sh.pdf.text(s, x + 4, y + 4.4, 9, true); });
  sh.y = top - h - 24; sh.fresh = false; return true;
}
function section(sh, sec, passage, imgs) {
  const items = sec.items || []; if (!items.length) return; const a = items[0].id, b = items[items.length - 1].id;
  // the heading, the instruction and the beginning of the block stay on one page
  const parts = strip(sec.instruction).split(/[.?!]\s+/).length; let start = 60;
  if (sec.type === 'diagram') { const wh = /--dg-w:([\d.]+);--dg-h:([\d.]+)/.exec(sec.dg || ''), im = imgs(sec.image); start = wh ? Math.min(520, WIDTH * wh[2] / wh[1]) : im ? Math.min(460, WIDTH * im.h / im.w) : 60; }
  if (sec.type === 'matching-headings') start = 40 + (passage.headings || []).length * 17;
  sh.need(Math.min(24 * (parts + 1) + (KEYS[sec.type] ? 60 : 0) + start, TOP - BOTTOM)); sh.gap(4); sh.para(`Questions ${span(a, b, ' – ')}`.replace(/^Questions (\d+)$/, 'Question $1'), { i: true, keep: 80 });
  instruction(sh, sec, a, b);
  const title = sec.noteTitle || sec.tableTitle; if (title && sec.type !== 'table') sh.para(title, { b: true, center: ['summary', 'wordbank', 'flowchart', 'diagram'].includes(sec.type), keep: 30, after: 4 });
  switch (sec.type) {
    case 'mcq': items.forEach((it) => { const op = (it.options || []).map((o) => /^\s*([A-Z])[.)]\s*([\s\S]*)$/.exec(typeof o === 'string' ? o : `${o.l}. ${o.t}`)).filter(Boolean);
      const need = op.reduce((n, m) => n + sh.height(m[2], 10, WIDTH - 49, 15), 0); sh.item(it.id, gaps(it.label), { after: 3, keep: Math.min(need, 200) }); op.forEach((m) => sh.item(m[1], m[2], { x: LEFT + 27, ind: 22, after: 0 })); sh.gap(9); }); break;
    case 'mcq-multi': sh.para(gaps(sec.prompt), { after: 4, keep: 60 }); letterRows(sec.options).forEach(([l, t]) => sh.item(l, t, { x: LEFT + 12, ind: 22, after: 1 })); sh.gap(9); break;
    case 'matching-headings': sh.box('List of Headings', (passage.headings || sec.headings || []).map((h) => [h.id, h.text]));
      items.forEach((it) => { const s = (passage.headingSlots || []).find((x) => x.qNum === it.id); sh.item(it.id, it.label || `Paragraph <b>${s ? s.letter : ''}</b>`, { after: 5 }); }); sh.gap(4); break;
    case 'matching-features': if ((sec.people || []).length) sh.box(sec.bankLabel, letterRows(sec.people)); items.forEach((it) => sh.item(it.id, gaps(it.label))); break;
    case 'sentence-endings': items.forEach((it) => sh.item(it.id, gaps(it.stem || it.label))); sh.box('', letterRows(sec.endings)); break;
    case 'flowchart': {
      const list = sec.boxes || items.map(joinGap);
      list.forEach((t, k) => { const html = gaps(t); const h = sh.height(html, 10, WIDTH - 80, 15) + 11; sh.need(h + 4); const top = sh.y + 13; sh.pdf.rect(LEFT + 30, top - h, WIDTH - 60, h, { stroke: 0.5 });
        sh.fresh = false; sh.para(html, { x: LEFT + 40, width: WIDTH - 80, center: true, after: 0 }); sh.y = top - h;
        if (k < list.length - 1) { const x = LEFT + WIDTH / 2; if (sh.y - 60 >= BOTTOM) { sh.pdf.line(x, sh.y - 3, x, sh.y - 14, 0.8, 0); sh.pdf.tri([x - 3, sh.y - 13, x + 3, sh.y - 13, x, sh.y - 19]); } sh.y -= 35; } else sh.y -= 28; });
      break; }
    case 'table': {
      const head = (sec.headers || []).length ? [sec.headers] : []; const rows = head.concat(sec.rows || []).map((r) => r.map(gaps)); const n = Math.max(1, ...rows.map((r) => r.length)); rows.forEach((r) => { while (r.length < n) r.push(''); });
      const want = Array.from({ length: n }, (x, k) => Math.max(8, Math.min(60, rows.reduce((m, r) => Math.max(m, strip(r[k]).length), 0)))); const sum = want.reduce((s, v) => s + v, 0); const min = Math.min(80, WIDTH / n);
      const spare = WIDTH - min * n; if (title) sh.para(title, { b: true, center: true, keep: 40, after: 8 });
      sh.table(rows, want.map((v) => min + spare * v / sum), { head: !!head.length, boldFirst: !!sec.rowHeaders }); break; }
    case 'diagram': if (!drawDiagram(sh, sec, imgs)) items.forEach((it) => sh.item(it.id, (it.label || '').replace(/_{2,}/g, DOTS) || DOTS)); break;
    default: {
      if (sec.prose) sh.para(gaps(sec.prose).replace(/(<br>\s*)+/g, '<br>'));
      else if (sec.lines) { sec.lines.forEach((l) => { const h = /^##\s*(.*)$/.exec(l), bu = /^-\s+(.*)$/.exec(l); if (h) sh.para(gaps(h[1]), { b: true, after: 0, keep: 15 }); else sh.para((bu ? '• ' : '') + gaps(bu ? bu[1] : l), { after: sec.type === 'sentence' ? 6 : 0 }); }); sh.gap(9); }
      else if (sec.type === 'summary' || sec.type === 'wordbank' || (/summary/i.test(sec.instruction || '') && !items.some((it) => /<br|&bull;|•/i.test((it.label || '') + (it.after || ''))))) sh.para(items.map((it) => joinGap({ ...it, gap: 1 })).join(' ').replace(/ +([,.;:!?)])/g, '$1'));
      else if (KEYS[sec.type] || sec.type === 'matching-info') items.forEach((it) => sh.item(it.id, gaps(it.label)));
      else if (sec.type === 'short') items.forEach((it) => sh.item(it.id, `${it.label || ''} ${DOTS} ${it.after || ''}`.replace(/ +([,.;:!?)])/g, '$1')));
      else { items.forEach((it) => sh.para(joinGap({ ...it, gap: 1 }), { after: 3 })); sh.gap(6); }
      if (sec.type === 'wordbank' && (sec.bank || []).length) sh.box('', letterRows(sec.bank));
    }
  }
}

/* ───────────────────────── the passage ───────────────────────── */
/* content -> { lead, pics, body }: the italic line, the pictures printed under the title, the paragraphs */
function passageParts(content) {
  const html = String(content || '').replace(/<style[\s\S]*?<\/style>/gi, ''); const lead = [], pics = [], body = [];
  html.split(/(?=<p\b|<h[2-5]\b|<table\b|<ul\b|<ol\b|<figure\b)|(?<=<\/p>|<\/table>|<\/ul>|<\/figure>)/i).forEach((part) => {
    const srcs = []; part = part.replace(/<img\b[^>]*?src=(["'])(.*?)\1[^>]*>/gi, (m, q, s) => { srcs.push(unent(s)); return ''; });
    srcs.forEach((s) => (body.length ? body.push({ img: s }) : pics.push(s)));
    if (!strip(part)) return;
    if (/class="pass-lead"/.test(part) || (!body.length && !lead.length && /^\s*(?:<div[^>]*>\s*)*<p[^>]*>\s*<(?:em|i)>[\s\S]*<\/(?:em|i)>\s*<\/p>/i.test(part))) lead.push(part); else body.push({ html: part });
  });
  return { lead, pics, body };
}
function passage(sh, no, p, range, imgs, cover) {
  sh.para(`READING PASSAGE ${no}`, { b: true, size: 9.6, after: 9.8 });
  if (range) sh.para(`You should spend about 20 minutes on <b>Questions ${range[0]}-${range[1]}</b>, which are based on Reading Passage ${no} below.`, { i: true, after: 15 });
  sh.para(p.title, { b: true, size: 13, lead: 17, center: true, after: 7.7 });
  const c = passageParts(p.content); c.lead.forEach((l) => sh.para(l, { i: true, size: 9.3, lead: 13, center: true, after: 6 }));
  if (c.lead.length) sh.gap(6);
  const pics = c.pics.map(imgs).filter(Boolean); if (!pics.length && cover && !c.body.some((x) => x.img)) { const k = imgs(cover); if (k) pics.push(k); }
  if (pics.length) sh.gap(4); pics.forEach((k) => sh.picture(k, 330, 124));
  c.body.forEach((x) => {
    if (x.img) { const k = imgs(x.img); if (k) sh.picture(k, 400, 260); return; }
    const sub = /class="pass-sub"|^<h[2-5]/i.test(x.html); const foot = /class="pass-foot"/.test(x.html);
    sh.para(x.html, sub ? { b: true, keep: 30 } : foot ? { size: 9, lead: 13 } : {});
  });
}

/* ───────────────────────── one paper ───────────────────────── */
const shown = (a) => String(a == null ? '' : a).split('|').map((s) => s.trim()).filter(Boolean).join(' / ');
/* { title, full, passages: { 1: { title, content, headings, headingSlots } }, sections: { 1: [ … ] }, expl: { 1: { en, uz, highlights } }, cover } */
const paperOf = (m) => { const d = buildData(m); return { title: m.title, full: d.full, passages: d.PASSAGES, sections: d.SECTIONS, expl: d.expl, cover: d.full ? '' : (m.data && m.data.coverUrl) || '' }; };
function paperOfPage(html, title) {
  const a = html.indexOf('window.READING_TEST = (function'), b = html.indexOf('</script>', a); if (a < 0 || b < 0) return null;
  const w = {}; vm.runInNewContext(html.slice(a, b), { window: w }, { timeout: 3000 }); const t = JSON.parse(JSON.stringify(w.READING_TEST));
  Object.values(t.SECTIONS).forEach((l) => l.forEach((s) => { const lb = LABELS[s.image]; if (!lb) return; s.type = 'notes'; s.image = ''; s.instruction = String(s.instruction).replace(/diagram/i, 'labels'); s.items.forEach((it) => { [it.label, it.after] = lb[it.id] || ['', '']; }); }));
  return { title, full: true, passages: t.PASSAGES, sections: t.SECTIONS, expl: t.READING_EXPLANATIONS || {}, cover: '' };
}
function explText(e) {
  if (!e) return { en: '', uz: '' }; let en = e.en, uz = e.uz;
  if (en === undefined) { const m = /^([\s\S]*?)(?:<div[^>]*>\s*)?<b>\s*O[^<]{0,8}zbekcha:?\s*<\/b>:?([\s\S]*)$/i.exec(e.explanation || ''); en = m ? m[1] : e.explanation || ''; uz = m ? m[2] : ''; }
  return { en: String(en || '').trim(), uz: String(uz || '').trim() };
}
/* the pictures a paper uses (addresses as written in the test) */
function pictures(p) {
  const out = new Set(); if (p.cover) out.add(p.cover);
  Object.values(p.passages).forEach((x) => String(x.content || '').replace(/<img\b[^>]*?src=(["'])(.*?)\1/gi, (m, q, s) => { out.add(unent(s)); return m; }));
  Object.values(p.sections).forEach((l) => l.forEach((s) => { if (s.image) out.add(s.image); const m = /<img[^>]*src="([^"]*)"/.exec(s.dg || ''); if (m) out.add(unent(m[1])); }));
  return [...out];
}
function buildPdf(p, images) {
  const imgs = (u) => (u && images && images.get(u)) || null; const sh = new Sheet(p.title); const nos = Object.keys(p.passages).map(Number).sort((a, b) => a - b); const key = [];
  const inQuestions = new Set(); Object.values(p.sections).forEach((l) => l.forEach((s) => { const m = /<img[^>]*src="([^"]*)"/.exec(s.dg || ''); if (m) inQuestions.add(unent(m[1])); }));
  nos.forEach((no, k) => {
    const secs = (p.sections[no] || []).filter((s) => (s.items || []).length); const all = secs.reduce((a, s) => a.concat(s.items), []);
    if (k) sh.newPage(); passage(sh, no, p.passages[no], all.length ? [all[0].id, all[all.length - 1].id] : null, imgs, inQuestions.has(p.cover) ? '' : p.cover);
    if (all.length) { sh.newPage(); secs.forEach((s) => section(sh, s, p.passages[no], imgs)); }
    all.forEach((it) => key.push({ no, id: it.id, a: shown(it.answer) }));
  });
  if (!key.length) return sh.pdf.end();
  // the answers in two tables side by side, as in the sample
  sh.newPage(); sh.y = 764.7; sh.para('ANSWER KEY', { b: true, size: 14, lead: 18, center: true, after: 5.3 });
  sh.para(`${strip(p.title).replace(/&/g, '&amp;').replace(/</g, '&lt;')} — Questions ${span(key[0].id, key[key.length - 1].id, '–')}`, { i: true, size: 9, center: true, after: 14 });
  const half = Math.ceil(key.length / 2); const top = sh.y; let low = top; const page = sh.pdf.pages.length;
  [key.slice(0, half), key.slice(half)].forEach((part, k) => { if (!part.length || sh.pdf.pages.length !== page) return; sh.y = top; const cw = [28, 194];
    sh.table([['Q', 'Answer']].concat(part.map((x) => [String(x.id), x.a.replace(/&/g, '&amp;').replace(/</g, '&lt;')])), cw, { head: true, boldFirst: true, size: 9, lead: 12, pad: key.length > 20 ? 5 : 6.5, x: LEFT + (k ? 237 : 0) }); low = Math.min(low, sh.y); });
  sh.y = low;
  const ex = key.map((x) => ({ ...x, ...explText(p.expl[x.id]), hl: (p.expl[x.id] || {}).highlights || [] })).filter((x) => x.en || x.uz || x.hl.length);
  if (ex.length) {
    sh.gap(16); sh.need(130); sh.para('EXPLANATIONS', { b: true, size: 14, lead: 18, center: true, after: 10 }); let last = 0;
    ex.forEach((x, i) => {
      // one answer pair of a "choose TWO" question has one explanation: printed once
      const twin = ex[i - 1]; if (twin && x.en && twin.en === x.en && twin.uz === x.uz) return; let to = x.id, ans = x.a; for (let j = i + 1; j < ex.length && x.en && ex[j].en === x.en && ex[j].uz === x.uz; j++) { to = ex[j].id; ans += ', ' + ex[j].a; }
      if (nos.length > 1 && x.no !== last) { if (last) sh.gap(6); sh.para(`Passage ${x.no}: ${p.passages[x.no].title}`, { b: true, size: 11, keep: 60 }); last = x.no; }
      const flat = (s) => strip(s).toLowerCase().replace(/[‘’]/g, "'"); const quote = x.hl.map((h) => strip(h)).filter((h) => h && !flat(x.en).includes(flat(h)));
      sh.need(42); sh.pdf.text(span(x.id, to, '–'), LEFT, sh.y, 9.5, true); sh.para(ans.replace(/&/g, '&amp;').replace(/</g, '&lt;'), { b: true, after: 0, size: 9.5, lead: 14, x: LEFT + 27 });
      if (quote.length) sh.para(`“${quote.slice(0, 3).join(' … ').replace(/&/g, '&amp;').replace(/</g, '&lt;')}”`, { i: true, size: 9.5, lead: 13.5, x: LEFT + 27, after: 0 });
      if (x.en) sh.para(x.en, { size: 9.5, lead: 13.5, x: LEFT + 27, after: 0 });
      if (x.uz) sh.para(`<b>O‘zbekcha:</b> ${x.uz}`, { size: 9.5, lead: 13.5, x: LEFT + 27, after: 0 });
      sh.gap(8);
    });
  }
  return sh.pdf.end();
}

/* ───────────────────────── the pictures of a test, from the site's own places only ───────────────────────── */
async function loadPicture(u, ctx) {
  try {
    let m = /^data:image\/(?:jpe?g|png);base64,([\s\S]+)$/.exec(u); if (m) return readImage(Buffer.from(m[1], 'base64'));
    if (u.includes('..')) return null;
    if (/^\/assets\//.test(u)) return readImage(await fs.promises.readFile(path.join(ctx.root, decodeURIComponent(u.split(/[?#]/)[0]))));
    if (/^\/uploads\//.test(u)) return readImage(await fs.promises.readFile(path.join(ctx.uploads, decodeURIComponent(u.split(/[?#]/)[0]).slice('/uploads'.length))));
    m = /^\/api\/media\/([A-Za-z0-9_-]{8,40})$/.exec(u); if (m) return readImage(await ctx.media(m[1]));
    if (ctx.supabase && u.startsWith(ctx.supabase + '/storage/v1/object/public/')) {
      const r = await fetch(u, { signal: AbortSignal.timeout(8000), redirect: 'error' }); if (!r.ok || Number(r.headers.get('content-length')) > 8e6) return null;
      return readImage(Buffer.from(await r.arrayBuffer()));
    }
  } catch (e) { console.warn('reading-pdf: picture left out:', String(u).slice(0, 120), e.message); }
  return null;
}
const MAX_FILE = 4.2 * 1024 * 1024;   // Vercel sends at most 4.5 MB from a function
async function pdfOf(paper, ctx) {
  const images = new Map(); for (const u of pictures(paper)) { const k = await loadPicture(u, ctx); if (k) images.set(u, k); }
  let out = buildPdf(paper, images);
  while (out.length > MAX_FILE && images.size) { const big = [...images].sort((a, b) => b[1].data.length - a[1].data.length)[0][0]; console.warn('reading-pdf: picture too big, left out:', paper.title); images.delete(big); out = buildPdf(paper, images); }
  return out;
}

/* ───────────────────────── the list and the download ───────────────────────── */
/* A picture that carries somebody else's mark is not put into a PDF: its labels are written out instead. */
const LABELS = { '/assets/img/pack-6/test-1-fish.svg': { 36: ['Streamlined shape narrowing towards the rear: to reduce', 'drag'], 37: ['Fin controlling', 'movement'], 38: ['Fins controlling', 'movement'], 39: ['Fins which are important for', 'of fish'], 40: ['Minimal cross-sectional body area: to decrease', 'drag'] } };
const PAGE = /^\/full-tests\/reading\/(test-[a-z0-9-]{1,30})$/;
/* the hand-made Full tests of the packs (full-tests/reading/test-N.html): the same cards as on the Full Tests page */
async function pageTests(ctx) {
  const rules = await ctx.accessRules(); const packs = await ctx.adminPacks(); const sk = ctx.catalog().skills.find((x) => x.skill === 'reading'); const out = [];
  ((sk && sk.packs) || []).forEach((pk) => {
    if (pk.practice || NOT_AS_PDF.test(pk.title)) return; const own = packs.find((x) => x.skill === 'reading' && x.slug === pk.slug); if (own && own.published === false) return;
    const name = (own && own.title) || pk.title;
    pk.tests.forEach((t) => { const m = PAGE.exec(ctx.hrefPath(t.href)); if (!m) return; const file = path.join(ctx.root, 'full-tests', 'reading', m[1] + '.html'); if (!fs.existsSync(file)) return;
      const src = String(t.source || t.title); out.push({ id: `${pk.slug}.${m[1]}`, title: /^pack \d+ \|/i.test(src) ? src.replace(/^[^|]+\|\s*/, name + ' · ') : `${name} · ${src}`, pack: name, href: t.href, tags: t.tags, file, rule: ctx.effectiveRule(rules[t.key], rules[pk.key], t.def) }); });
  });
  return out;
}
/* a test made of the passages of other tests (data.links) has no PDF of its own: the same passages are in the PDFs of those tests */
const hasPaper = (m) => m.type === 'reading' && m.published !== false && !(m.data || {}).links && !NOT_AS_PDF.test(m.pack || '') && ((m.data || {}).questions || []).length > 0;
async function list(ctx, user) {
  const level = ctx.userLevel(user), rules = await ctx.accessRules();
  const card = (id, title, r, x) => ({ id, title, type: 'pdf', category: 'reading', badge: x.full ? 'Full test' : x.label, corner: r.locked ? ({ standard: 'Standard', max: 'Max', ultra: 'Ultra' })[r.plan] || 'Premium' : 'Free', coverUrl: x.cover || '', description: 'Passage, questions, answers and explanations', tags: x.tags || [], file: '/api/pdf/reading/' + encodeURIComponent(id),
    group: x.full ? 'full' : 'part', plan: r.plan, premium: r.locked, locked: !ctx.allowsLevel(r, level), createdAt: x.at || '' });
  const mats = (await ctx.store.listMaterials('reading')).filter(hasPaper).map((m) => { const d = m.data || {}; const full = isFull(m); const pack = String(m.pack || '').trim();
    return card(m.id, full && pack && !m.title.toLowerCase().includes(pack.toLowerCase()) ? `${pack} · ${m.title}` : m.title, ctx.materialRule(m, rules), { full, label: d.passageLabel || 'Passage 1', cover: d.coverUrl, tags: ctx.cardTypes(d), at: m.createdAt }); });
  return mats.concat((await pageTests(ctx)).map((t) => card(t.id, t.title, t.rule, { full: true, tags: t.tags })));
}
async function route(req, res, p, ctx, url) {
  const m = /^\/api\/pdf\/reading\/([^/]{1,80})$/.exec(p); const Err = ctx.HttpError; if (!m) throw new Err(404, 'PDF not found.');
  if (req.method !== 'GET') throw new Err(405, 'Method not allowed.');
  let id; try { id = decodeURIComponent(m[1]); } catch (e) { throw new Err(404, 'PDF not found.'); }
  const u = await ctx.currentUser(req); let rule, title, href, make, full = true;
  const page = id.includes('.') ? (await pageTests(ctx)).find((t) => t.id === id) : null;
  if (page) { ({ rule, title, href } = page); make = async () => paperOfPage(await fs.promises.readFile(page.file, 'utf8'), title); }
  else {
    const t = id.includes('.') ? null : await ctx.store.getMaterial(id); if (!t || !hasPaper(t)) throw new Err(404, 'PDF not found.');
    const pack = String(t.pack || '').trim();
    rule = ctx.materialRule(t, await ctx.accessRules()); title = isFull(t) && pack && !t.title.toLowerCase().includes(pack.toLowerCase()) ? `${pack} · ${t.title}` : t.title; href = ctx.hrefFor(t); full = isFull(t); make = async () => ({ ...paperOf(t), title });
  }
  return sendPdf(req, res, ctx, url, { user: u, rule, title, href: full ? href : '', make: async () => { const paper = await make(); if (!paper) throw new Error('no data in the page'); return pdfOf(paper, ctx); } });
}
/* the checks and the answer, also for study-pdf.js. o: rule, title, make() -> Buffer, user (when it is known), href (a Full test: counted by the plan) */
async function sendPdf(req, res, ctx, url, o) {
  const Err = ctx.HttpError; if (req.method !== 'GET') throw new Err(405, 'Method not allowed.');
  const u = o.user === undefined ? await ctx.currentUser(req) : o.user; const { rule, title } = o;
  if (!ctx.allowsLevel(rule, ctx.userLevel(u))) throw new Err(u ? 403 : 401, u ? 'This PDF is for members of a higher plan.' : 'Please sign in to download this PDF.');
  ctx.rateLimit('pdf:' + (u ? u.id : ctx.clientIp(req)), 60, 60 * 60000);
  if (o.href && await ctx.quotaBlocks(u, rule, o.href)) throw new Err(403, 'You have used all the tests of your plan.');   // a test of the plan, the same one when it is opened on the site
  if (url && url.searchParams.get('check')) return ctx.send(res, 200, { ok: true }, { 'Cache-Control': 'no-store, private' });   // the page asks first, so a refusal is not an empty tab
  let out; try { out = await o.make(); }
  catch (e) { console.error('reading-pdf:', title, e); throw new Err(500, 'This PDF could not be made. Please try again later.'); }
  const name = strip(title).replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'IELTS';
  res.writeHead(200, { ...ctx.headers, 'Content-Type': 'application/pdf', 'Content-Length': out.length, 'Cache-Control': 'no-store, private', 'X-Robots-Tag': 'noindex',
    'Content-Disposition': `attachment; filename="${name.replace(/[^\x20-\x7e]/g, '-')}.pdf"; filename*=UTF-8''${encodeURIComponent(name + '.pdf').replace(/['()]/g, (c) => '%' + c.charCodeAt(0).toString(16))}` });
  res.end(out);
}

module.exports = { list, route, sendPdf, buildPdf, pdfOf, paperOf, paperOfPage, readImage, loadPicture, Sheet, NOT_AS_PDF };

/*
 * IELTSX — the reading window (assets/js/read-drawer.js + assets/css/read-drawer.css): slides in from the right over a
 * little more than half of the page (the whole screen on a phone). Used by News & Updates (news-page.js) and by the eye
 * button of the PDF cards (admin-pdfs.js).
 *   var d = IXReader.open({ badges: [{ text, cls }], meta, title, subtitle, cover, saved, onSave, onClose, foot, button: { text, href | run } })
 *   d.html(html)      the text (made and escaped by the server)      d.fail(message, button)      d.foot(text)
 *   d.pdf(source)     a PDF, drawn page by page with pdf.js: { url } or { data: ArrayBuffer } -> Promise
 *   d.close()         A− / A+ change the size of the text (or of the PDF pages); Esc, × or a click beside the window closes it
 */
(function () {
  'use strict';
  if (window.IXReader) return;
  var IC = {
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', mark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>', arrow: '<path d="m9 18 6-6-6-6"/>', lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
  };
  var svg = function (p) { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var SIZES = [0.875, 0.9375, 1, 1.125, 1.25, 1.4], ZOOMS = [0.6, 0.8, 1, 1.25, 1.5, 2];
  var current = null;

  var lib = null;
  function pdfLib() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return lib || (lib = new Promise(function (ok, bad) {
      var s = document.createElement('script'); s.src = '/assets/js/vendor/pdfjs/pdf.min.js';
      s.onload = function () { if (!window.pdfjsLib) return s.onerror(); window.pdfjsLib.GlobalWorkerOptions.workerSrc = '/assets/js/vendor/pdfjs/pdf.worker.min.js'; ok(window.pdfjsLib); };
      s.onerror = function () { lib = null; s.remove(); bad(new Error('The PDF viewer could not be loaded.')); };
      document.head.appendChild(s);
    }));
  }

  function open(o) {
    if (current) current.close(true);
    var prev = document.activeElement, pdf = null, seen = null, gone = false;
    var step = 2; try { var k = parseInt(localStorage.getItem('ix-read-size'), 10); if (k >= 0 && k < SIZES.length) step = k; } catch (e) { /* blocked */ }
    var zoom = 2;
    var el = document.createElement('div'); el.className = 'rd-wrap';
    el.innerHTML = '<div class="rd-back"></div><section class="rd" role="dialog" aria-modal="true" aria-label="' + esc(o.title) + '" tabindex="-1">'
      + '<header class="rd-top"><div class="rd-badges">' + (o.badges || []).map(function (b) { return '<span class="rd-badge ' + esc(b.cls || '') + '">' + esc(b.text) + '</span>'; }).join('') + '<span class="rd-meta">' + esc(o.meta) + '</span></div>'
      + '<div class="rd-tools"><button type="button" data-rd="less" aria-label="Smaller" title="Smaller">A−</button><button type="button" data-rd="more" aria-label="Larger" title="Larger">A+</button>'
      + (o.onSave ? '<button type="button" data-rd="save" aria-pressed="' + !!o.saved + '" aria-label="Save for later" title="Save for later">' + svg(IC.mark) + '</button>' : '')
      + '<i></i><button type="button" data-rd="close" aria-label="Close" title="Close">' + svg(IC.x) + '</button></div></header>'
      + '<div class="rd-body"><h2 class="rd-title">' + esc(o.title) + '</h2><p class="rd-sub"' + (o.subtitle ? '' : ' hidden') + '>' + esc(o.subtitle) + '</p>'
      + (o.cover ? '<img class="rd-cover" src="' + esc(o.cover) + '" alt="">' : '') + '<div class="rd-text"><div class="rd-skel"></div><div class="rd-skel"></div><div class="rd-skel s"></div></div></div>'
      + '<footer class="rd-foot"><span class="rd-foot-l"></span>' + (o.button ? '<a class="rd-btn" href="' + esc(o.button.href || '#') + '" data-rd="go">' + esc(o.button.text) + svg(IC.arrow) + '</a>' : '') + '</footer></section>';
    document.body.appendChild(el);
    var box = el.querySelector('.rd'), body = el.querySelector('.rd-body'), text = el.querySelector('.rd-text');
    var html = document.documentElement; html.classList.add('rd-open');
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('show'); }); });
    setTimeout(function () { el.classList.add('show'); }, 60);   // a page in the background gets no animation frames
    var size = function () { text.style.fontSize = SIZES[step] + 'rem'; };
    size(); box.focus({ preventScroll: true });

    var api = {
      html: function (h, sub) {
        text.innerHTML = h; var s = el.querySelector('.rd-sub'); if (sub !== undefined) { s.textContent = sub; s.hidden = !sub; }
        text.querySelectorAll('img').forEach(function (im) { im.addEventListener('error', function () { im.remove(); }); });
      },
      cover: function (u) { var c = el.querySelector('.rd-cover'); if (c && !u) c.remove(); },
      foot: function (t) { el.querySelector('.rd-foot-l').innerHTML = t ? svg(IC.clock) + esc(t) : ''; },
      fail: function (msg, btn) { text.innerHTML = '<div class="rd-msg">' + svg(IC.lock) + '<p>' + esc(msg) + '</p>' + (btn ? '<a class="rd-btn" href="' + esc(btn.href) + '">' + esc(btn.text) + '</a>' : '') + '</div>'; },
      pdf: function (src) {
        box.classList.add('rd-pdf'); text.style.fontSize = '';
        return pdfLib().then(function (L) { return L.getDocument(Object.assign({ isEvalSupported: false, useSystemFonts: true }, src)).promise; }).then(function (doc) {
          if (gone) { doc.destroy(); return; }
          pdf = doc; api.foot(doc.numPages + (doc.numPages === 1 ? ' page' : ' pages'));
          return doc.getPage(1).then(function (p1) { var v = p1.getViewport({ scale: 1 }); pdf.ratio = v.height / v.width; drawPages(); });
        });
      },
      close: function (now) {
        if (gone) return; gone = true; if (current === api) current = null;
        if (seen) seen.disconnect(); if (pdf) pdf.destroy();
        el.classList.remove('show'); html.classList.remove('rd-open'); document.removeEventListener('keydown', key, true);
        setTimeout(function () { el.remove(); }, now ? 0 : 240);
        if (!now && prev && prev.focus && document.contains(prev)) prev.focus({ preventScroll: true });
        if (o.onClose) o.onClose(!!now);
      }
    };

    /* the pages are drawn when they come near the window, and forgotten when they are far away (a phone has little memory) */
    function drawPages() {
      if (seen) seen.disconnect();
      var at = body.scrollHeight > body.clientHeight ? body.scrollTop / body.scrollHeight : 0;
      var fit = Math.max(200, body.clientWidth - parseFloat(getComputedStyle(body).paddingLeft) * 2), w = Math.round(fit * ZOOMS[zoom]);
      text.innerHTML = '<div class="rd-pages"></div>'; var pages = text.firstChild;
      for (var n = 1; n <= pdf.numPages; n++) { var d = document.createElement('div'); d.className = 'rd-page'; d.setAttribute('data-n', n); d.style.width = w + 'px'; d.style.height = Math.round(w * pdf.ratio) + 'px'; pages.appendChild(d); }
      body.scrollTop = at * body.scrollHeight;
      seen = new IntersectionObserver(function (list) {
        list.forEach(function (x) { if (x.isIntersecting) draw(x.target, w); else if (x.target.firstChild) { x.target.textContent = ''; x.target.removeAttribute('data-on'); } });
      }, { root: body, rootMargin: '900px 0px' });
      pages.querySelectorAll('.rd-page').forEach(function (d) { seen.observe(d); });
    }
    function draw(d, w) {
      if (d.getAttribute('data-on') || !pdf) return; d.setAttribute('data-on', '1');
      pdf.getPage(+d.getAttribute('data-n')).then(function (p) {
        if (gone || !d.getAttribute('data-on')) return;
        var v1 = p.getViewport({ scale: 1 }), dpr = Math.min(2, window.devicePixelRatio || 1), v = p.getViewport({ scale: w / v1.width * dpr });
        var c = document.createElement('canvas'); c.width = Math.round(v.width); c.height = Math.round(v.height); d.style.height = Math.round(v.height / dpr) + 'px';
        return p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () { if (d.getAttribute('data-on')) { d.textContent = ''; d.appendChild(c); } });
      }).catch(function () { d.removeAttribute('data-on'); });
    }

    function key(e) {
      if (e.key === 'Escape') { e.stopPropagation(); return api.close(); }
      if (e.key !== 'Tab') return;   // the focus stays in the window
      var f = [].filter.call(box.querySelectorAll('a[href],button'), function (x) { return x.offsetParent; }); if (!f.length) return;
      var a = document.activeElement;
      if (e.shiftKey && (a === f[0] || a === box)) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    document.addEventListener('keydown', key, true);
    el.querySelector('.rd-back').addEventListener('click', function () { api.close(); });
    var c = el.querySelector('.rd-cover'); if (c) c.addEventListener('error', function () { c.remove(); });
    el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-rd]'); if (!b) return; var a = b.getAttribute('data-rd');
      if (a === 'close') return api.close();
      if (a === 'go') { if (o.button.run) { e.preventDefault(); o.button.run(); } return; }
      if (a === 'save') { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); return o.onSave(on); }
      var by = a === 'more' ? 1 : -1;
      if (pdf) { var z = Math.min(ZOOMS.length - 1, Math.max(0, zoom + by)); if (z !== zoom) { zoom = z; drawPages(); } return; }
      step = Math.min(SIZES.length - 1, Math.max(0, step + by)); size(); try { localStorage.setItem('ix-read-size', step); } catch (x) { /* blocked */ }
    });
    current = api;
    return api;
  }
  window.IXReader = { open: open, close: function () { if (current) current.close(); } };
})();

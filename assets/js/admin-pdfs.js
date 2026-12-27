/* IELTSX — PDF Library: PDFs added in the admin panel (PDF materials) become cards at the START of the grid (newest first),
   then every Reading test, vocabulary collection, grammar lesson and article as a PDF (reading-pdf.js, study-pdf.js: made by the server).
   The file link is never in the list: Download asks the server, which checks Free / Premium / plan first. */
(function () {
    'use strict';
    var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var THEME = {
        reading: ['from-emerald-600 via-teal-600 to-green-700', 'IELTS Reading'],
        listening: ['from-sky-600 via-blue-600 to-indigo-700', 'IELTS Listening'],
        writing: ['from-orange-600 via-amber-600 to-yellow-700', 'IELTS Writing'],
        speaking: ['from-rose-600 via-pink-600 to-purple-700', 'IELTS Speaking'],
        magazine: ['from-purple-600 via-indigo-600 to-fuchsia-700', 'IELTSX Magazine'],
        vocab: ['from-cyan-600 via-sky-600 to-blue-700', 'IELTS Vocabulary'],
        grammar: ['from-violet-600 via-purple-600 to-indigo-700', 'IELTS Grammar'],
        article: ['from-amber-600 via-orange-600 to-rose-700', 'IELTS Article'],
        other: ['from-slate-600 via-gray-600 to-zinc-700', 'PDF']
    };
    var ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 mr-1"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>';
    var LOCK = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 mr-1"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';

    var EYE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';

    function cardHtml(m) {
        var t = THEME[m.category] || THEME.other;
        var media = m.coverUrl
            ? '<img loading="lazy" decoding="async" src="' + esc(m.coverUrl) + '" alt="' + esc(m.title) + '" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />'
            : '<div class="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ' + t[0] + '"><span class="text-white/90 font-semibold text-sm px-4 text-center">' + esc(t[1]) + '</span></div>';
        var chips = (m.tags || []).slice(0, 4).map(function (x) { return '<div class="inline-flex items-center rounded-md border px-2.5 py-0.5 font-semibold bg-secondary text-secondary-foreground text-xs">' + esc(x) + '</div>'; }).join('');
        var corner = m.corner || (m.pages ? m.pages + ' pages' : '');
        var btnCls = 'pdf-download-link bg-gradient-to-r ' + (m.locked ? 'from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700' : 'from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700') + ' text-white';
        return '<div class="h-full" data-ix-pdf="' + esc(m.id) + '"><div class="rounded-xl bg-card text-card-foreground shadow group overflow-hidden hover:shadow-lg transition-all duration-300 border border-border/50 hover:border-border h-full flex flex-col">' +
            '<div class="relative w-full aspect-[4/3] overflow-hidden bg-muted">' + media +
            '<div class="absolute top-3 left-3 z-10"><span class="inline-flex items-center justify-center rounded-md font-medium border px-2.5 py-0.5 text-xs bg-white/90 text-gray-800 border-gray-200">' + esc(m.badge || 'PDF') + '</span></div>' +
            (corner ? '<div class="absolute top-3 right-3 z-10"><div class="inline-flex items-center rounded-md border px-2.5 py-0.5 bg-black/60 backdrop-blur-sm text-white border-white/20 text-xs font-medium">' + esc(corner) + '</div></div>' : '') +
            '<button type="button" class="ix-pdf-eye" data-ix-view="' + esc(m.id) + '" title="View" aria-label="View: ' + esc(m.title) + '">' + EYE + '</button></div>' +
            '<div class="p-4 flex flex-col flex-1 gap-3"><div><h3 class="font-semibold text-base leading-6 text-foreground group-hover:text-primary transition-colors">' + esc(m.title) + '</h3>' +
            (m.description ? '<p class="text-xs text-muted-foreground mt-1">' + esc(m.description) + '</p>' : '') + '</div>' +
            (chips ? '<div class="flex flex-wrap gap-1">' + chips + '</div>' : '') +
            '<div class="flex gap-2 pt-1"><a href="#" data-ix-dl="' + esc(m.id) + '" data-file="' + esc(m.file || '') + '" data-locked="' + (m.locked ? '1' : '') + '" data-plan="' + esc(m.plan || 'standard') + '" class="' + btnCls + '">' + (m.locked ? LOCK + 'Get Access' : ICON + 'Download PDF') + '</a></div></div></div></div>';
    }

    function download(a) {
        var id = a.getAttribute('data-ix-dl'), file = a.getAttribute('data-file');
        if (a.getAttribute('data-locked')) { location.href = '/Price?premium=required&plan=' + encodeURIComponent(a.getAttribute('data-plan') || 'standard') + '&next=' + encodeURIComponent(location.pathname); return; }
        if (file) a.classList.add('opacity-50');
        fetch(file ? file + '?check=1' : '/api/materials/' + encodeURIComponent(id), { credentials: 'same-origin' }).then(function (r) {
            a.classList.remove('opacity-50');
            if (r.status === 401) { location.href = '/login?next=' + encodeURIComponent(location.pathname); return null; }
            if (r.status === 403) { location.href = '/Price?premium=required&plan=' + encodeURIComponent(a.getAttribute('data-plan') || 'standard') + '&next=' + encodeURIComponent(location.pathname); return null; }
            return r.ok ? r.json() : null;
        }).then(function (d) {
            if (d && d.ok && file) { location.href = file; return; }   // sent as a download: the page stays open
            var url = d && d.item && d.item.data && d.item.data.fileUrl;
            if (d === null) return;
            if (!url) { alert('This PDF is not available right now.'); return; }
            var l = document.createElement('a'); l.href = url; l.target = '_blank'; l.rel = 'noopener'; l.download = ''; document.body.appendChild(l); l.click(); l.remove();
        }).catch(function () { a.classList.remove('opacity-50'); alert('Could not start the download. Please try again.'); });
    }

    /* the eye: the PDF opens in the reading window (read-drawer.js), with the same checks as Download */
    var priceOf = function (m) { return '/Price?premium=required&plan=' + encodeURIComponent(m.plan || 'standard') + '&next=' + encodeURIComponent(location.pathname); };
    function look(m) {
        if (m.locked) { location.href = priceOf(m); return; }
        var gone = false, get = function (u) { return fetch(u, { credentials: 'same-origin' }).then(function (r) { if (r.ok) return r; return r.json().catch(function () { return {}; }).then(function (d) { var e = new Error(d.error || 'This PDF is not available right now.'); e.status = r.status; throw e; }); }); };
        var d = window.IXReader.open({ title: m.title, badges: [{ text: m.badge || 'PDF' }].concat(m.premium ? [{ text: m.corner || 'Premium', cls: 'plan' }] : [{ text: 'Free', cls: 'free' }]), meta: m.description || '',
            button: { text: 'Download', run: function () { var a = document.querySelector('[data-ix-dl="' + String(m.id).replace(/["\\]/g, '') + '"]'); if (a) download(a); } }, onClose: function () { gone = true; } });
        (m.file ? get(m.file).then(function (r) { return r.arrayBuffer(); }).then(function (b) { return { data: b }; })
            : get('/api/materials/' + encodeURIComponent(m.id)).then(function (r) { return r.json(); }).then(function (x) { var u = x.item && x.item.data && x.item.data.fileUrl; if (!u) throw new Error('This PDF is not available right now.'); return { url: u }; }))
            .then(function (src) { if (!gone) return d.pdf(src); })
            .catch(function (e) { if (gone) return; d.fail(e.status ? e.message : 'This PDF cannot be shown here. Please use Download.', e.status === 401 ? { text: 'Sign in', href: '/login?next=' + encodeURIComponent(location.pathname) } : e.status === 403 ? { text: 'See the plans', href: priceOf(m) } : null); });
    }

    /* The five sample cards written into the page had no real files behind them (Download made a one-page PDF with a
       short text), so only the PDFs added in the admin panel are shown. true = show the old sample cards again. */
    var SHOW_SAMPLES = window.IELTSX_SHOW_BUILTIN_PDFS === true;
    function run() {
        var grid = document.querySelector('main .grid.items-stretch'); if (!grid || !window.fetch) return;
        if (!SHOW_SAMPLES) Array.prototype.forEach.call(grid.children, function (el) { if (!el.hasAttribute('data-ix-pdf')) el.hidden = true; });
        var IX = window.IELTSX || {}, all = [], kind = 'all', page = 1, SIZE = 24;
        var box = document.querySelector('main input[placeholder^="Search PDF"]');
        var btns = Array.prototype.slice.call(document.querySelectorAll('main button'));
        var byText = function (t) { return btns.filter(function (b) { return b.textContent.trim() === t; })[0]; };
        var prev = byText('Previous'), next = byText('Next'), count = prev && prev.parentNode.querySelector('span'), chips = byText('PDF Only');
        var KINDS = [['all', 'All'], ['part', 'Reading passages'], ['full', 'Full Reading tests'], ['vocab', 'Vocabulary'], ['grammar', 'Grammar'], ['article', 'Articles'], ['free', 'Free'], ['other', 'Other PDFs']];
        var fits = function (m) { return kind === 'all' || (kind === 'free' ? !m.premium : kind === 'other' ? !m.group : m.group === kind); };
        // the search box, the filter buttons and the pages of the list
        var draw = function () {
            var q = box ? box.value.trim().toLowerCase() : '';
            var list = all.filter(function (m) { return fits(m) && (!q || [m.title, m.badge, m.corner].concat(m.tags || []).join(' ').toLowerCase().indexOf(q) >= 0); });
            var pages = Math.max(1, Math.ceil(list.length / SIZE)); page = Math.min(Math.max(1, page), pages);
            grid.querySelectorAll('[data-ix-pdf], [data-ix-empty]').forEach(function (el) { el.remove(); });
            if (list.length) grid.insertAdjacentHTML('afterbegin', list.slice((page - 1) * SIZE, page * SIZE).map(cardHtml).join(''));
            else if (!SHOW_SAMPLES) grid.insertAdjacentHTML('afterbegin', '<div data-ix-empty class="col-span-full text-center py-12 text-muted-foreground">' + (all.length ? 'Nothing found. Try another word or filter.' : 'New PDF materials are coming soon.') + '</div>');
            if (count) count.textContent = 'Page ' + page + ' of ' + pages; if (prev) prev.disabled = page <= 1; if (next) next.disabled = page >= pages;
            if (chips) chips.parentNode.querySelectorAll('[data-ix-kind]').forEach(function (b) { var on = b.getAttribute('data-ix-kind') === kind; b.setAttribute('aria-pressed', on); b.style.cssText = on ? 'background:hsl(var(--primary));color:hsl(var(--primary-foreground))' : ''; });
        };
        var go = function (n) { page = n; draw(); grid.scrollIntoView({ block: 'start' }); };
        if (prev) prev.addEventListener('click', function () { go(page - 1); }); if (next) next.addEventListener('click', function () { go(page + 1); });
        if (box) box.addEventListener('input', function () { page = 1; draw(); });
        if (chips) {
            var row = chips.parentNode, cls = chips.className; row.innerHTML = KINDS.map(function (k) { return '<button type="button" data-ix-kind="' + k[0] + '" class="' + cls + '">' + k[1] + '</button>'; }).join(''); chips = row.firstChild;
            row.addEventListener('click', function (e) { var b = e.target.closest('[data-ix-kind]'); if (b) { kind = b.getAttribute('data-ix-kind'); page = 1; draw(); } });
        }
        if (IX.skeletonCards) grid.insertAdjacentHTML('afterbegin', IX.skeletonCards(3));
        var show = function (items) {
            if (IX.clearSkeletons) IX.clearSkeletons(grid);
            all = items.filter(function (m) { return !m.file; }).concat(items.filter(function (m) { return m.file; })); draw();   // the PDFs the admins uploaded come first
        };
        var take = function (d) { return (d.items || []).slice().sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); }); };   // newest first
        if (IX.cachedJson) IX.cachedJson('/api/materials?type=pdf', function (d) { show(take(d)); });
        else fetch('/api/materials?type=pdf', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.json() : { items: [] }; }).then(function (d) { show(take(d)); }).catch(function () { show([]); });
        document.addEventListener('click', function (e) {
            var v = e.target.closest && e.target.closest('[data-ix-view]');
            if (v) { var m = all.filter(function (x) { return String(x.id) === v.getAttribute('data-ix-view'); })[0]; if (m && window.IXReader) look(m); return; }
            var a = e.target.closest && e.target.closest('[data-ix-dl]'); if (!a) return;
            e.preventDefault(); download(a);
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

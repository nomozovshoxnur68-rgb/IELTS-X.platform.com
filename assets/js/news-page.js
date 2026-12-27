/*
 * IELTSX — News & Updates (news.html). The cards come from /api/news (news-feed.js): the new Reading passages, the news
 * (posts of the admin panel and "what was added on this day") and the Speaking / Writing questions asked most often.
 * "Read Now" opens the text in the reading window (read-drawer.js); it is only for reading: there are no questions.
 *   /news#p-…  /news#n-…  /news#d-…  /news#t-…   opens one of them at once
 */
(function () {
  'use strict';
  var root = document.getElementById('news-root'); if (!root) return;
  var IC = {
    mega: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>', book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    crown: '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
    arrow: '<path d="m9 18 6-6-6-6"/>', cal: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>', pen: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>', mark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>'
  };
  var svg = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var PLAN = { free: 'Free', standard: 'Standard', max: 'MAX', ultra: 'ULTRA' };
  var STEP = 6, data = null, open = null, view = 'all', more = {};
  var SAVED = 'ix-news-saved';
  var saved = function () { try { var a = JSON.parse(localStorage.getItem(SAVED) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  var setSaved = function (id, on) { var a = saved().filter(function (x) { return x !== id; }); if (on) a.unshift(id); try { localStorage.setItem(SAVED, JSON.stringify(a.slice(0, 200))); } catch (e) { /* blocked */ } };
  var all = function () { return data.passages.concat(data.news, data.topics); };
  var find = function (id) { return all().filter(function (x) { return x.id === id; })[0]; };

  function getJson(url) {
    return fetch(url, { credentials: 'same-origin', cache: 'no-store', headers: { accept: 'application/json' } }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { if (r.ok) return d; var e = new Error(d.error || 'The website server is not reachable. Please try again in a moment.'); e.data = d; throw e; });
    });
  }
  var icon = function (c) { return c.kind === 'passage' ? IC.book : c.kind === 'day' ? IC.cal : c.kind === 'topics' ? (c.skill === 'writing' ? IC.pen : IC.mic) : IC.mega; };
  function cardHtml(c) {
    return '<article class="nw-card" data-open="' + esc(c.id) + '"><div class="nw-media nw-' + c.kind + (c.skill ? ' nw-s-' + esc(c.skill) : '') + '">' + svg(icon(c)) + (c.cover ? '<img src="' + esc(c.cover) + '" alt="" loading="lazy" decoding="async">' : '')
      + '<div class="nw-badges">' + (c.isNew ? '<span class="nw-b new">NEW</span>' : '') + (c.plan === 'free' ? '' : '<span class="nw-b plan">' + svg(IC.crown) + esc(PLAN[c.plan] || c.plan) + '</span>') + '</div></div>'
      + '<div class="nw-main"><h3>' + esc(c.title) + '</h3><div class="nw-label">' + esc(c.label) + '</div><p>' + esc(c.text || (c.locked ? 'Open to ' + (PLAN[c.plan] || c.plan) + ' members.' : '')) + '</p>'
      + '<div class="nw-foot">' + (c.chip ? '<span class="nw-chip">' + esc(c.chip) + '</span>' : '<span></span>') + '<button class="nw-read" type="button" aria-label="Read now: ' + esc(c.title) + '">Read Now' + svg(IC.arrow) + '</button></div></div></article>';
  }
  function section(key, title, list, empty) {
    if (!list.length && !empty) return '';
    var n = more[key] || STEP;
    return '<section class="nw-sec"><h2>' + esc(title) + '</h2>' + (list.length ? '<div class="nw-grid">' + list.slice(0, n).map(cardHtml).join('') + '</div>' : '<p class="nw-empty">' + esc(empty) + '</p>')
      + (list.length > n ? '<button class="nw-more" type="button" data-more="' + key + '">Show more (' + (list.length - n) + ')</button>' : '') + '</section>';
  }
  function draw() {
    var s = saved().map(find).filter(Boolean), n = data.newPassages;
    var tabs = [['all', 'All'], ['news', 'Daily news'], ['passages', 'Passages'], ['speaking', 'Speaking'], ['writing', 'Writing'], ['saved', 'Saved']];
    var by = function (k) { return data.topics.filter(function (c) { return c.skill === k; }); };
    var body = view === 'news' ? section('news', 'Daily news', data.news, 'No news yet. Please check back soon.')
      : view === 'passages' ? section('passages', 'New Passages', data.passages, 'New passages are coming soon.')
      : view === 'speaking' || view === 'writing' ? section(view, view === 'speaking' ? 'Most asked in Speaking' : 'Most asked in Writing', by(view), 'Nothing here yet.')
      : view === 'saved' ? section('saved', 'Saved', s, 'Press the bookmark in an open page to keep it here.')
      : (section('passages', 'New Passages', data.passages) + section('news', 'Daily news', data.news) + section('topics', 'Most asked in Speaking and Writing', data.topics)) || '<p class="nw-empty">Nothing here yet. Please check back soon.</p>';
    root.innerHTML = '<div class="nw"><div class="nw-head"><span class="nw-ic">' + svg(IC.mega) + '</span><div><h1>News &amp; Updates</h1><p>Latest IELTS Reading passages, exam topics and platform news</p></div></div>'
      + '<p class="nw-count">' + (n ? n + ' new passage' + (n === 1 ? '' : 's') + ' added this week' : 'Only for reading: no questions, no timer') + '</p>'
      + '<div class="nw-tabs" role="group" aria-label="Show">' + tabs.map(function (t) { return '<button type="button" data-view="' + t[0] + '" aria-pressed="' + (view === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' + body + '</div>';
    root.querySelectorAll('.nw-media img').forEach(function (im) { im.addEventListener('error', function () { im.remove(); }); });
  }

  /* the path in the top bar: Home › News & Updates › the open page */
  function crumbs(title) {
    var nav = document.querySelector('header .ix-crumbs'); if (!nav) return;
    nav.querySelectorAll('.nw-crumb').forEach(function (x) { x.remove(); });
    var now = nav.querySelector('.ix-crumb-now'); if (!now) return; if (title) now.removeAttribute('aria-current'); else now.setAttribute('aria-current', 'page');
    if (title) nav.insertAdjacentHTML('beforeend', '<span class="nw-crumb nw-crumb-i">' + svg(IC.arrow) + '</span><span class="nw-crumb ix-crumb-now" aria-current="page">' + esc(title) + '</span>');
  }
  var setHash = function (id) { history.replaceState(null, '', location.pathname + location.search + (id ? '#' + id : '')); };

  function show(c) {
    if (open && open.id === c.id) return;
    var list = c.kind === 'passage' ? data.passages : c.kind === 'topics' ? data.topics : data.news, at = list.indexOf(c), next = at >= 0 && list.length > 1 ? list[(at + 1) % list.length] : null;
    var d = window.IXReader.open({
      title: c.title, cover: c.cover, meta: c.label + (c.chip ? ' • ' + c.chip : ''), saved: saved().indexOf(c.id) >= 0,
      badges: (c.isNew ? [{ text: 'NEW', cls: 'new' }] : []).concat(c.plan === 'free' ? [] : [{ text: PLAN[c.plan] || c.plan, cls: 'plan' }]),
      button: next ? { text: 'Read next', run: function () { show(next); } } : null,
      onSave: function (on) { setSaved(c.id, on); },
      onClose: function (replaced) { if (replaced) return; open = null; setHash(''); crumbs(''); if (view === 'saved') draw(); }
    });
    open = { id: c.id }; setHash(c.id); crumbs(c.title);
    getJson('/api/news/' + encodeURIComponent(c.id)).then(function (r) {
      if (!open || open.id !== c.id) return;
      d.html(r.item.html, r.item.subtitle || ''); d.cover(r.item.cover); d.foot(r.item.minutes + ' min ' + (c.kind === 'passage' ? 'recommended' : 'read'));
    }).catch(function (e) {
      if (!open || open.id !== c.id) return; var x = e.data || {};
      d.fail(e.message, x.locked ? { text: x.signedIn ? 'Get ' + (PLAN[c.plan] || 'Premium') : 'Sign in', href: x.price } : null);
    });
  }
  function fromHash() { var id = location.hash.slice(1); var c = id && find(id); if (c) show(c); else if (!id && open) window.IXReader.close(); }

  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-view],[data-more],[data-open]'); if (!t) return;
    if (t.hasAttribute('data-view')) { view = t.getAttribute('data-view'); return draw(); }
    if (t.hasAttribute('data-more')) { var k = t.getAttribute('data-more'); more[k] = (more[k] || STEP) + 12; return draw(); }
    var c = find(t.getAttribute('data-open')); if (c) show(c);
  });
  window.addEventListener('hashchange', function () { if (data) fromHash(); });
  root.innerHTML = '<div class="nw"><div class="nw-grid"><div class="nw-skel"></div><div class="nw-skel"></div><div class="nw-skel"></div></div></div>';
  getJson('/api/news').then(function (d) { data = d; draw(); fromHash(); })
    .catch(function (e) { root.innerHTML = '<div class="nw"><p class="nw-empty">' + esc(e.message) + '</p></div>'; });
})();

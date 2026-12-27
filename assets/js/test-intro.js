/* IELTSX — the entry screen of a test (assets/css/test-intro.css): Instructions, Note, Exam Mode and Start Test, the same as
   on the Reading tests. IXIntro.show({ kind, title, about, back }) puts it over the page and resolves when Start is pressed.
   <script src="/assets/js/test-intro.js" data-kind="reading"> in the <head> of an older passage page shows it by itself; the
   clock of that page (setInterval) waits until Start is pressed. */
(function () {
    'use strict';
    var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var LAST = '<li>You can use vocabularies section to learn new words</li>';
    var TEXT = {
        reading: '<li>Practice first without dictionaries</li><li>After completing exam, review your mistakes</li><li>You can use answer location and explanations to understand why is this</li>' + LAST,
        speaking: '<li>Answer out loud, as you would to the examiner</li><li>Practice first without notes or dictionaries</li><li>After the test, the AI check shows your band and your mistakes</li>' + LAST
    };
    TEXT.listening = TEXT.reading;
    var NOTE = {
        reading: '<li>We strongly recommend completing the exam without ChatGPT or other third-party tools.</li><li>If you use a study tool, copy only the specific sentence or short excerpt you need.</li>' +
            '<li>Do not copy entire passages or question sets, or take repeated screenshots of test content.</li><li>Normal note-taking and copying a small excerpt for review are allowed.</li>',
        speaking: '<li>We strongly recommend completing the exam without ChatGPT or other third-party tools.</li><li>Allow the microphone when the browser asks. Without one, you can type your answers.</li>' +
            '<li>Find a quiet place, and listen to your answer before you send it.</li><li>Your recordings stay on this page until the check starts, and we do not keep them.</li>'
    };
    NOTE.listening = NOTE.reading;
    var SHOT = { reading: '/assets/reading-ui-modern.svg', listening: '/assets/listening-ui-modern.svg', speaking: '/assets/speaking-ui.png' };
    var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="m7.5 12.5 3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6.5 12.5 4 4 7-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function html(o) {
        var k = TEXT[o.kind] ? o.kind : 'reading';
        return '<div class="ei-top"><div class="ei-logo" role="img" aria-label="IELTSX"></div><div class="ei-title">' + esc(o.title) + '</div>' + (o.back ? '<a class="ei-back" href="' + esc(o.back) + '">&larr; Back</a>' : '') + '</div>' +
            '<div class="ei-body"><div class="ei-card"><div class="ei-scroll"><h4 class="ei-h">Instructions</h4><ul class="ei-list">' + TEXT[k] + '</ul><h4 class="ei-h">Note</h4><ul class="ei-list">' + NOTE[k] + '</ul>' +
            '<hr class="ei-rule"><h4 class="ei-h">Exam Mode</h4><div class="ei-modes"><div class="ei-mode is-on"><div class="ei-shot"><img alt="" src="' + SHOT[k] + '"><span class="ei-badge">' + CHECK + '100% REAL EXAM INTERFACE</span></div>' +
            '<div class="ei-mode-name"><span class="ei-radio">' + TICK + '</span>Real Exam Mode</div></div></div>' + (o.about ? '<p class="ei-about">' + esc(o.about) + '</p>' : '') + '</div>' +
            '<div class="ei-foot"><button class="ei-start" type="button">Start Test</button></div></div></div>';
    }
    function show(o) {
        return new Promise(function (done) {
            var box = document.createElement('div'); box.className = 'ix-intro'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Before you start');
            box.innerHTML = html(o); document.body.appendChild(box);
            var was = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
            var btn = box.querySelector('.ei-start');
            btn.addEventListener('click', function () { document.documentElement.style.overflow = was; box.remove(); done(); });
            try { btn.focus({ preventScroll: true }); } catch (e) { /* fine */ }
        });
    }
    window.IXIntro = { show: show };

    var me = document.currentScript, kind = me && me.getAttribute('data-kind');
    if (!kind) return;
    var waiting = true, real = window.setInterval;
    window.setInterval = function (fn, ms) {
        if (!waiting || typeof fn !== 'function') return real.apply(window, arguments);
        var rest = [].slice.call(arguments, 2);
        return real.call(window, function () { if (!waiting) fn.apply(window, rest); }, ms);
    };
    document.addEventListener('DOMContentLoaded', function () {
        var name = (window.PART_PRACTICE && window.PART_PRACTICE.name) || document.title;
        show({ kind: kind, title: name, back: { reading: '/practice/passages', listening: '/practice/sections' }[kind] || '/practice/' + kind }).then(function () { waiting = false; window.setInterval = real; window.dispatchEvent(new CustomEvent('ieltsx:test-started')); });
    });
})();

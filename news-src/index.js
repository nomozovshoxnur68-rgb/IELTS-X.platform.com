'use strict';
/*
 * Reading passages of the News & Updates page: a text, its picture and its vocabulary, no questions. The server adds each of them
 * ONCE to the list "News & Updates" of the admin panel (panels.js, admin.html#news); from then on the copy there is the page.
 *   key    stable name, never change it      part   1 | 2 | 3 (the passage it stands for)      title, sub (the line under the title)
 *   text   the text as it is written in a post of the admin panel (news-feed.js, markup)
 *   vocab  one word per line:   word (part of speech) = the form in the text | meaning | Uzbek | example
 *          "= …" only when the text has another form; without an example the sentence of the text is taken
 * The pictures are assets/img/news/<key>.webp (noPicture: the page had none), cut out of the original pages without any change.
 */
const OWN = require('./own'), SHARED = require('./shared');
const LIST = [...OWN, ...SHARED.map((t) => ({ ...t, source: '@FOZILBEK_IELTS' }))];

/* the sentence with the word, the word in bold; a long sentence is cut on both sides */
function exampleOf(text, form) {
  const flat = text.replace(/^## (.*)$/gm, '$1. ').replace(/^\*\*[A-H]\*\* /gm, '').replace(/\*+/g, '').replace(/\s+/g, ' ');
  const low = flat.toLowerCase(), f = form.toLowerCase(); let at = low.indexOf(f);
  while (at > 0 && /[a-z]/.test(low[at - 1])) at = low.indexOf(f, at + 1);   // the beginning of a word
  if (at < 0) return '';
  let a = Math.max(flat.lastIndexOf('. ', at), flat.lastIndexOf('? ', at), flat.lastIndexOf('” ', at) > flat.lastIndexOf('. ', at) + 200 ? 0 : -1) + 1;
  let b = flat.slice(at + form.length).search(/[.?!](?:\s|$)/); b = b < 0 ? flat.length : at + form.length + b + 1;
  let pre = '', post = '';
  if (at - a > 80) { a = flat.indexOf(' ', at - 75) + 1; pre = '… '; }
  if (b - at - form.length > 90) { b = flat.lastIndexOf(' ', at + form.length + 85); post = ' …'; }
  return pre + flat.slice(a, at).trimStart() + '**' + flat.slice(at, at + form.length) + '**' + flat.slice(at + form.length, b).trimEnd() + post;
}
function vocabLines(t) {
  return t.vocab.trim().split('\n').map((l) => {
    const [head, def, uz, ex] = l.split(' | ').map((x) => x.trim()); const [word, form] = head.split(/\)\s*=\s*/);
    const name = form ? word + ')' : word; const plain = (form || name.replace(/\s*\([^()]*\)$/, '')).trim();
    return [name, def, uz, ex || exampleOf(t.text + '\n' + (t.sub || ''), plain)].join(' | ');
  }).join('\n');
}
/* one passage -> the post as the admin form sends it */
const toPost = (t) => ({ title: t.title, summary: t.sub || '', category: 'Reading', passage: 'Passage ' + t.part, plan: 'free', published: true, content: t.text.trim(), vocab: vocabLines(t), source: t.source || '',
  cover: t.noPicture ? '' : `/assets/img/news/${t.key}.webp` });

module.exports = { LIST, toPost };

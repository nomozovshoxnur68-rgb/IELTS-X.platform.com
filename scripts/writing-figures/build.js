'use strict';
/*
 * Draws the Writing Task 1 pictures of figures.js into assets/img/writing/r-<key>.webp with the installed Chrome (no packages).
 *   node scripts/writing-figures/build.js            every picture
 *   node scripts/writing-figures/build.js key key …  only these
 * CHROME=<path> when Chrome is somewhere else.
 */
const fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const FIG = require('./figures'), { PAGE } = require('./draw');
const OUT = path.join(__dirname, '..', '..', 'assets', 'img', 'writing');
const CHROME = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((f) => fs.existsSync(f));
const only = process.argv.slice(2), keys = Object.keys(FIG).filter((k) => !only.length || only.includes(k));
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wfig-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--no-first-run', '--disable-gpu', '--disable-extensions', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const base = await new Promise((ok, no) => { let s = ''; chrome.stderr.on('data', (d) => { s += d; const m = s.match(/ws:\/\/([^/]+)\//); if (m) ok('http://' + m[1]); }); setTimeout(() => no(new Error('Chrome did not start')), 30000).unref(); });
  const page = (await (await fetch(base + '/json')).json()).find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((ok) => { ws.onopen = ok; });
  let id = 0; const wait = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (wait.has(m.id)) { const [ok, no] = wait.get(m.id); wait.delete(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result); } };
  const cdp = (method, params = {}) => new Promise((ok, no) => { wait.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params })); });
  const run = async (expression) => { const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.text); return r.result.value; };
  try {
    await cdp('Emulation.setDeviceMetricsOverride', { width: 960, height: 1400, deviceScaleFactor: 1.5, mobile: false });
    await run(`document.open();document.write(${JSON.stringify(PAGE)});document.close()`);
    for (const k of keys) {
      const [w, h] = await run(`document.getElementById('fig').innerHTML=${JSON.stringify(FIG[k])};document.fonts.ready.then(()=>{const r=document.getElementById('fig').getBoundingClientRect();return [Math.ceil(r.width),Math.ceil(r.height)]})`);
      const { data } = await cdp('Page.captureScreenshot', { format: 'webp', quality: 100, clip: { x: 0, y: 0, width: w, height: h, scale: 1 }, captureBeyondViewport: true });
      fs.writeFileSync(path.join(OUT, 'r-' + k + '.webp'), Buffer.from(data, 'base64'));
    }
    console.log(keys.length + ' pictures drawn');
  } finally { await Promise.race([cdp('Browser.close').catch(() => {}), new Promise((r) => setTimeout(r, 3000))]); ws.close(); setTimeout(() => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) { /* Chrome still holds it */ } process.exit(process.exitCode || 0); }, 1500); }
})().catch((e) => { console.error(e); process.exitCode = 1; });

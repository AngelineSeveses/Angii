// Full-length laptop and phone captures of a live site through Chrome's
// DevTools protocol, so 100vh stays one screen tall while the capture runs long.
// Writes <key>-laptop.webp (1200x6000) and <key>-phone.webp (600x8308), the
// sizes the project cards and case studies expect. Needs Google Chrome (macOS path below).
// Usage: node scripts/capture-screens.mjs <url> public/images/projects <key>
//   e.g. node scripts/capture-screens.mjs https://example.com/ public/images/projects onedayjunk
// Add --still to save only <key>-desktop.webp (1440x900), the first screen that
// the All projects page shows.
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const [url, outDir, key, mode] = process.argv.slice(2)
const still = mode === '--still'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const PORT = 9337
const profile = mkdtempSync(join(tmpdir(), 'capture-'))

const chrome = spawn(CHROME, [
  '--headless=new',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  'about:blank',
])
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function target() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
      const page = list.find((t) => t.type === 'page')
      if (page) return page.webSocketDebuggerUrl
    } catch {}
    await sleep(200)
  }
  throw new Error('Chrome did not start')
}

const ws = new WebSocket(await target())
await new Promise((r) => ws.addEventListener('open', r, { once: true }))
let id = 0
const pending = new Map()
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data)
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id)
    pending.delete(msg.id)
    if (msg.error) reject(new Error(JSON.stringify(msg.error)))
    else resolve(msg.result)
  }
})
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const n = ++id
    pending.set(n, { resolve, reject })
    ws.send(JSON.stringify({ id: n, method, params }))
  })
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value

// Show entrance-animated blocks and hide floating widgets, as in the other captures.
const CSS = `
  .elementor-invisible { visibility: visible !important; opacity: 1 !important; }
  .animated { animation: none !important; }
  #callnowbutton, .call-now-button, [class*="cookie"], [id*="cookie"], [class*="chat-widget"] { display: none !important; }
`

async function capture({ width, height, scale, mobile, cssHeight, file }) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile })
  await send('Emulation.setUserAgentOverride', {
    userAgent: mobile
      ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
      : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36',
  })
  await send('Page.navigate', { url })
  await sleep(4000)
  await evaluate(`(() => { const s = document.createElement('style'); s.textContent = ${JSON.stringify(CSS)}; document.head.appendChild(s) })()`)
  // Cross-origin video players don't paint below the first screen in a long
  // capture. Show each YouTube embed as its own thumbnail with a play button,
  // which is what a visitor sees before pressing play.
  await evaluate(`(() => {
    document.querySelectorAll('iframe[src*="youtube.com/embed/"]').forEach((f) => {
      const id = f.src.split('/embed/')[1].split('?')[0];
      const d = document.createElement('div');
      d.style.cssText = 'position:absolute;inset:0;background:#000 url(https://i.ytimg.com/vi/' + id + '/hqdefault.jpg) center/cover no-repeat;display:grid;place-items:center';
      d.innerHTML = '<div style="width:68px;height:48px;border-radius:12px;background:#f00;display:grid;place-items:center"><div style="width:0;height:0;border-left:18px solid #fff;border-top:11px solid transparent;border-bottom:11px solid transparent;margin-left:4px"></div></div>';
      const box = f.parentElement; if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      f.replaceWith(d);
    });
  })()`)
  // Scroll through once so lazy images load, then back to the top.
  await evaluate(`(async () => { for (let y = 0; y < ${cssHeight + 1200}; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)) } window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 1500)) })()`)
  const full = await evaluate('document.documentElement.scrollHeight')
  const clipHeight = Math.min(cssHeight, full)
  const shot = await send('Page.captureScreenshot', {
    format: 'webp',
    quality: 82,
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height: clipHeight, scale: 1 },
  })
  writeFileSync(join(outDir, file), Buffer.from(shot.data, 'base64'))
  return { file, cssHeight: clipHeight, pageHeight: full, out: [Math.round(width * scale), Math.round(clipHeight * scale)] }
}

try {
  await send('Page.enable')
  const results = []
  if (still) {
    results.push(await capture({ width: 1440, height: 900, scale: 1, mobile: false, cssHeight: 900, file: `${key}-desktop.webp` }))
  } else {
    // Laptop: 1440px wide, saved 1200px wide and 6000px tall (7200 CSS px).
    results.push(await capture({ width: 1440, height: 900, scale: 1200 / 1440, mobile: false, cssHeight: 7200, file: `${key}-laptop.webp` }))
    // Phone: 390px wide, saved 600px wide and 8308px tall (5400 CSS px).
    results.push(await capture({ width: 390, height: 844, scale: 600 / 390, mobile: true, cssHeight: 5400, file: `${key}-phone.webp` }))
  }
  console.log(JSON.stringify(results, null, 2))
} finally {
  ws.close()
  // Let Chrome quit before removing its temporary profile.
  const exited = new Promise((r) => chrome.once('exit', r))
  chrome.kill()
  await exited
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}

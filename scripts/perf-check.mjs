#!/usr/bin/env node
// Measures scroll and animation smoothness of the built site in headless Chrome.
//
//   npm run build && npm run perf            (serves dist/ itself)
//   node scripts/perf-check.mjs --url http://localhost:5173 --cpu 4 --mobile
//
// Options:
//   --url <url>      page to test (default: serve dist/ on a free port)
//   --cpu <n>        CPU slowdown factor, 4 ≈ mid-range phone (default 1)
//   --mobile         390×844 viewport instead of 1440×900
//   --runs <n>       scroll passes to average (default 1)
//   --no-nav         skip the test that clicks each navbar link
//   --json           print the raw report as JSON
//   --chrome <path>  Chrome binary (default: $CHROME_PATH or /usr/bin/google-chrome)

import { createServer } from "node:http"
import { readFile, stat } from "node:fs/promises"
import { extname, join, resolve } from "node:path"
import puppeteer from "puppeteer-core"

const args = process.argv.slice(2)
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? fallback : args[i + 1]
}
const flag = (name) => args.includes(`--${name}`)

const cpu = Number(opt("cpu", 1))
const runs = Number(opt("runs", 1))
const mobile = flag("mobile")
const chromePath = opt("chrome", process.env.CHROME_PATH || "/usr/bin/google-chrome")

/* ---------- Static server for dist/ ---------- */

const MIME = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2",
  ".json": "application/json", ".pdf": "application/pdf", ".xml": "application/xml",
}

async function serveDist() {
  const root = resolve("dist")
  await stat(join(root, "index.html")).catch(() => {
    throw new Error("dist/index.html not found: run `npm run build` first, or pass --url")
  })
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname)
    let file = join(root, path)
    if (!file.startsWith(root)) return res.writeHead(403).end()
    try {
      if ((await stat(file)).isDirectory()) file = join(file, "index.html")
    } catch {
      file = join(root, "index.html") // SPA fallback
    }
    try {
      const body = await readFile(file)
      res.writeHead(200, { "Content-Type": MIME[extname(file)] || "application/octet-stream" }).end(body)
    } catch {
      res.writeHead(404).end()
    }
  })
  await new Promise((r) => server.listen(0, "127.0.0.1", r))
  return { url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close() }
}

/* ---------- Measurement ---------- */

const served = opt("url") ? null : await serveDist()
const url = opt("url", served?.url)

const browser = await puppeteer.launch({ executablePath: chromePath, headless: "new" })
const page = await browser.newPage()
await page.setViewport(mobile ? { width: 390, height: 844, isMobile: true, hasTouch: true } : { width: 1440, height: 900 })
const cdp = await page.createCDPSession()
await cdp.send("Performance.enable")
if (cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu })

// Record every frame, long task and layout shift from page start.
await page.evaluateOnNewDocument(() => {
  window.__perf = { frames: [], longTasks: [], shifts: [] }
  const tick = (t) => {
    window.__perf.frames.push({ t, y: window.scrollY })
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) window.__perf.longTasks.push({ start: e.startTime, duration: e.duration, y: window.scrollY })
  }).observe({ type: "longtask", buffered: true })
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) if (!e.hadRecentInput) window.__perf.shifts.push({ value: e.value, y: window.scrollY })
  }).observe({ type: "layout-shift", buffered: true })
})

const loadStart = Date.now()
await page.goto(url, { waitUntil: "networkidle0" })
const loadMs = Date.now() - loadStart

// Section boundaries: the outermost elements with an id inside #root (About, Skills, …).
const sections = await page.evaluate(() =>
  [...document.querySelectorAll("#root [id]")]
    .filter((el) => el.offsetHeight > 200 && !el.parentElement.closest("#root [id]"))
    .map((el) => ({ id: el.id, top: el.getBoundingClientRect().top + scrollY, bottom: el.getBoundingClientRect().bottom + scrollY })),
)

// Scroll like a person with a trackpad: ~1200 px/s, in small steps on every frame.
for (let run = 0; run < runs; run++) {
  await page.evaluate(() => window.scrollTo(0, 0))
  await new Promise((r) => setTimeout(r, 500))
  await page.evaluate(
    () =>
      new Promise((done) => {
        const max = document.documentElement.scrollHeight - innerHeight
        const step = (prev) => (now) => {
          const y = Math.min(max, scrollY + ((now - prev) / 1000) * 1200)
          window.scrollTo(0, y)
          if (y >= max) setTimeout(done, 800)
          else requestAnimationFrame(step(now))
        }
        requestAnimationFrame(step(performance.now()))
      }),
  )
}

const scrollFrames = await page.evaluate(() => window.__perf.frames.length)

// Click each in-page navbar link and time the scroll it triggers.
const nav = []
if (!flag("no-nav")) {
  const links = await page.$$eval("nav a, header a, [class*=fixed] a", (as) =>
    [...new Set(as.map((a) => a.textContent.trim()).filter(Boolean))],
  )
  await page.evaluate(() => window.scrollTo(0, 0))
  for (const text of links) {
    const handle = await page.evaluateHandle(
      (text) => [...document.querySelectorAll("nav a, header a, [class*=fixed] a")].find((a) => a.textContent.trim() === text && a.offsetParent),
      text,
    )
    const el = handle.asElement()
    if (!el) continue
    const href = await el.evaluate((a) => a.getAttribute("href"))
    if (href && !href.startsWith("#") && !href.startsWith("/#") && href !== null && !href.startsWith("javascript")) {
      if (/^https?:|\.pdf$/.test(href)) continue
    }
    const before = await page.evaluate(() => window.__perf.frames.length)
    const startY = await page.evaluate(() => scrollY)
    await el.click().catch(() => {})
    // Wait until the page stops moving.
    await page.evaluate(
      () =>
        new Promise((done) => {
          // Wait for movement to begin (scroll libraries may start late), then for it to stop.
          const t0 = performance.now()
          let last = scrollY, still = 0, started = false
          const check = () => {
            if (scrollY !== last) started = true
            still = scrollY === last ? still + 1 : 0
            last = scrollY
            if ((started || performance.now() - t0 > 1500) && still > 20) done()
            else requestAnimationFrame(check)
          }
          requestAnimationFrame(check)
          setTimeout(done, 6000)
        }),
    )
    const frames = await page.evaluate((b) => window.__perf.frames.slice(b), before)
    const moved = frames.filter((f, i) => i > 0 && f.y !== frames[i - 1].y)
    const endY = await page.evaluate(() => scrollY)
    if (Math.abs(endY - startY) < 50) continue
    // Count how often the scroll changed direction: a sign two smooth-scrolls are fighting.
    let reversals = 0
    for (let i = 2; i < frames.length; i++) {
      const a = frames[i - 1].y - frames[i - 2].y, b = frames[i].y - frames[i - 1].y
      if (a && b && Math.sign(a) !== Math.sign(b)) reversals++
    }
    const ms = frames.slice(1).map((f, i) => f.t - frames[i].t)
    nav.push({
      link: text,
      durationMs: Math.round(moved.length ? moved.at(-1).t - frames[0].t : 0),
      slowFrames: ms.filter((m) => m > 25).length,
      frames: ms.length,
      reversals,
    })
  }
}

const raw = await page.evaluate((n) => ({ ...window.__perf, frames: window.__perf.frames.slice(0, n) }), scrollFrames)
const metrics = Object.fromEntries((await cdp.send("Performance.getMetrics").catch(() => ({ metrics: [] }))).metrics.map((m) => [m.name, m.value]))
await browser.close()
served?.close()

/* ---------- Report ---------- */

const budget = 1000 / 60
const deltas = raw.frames.slice(1).map((f, i) => ({ ms: f.t - raw.frames[i].t, y: f.y }))
const pct = (arr, p) => {
  if (!arr.length) return 0
  const s = [...arr].sort((a, b) => a - b)
  return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))]
}
const summarize = (list) => {
  const ms = list.map((d) => d.ms)
  const avg = ms.reduce((a, b) => a + b, 0) / (ms.length || 1)
  return {
    frames: ms.length,
    fps: Math.round(1000 / avg),
    p95: Math.round(pct(ms, 95) * 10) / 10,
    worst: Math.round(Math.max(0, ...ms)),
    slow: ms.filter((m) => m > budget * 1.5).length, // > 25 ms: visibly dropped
  }
}

const sectionFor = (y) => {
  const mid = y + (mobile ? 422 : 450)
  return sections.find((s) => mid >= s.top && mid < s.bottom)?.id ?? "(between sections)"
}

const bySection = {}
for (const d of deltas) (bySection[sectionFor(d.y)] ??= []).push(d)
const longBySection = {}
for (const t of raw.longTasks) (longBySection[sectionFor(t.y)] ??= []).push(t.duration)

const report = {
  url,
  viewport: mobile ? "mobile 390×844" : "desktop 1440×900",
  cpuSlowdown: cpu,
  loadMs,
  overall: summarize(deltas),
  sections: Object.entries(bySection).map(([id, list]) => ({
    id,
    ...summarize(list),
    longTasks: longBySection[id]?.length ?? 0,
    longestTask: Math.round(Math.max(0, ...(longBySection[id] ?? [0]))),
  })),
  layoutShift: Math.round(raw.shifts.reduce((a, s) => a + s.value, 0) * 1000) / 1000,
  jsHeapMB: Math.round((metrics.JSHeapUsedSize ?? 0) / 1e6),
  layouts: metrics.LayoutCount,
  styleRecalcs: metrics.RecalcStyleCount,
  nav,
}

if (flag("json")) {
  console.log(JSON.stringify(report, null, 2))
} else {
  const o = report.overall
  const verdict = (s) => (s.slow / Math.max(1, s.frames) > 0.1 || s.p95 > 34 ? "LAGGY" : s.slow / Math.max(1, s.frames) > 0.03 ? "some jank" : "smooth")
  console.log(`\n${report.viewport}, CPU ×${cpu}, ${url}`)
  console.log(`Load ${loadMs} ms · layout shift ${report.layoutShift} · JS heap ${report.jsHeapMB} MB · ${report.layouts} layouts · ${report.styleRecalcs} style recalcs`)
  console.log(`Overall: ${o.fps} fps avg, p95 frame ${o.p95} ms, worst ${o.worst} ms, ${o.slow}/${o.frames} slow frames → ${verdict(o)}\n`)
  console.log("Section".padEnd(22) + "fps".padStart(5) + "p95 ms".padStart(9) + "worst".padStart(8) + "slow".padStart(7) + "long tasks".padStart(12) + "  verdict")
  for (const s of report.sections)
    console.log(
      s.id.padEnd(22) + String(s.fps).padStart(5) + String(s.p95).padStart(9) + String(s.worst).padStart(8) +
        `${s.slow}/${s.frames}`.padStart(7) + `${s.longTasks} (max ${s.longestTask})`.padStart(12) + "  " + verdict(s),
    )
  if (report.nav.length) {
    console.log("\nNavbar link".padEnd(23) + "scroll ms".padStart(10) + "slow".padStart(8) + "reversals".padStart(11))
    for (const n of report.nav)
      console.log(n.link.padEnd(22) + String(n.durationMs).padStart(10) + `${n.slowFrames}/${n.frames}`.padStart(8) + String(n.reversals).padStart(11) + (n.reversals > 1 ? "  ← scroll fights itself" : ""))
  }
  console.log("\nslow = frames over 25 ms. p95 over 34 ms or >10% slow frames reads as laggy.")
  console.log("reversals = times a link-triggered scroll changed direction; more than 1 means two scroll animations are fighting.\n")
}

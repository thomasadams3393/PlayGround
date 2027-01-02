#!/usr/bin/env bash
set -euo pipefail

: "${CAPTURE_URL:?CAPTURE_URL is required}"
: "${CAPTURE_DIR:?CAPTURE_DIR is required}"
export CAPTURE_URL CAPTURE_DIR

/usr/bin/time -p mkdir -p "$CAPTURE_DIR"

/usr/bin/time -p node --input-type=module - <<'NODE'
import { createRequire } from 'node:module'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const url = process.env.CAPTURE_URL
const outputDir = process.env.CAPTURE_DIR
const runtimeDir = process.env.RUNTIME_DIR || ''
const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const { chromium } = require('playwright')

let paceFrames = null
if (runtimeDir) {
  const pacePath = join(runtimeDir, 'scripts', 'capture-pace.mjs')
  if (existsSync(pacePath)) paceFrames = (await import(pathToFileURL(pacePath).href)).paceFrames
}

const configFile = join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json')
const config = existsSync(configFile) ? JSON.parse(readFileSync(configFile, 'utf8')) : { browser: {} }
if (process.platform === 'linux' && existsSync(join(runtime, 'display'))) {
  process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
}

const PATIENCE = Number(process.env.CAPTURE_TIMEOUT_MS || 120000)
const lightArgs = [
  '--use-angle=swiftshader',
  '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist',
  '--disable-gpu-compositing',
  '--disable-gpu-rasterization',
  '--enable-unsafe-webgpu',
]
const baseLaunch = config.browser?.launchOptions || {}
const launchOptions = process.platform === 'linux'
  ? { ...baseLaunch, headless: false, args: lightArgs }
  : { ...baseLaunch, headless: false }

class CaptureError extends Error {
  constructor(message, code = 1) { super(message); this.code = code }
}
const now = () => Date.now()
async function timed(label, fn) {
  const t = now()
  try { return await fn() } finally { console.log(`[timing] ${label}: ${now() - t}ms`) }
}
const isBrowserTransient = (err) => {
  const msg = String(err?.message || err || '')
  return /Target (page|closed)|browser has been closed|socket hang up|ECONNRESET|ECONNREFUSED|ERR_CONNECTION|net::ERR_|Browser closed|crash/i.test(msg)
}
const isNavigationTransient = (err) => {
  const name = String(err?.name || '')
  return isBrowserTransient(err) || name === 'TimeoutError' || /Navigation timeout|Timeout \d+ms exceeded/i.test(String(err?.message || err || ''))
}
const asTransient = (err) => new CaptureError(err?.message || String(err), 75)

let browser
let exitCode = 0
try {
  browser = await timed('browser launch', () =>
    chromium.launch({ ...launchOptions, timeout: 30000 }).catch(err => { throw asTransient(err) })
  )

  const viewports = [
    { name: 'desktop', width: 1440, height: 900, touch: false },
    { name: 'mobile', width: 390, height: 844, touch: true },
  ]

  for (const vp of viewports) {
    const page = await timed(`${vp.name} new page`, () =>
      browser.newPage({
        viewport: { width: vp.width, height: vp.height },
        hasTouch: vp.touch,
        isMobile: vp.touch,
        deviceScaleFactor: 1,
      }).catch(err => { throw asTransient(err) })
    )
    page.setDefaultTimeout(PATIENCE)
    page.setDefaultNavigationTimeout(PATIENCE)
    const pageErrors = []
    page.on('pageerror', err => pageErrors.push(err?.message || String(err)))
    if (paceFrames) await page.addInitScript(paceFrames)

    let response
    try {
      response = await timed(`${vp.name} navigate`, () => page.goto(url, { waitUntil: 'load', timeout: PATIENCE }))
    } catch (err) {
      if (isNavigationTransient(err)) throw asTransient(err)
      throw new CaptureError(`Navigation failed: ${err?.message || err}`, 1)
    }
    if (!response) throw new CaptureError(`No response received from ${url}`, 75)
    if (!response.ok()) {
      const status = response.status()
      const temporary = status === 408 || status === 425 || status === 429 || status >= 500
      throw new CaptureError(`HTTP ${status} loading ${url}`, temporary ? 75 : 1)
    }

    try {
      await timed(`${vp.name} wait for content`, async () => {
        await page.waitForFunction(() => document.fonts && document.fonts.status === 'loaded', null, { timeout: PATIENCE })
        await page.waitForFunction(() => {
          if (!document.querySelector('#app')) return false
          const content = document.querySelector('.title-screen, .screen, #overlay > *, #hud:not(.hidden), #drive-hud:not(.hidden)')
          const canvas = document.querySelector('canvas')
          return !!content && !!canvas && canvas.width > 0 && canvas.height > 0 && document.body.innerText.trim().length > 0
        }, null, { timeout: PATIENCE })
        // Let the first software-rendered WebGL frames finish before freezing the canvas.
        await page.evaluate(() => new Promise(resolve => {
          let frames = 0
          const timer = setTimeout(resolve, 45000)
          const tick = () => {
            frames += 1
            if (frames >= 2) { clearTimeout(timer); resolve() } else requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }))
        await page.waitForTimeout(800)
      })
    } catch (err) {
      if (isBrowserTransient(err)) throw asTransient(err)
      throw new CaptureError(`Content did not render on ${vp.name}: ${err?.message || err}`, 1)
    }
    if (pageErrors.length) throw new CaptureError(`Page errors on ${vp.name}: ${pageErrors.join('; ')}`, 1)

    const file = join(outputDir, `final-${vp.name}.png`)
    try {
      await timed(`${vp.name} screenshot`, async () => {
        await page.evaluate(() => window.__omgithubHoldFrames?.(true))
        await page.waitForTimeout(150)
        await page.screenshot({ path: file, timeout: PATIENCE, fullPage: false })
        await page.evaluate(() => window.__omgithubHoldFrames?.(false))
      })
    } catch (err) {
      if (isBrowserTransient(err) || err?.name === 'TimeoutError') throw asTransient(err)
      throw new CaptureError(`Screenshot failed on ${vp.name}: ${err?.message || err}`, 1)
    }
    if (!existsSync(file) || statSync(file).size < 1024) {
      throw new CaptureError(`Screenshot output is missing or empty: ${file}`, 1)
    }
    const png = readFileSync(file)
    const width = png.readUInt32BE(16)
    const height = png.readUInt32BE(20)
    if (png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' || width !== vp.width || height !== vp.height) {
      throw new CaptureError(`Unexpected ${vp.name} screenshot dimensions: ${width}x${height}`, 1)
    }
    console.log(`captured ${file} (${width}x${height})`)
    await page.close().catch(err => { throw asTransient(err) })
  }
} catch (err) {
  if (err instanceof CaptureError) {
    console.error(`[capture] ${err.message}`)
    exitCode = err.code
  } else if (isBrowserTransient(err)) {
    console.error(`[capture] transient failure: ${err?.message || err}`)
    exitCode = 75
  } else {
    console.error(`[capture] rendering defect: ${err?.stack || err}`)
    exitCode = 1
  }
} finally {
  if (browser) await timed('browser close', () => browser.close().catch(err => console.error(err?.message || err)))
}
process.exit(exitCode)
NODE

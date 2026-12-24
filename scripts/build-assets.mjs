/**
 * Generates public/cv/M-Hammad-Siddiqui-CV.pdf and public/og-image.png
 * from the same data files the website renders (src/data/*.js), so the CV and site never drift.
 *
 * Requires a Chromium-based browser (Chrome, Edge or Chromium). Set CHROME_PATH to override detection.
 * Usage: npm run assets
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync, statSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { tmpdir } from 'node:os'

import { personal } from '../src/data/personal.js'
import { experience } from '../src/data/experience.js'
import { skills } from '../src/data/skills.js'
import { education, languages } from '../src/data/education.js'
import { renderCv } from './templates/cv.mjs'
import { renderOg } from './templates/og.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const workDir = join(root, '.cv-build')
mkdirSync(workDir, { recursive: true })
mkdirSync(join(root, 'public', 'cv'), { recursive: true })

function findBrowser() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH
  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
  ]
  const found = candidates.find((p) => existsSync(p))
  if (!found) {
    console.error('No Chromium-based browser found. Set CHROME_PATH to Chrome/Edge/Chromium.')
    process.exit(1)
  }
  return found
}

const browser = findBrowser()
const profile = join(tmpdir(), `hs-portfolio-headless-${process.pid}`)

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/**
 * Runs the headless browser and waits until `output` exists with a stable size.
 * (On Windows the browser launcher can return before the headless child has finished writing.)
 */
async function run(args, output) {
  if (existsSync(output)) unlinkSync(output)
  const res = spawnSync(browser, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${profile}`, ...args], {
    stdio: 'inherit',
    timeout: 60_000,
  })
  if (res.error) {
    console.error('Could not start browser:', res.error)
    process.exit(1)
  }
  let last = -1
  for (let i = 0; i < 60; i++) {
    if (existsSync(output)) {
      const size = statSync(output).size
      if (size > 0 && size === last) return
      last = size
    }
    await sleep(500)
  }
  console.error('Timed out waiting for', output)
  process.exit(1)
}

// ── CV ──
const cvHtml = join(workDir, 'cv.html')
writeFileSync(cvHtml, renderCv({ personal, experience, skills, education, languages }))
const cvPdf = join(root, 'public', 'cv', personal.cvFileName)
await run(['--no-pdf-header-footer', '--print-to-pdf-no-header', `--print-to-pdf=${cvPdf}`, pathToFileURL(cvHtml).href], cvPdf)
console.log('✓ CV  →', cvPdf)

// ── Open Graph image (1200×630) ──
const ogHtml = join(workDir, 'og.html')
writeFileSync(ogHtml, renderOg({ personal }))
const ogPng = join(root, 'public', 'og-image.png')
await run(['--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=4000', `--screenshot=${ogPng}`, pathToFileURL(ogHtml).href], ogPng)
console.log('✓ OG  →', ogPng)

// ── Apple touch icon (180×180) ──
const iconHtml = join(workDir, 'icon.html')
writeFileSync(
  iconHtml,
  `<!doctype html><html><body style="margin:0;background:#0c0d0b"><div style="width:180px;height:180px;display:grid;place-items:center;background:#0c0d0b;position:relative;font-family:Georgia,serif">
  <div style="position:absolute;inset:14px;border:1.5px solid #3a3f36"></div>
  <div style="color:#ece7dc;font-size:84px;letter-spacing:-3px;margin-top:-10px">HS</div>
  <div style="position:absolute;bottom:38px;left:50px;right:50px;height:6px;background:#a7b48e"></div></div></body></html>`,
)
const iconPng = join(root, 'public', 'apple-touch-icon.png')
await run(['--hide-scrollbars', '--window-size=180,180', `--screenshot=${iconPng}`, pathToFileURL(iconHtml).href], iconPng)
console.log('✓ Icon → public/apple-touch-icon.png')

// The browser may still hold its profile lock for a moment; cleanup is best-effort.
await sleep(1500)
try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 400 }) } catch { /* temp dir, safe to leave */ }

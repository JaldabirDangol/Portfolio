#!/usr/bin/env node
// Prints resume/resume.html to public/resume.pdf with headless Chrome.
//   npm run resume
import { pathToFileURL } from "node:url"
import { resolve } from "node:path"
import puppeteer from "puppeteer-core"

const source = pathToFileURL(resolve("resume/resume.html")).href
const out = resolve("public/resume.pdf")

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome", headless: "new" })
const page = await browser.newPage()
await page.goto(source, { waitUntil: "networkidle0" })
await page.evaluateHandle("document.fonts.ready")
const pages = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight / (297 * 96 / 25.4 - 2 * 13 * 96 / 25.4)))
await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true })
await browser.close()
console.log(`Wrote ${out}${pages > 1 ? ` (about ${pages} pages: trim content to keep it to one)` : ""}`)

#!/usr/bin/env node
// Prints resume/resume.html to public/resume.pdf with headless Chrome.
//   npm run resume
// <i data-icon="FaPhone"></i> placeholders become react-icons SVGs (fa6 / fi sets).
import { readFile, writeFile, rm } from "node:fs/promises"
import { pathToFileURL } from "node:url"
import { resolve } from "node:path"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import * as fa from "react-icons/fa6"
import * as fi from "react-icons/fi"
import puppeteer from "puppeteer-core"

const sourcePath = resolve("resume/resume.html")
const tempPath = resolve("resume/.resume.rendered.html")
const out = resolve("public/resume.pdf")

const html = (await readFile(sourcePath, "utf8")).replace(/<i data-icon="(\w+)"><\/i>/g, (_, name) => {
  const Icon = fa[name] ?? fi[name]
  if (!Icon) throw new Error(`Unknown icon ${name}`)
  return renderToStaticMarkup(createElement(Icon, { "aria-hidden": true }))
})
await writeFile(tempPath, html)

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome", headless: "new" })
try {
  const page = await browser.newPage()
  await page.goto(pathToFileURL(tempPath).href, { waitUntil: "networkidle0" })
  await page.evaluateHandle("document.fonts.ready")
  await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true, tagged: true })
} finally {
  await browser.close()
  await rm(tempPath, { force: true })
}
console.log(`Wrote ${out}`)

/**
 * Layout QA: screenshots every page at every width and reports problems.
 *   pnpm build && pnpm start -p 3100   (in another terminal)
 *   node scripts/qa.mjs [outDir]
 * Checks: horizontal overflow, elements past the right edge, touch targets < 44px,
 * exactly one <h1>, images without alt. Chromium at all widths; WebKit at 360 and 390.
 */
import { chromium, webkit } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.QA_BASE ?? "http://localhost:3100";
const OUT = process.argv[2] ?? "qa-output";
const PAGES = [
  "/",
  "/services/",
  "/services/pediatric-rehabilitation/",
  "/physiotherapy-best-physical-therapist-in-lahore/",
  "/chiropractic-treatment-in-lahore/",
  "/conditions/",
  "/about/",
  "/contact-us/",
  "/privacy-policy/",
  "/this-page-does-not-exist/",
];
const WIDTHS = [
  { w: 320, h: 640 },
  { w: 360, h: 780 },
  { w: 390, h: 844 },
  { w: 844, h: 390, label: "844-landscape" },
  { w: 768, h: 1024 },
  { w: 1024, h: 768 },
  { w: 1440, h: 900 },
  { w: 1920, h: 1080 },
];

mkdirSync(OUT, { recursive: true });
const report = [];

async function audit(page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const issues = [];
    if (document.documentElement.scrollWidth > vw + 1) issues.push(`horizontal scroll: ${document.documentElement.scrollWidth}px > ${vw}px`);
    const visible = (el) => {
      const s = getComputedStyle(el);
      if (s.visibility === "hidden" || s.display === "none") return false;
      if (el.closest("dialog:not([open]), [aria-hidden='true'], [inert], .sr-only, .sr-only-focusable")) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    for (const el of document.querySelectorAll("body *")) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 && getComputedStyle(el).position !== "fixed") {
        issues.push(`past right edge (${Math.round(r.right)}px): <${el.tagName.toLowerCase()} class="${String(el.className).slice(0, 60)}">`);
        if (issues.length > 12) break;
      }
    }
    const small = [];
    for (const el of document.querySelectorAll("a[href], button, input, select, textarea, label:has(input[type=radio])")) {
      if (!visible(el) || el.closest("p, li > p, blockquote, address") && el.tagName === "A" && getComputedStyle(el).display === "inline") continue;
      if (el.matches("input[type=radio], input[type=hidden]") || el.closest("[aria-hidden='true']")) continue;
      const r = el.getBoundingClientRect();
      if (r.height < 44 || r.width < 24) small.push(`${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute("aria-label") || el.name || "").trim().slice(0, 30)}" ${Math.round(r.width)}×${Math.round(r.height)}`);
    }
    if (small.length) issues.push(`touch targets < 44px: ${small.slice(0, 8).join(" | ")}${small.length > 8 ? ` (+${small.length - 8})` : ""}`);
    const h1 = document.querySelectorAll("h1").length;
    if (h1 !== 1) issues.push(`h1 count = ${h1}`);
    const noAlt = [...document.querySelectorAll("img:not([alt])")].length;
    if (noAlt) issues.push(`${noAlt} <img> without alt`);
    return issues;
  });
}

for (const [engineName, engine, widths] of [
  ["chromium", chromium, WIDTHS],
  ["webkit", webkit, WIDTHS.filter((v) => v.w === 360 || v.w === 390)],
]) {
  // CHROMIUM_PATH / WEBKIT_PATH: use an already-installed browser binary if the matching download is unavailable.
  const executablePath = engineName === "chromium" ? process.env.CHROMIUM_PATH : process.env.WEBKIT_PATH;
  if (engineName === "webkit" && process.env.SKIP_WEBKIT) continue;
  const browser = await engine.launch(executablePath ? { executablePath } : {});
  for (const v of widths) {
    const ctx = await browser.newContext({ viewport: { width: v.w, height: v.h }, deviceScaleFactor: 1, isMobile: engineName === "chromium" && v.w < 900, hasTouch: v.w < 900 });
    const page = await ctx.newPage();
    for (const path of PAGES) {
      await page.goto(BASE + path, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const issues = await audit(page);
      const name = `${engineName}-${v.label ?? v.w}-${path === "/" ? "home" : path.replaceAll("/", "_").replace(/^_|_$/g, "")}`;
      await page.screenshot({ path: join(OUT, `${name}.png`), fullPage: true });
      report.push({ engine: engineName, width: v.label ?? v.w, path, issues });
      process.stdout.write(issues.length ? `✗ ${name}\n    ${issues.join("\n    ")}\n` : `✓ ${name}\n`);
    }
    await ctx.close();
  }
  await browser.close();
}

writeFileSync(join(OUT, "report.json"), JSON.stringify(report, null, 2));
const bad = report.filter((r) => r.issues.length);
console.log(`\n${report.length - bad.length}/${report.length} clean`);
process.exitCode = bad.length ? 1 : 0;

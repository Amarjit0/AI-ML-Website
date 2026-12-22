import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";

const out = process.argv[2];
const only = process.argv[3];
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", args: ["--use-angle=d3d11", "--enable-gpu"] });
const problems = [];

async function open(width, height, opts = {}) {
  const context = await browser.newContext({ viewport: { width, height }, ...opts });
  const page = await context.newPage();
  page.on("console", (m) => { if (["error", "warning"].includes(m.type())) problems.push(`@${width} console ${m.type()}: ${m.text().slice(0, 200)}`); });
  page.on("pageerror", (e) => problems.push(`@${width} pageerror: ${e.message}`));
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle", timeout: 180000 });
  return { context, page };
}
async function scrollThrough(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 400) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(60); }
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
}

if (!only || only === "shots") {
  for (const [w, h, name] of [[1440, 900, "desktop"], [375, 812, "mobile"]]) {
    const { context, page } = await open(w, h, w < 500 ? { deviceScaleFactor: 2, hasTouch: true, isMobile: true } : {});
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${out}/home-${name}-hero.png` });
    await scrollThrough(page);
    await page.screenshot({ path: `${out}/home-${name}-full.png`, fullPage: true });
    // Viewport shots of key sections
    for (const id of ["services", "process", "work"]) {
      await page.evaluate((id) => document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" }), id);
      await page.waitForTimeout(900);
      await page.screenshot({ path: `${out}/home-${name}-${id}.png` });
    }
    await page.evaluate(() => document.querySelector('[aria-labelledby="benefits-title"]')?.scrollIntoView({ behavior: "instant" }));
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${out}/home-${name}-benefits.png` });
    await context.close();
  }
}

if (!only || only === "checks") {
  for (const width of [320, 375, 768, 1024, 1280, 1440]) {
    const { context, page } = await open(width, 900);
    await scrollThrough(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) {
      const culprits = await page.evaluate(() => [...document.querySelectorAll("body *")].filter((el) => el.checkVisibility() && el.getBoundingClientRect().right > window.innerWidth + 0.5 && !el.closest("[class*=overflow-hidden],[class*=overflow-x-auto]")).map((el) => `${el.tagName}.${String(el.className).slice(0, 60)}`).slice(0, 5));
      problems.push(`@${width} horizontal overflow ${overflow}px: ${culprits.join(" | ")}`);
    }
    if (width === 375 || width === 1280) {
      const { violations } = await new AxeBuilder({ page }).analyze();
      for (const v of violations) problems.push(`@${width} axe ${v.id} (${v.impact}): ${v.nodes.slice(0, 4).map((n) => n.target.join(" ")).join(", ")}`);
    }
    await context.close();
  }
  const { context, page } = await open(1280, 900);
  // FAQ
  await page.locator("summary").first().click();
  await page.locator("summary").nth(1).click();
  console.log("faq open count after 2 clicks:", await page.locator("details[open]").count());
  // marquee pause
  await page.getByRole("button", { name: /services ticker/ }).click();
  console.log("marquee paused state:", await page.locator(".marquee-track").evaluate((el) => getComputedStyle(el).animationPlayState));
  // shader
  console.log("fiber canvas ready:", await page.locator("canvas[data-ready]").count());
  await context.close();
  // Reduced motion
  const rm = await open(1280, 900, { reducedMotion: "reduce" });
  await rm.page.waitForTimeout(1500);
  await rm.page.screenshot({ path: `${out}/home-reduced-motion-hero.png` });
  console.log("reduced: log lines", await rm.page.locator("ol li").first().evaluate(() => document.querySelectorAll("[aria-hidden=true] ol > li").length));
  await rm.context.close();
}

await browser.close();
console.log(problems.length ? "PROBLEMS:\n" + [...new Set(problems)].join("\n") : "no problems found");

import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";
const out = "d:/Master_folder/Consult/Company_files/Main_website/.scratch/website/screenshots/process";
const browser = await chromium.launch({ channel: "msedge", args: ["--use-angle=d3d11", "--enable-gpu"] });
const problems = [];
for (const [w, h, o, tag] of [[1440, 900, {}, "desktop"], [375, 812, { isMobile: true, hasTouch: true }, "mobile"]]) {
  const c = await browser.newContext({ viewport: { width: w, height: h }, ...o });
  const p = await c.newPage();
  p.on("pageerror", e => problems.push(`${tag} page error: ${e.message}`));
  p.on("console", m => { if (m.type() === "error") problems.push(`${tag} console: ${m.text()}`); });
  await p.goto("http://localhost:3000/", { waitUntil: "networkidle", timeout: 180000 });
  const sec = p.locator("#process");
  await sec.scrollIntoViewIfNeeded();
  const y = await p.evaluate(() => document.getElementById("process").getBoundingClientRect().top + scrollY);
  await p.evaluate(y => scrollTo(0, y + (innerWidth > 1000 ? 40 : 300)), y);
  await p.waitForTimeout(3200);
  await p.screenshot({ path: `${out}-${tag}-1.png` });
  // autoplay should move to step 2 after ~6.5s
  await p.waitForTimeout(4200);
  const cur = await p.evaluate(() => document.querySelector('#process [aria-current="step"]')?.textContent);
  if (!/See it before/.test(cur ?? "")) problems.push(`${tag}: autoplay did not advance (current: ${cur})`);
  await p.screenshot({ path: `${out}-${tag}-2.png` });
  for (const [i, title] of [[3, "Ship every week."], [4, "Go live. Keep improving."]]) {
    await p.getByRole("button", { name: title }).click();
    await p.waitForTimeout(3300);
    if (w < 500) await p.evaluate(y => scrollTo(0, y + 300), y);
    await p.screenshot({ path: `${out}-${tag}-${i}.png` });
  }
  // pause holds the step
  await p.getByRole("button", { name: "Pause the process animation" }).click();
  await p.waitForTimeout(7500);
  const held = await p.evaluate(() => document.querySelector('#process [aria-current="step"]')?.textContent);
  if (held !== "Go live. Keep improving.") problems.push(`${tag}: pause did not hold (now ${held})`);
  if (!(await p.getByRole("button", { name: "Play the process animation" }).count())) problems.push(`${tag}: play label missing`);
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) problems.push(`${tag}: horizontal overflow ${overflow}px`);
  const axe = await new AxeBuilder({ page: p }).include("#process").analyze();
  for (const v of axe.violations) problems.push(`${tag} axe ${v.id}: ${v.nodes.length} (${v.nodes[0].target})`);
  console.log(tag, "section height", await p.evaluate(() => Math.round(document.getElementById("process").getBoundingClientRect().height)), "page", await p.evaluate(() => document.documentElement.scrollHeight));
  await c.close();
}
// reduced motion: no autoplay, final states shown
const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const p = await c.newPage(); await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await p.locator("#process").scrollIntoViewIfNeeded(); await p.waitForTimeout(8000);
const cur = await p.evaluate(() => document.querySelector('#process [aria-current="step"]')?.textContent);
if (cur !== "Find the hours.") problems.push(`reduced: advanced on its own (${cur})`);
if (!(await p.getByRole("button", { name: "Play the process animation" }).count())) problems.push("reduced: should start paused");
await p.getByRole("button", { name: "Go live. Keep improving." }).click(); await p.waitForTimeout(800);
await p.screenshot({ path: `${out}-reduced-4.png` });
await browser.close();
console.log(problems.length ? problems.join("\n") : "no problems found");

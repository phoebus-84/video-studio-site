#!/usr/bin/env node
// Screenshots of the real browser studio, for the site's "The Studio" page.
// Not part of the build: run it by hand against a studio you have running.
//
//   STUDIO_URL=http://localhost:5173/ node tools/capture-studio.mjs <out.png> '<steps json>'
//
// Steps run in order: {"click":"text"} clicks the first visible element with that exact text,
// {"clickRole":["tab","Name"]}, {"into":"text","at":"start"} scrolls that text into view,{"key":"Meta+Backslash"}, {"wait":ms}, {"scroll":[selector,y]}.
// The page is 1536×864 CSS px at 2.5× (a 3840×2160 picture), dark unless THEME=light.
import { chromium } from '@playwright/test';

const [out, stepsJson = '[]'] = process.argv.slice(2);
if (!out) throw new Error('Usage: node tools/capture-studio.mjs <out.png> <steps json>');
const url = process.env.STUDIO_URL || 'http://localhost:5173/';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1536, height: 864 }, deviceScaleFactor: 2.5, colorScheme: process.env.THEME || 'dark' });
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
for (const step of JSON.parse(stepsJson)) {
  if (step.click) await page.getByText(step.click, { exact: true }).filter({ visible: true }).first().click();
  else if (step.clickRole) await page.getByRole(step.clickRole[0], { name: step.clickRole[1], exact: true }).filter({ visible: true }).first().click();
  else if (step.key) await page.keyboard.press(step.key);
  else if (step.into) await page.getByText(step.into, { exact: true }).filter({ visible: true }).first().evaluate((el, at) => el.scrollIntoView({ block: at }), step.at || 'center');
  else if (step.scroll)await page.locator(step.scroll[0]).first().evaluate((el, y) => { el.scrollTop = y; }, step.scroll[1]);
  await page.waitForTimeout(step.wait ?? 900);
}
await page.waitForTimeout(600);
await page.screenshot({ path: out });
if (process.env.LIST) console.log(await page.evaluate(() => [...document.querySelectorAll('button,[role=tab],a')].filter(e => e.offsetParent).map(e => e.textContent.trim().replace(/\s+/g, ' ')).filter(t => t && t.length < 40).join(' | ')));
await browser.close();

// Builds public/og/trading-simulator.png, the link preview for /trading-simulator.
// It takes a real screenshot of the simulator (with a trade on the chart) and puts it on a 1200×630 card.
//
// Run with the site running locally:
//   npm run dev
//   node scripts/capture-trading-sim-og.mjs            (or BASE_URL=https://www.techiitfly.com node …)

import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3001";
const OUT = path.resolve("public/og/trading-simulator.png");
const SEED = 515151;

// Set CHROME_PATH to use a locally installed Chrome instead of the Playwright download.
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

// 1. Screenshot of the simulator with a trade in progress.
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
await page.goto(`${BASE_URL}/trading-simulator?chart=${SEED}&s=IDX&tf=15`, { waitUntil: "networkidle" });
await page.waitForSelector("canvas");
// Hide the site header (it is fixed and would cover the chart) and the dev-mode badge.
await page.addStyleTag({ content: "header, nav[aria-label='Main'], nextjs-portal { display: none !important; }" });
for (let i = 0; i < 14; i++) await page.getByRole("button", { name: /Next candle/ }).click();
const lastText = await page.locator("text=Last price").locator("..").locator("b").innerText();
const last = parseFloat(lastText.replace(/,/g, ""));
await page.locator('form label:has-text("Stop-loss") input').fill((last * 0.994).toFixed(2));
await page.locator('form label:has-text("Target") input').fill((last * 1.012).toFixed(2));
await page.locator("form button[type=submit]").click();
for (let i = 0; i < 6; i++) await page.getByRole("button", { name: /Next candle/ }).click();
await page.mouse.move(5, 5); // no crosshair in the picture
await page.waitForTimeout(4200); // let the order toast fade
const chartPng = await page.locator('[class*="chartWrap"]').first().screenshot();
await page.close();

// 2. The card.
const icon = fs.readFileSync(path.resolve("public/icon.png")).toString("base64");
const shot = chartPng.toString("base64");
const html = `<!doctype html><html><head><style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: linear-gradient(135deg, #ffc93c 0%, #f59e0b 100%); color: #14120e; }
  .wrap { position: relative; width: 100%; height: 100%; padding: 40px 48px 0 52px; }
  .logo { display: inline-flex; align-items: center; gap: 12px; background: #14120e; color: #fff; border-radius: 14px; padding: 10px 18px 10px 12px; font-weight: 700; font-size: 24px; }
  .logo img { width: 38px; height: 38px; border-radius: 9px; }
  .logo b { color: #f59e0b; }
  .kicker { margin-top: 44px; font-size: 16px; letter-spacing: 0.14em; font-weight: 700; }
  h1 { margin-top: 14px; font-size: 62px; line-height: 1.02; letter-spacing: -0.02em; font-weight: 800; width: 470px; }
  p.sub { margin-top: 18px; font-size: 25px; line-height: 1.3; width: 430px; }
  .cta { display: inline-flex; align-items: center; gap: 12px; margin-top: 26px; background: #14120e; color: #fff; font-weight: 700; font-size: 23px; padding: 15px 24px; border-radius: 12px; }
  .cta span { color: #f59e0b; }
  .shot { position: absolute; right: -40px; top: 46px; width: 700px; border-radius: 16px; overflow: hidden; border: 6px solid #14120e; box-shadow: 0 30px 60px -20px rgba(60, 30, 0, 0.55); }
  .shot img { display: block; width: 100%; }
  .foot { position: absolute; left: 52px; right: 48px; bottom: 0; height: 58px; border-top: 1px solid rgba(20,18,14,0.18); display: flex; justify-content: space-between; align-items: center; font-size: 17px; font-weight: 600; color: #3a2e16; background: linear-gradient(135deg, #fbb62a, #f6a514); }
</style></head><body><div class="wrap">
  <div class="logo"><img src="data:image/png;base64,${icon}" alt=""><span>TechIIT<b>Fly</b></span></div>
  <div class="kicker">FREE · NO SIGN-UP · ₹10 LAKH VIRTUAL MONEY</div>
  <h1>Free trading simulator</h1>
  <p class="sub">Trade candle by candle with a stop-loss, then get your discipline score.</p>
  <div class="cta">Can you beat my score? <span>→</span></div>
  <div class="shot"><img src="data:image/png;base64,${shot}" alt=""></div>
  <div class="foot"><span>techiitfly.com/trading-simulator</span><span>Simulated prices · practice only</span></div>
</div></body></html>`;

const card = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await card.setContent(html, { waitUntil: "load" });
await card.screenshot({ path: OUT, type: "png" });
await browser.close();
console.log(`Saved ${OUT}`);

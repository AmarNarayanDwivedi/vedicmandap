const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

async function run() {
  const screenshotDir = path.join(process.cwd(), "reports", "screenshots");
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
  } catch (e) {
    browser = await chromium.launch({ channel: "msedge", headless: true });
  }
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  console.log("Navigating to http://localhost:3000/destinations...");
  await page.goto("http://localhost:3000/destinations", { waitUntil: "networkidle" });

  console.log("Capturing Desktop Hero & Spotlights...");
  await page.screenshot({ path: path.join(screenshotDir, "desktop-hero-pune.png"), fullPage: false });

  // Scroll to catalog
  await page.locator("#destination-catalog").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  console.log("Capturing Desktop Catalog (Pune Localities + Near Pune)...");
  await page.screenshot({ path: path.join(screenshotDir, "desktop-catalog-pune.png"), fullPage: false });

  // Test Filter Click: Peshwa & Heritage Wadas
  console.log("Testing Setting Filter (Peshwa & Heritage Wadas)...");
  const wadaBtn = page.getByRole("button", { name: "Peshwa & Heritage Wadas", exact: false }).first();
  if (await wadaBtn.count() > 0) {
    await wadaBtn.click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(screenshotDir, "filter-peshwa-wadas.png"), fullPage: false });
  }

  // Test Zone Filter: Popular Pune Locations
  console.log("Testing Zone Filter (Popular Pune Locations)...");
  const puneLocBtn = page.getByRole("button", { name: "Popular Pune Locations", exact: false }).first();
  if (await puneLocBtn.count() > 0) {
    await puneLocBtn.click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(screenshotDir, "filter-pune-localities.png"), fullPage: false });
  }

  // Test Regional Map View Toggle
  console.log("Testing Regional Map View Toggle...");
  await page.getByRole("button", { name: "Regional Map" }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(screenshotDir, "regional-map-view.png"), fullPage: false });

  // Switch back to Grid
  await page.getByRole("button", { name: "Grid" }).click();
  await page.waitForTimeout(400);

  // Test Comparison: Compare Kothrud & Baner
  console.log("Testing Comparison Selection...");
  const compareButtons = page.getByRole("button", { name: "Compare" });
  if (await compareButtons.count() > 1) {
    await compareButtons.nth(0).click();
    await page.waitForTimeout(300);
    await compareButtons.nth(1).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(screenshotDir, "comparison-pill-pune.png"), fullPage: false });

    // Click Compare Now
    await page.getByRole("button", { name: "Compare Now" }).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(screenshotDir, "comparison-modal-pune.png"), fullPage: false });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);
  }

  // Mobile viewport test
  console.log("Testing Mobile Viewport (390x844)...");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:3000/destinations", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(screenshotDir, "mobile-hero-pune.png"), fullPage: false });

  await page.locator("#destination-catalog").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(screenshotDir, "mobile-catalog-pune.png"), fullPage: false });

  await browser.close();
  console.log("✓ All UI tests and screenshots completed successfully!");
}

run().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});

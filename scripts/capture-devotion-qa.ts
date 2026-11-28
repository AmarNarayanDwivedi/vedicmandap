import { chromium } from "playwright";
import path from "path";
import fs from "fs";

async function run() {
  const outDir = path.join(process.cwd(), "qa", "after");
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({
    channel: "msedge",
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    
    // Test backdrop styleguide page
    await page.goto("http://127.0.0.1:3000/styleguide/backdrop", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(outDir, "backdrop-styleguide.png"), fullPage: true });
    console.log("Captured backdrop-styleguide.png");

    // Test reviews hub page
    await page.goto("http://127.0.0.1:3000/reviews", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(outDir, "reviews-hub.png"), fullPage: true });
    console.log("Captured reviews-hub.png");

    // Test individual review page
    await page.goto("http://127.0.0.1:3000/reviews/sample-001", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(outDir, "review-detail.png"), fullPage: true });
    console.log("Captured review-detail.png");
  } finally {
    await browser.close();
  }
}

run().catch(console.error);


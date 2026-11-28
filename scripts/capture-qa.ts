import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { spawn, ChildProcess } from "child_process";
import http from "http";

const targetDir = process.argv[2] || "after";
const outDir = path.join(process.cwd(), "qa", targetDir);

function checkPort(port = 3000): Promise<boolean> {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}/`, (res) => {
      resolve(true);
    });
    req.on("error", () => resolve(false));
    req.setTimeout(3000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

function startStaticServer(port = 3000): Promise<http.Server> {
  const mimeTypes: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".avif": "image/avif",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".ico": "image/x-icon",
  };

  const outBasePath = path.join(process.cwd(), "out");

  const server = http.createServer((req, res) => {
    let reqPath = decodeURI(req.url?.split("?")[0] || "/");
    let filePath = path.join(outBasePath, reqPath);

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + ".html")) {
      filePath = filePath + ".html";
    }

    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      const notFoundPath = path.join(outBasePath, "404.html");
      if (fs.existsSync(notFoundPath)) {
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        fs.createReadStream(notFoundPath).pipe(res);
      } else {
        res.writeHead(404);
        res.end("Not Found");
      }
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": contentType });
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(port, "127.0.0.1", () => {
      console.log(`Static server serving out/ on http://127.0.0.1:${port}`);
      resolve(server);
    });
  });
}

async function capture() {
  fs.mkdirSync(outDir, { recursive: true });

  let serverInstance: http.Server | null = null;
  let isUp = await checkPort(3000);

  if (!isUp) {
    serverInstance = await startStaticServer(3000);
  } else {
    console.log("Server already running on port 3000.");
  }

    console.log("Launching Edge for capture...");
    const browser = await chromium.launch({
      channel: "msedge",
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
    });

    try {
      // 1. Desktop 1440x900
      const contextDesktop = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2,
      });
      const pageDesktop = await contextDesktop.newPage();
      await pageDesktop.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
      await pageDesktop.waitForTimeout(3000);

            // Full page desktop
            await pageDesktop.screenshot({
              path: path.join(outDir, "desktop-full.png"),
              fullPage: true,
            });
            console.log("Captured desktop-full.png");

            // Section screenshots
            const sections = [
              { name: "hero", selector: "section:nth-of-type(1)" },
              { name: "trustbar", selector: "div.border-y, section:nth-of-type(2)" },
              { name: "journey", selector: "section:has(h2:has-text('Wedding Journey'))" },
              { name: "acharyas", selector: "section:has(h2:has-text('Acharyas'))" },
              { name: "traditions", selector: "section:has(h2:has-text('Customs'))" },
              { name: "timeline", selector: "section:has(h2:has-text('Sacred Ceremony'))" },
              { name: "map", selector: "section:has(h2:has-text('All of India'))" },
              { name: "packages", selector: "section:has(h2:has-text('Curated Packages'))" },
              { name: "trust-pillars", selector: "section:has(h2:has-text('Trust Us'))" },
              { name: "devotion", selector: "section:has(h2:has-text('Words of Devotion'))" },
              { name: "faq", selector: "section:has(h2:has-text('Frequently Asked'))" },
              { name: "cta", selector: "div.bg-jaali:has(h2:has-text('Curate Your'))" },
              { name: "footer", selector: "footer" },
            ];

            for (const s of sections) {
              try {
                const el = await pageDesktop.$(s.selector);
                if (el) {
                  await el.screenshot({ path: path.join(outDir, `desktop-${s.name}.png`) });
                  console.log(`Captured desktop-${s.name}.png`);
                }
              } catch (e) {
                console.log(`Could not capture section ${s.name}:`, (e as Error).message);
              }
            }
          await contextDesktop.close();

          // 2. Mobile 390x844
          const contextMobile = await browser.newContext({
            viewport: { width: 390, height: 844 },
            deviceScaleFactor: 2,
            isMobile: true,
          });
          const pageMobile = await contextMobile.newPage();
          await pageMobile.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
          await pageMobile.waitForTimeout(2000);

          // Full page mobile
          await pageMobile.screenshot({
            path: path.join(outDir, "mobile-full.png"),
            fullPage: true,
          });
          console.log("Captured mobile-full.png");

          await contextMobile.close();
        } finally {
          await browser.close();
          if (serverInstance) {
            serverInstance.close();
            console.log("Stopped local static server.");
          }
        }

        console.log(`All screenshots saved to ${outDir}`);
      }

capture().catch((e) => {
        console.error(e);
        process.exit(1);
      });

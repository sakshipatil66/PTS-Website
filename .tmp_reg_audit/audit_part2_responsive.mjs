import { chromium } from "/usr/local/share/bun-global/node_modules/playwright-core/index.mjs";
import fs from "node:fs";

const BASE = "http://localhost:3000";
const OUT = ".tmp_reg_audit";
const SCREENS = `${OUT}/screens`;
fs.mkdirSync(SCREENS, { recursive: true });

const VIEWPORTS = [
  { name: "desktop_1440", width: 1440, height: 900 },
  { name: "desktop_1280", width: 1280, height: 800 },
  { name: "tablet_768", width: 768, height: 1024 },
  { name: "mobile_390", width: 390, height: 844 },
  { name: "mobile_320", width: 320, height: 568 },
];

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/products",
  "/products/crm",
  "/products/erp",
  "/business/website-development",
  "/it/cybersecurity",
  "/projects",
  "/projects/15",
  "/case-studies",
  "/case-studies/jewelskart",
  "/blog",
  "/trusted-business-partners",
  "/team",
  "/contact",
  "/appointment",
  "/portal",
  "/admin",
  "/privacy",
];

async function run() {
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      "/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell",
  });

  const overflowIssues = [];
  const brokenOrClipped = [];
  const consoleErrors = [];

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => consoleErrors.push(`pageerror ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("WebSocket")) {
      consoleErrors.push(`console ${m.text()}`);
    }
  });

  for (const route of ROUTES) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}${route}`, { waitUntil: "load", timeout: 25000 });
    await page.waitForSelector("main h1", { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(120);

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(60);

      const metrics = await page.evaluate(() => {
        const docOverflow =
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth;
        const offenders = [];
        for (const el of document.querySelectorAll(
          "main section, main h1, main h2, footer, header nav, main form, main img"
        )) {
          const r = el.getBoundingClientRect();
          const st = getComputedStyle(el);
          if (
            st.display === "none" ||
            st.visibility === "hidden" ||
            r.width === 0 ||
            r.height === 0
          )
            continue;
          if (
            r.right > window.innerWidth + 3 &&
            !el.closest(".pts-marquee-container")
          ) {
            offenders.push(
              `${el.tagName}.${(el.className || "").toString().slice(0, 40)} right=${Math.round(r.right)}/${window.innerWidth}`
            );
            if (offenders.length >= 6) break;
          }
        }
        return { docOverflow, offenders };
      });

      if (metrics.docOverflow > 0 || metrics.offenders.length > 0) {
        overflowIssues.push({ viewport: vp.name, route, ...metrics });
      }
    }
  }
  await ctx.close();

  // Mobile navigation drawer checks at 390x844 and 320x568
  const mobileDrawerResults = [];
  for (const vp of [
    { name: "mobile_390", width: 390, height: 844 },
    { name: "mobile_320", width: 320, height: 568 },
  ]) {
    const mCtx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const mPage = await mCtx.newPage();
    await mPage.goto(`${BASE}/`, { waitUntil: "load", timeout: 25000 });
    const menuBtn = mPage.locator('header button[aria-label="Open menu"]').first();
    await menuBtn.waitFor({ state: "visible", timeout: 10000 });
    await menuBtn.click();
    await mPage.waitForTimeout(350);
    const contactLink = mPage.locator('header a[href="/contact"]').last();
    const drawerOpen = await contactLink.isVisible();
    if (!drawerOpen) {
      brokenOrClipped.push(`${vp.name}: Mobile drawer Contact link not visible`);
    } else {
      if (vp.name === "mobile_390") {
        await mPage.screenshot({
          path: `${SCREENS}/mobile_390_drawer.png`,
          fullPage: false,
        });
      }
      await contactLink.click();
      await mPage.waitForURL("**/contact", { timeout: 8000 });
    }
    mobileDrawerResults.push({
      viewport: vp.name,
      drawerOpened: drawerOpen,
      navigatedTo: new URL(mPage.url()).pathname,
    });
    await mCtx.close();
  }

  // Keyboard accessibility, labels, reduced motion & footer
  const a11yCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const a11yPage = await a11yCtx.newPage();
  await a11yPage.goto(`${BASE}/contact`, { waitUntil: "load" });
  await a11yPage.waitForSelector("main h1", { timeout: 8000 });
  const focusedTags = [];
  for (let i = 0; i < 10; i++) {
    await a11yPage.keyboard.press("Tab");
    const info = await a11yPage.evaluate(() => {
      const el = document.activeElement;
      if (!el) return null;
      const s = getComputedStyle(el);
      return {
        tag: el.tagName,
        text: (el.textContent || "").trim().slice(0, 30),
        outline: s.outlineStyle,
        boxShadow: s.boxShadow !== "none",
      };
    });
    focusedTags.push(info);
  }

  const unlabeledInputs = [];
  for (const r of ["/contact", "/appointment", "/portal", "/admin"]) {
    await a11yPage.goto(`${BASE}${r}`, { waitUntil: "load" });
    await a11yPage.waitForSelector("main h1", { timeout: 8000 }).catch(() => {});
    const bad = await a11yPage.evaluate((route) => {
      const missing = [];
      for (const inp of document.querySelectorAll(
        "main input:not([type='hidden']), main textarea, main select"
      )) {
        const id = inp.getAttribute("id");
        const hasFor = id
          ? Boolean(document.querySelector(`label[for="${id}"]`))
          : false;
        const wrappedLabel = Boolean(inp.closest("label"));
        const ariaLabel =
          inp.getAttribute("aria-label") || inp.getAttribute("aria-labelledby");
        if (!hasFor && !wrappedLabel && !ariaLabel) {
          missing.push({
            route,
            tag: inp.tagName,
            type: inp.getAttribute("type"),
            placeholder: inp.getAttribute("placeholder"),
          });
        }
      }
      return missing;
    }, r);
    unlabeledInputs.push(...bad);
  }

  await a11yPage.emulateMedia({ reducedMotion: "reduce" });
  await a11yPage.goto(`${BASE}/`, { waitUntil: "load" });
  await a11yPage.waitForSelector("#trusted-client-brands .grid", { state: "attached", timeout: 10000 });
  const reducedMotionBrandsGrid = await a11yPage
    .locator("#trusted-client-brands .grid")
    .count();

  await a11yPage.emulateMedia({ reducedMotion: "no-preference" });
  await a11yPage.goto(`${BASE}/`, { waitUntil: "load" });
  await a11yPage.waitForSelector("footer", { timeout: 8000 });
  await a11yPage.evaluate(() =>
    window.scrollTo(0, document.body.scrollHeight)
  );
  await a11yPage.waitForTimeout(450);
  await a11yPage.screenshot({
    path: `${SCREENS}/desktop_1440_home_footer.png`,
    fullPage: false,
  });

  await a11yCtx.close();

  const summary = {
    viewportsTested: VIEWPORTS.map((v) => `${v.width}x${v.height}`),
    routesPerViewport: ROUTES.length,
    totalViewportChecks: VIEWPORTS.length * ROUTES.length,
    overflowIssuesCount: overflowIssues.length,
    overflowIssues,
    mobileDrawerResults,
    brokenOrClipped,
    consoleErrors,
    keyboardTabSample: focusedTags,
    unlabeledInputsCount: unlabeledInputs.length,
    unlabeledInputs,
    reducedMotionBrandsGridRendered: reducedMotionBrandsGrid > 0,
  };

  fs.writeFileSync(`${OUT}/part2_responsive.json`, JSON.stringify(summary, null, 2));
  console.log(JSON.stringify(summary, null, 2));

  await browser.close();
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

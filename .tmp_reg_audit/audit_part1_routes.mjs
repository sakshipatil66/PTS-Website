import { chromium } from "/usr/local/share/bun-global/node_modules/playwright-core/index.mjs";
import fs from "node:fs";

const BASE = "http://localhost:3000";
const OUT = ".tmp_reg_audit";
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const STATIC_ROUTES = [
  "/",
  "/about",
  "/team",
  "/services",
  "/services/hr-service",
  "/products",
  "/products/crm",
  "/products/lms",
  "/products/erp",
  "/products/billing",
  "/products/startup/business-planning",
  "/products/startup/mvp-development",
  "/products/startup/market-research",
  "/products/startup/resume-services",
  "/products/startup/digital-marketing",
  "/products/growth/seo-services",
  "/products/growth/social-media",
  "/products/growth/content-strategy",
  "/products/growth/lead-generation",
  "/business/company-registration",
  "/business/branding",
  "/business/website-development",
  "/business/software-development",
  "/business/digital-marketing",
  "/business/support-hiring",
  "/business/real-estate",
  "/business/loan-support",
  "/business/lead-sales-generation",
  "/it/cloud",
  "/it/devops",
  "/it/cybersecurity",
  "/projects",
  "/growth-results",
  "/case-studies",
  "/industries",
  "/tech-stack",
  "/testimonials",
  "/portal",
  "/admin",
  "/blog",
  "/trusted-business-partners",
  "/careers",
  "/contact",
  "/appointment",
  "/privacy",
  "/terms",
];

const PROJECT_IDS = ["15", "20", "16", "6", "23", "12", "14", "18", "21", "sec-crm-01", "sec-bis-02"];
const CASE_IDS = [
  "jewelskart",
  "zarinova",
  "shubh-interiors",
  "baba-reeba-club",
  "delight-properties",
  "al-buraak-fashion",
  "pts-crm-security-qa",
  "pts-billing-system-audit",
];
const GROWTH_SLUGS = [
  "vistabella-realty-lead-engine",
  "jewelskart-india-digital-commerce",
  "shubh-interiors-turnkey-pipeline",
  "delight-properties-acquisition-funnel",
];
const BLOG_SLUGS = [
  "custom-crm-vs-spreadsheets-growing-businesses",
  "gst-billing-automation-indian-smes",
  "private-limited-vs-llp-registration-india",
  "high-trust-ecommerce-ux-architecture",
  "owasp-security-checklist-for-web-apps",
  "measurable-performance-marketing-attribution",
];

const REDIRECT_ROUTES = [
  ["/services/web-development", "/business/website-development"],
  ["/services/software-development", "/business/software-development"],
  ["/services/company-registration", "/business/company-registration"],
  ["/services/branding", "/business/branding"],
  ["/services/digital-marketing", "/business/digital-marketing"],
  ["/services/hiring-support", "/business/support-hiring"],
  ["/services/real-estate-loan-assistance", "/business/real-estate"],
  ["/services/nonexistent-subservice", "/services"],
];

const NOT_FOUND_ROUTES = [
  "/non-existent-page-404",
  "/projects/invalid-999",
  "/case-studies/invalid-id",
  "/blog/invalid-slug",
];

const ALL_PAGES = [
  ...STATIC_ROUTES,
  ...PROJECT_IDS.map((id) => `/projects/${id}`),
  ...CASE_IDS.map((id) => `/case-studies/${id}`),
  ...GROWTH_SLUGS.map((s) => `/growth-results/${s}`),
  ...BLOG_SLUGS.map((s) => `/blog/${s}`),
];

async function checkRoute(page, route) {
  const errors = [];
  const failedHttp = [];
  const onPageErr = (e) => errors.push(`pageerror: ${e.message}`);
  const onConsole = (m) => {
    if (m.type() === "error" && !m.text().includes("WebSocket")) {
      errors.push(`console: ${m.text()}`);
    }
  };
  const onResponse = (res) => {
    if (res.status() >= 400) {
      failedHttp.push(`${res.status()} ${res.url()}`);
    }
  };

  page.on("pageerror", onPageErr);
  page.on("console", onConsole);
  page.on("response", onResponse);

  await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded", timeout: 15000 });
  await Promise.race([page.evaluate(() => document.fonts?.ready).catch(() => {}), sleep(800)]);
  await page.waitForTimeout(60);

  const totalH = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= totalH; y += 1600) {
    await page.evaluate((t) => window.scrollTo(0, t), y);
    await page.waitForTimeout(12);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(50);

  const data = await page.evaluate(() => {
    const mainText = (document.body.innerText || "").trim();
    const hasPlaceholderText = /\blorem ipsum\b|\bplaceholder\.com\b|\bTBD\b|\bCOMING SOON PLACEHOLDER\b/i.test(mainText);
    const imgs = Array.from(document.querySelectorAll("img")).map((img) => {
      const r = img.getBoundingClientRect();
      const s = getComputedStyle(img);
      const natRatio = img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 0;
      const renRatio = r.height > 0 ? r.width / r.height : 0;
      const ratioDiff = natRatio > 0 && renRatio > 0 ? Math.max(natRatio / renRatio, renRatio / natRatio) : 0;
      return {
        src: img.getAttribute("src"),
        alt: img.getAttribute("alt"),
        w: img.naturalWidth,
        h: img.naturalHeight,
        renW: Math.round(r.width),
        renH: Math.round(r.height),
        objectFit: s.objectFit,
        ratioDiff: Number(ratioDiff.toFixed(2)),
        broken: img.complete && img.naturalWidth === 0,
      };
    });
    const missingAltImgs = imgs.filter((i) => i.alt === null || i.alt.trim() === "");
    const brokenImgs = imgs.filter((i) => i.broken);
    const distortedCoverImgs = imgs.filter((i) => i.objectFit === "cover" && i.ratioDiff > 1.75 && i.renW > 80);

    const stuckOpacity = Array.from(document.querySelectorAll("main section, footer, main h1, main h2"))
      .filter((el) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return r.height > 24 && parseFloat(s.opacity) < 0.2;
      })
      .map((el) => el.tagName + "#" + (el.id || ""));

    const h1s = Array.from(document.querySelectorAll("h1"));
    const h1 = h1s[0];
    return {
      pathname: window.location.pathname,
      textLen: mainText.length,
      hasPlaceholderText,
      hasMain: Boolean(document.querySelector("main")),
      h1Count: h1s.length,
      h1Size: h1 ? getComputedStyle(h1).fontSize : null,
      h1Font: h1 ? getComputedStyle(h1).fontFamily.split(",")[0].replace(/"/g, "") : null,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      totalImgs: imgs.length,
      brokenImgs,
      missingAltImgs: missingAltImgs.map((i) => i.src),
      distortedCoverImgs,
      stuckOpacity,
    };
  });

  page.off("pageerror", onPageErr);
  page.off("console", onConsole);
  page.off("response", onResponse);

  return { route, ...data, errors, failedHttp };
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell",
  });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const results = [];
  for (let i = 0; i < ALL_PAGES.length; i++) {
    results.push(await checkRoute(page, ALL_PAGES[i]));
    if ((i + 1) % 15 === 0) console.error(`Checked ${i + 1}/${ALL_PAGES.length} routes`);
  }

  // Test redirects
  const redirectResults = [];
  for (const [from, expectedTo] of REDIRECT_ROUTES) {
    await page.goto(`${BASE}${from}`, { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.waitForTimeout(80);
    redirectResults.push({
      from,
      expectedTo,
      actualPath: new URL(page.url()).pathname,
      passed: new URL(page.url()).pathname === expectedTo,
    });
  }

  // Test 404 & invalid dynamic routes
  const notFoundResults = [];
  for (const r of NOT_FOUND_ROUTES) {
    await page.goto(`${BASE}${r}`, { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.waitForTimeout(80);
    const info = await page.evaluate(() => ({
      textLen: document.body.innerText.trim().length,
      h1: document.querySelector("h1")?.textContent?.trim(),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    }));
    notFoundResults.push({ route: r, ...info });
  }

  // Test page reload + browser back/forward history
  await page.goto(`${BASE}/services`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(80);
  await page.reload({ waitUntil: "domcontentloaded" });
  const afterReload = new URL(page.url()).pathname;
  await page.goto(`${BASE}/case-studies/jewelskart`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(80);
  await page.goBack({ waitUntil: "domcontentloaded" });
  const afterBack = new URL(page.url()).pathname;
  await page.goForward({ waitUntil: "domcontentloaded" });
  const afterForward = new URL(page.url()).pathname;

  const summary = {
    totalRegisteredPagesTested: results.length,
    totalRedirectChecks: redirectResults.length,
    totalNotFoundChecks: notFoundResults.length,
    totalUrlScenarios: results.length + redirectResults.length + notFoundResults.length,
    blankPages: results.filter((r) => r.textLen < 80).map((r) => r.route),
    placeholderPages: results.filter((r) => r.hasPlaceholderText).map((r) => r.route),
    missingMainLandmark: results.filter((r) => !r.hasMain).map((r) => r.route),
    wrongH1Count: results.filter((r) => r.h1Count !== 1).map((r) => ({ route: r.route, h1Count: r.h1Count })),
    errors: results.filter((r) => r.errors.length > 0).map((r) => ({ route: r.route, errors: r.errors })),
    failedHttp: results.filter((r) => r.failedHttp.length > 0).map((r) => ({ route: r.route, failedHttp: r.failedHttp })),
    overflow1440: results.filter((r) => r.overflow > 0).map((r) => ({ route: r.route, overflow: r.overflow })),
    brokenImgs: results.filter((r) => r.brokenImgs.length > 0).map((r) => ({ route: r.route, brokenImgs: r.brokenImgs })),
    missingAltImgs: results.filter((r) => r.missingAltImgs.length > 0).map((r) => ({ route: r.route, srcs: r.missingAltImgs })),
    distortedCoverImgs: results.filter((r) => r.distortedCoverImgs.length > 0).map((r) => ({ route: r.route, imgs: r.distortedCoverImgs })),
    stuckOpacity: results.filter((r) => r.stuckOpacity.length > 0).map((r) => ({ route: r.route, els: r.stuckOpacity })),
    failedRedirects: redirectResults.filter((r) => !r.passed),
    notFoundResults,
    navigationHistoryCheck: { afterReload, afterBack, afterForward },
  };

  fs.writeFileSync(`${OUT}/part1_routes.json`, JSON.stringify({ summary, results, redirectResults }, null, 2));
  console.log(JSON.stringify(summary, null, 2));
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

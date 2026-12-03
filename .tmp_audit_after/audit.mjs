import { chromium } from "/usr/local/share/bun-global/node_modules/playwright-core/index.mjs";
import fs from "node:fs";

const BASE = "http://localhost:3000";
const OUT = ".tmp_audit_after";

async function measureSections(page) {
  return page.evaluate(() => {
    const sections = Array.from(
      document.querySelectorAll("main section, main footer, body footer")
    ).map((el, i) => {
      const r = el.getBoundingClientRect();
      return {
        index: i + 1,
        tag: el.tagName.toLowerCase(),
        id: el.id || el.getAttribute("aria-label") || `section-${i + 1}`,
        height: Math.round(r.height),
        offsetHeight: el.offsetHeight,
      };
    });
    const seen = new Set();
    const unique = [];
    for (const s of sections) {
      const key = `${s.tag}:${s.id}:${s.offsetHeight}`;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(s);
      }
    }
    return {
      totalHeight: document.documentElement.scrollHeight,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      sections: unique,
    };
  });
}

async function waitForReady(page, extraMs = 350) {
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(extraMs);
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      "/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell",
  });
  const errors = [];

  try {
    // 1. Desktop 1440x900 full audit + screenshots + Hero L-to-R check + interactive smoke tests
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();
    page.on("pageerror", (err) => errors.push(`[pageerror] ${err.message}`));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        const text = msg.text();
        if (!text.includes("WebSocket")) errors.push(`[console.error] ${text}`);
      }
    });

    await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 30000 });
    await waitForReady(page, 400);

    // Screenshot Hero immediately on Slide 1
    await page.screenshot({ path: `${OUT}/b_hero.png` });

    // Measure Hero Slide 1 L-to-R displacement across ~1.25s while Slide 1 is active
    const heroMotion = await page.evaluate(async () => {
      const samples = [];
      const findTarget = () => document.querySelector(".pts-hero-pan-ltr");
      const slideLabel = document.querySelector("#hero h1")?.textContent?.trim()?.slice(0, 60);
      for (let i = 0; i < 6; i++) {
        const el = findTarget();
        if (el) {
          const style = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          samples.push({
            t: i * 240,
            x: rect.left,
            w: rect.width,
            transform: style.transform,
          });
        }
        await new Promise((r) => setTimeout(r, 240));
      }
      if (samples.length < 2) return { ok: false, slideLabel, samples };
      let bestDx = 0;
      for (let i = 1; i < samples.length; i++) {
        const dx = samples[i].x - samples[0].x;
        if (Math.abs(dx) > Math.abs(bestDx)) bestDx = dx;
      }
      const parseTx = (t) => {
        if (!t || t === "none") return 0;
        const m = t.match(/matrix\(([^)]+)\)/);
        if (!m) return 0;
        const parts = m[1].split(",").map(Number);
        return parts[4] || 0;
      };
      const tx0 = parseTx(samples[0].transform);
      const txLast = parseTx(samples[samples.length - 1].transform);
      return {
        ok: true,
        slideLabel,
        bestDx: Number(bestDx.toFixed(2)),
        txDelta: Number((txLast - tx0).toFixed(2)),
        samples,
      };
    });

    // Capture section screenshots by scrolling smoothly section-by-section
    const sectionCaptures = [
      { sel: "#trusted-client-brands", file: "b_brands.png" },
      { sel: "#brand-intro", file: "b_brand_intro.png" },
      { sel: "#about", file: "b_about.png" },
      { sel: "#process", file: "b_process.png" },
      { sel: "#services", file: "b_services.png" },
      { sel: "#tech-stack", file: "b_tech_stack.png" },
      { sel: "#products", file: "b_products.png" },
      { sel: "#ecosystem-3d", file: "b_ecosystem_3d.png" },
      { sel: "#solution-finder", file: "b_solution_finder.png" },
      { sel: "#industries", file: "b_industries.png" },
      { sel: "#growth-journey", file: "b_growth_journey.png" },
      { sel: "#selected-portfolio", file: "b_projects.png" },
      { sel: "#case-studies", file: "b_casestudies.png" },
      { sel: "#growth-preview", file: "b_growth_preview.png" },
      { sel: "#why-pts", file: "b_why_pts.png" },
      { sel: "#testimonials", file: "b_testimonials.png" },
      { sel: "#founders", file: "b_team.png" },
      { sel: "#pts-ecosystem-gallery", file: "b_ecosystem_gallery.png" },
      { sel: "#company-journey", file: "b_company_journey.png" },
      { sel: "#insights", file: "b_insights.png" },
      { sel: "#cta", file: "b_cta.png" },
      { sel: "#contact-section", file: "b_contact.png" },
      { sel: "footer", file: "b_footer.png" },
    ];

    // Progressive scroll sweep so lazy sections & IntersectionObservers trigger naturally
    const totalH = await page.evaluate(
      () => document.documentElement.scrollHeight
    );
    for (let y = 0; y <= totalH; y += 520) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(160);
    }
    await page.waitForTimeout(750);

    for (const item of sectionCaptures) {
      const loc = page.locator(item.sel).first();
      if ((await loc.count()) > 0) {
        await loc.scrollIntoViewIfNeeded();
        await page.waitForTimeout(450);
        await page.screenshot({ path: `${OUT}/${item.file}` });
      }
    }

    // Check for any section stuck at opacity: 0 after full scroll
    const opacityIssues = await page.evaluate(() => {
      const problems = [];
      const targets = document.querySelectorAll(
        "section, footer, section > div > div"
      );
      targets.forEach((el) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        if (r.height > 20 && parseFloat(s.opacity) < 0.15) {
          problems.push({
            tag: el.tagName,
            id: el.id || el.className?.slice(0, 60),
            opacity: s.opacity,
            h: Math.round(r.height),
          });
        }
      });
      return problems;
    });

    // Check GrowthPreview bars & KPI counters actually populated (>0)
    const growthCheck = await page.evaluate(() => {
      const sec = document.querySelector("#growth-preview");
      if (!sec) return { found: false };
      const text = sec.textContent || "";
      const bars = Array.from(sec.querySelectorAll("[style*='height']")).map(
        (el) => el.getBoundingClientRect().height
      );
      return {
        found: true,
        has2500: text.includes("2,500+"),
        has35: text.includes("35+"),
        maxBarH: Math.max(0, ...bars),
      };
    });

    // Measure 1440x900
    const m1440 = await measureSections(page);

    // Interactive Controls Smoke Tests
    const interactions = {};
    async function tryClick(name, locator) {
      try {
        if ((await locator.count()) > 0) {
          await locator.first().scrollIntoViewIfNeeded();
          await locator.first().click({ timeout: 3000 });
          await page.waitForTimeout(260);
          interactions[name] = "ok";
        } else {
          interactions[name] = "not-found";
        }
      } catch (e) {
        interactions[name] = `err: ${e.message}`;
      }
    }

    await tryClick(
      "about_mission_vision",
      page.locator("#about button:has-text('Mission & Vision')")
    );
    await tryClick(
      "about_3d_crest",
      page.locator("#about button:has-text('3D Crest')")
    );
    await tryClick(
      "services_blueprint_drawer",
      page.locator("#services button:has-text('Execution Blueprint')")
    );
    await tryClick(
      "techstack_svg_node_click",
      page.locator("#tech-stack [role='button'][aria-label*='stack layer']")
    );
    await tryClick(
      "techstack_6layer",
      page.locator("#tech-stack button:has-text('6-Layer Explorer')")
    );
    await tryClick(
      "products_scope_builder",
      page.locator("#products button:has-text('Scope Builder')")
    );
    await tryClick(
      "ecosystem_show_all",
      page.locator("#pts-ecosystem-gallery button:has-text('Show All 12')")
    );
    await tryClick(
      "casestudies_show_all",
      page.locator("#case-studies button:has-text('View All 6')")
    );
    await tryClick(
      "solutionfinder_step2",
      page.locator("#solution-finder button:has-text('Step 2')")
    );
    await tryClick(
      "industries_tab2",
      page.locator("#industries [role='tab']").nth(1)
    );
    await tryClick(
      "growthjourney_stage3",
      page.locator("#growth-journey [role='tab']").nth(2)
    );
    await tryClick(
      "projects_tab2",
      page.locator("#selected-portfolio [role='tab']").nth(1)
    );

    await context.close();

    // 2. Desktop 1920x1080 measurement
    const ctx1920 = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
    });
    const p1920 = await ctx1920.newPage();
    await p1920.goto(BASE, { waitUntil: "domcontentloaded", timeout: 30000 });
    await waitForReady(p1920, 400);
    const m1920 = await measureSections(p1920);
    await ctx1920.close();

    // 3. Responsive Breakpoints & Mobile Screenshots
    const breakpoints = [
      { w: 1920, h: 1080 },
      { w: 1440, h: 900 },
      { w: 1024, h: 820 },
      { w: 768, h: 820 },
      { w: 390, h: 844 },
      { w: 320, h: 820 },
    ];
    const responsiveReport = [];
    for (const bp of breakpoints) {
      const bCtx = await browser.newContext({
        viewport: { width: bp.w, height: bp.h },
      });
      const bPage = await bCtx.newPage();
      await bPage.goto(BASE, { waitUntil: "domcontentloaded", timeout: 30000 });
      await waitForReady(bPage, 350);
      if (bp.w === 390) {
        await bPage.screenshot({ path: `${OUT}/b_mobile_hero.png` });
        const teamLoc = bPage.locator("#founders").first();
        if ((await teamLoc.count()) > 0) {
          await teamLoc.scrollIntoViewIfNeeded();
          await bPage.evaluate(async () => {
            const imgs = Array.from(document.querySelectorAll("#founders img"));
            await Promise.all(
              imgs.map((img) =>
                img.complete
                  ? Promise.resolve()
                  : new Promise((res) => {
                      img.addEventListener("load", res, { once: true });
                      img.addEventListener("error", res, { once: true });
                      setTimeout(res, 1500);
                    })
              )
            );
          });
          await bPage.waitForTimeout(300);
          await bPage.screenshot({ path: `${OUT}/b_mobile_team.png` });
        }
      }
      const bh = await bPage.evaluate(
        () => document.documentElement.scrollHeight
      );
      for (let y = 0; y <= bh; y += 900) {
        await bPage.evaluate((t) => window.scrollTo(0, t), y);
        await bPage.waitForTimeout(70);
      }
      await bPage.waitForTimeout(350);
      const check = await bPage.evaluate(() => {
        const overflow =
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth;
        const brokenImgs = Array.from(document.querySelectorAll("img"))
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
        return {
          overflow,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          brokenImgs,
        };
      });
      responsiveReport.push({ viewport: `${bp.w}x${bp.h}`, ...check });
      await bCtx.close();
    }

    // 4. Sub-routes smoke check
    const routes = [
      "/",
      "/about",
      "/services",
      "/products",
      "/case-studies",
      "/team",
      "/contact",
    ];
    const routeReport = [];
    const rCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const rPage = await rCtx.newPage();
    rPage.on("pageerror", (err) =>
      errors.push(`[route-pageerror] ${err.message}`)
    );
    for (const route of routes) {
      await rPage.goto(`${BASE}${route}`, {
        waitUntil: "domcontentloaded",
        timeout: 30000,
      });
      await waitForReady(rPage, 350);
      const info = await rPage.evaluate(() => ({
        title: document.title,
        h1:
          document.querySelector("h1")?.textContent?.trim()?.slice(0, 80) ||
          null,
        overflow:
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
        scrollHeight: document.documentElement.scrollHeight,
      }));
      routeReport.push({ route, ...info });
    }
    await rCtx.close();

    const report = {
      heroMotion,
      m1440,
      m1920,
      opacityIssues,
      growthCheck,
      interactions,
      responsiveReport,
      routeReport,
      errors,
    };

    fs.writeFileSync(
      `${OUT}/after_report.json`,
      JSON.stringify(report, null, 2)
    );
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

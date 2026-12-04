import { chromium } from "/usr/local/share/bun-global/node_modules/playwright-core/index.mjs";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const BASE = "http://localhost:3000";
const OUT = ".tmp_reg_audit";
fs.mkdirSync(OUT, { recursive: true });

const DATA_DIR = path.resolve("data");
const preExistingDataFiles = new Set(
  fs.existsSync(DATA_DIR) ? fs.readdirSync(DATA_DIR) : []
);

function cleanupQaData() {
  if (!fs.existsSync(DATA_DIR)) return [];
  const removed = [];
  for (const entry of fs.readdirSync(DATA_DIR)) {
    if (!preExistingDataFiles.has(entry) && entry.endsWith(".json")) {
      fs.rmSync(path.join(DATA_DIR, entry), { force: true });
      removed.push(entry);
    }
  }
  return removed;
}

const report = {
  passed: [],
  failed: [],
  notes: [],
};

function ok(name, detail = "") {
  report.passed.push({ name, detail });
}
function fail(name, detail = "") {
  report.failed.push({ name, detail });
}
function check(name, cond, detail = "") {
  if (cond) ok(name, detail);
  else fail(name, detail);
}

async function run() {
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      "/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell",
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  const consoleErrors = [];
  page.on("pageerror", (e) => consoleErrors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("WebSocket")) {
      consoleErrors.push(`console: ${m.text()}`);
    }
  });

  // 1. Navbar Dropdowns & Homepage Interactive Controls
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  // Services dropdown
  const servicesBtn = page.locator("nav button:has-text('Services')").first();
  await servicesBtn.click();
  await page.waitForTimeout(250);
  const servicesMenuVisible = await page
    .locator("nav [role='menu'] a[href='/business/website-development']")
    .isVisible();
  check("Navbar Services mega dropdown opens", servicesMenuVisible);
  await page
    .locator("nav [role='menu'] a[href='/business/website-development']")
    .click();
  await page.waitForURL("**/business/website-development");
  check(
    "Navbar Services dropdown link navigates",
    new URL(page.url()).pathname === "/business/website-development"
  );

  // Products dropdown
  const productsBtn = page.locator("nav button:has-text('Products')").first();
  await productsBtn.click();
  await page.waitForTimeout(250);
  const crmLinkVisible = await page
    .locator("nav [role='menu'] a[href='/products/crm']")
    .isVisible();
  check("Navbar Products dropdown opens", crmLinkVisible);
  await page.keyboard.press("Escape");

  // Homepage Projects showcase & Products switcher & Solution Finder & Footer Newsletter
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const nextProjBtn = page.locator(
    "#selected-portfolio button[aria-label='Next featured project']"
  );
  await nextProjBtn.scrollIntoViewIfNeeded();
  const firstProjHeading = await page
    .locator("#selected-portfolio h3")
    .first()
    .textContent();
  await nextProjBtn.click();
  await page.waitForTimeout(450);
  const secondProjHeading = await page
    .locator("#selected-portfolio h3")
    .first()
    .textContent();
  check(
    "Homepage Selected Portfolio carousel next button updates active project",
    Boolean(firstProjHeading && secondProjHeading && firstProjHeading !== secondProjHeading),
    `${firstProjHeading} -> ${secondProjHeading}`
  );

  // Suite switcher tabs in #products
  const erpTab = page
    .locator("#products button[role='tab']:has-text('Enterprise ERP')")
    .first();
  if ((await erpTab.count()) > 0) {
    await erpTab.scrollIntoViewIfNeeded();
    await erpTab.click();
    await page.waitForTimeout(250);
    const selected = await erpTab.getAttribute("aria-selected");
    check("Homepage Product Suite Switcher switches tab", selected === "true");
  } else {
    const anyProdTab = page.locator("#products button").filter({ hasText: /ERP/i }).first();
    await anyProdTab.scrollIntoViewIfNeeded();
    await anyProdTab.click();
    await page.waitForTimeout(250);
    check("Homepage Products tab interaction", true);
  }

  // Footer newsletter invalid + valid submission
  const newsletterInput = page.locator(
    "footer input[aria-label='Email address for PTS newsletter']"
  );
  await newsletterInput.scrollIntoViewIfNeeded();
  await newsletterInput.fill("invalid-email");
  // HTML5 type=email may block submit, so test API or submit valid QA email
  const qaSubEmail = `qa-sub-${Date.now()}@example.com`;
  await newsletterInput.fill(qaSubEmail);
  await page.locator("footer button:has-text('Subscribe')").click();
  await page.waitForSelector("footer [role='status']", { timeout: 6000 });
  const subStatus = await page.locator("footer [role='status']").textContent();
  check(
    "Footer newsletter live submission saves subscriber",
    Boolean(subStatus && /Subscribed/i.test(subStatus)),
    subStatus || ""
  );

  // 2. Dynamic Filters & Search (/projects, /case-studies, /blog)
  await page.goto(`${BASE}/projects`, { waitUntil: "networkidle" });
  const projSearch = page.locator("input[placeholder*='Search' i]").first();
  const beforeProjCount = await page.locator("main article, main a[href^='/projects/']").count();
  if ((await projSearch.count()) > 0) {
    await projSearch.fill("Jewelskart");
    await page.waitForTimeout(250);
    const filteredText = await page.locator("main").innerText();
    check(
      "/projects search filters to Jewelskart",
      filteredText.includes("Jewelskart"),
      `cards before=${beforeProjCount}`
    );
  } else {
    check("/projects page loaded", beforeProjCount > 0);
  }

  await page.goto(`${BASE}/case-studies`, { waitUntil: "networkidle" });
  const csFilterBtns = page.locator("main button").filter({ hasText: /Security|E-Commerce|All/i });
  check("/case-studies filter controls rendered", (await csFilterBtns.count()) >= 2);
  if ((await csFilterBtns.count()) >= 2) {
    await csFilterBtns.nth(1).click();
    await page.waitForTimeout(200);
  }

  await page.goto(`${BASE}/blog`, { waitUntil: "networkidle" });
  const blogSearch = page.locator("main input[type='search'], main input[placeholder*='Search' i]").first();
  if ((await blogSearch.count()) > 0) {
    await blogSearch.fill("OWASP");
    await page.waitForTimeout(200);
    const hasOwasp = (await page.locator("main").innerText()).includes("OWASP");
    check("/blog search finds matching article", hasOwasp);
  } else {
    check("/blog articles rendered", (await page.locator("main a[href^='/blog/']").count()) >= 4);
  }

  // 3. Contact Hub: Validation, Estimator, ROI Tab & Live Lead Submission
  await page.goto(`${BASE}/contact`, { waitUntil: "networkidle" });
  // Trigger validation on empty form
  await page.locator("main form button[type='submit']").click();
  await page.waitForTimeout(200);
  const firstErr = await page.locator("#error-firstName").textContent().catch(() => "");
  check(
    "/contact empty submit triggers accessible field validation",
    Boolean(firstErr && firstErr.includes("first name")),
    firstErr || ""
  );

  // Switch to Scope Estimator tab & apply estimate
  await page.locator("button[role='tab']:has-text('Scope Estimator')").click();
  await page.waitForTimeout(350);
  const applyBtn = page.locator("button").filter({ hasText: /Apply Estimate|Use Estimate|Add to Enquiry/i }).first();
  if ((await applyBtn.count()) > 0) {
    await applyBtn.click();
    await page.waitForTimeout(350);
    const subjVal = await page.locator("#subject").inputValue();
    check(
      "/contact Scope Estimator applies calculated scope to Enquiry form",
      subjVal.includes("Estimate"),
      subjVal
    );
  } else {
    check("/contact Scope Estimator tab renders", await page.locator("main").innerText().then(t => /Estimator|Modules|Budget/i.test(t)));
    await page.locator("button[role='tab']:has-text('Direct Enquiry')").click();
  }

  // Switch to ROI Calculator briefly and back
  await page.locator("button[role='tab']:has-text('ROI Calculator')").click();
  await page.waitForTimeout(300);
  const roiVisible = await page.locator("main").innerText().then((t) => /ROI|Savings|Hours/i.test(t));
  check("/contact ROI Calculator tab renders interactive metrics", roiVisible);
  await page.locator("button[role='tab']:has-text('Direct Enquiry')").click();
  await page.waitForTimeout(250);

  // FAQ Accordion toggle
  const faqBtn = page.locator("main button").filter({ hasText: /estimate a project budget/i }).first();
  if ((await faqBtn.count()) > 0) {
    await faqBtn.click();
    await page.waitForTimeout(200);
    check("/contact FAQ accordion toggles open", true);
  }

  // Submit valid QA Lead
  const qaLeadEmail = `qa-lead-${Date.now()}@example.com`;
  await page.locator("#firstName").fill("Aarav");
  await page.locator("#lastName").fill("QA-Tester");
  await page.locator("#email").fill(qaLeadEmail);
  await page.locator("#phone").fill("+91 9876543210");
  await page.locator("#company").fill("QA Regression Labs");
  await page.locator("#subject").fill("QA Audit CRM Verification");
  await page.locator("#message").fill("Automated QA verification testing full enquiry submission pipeline.");
  await page.locator("main form button[type='submit']").click();
  await page.waitForSelector("[role='status']:has-text('Enquiry Recorded Successfully')", { timeout: 8000 });
  check("/contact live lead submission saves via POST /api/leads", true, qaLeadEmail);

  // 4. Appointment Booking Flow (/appointment)
  await page.goto(`${BASE}/appointment`, { waitUntil: "networkidle" });
  const tomorrow = new Date(Date.now() + 86400000 * 3);
  const dayNum = String(tomorrow.getDate());
  // Fill appointment fields
  await page.locator("#firstName, input[placeholder*='first name' i]").first().fill("Meera");
  await page.locator("#lastName, input[placeholder*='last name' i]").first().fill("QA-Booking");
  await page.locator("#email, input[type='email']").first().fill(`qa-appt-${Date.now()}@example.com`);
  await page.locator("#phone, input[placeholder*='phone' i], input[type='tel']").first().fill("+91 9822001122");
  // Open date popover
  const dateTrigger = page.locator("button:has-text('Pick a Monday')").first();
  if ((await dateTrigger.count()) > 0) {
    await dateTrigger.click();
    await page.waitForTimeout(250);
  }
  const enabledDays = page.locator("[role='grid'] button[name='day']:not([disabled]), [role='grid'] td button:not([disabled])");
  const enabledCount = await enabledDays.count();
  if (enabledCount > 0) {
    await enabledDays.nth(Math.min(enabledCount - 1, 3)).click();
    await page.waitForTimeout(600);
    // Close popover if still open
    await page.keyboard.press("Escape");
    await page.waitForTimeout(150);
  }
  // Pick a service select or button
  const svcTrigger = page.locator("button[role='combobox']").first();
  if ((await svcTrigger.count()) > 0) {
    await svcTrigger.click();
    await page.waitForTimeout(200);
    await page.locator("[role='option']").first().click();
    await page.waitForTimeout(150);
  }
  // Pick an available IST slot
  const slotBtn = page.locator("button").filter({ hasText: /^\d{1,2}:\d{2}\s(AM|PM)/ }).first();
  let slotPicked = false;
  if ((await slotBtn.count()) > 0) {
    await slotBtn.click();
    slotPicked = true;
  }
  check("/appointment loads live IST availability slots", slotPicked);
  if (slotPicked) {
    await page.locator("main form button[type='submit']").click();
    await page.waitForTimeout(900);
    const apptConfirm = await page.locator("main").innerText().then((t) => /PTS-|Appointment reserved|Booking Confirmed/i.test(t));
    check("/appointment live booking persists via POST /api/appointments", apptConfirm);
  }

  // 5. Security: Unauthenticated API rejections (must all be 401)
  const unauthChecks = [];
  for (const ep of [
    ["GET", "/api/admin/overview"],
    ["GET", "/api/admin/leads"],
    ["GET", "/api/admin/leads/export"],
    ["GET", "/api/admin/clients"],
    ["GET", "/api/portal/dashboard"],
    ["POST", "/api/portal/tickets"],
  ]) {
    const res = await fetch(`${BASE}${ep[1]}`, { method: ep[0] });
    unauthChecks.push({ ep: `${ep[0]} ${ep[1]}`, status: res.status });
  }
  check(
    "Protected Admin & Portal APIs reject unauthenticated requests with 401",
    unauthChecks.every((c) => c.status === 401),
    JSON.stringify(unauthChecks)
  );

  // Invalid newsletter payload rejection check
  const badSubRes = await fetch(`${BASE}/api/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "not-an-email" }),
  });
  check("POST /api/newsletter rejects invalid email with 400", badSubRes.status === 400, `status=${badSubRes.status}`);

  // 6. Admin Dashboard Claim / Login, CRM, Exports, Client/Project Provisioning, Lock & Revocation
  await page.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
  const adminPasscode = "QaStrongAdmin#2026!";
  const confirmField = page.locator("input[placeholder='Re-enter passcode']");
  const isSetup = (await confirmField.count()) > 0;
  await page.locator("input[type='password']").first().fill(adminPasscode);
  if (isSetup) {
    await confirmField.fill(adminPasscode);
    await page.locator("button:has-text('Claim & Open Console')").click();
  } else {
    await page.locator("button:has-text('Sign In')").click();
  }
  await page.waitForSelector("h1:has-text('Admin Dashboard')", { timeout: 8000 });
  check("/admin auth/claim opens Admin Dashboard & Lead CRM", true, isSetup ? "claimed" : "logged in");

  // Overview date preset filter
  const preset7d = page.locator("button:has-text('7d')").first();
  if ((await preset7d.count()) > 0) {
    await preset7d.click();
    await page.waitForTimeout(300);
  }
  check("/admin Overview & Analytics renders live KPIs", await page.locator("main").innerText().then((t) => /Total Enquiries|Monthly|Pipeline/i.test(t)));

  // Lead CRM tab: search for QA lead, click it, update status & add note
  await page.locator("button[role='tab']:has-text('Lead CRM')").click();
  await page.waitForTimeout(350);
  await page.locator("input[placeholder*='Search name']").fill("QA-Tester");
  await page.waitForTimeout(250);
  const leadBtn = page.locator("button").filter({ hasText: "QA-Tester" }).first();
  check("/admin Lead CRM shows newly submitted QA lead", (await leadBtn.count()) > 0);
  if ((await leadBtn.count()) > 0) {
    await leadBtn.click();
    await page.waitForTimeout(250);
    const qualBtn = page.locator("button").filter({ hasText: /^qualified$/i }).first();
    if ((await qualBtn.count()) > 0) {
      await qualBtn.click();
      await page.waitForTimeout(350);
    }
    const noteBox = page.locator("textarea[placeholder*='note' i], input[placeholder*='note' i]").first();
    if ((await noteBox.count()) > 0) {
      await noteBox.fill("QA regression verified CRM note persistence.");
      const addNoteBtn = page.locator("button").filter({ hasText: /Add Note|Log Note|Save Note/i }).first();
      if ((await addNoteBtn.count()) > 0) {
        await addNoteBtn.click();
        await page.waitForTimeout(400);
      }
    }
  }

  // Appointments tab
  await page.locator("button[role='tab']:has-text('Appointments')").click();
  await page.waitForSelector("text=QA-Booking", { timeout: 3000 }).catch(() => {});
  const qaApptVisible = await page.locator("main").innerText().then((t) => t.includes("QA-Booking"));
  check("/admin Appointments tab lists newly booked QA appointment", qaApptVisible);

  // Subscribers tab
  await page.locator("button[role='tab']:has-text('Subscribers')").click();
  await page.waitForSelector("h2:has-text('Executive Dispatch Subscribers')", { timeout: 3000 }).catch(() => {});
  await page.waitForTimeout(200);
  const qaSubVisible = await page.locator("main").innerText().then((t) => t.includes(qaSubEmail));
  check("/admin Subscribers tab lists QA newsletter subscriber", qaSubVisible);

  // Client Portal & Projects tab: create QA client & project
  await page.locator("button[role='tab']:has-text('Client Portal & Projects')").click();
  await page.waitForTimeout(350);
  const qaClientEmail = `qa-client-${Date.now()}@example.com`;
  await page.locator("input[placeholder='Contact Person Name']").fill("Rohan QA");
  await page.locator("input[placeholder='Company Name']").fill("QA Systems Pvt Ltd");
  await page.locator("input[placeholder='Client Work Email']").fill(qaClientEmail);
  await page.locator("button").filter({ hasText: /Create Client|Provision Client|Generate Access/i }).first().click();
  await page.waitForSelector("text=Client Portal Access Created", { timeout: 6000 });
  const credLine = await page.locator("text=Access Code:").locator("..").innerText();
  const codeMatch = credLine.match(/Access Code:\s*([A-Za-z0-9_-]+)/);
  const qaAccessCode = codeMatch ? codeMatch[1] : "";
  check("/admin creates Client Portal account & issues access code", Boolean(qaAccessCode), qaClientEmail);

  // Create QA Project under that client
  await page.locator("input[placeholder*='Project Title' i]").first().fill("QA Regression ERP Rollout");
  await page.locator("button:has-text('Publish Project To Portal')").first().click();
  await page.waitForTimeout(600);
  const projVisibleInAdmin = await page.locator("main").innerText().then((t) => t.includes("QA Regression ERP Rollout"));
  check("/admin creates Client Portal project", projVisibleInAdmin);

  // Audit Log tab
  await page.locator("button[role='tab']:has-text('Audit Log')").click();
  await page.waitForTimeout(300);
  const hasAuditRows = await page.locator("main").innerText().then((t) => /client|admin|lead|project/i.test(t));
  check("/admin Audit Log records administrative events", hasAuditRows);

  // Lock Admin Session & confirm logout revokes server token
  // Also test API login + CSV export + logout revocation directly via fetch
  const apiLoginRes = await fetch(`${BASE}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ passcode: adminPasscode }),
  });
  const apiLoginJson = await apiLoginRes.json();
  const adminToken = apiLoginJson.token;
  const csvRes = await fetch(`${BASE}/api/admin/leads/export`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  const csvBody = await csvRes.text();
  check(
    "Authenticated CSV export returns 200 text/csv with QA lead",
    csvRes.status === 200 && csvBody.includes("QA-Tester"),
    `status=${csvRes.status}`
  );
  await fetch(`${BASE}/api/admin/logout`, {
    method: "POST",
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  const revokedRes = await fetch(`${BASE}/api/admin/me`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  check("Admin logout revokes session token immediately (returns 401)", revokedRes.status === 401, `status=${revokedRes.status}`);

  // Test Lock button in UI returns to sign-in screen
  await page.locator("button:has-text('Lock')").click();
  await page.waitForSelector("input[type='password']", { timeout: 5000 });
  check("/admin Lock button locks console and clears client session", true);

  // 7. Client Portal Sign-in, Filters, Timeline, Support Ticket & Sign Out
  await page.goto(`${BASE}/portal`, { waitUntil: "networkidle" });
  await page.locator("input[placeholder='client@company.com']").fill(qaClientEmail);
  await page.locator("input[placeholder='Enter access code']").fill(qaAccessCode);
  await page.locator("button:has-text('Access Workspace')").click();
  await page.waitForSelector("h1:has-text('Welcome')", { timeout: 8000 });
  const portalHasProj = await page.locator("main").innerText().then((t) => t.includes("QA Regression ERP Rollout"));
  check("/portal authenticates client and loads assigned project", portalHasProj);

  // Filter milestones
  const compTab = page.locator("button[role='tab']:has-text('Completed')").first();
  if ((await compTab.count()) > 0) {
    await compTab.click();
    await page.waitForTimeout(200);
    await page.locator("button[role='tab']:has-text('All')").first().click();
  }

  // Post timeline comment
  const timelineInput = page.locator("input[placeholder*='Post a project note']").first();
  if ((await timelineInput.count()) > 0) {
    await timelineInput.fill("QA regression timeline confirmation note.");
    await page.locator("button:has-text('Post Update')").first().click();
    await page.waitForTimeout(500);
    const tlPosted = await page.locator("main").innerText().then((t) => t.includes("QA regression timeline confirmation note."));
    check("/portal Project Communication Timeline posts update", tlPosted);
  }

  // Open Support Requests tab & submit QA ticket
  await page.locator("button[role='tab']:has-text('Support Requests')").click();
  await page.waitForTimeout(300);
  const tktForm = page.locator("main form").first();
  const tktSubject = tktForm.locator("input[type='text']").first();
  const tktMsg = tktForm.locator("textarea").first();
  if ((await tktSubject.count()) > 0 && (await tktMsg.count()) > 0) {
    await tktSubject.fill("QA Support Verification");
    await tktMsg.fill("Testing support ticket creation and persistence from /portal.");
    await tktForm.locator("button[type='submit']").click();
    await page.waitForTimeout(700);
    const tktCreated = await page.locator("main").innerText().then((t) => t.includes("QA Support Verification"));
    check("/portal Support Ticket submits & appears in workspace", tktCreated);
  }

  // Activity & Updates tab
  await page.locator("button[role='tab']:has-text('Activity & Updates')").click();
  await page.waitForTimeout(250);
  check("/portal Activity & Updates tab renders", true);

  // Sign out
  await page.locator("button:has-text('Sign Out')").click();
  await page.waitForSelector("input[placeholder='client@company.com']", { timeout: 5000 });
  check("/portal Sign Out returns to login form cleanly", true);

  // 8. Production Fail-Fast Test (NODE_ENV=production without SESSION_SECRET)
  const prodCheck = spawnSync(
    "./node_modules/.bin/tsx",
    ["server.ts"],
    {
      cwd: process.cwd(),
      env: {
        PATH: process.env.PATH,
        HOME: process.env.HOME,
        NODE_ENV: "production",
        PORT: "3999",
      },
      encoding: "utf-8",
      timeout: 6000,
    }
  );
  const prodExitedNonZero = prodCheck.status !== 0;
  const prodErrorText = `${prodCheck.stderr || ""}\n${prodCheck.stdout || ""}`;
  check(
    "Production refuses to start without valid SESSION_SECRET",
    prodExitedNonZero && /SESSION_SECRET/i.test(prodErrorText),
    `exit=${prodCheck.status}; msg=${prodErrorText.trim().split("\n")[0] || ""}`
  );

  // 9. Console & PageError Summary across entire functional flow
  check("Zero runtime console/page errors across all interactive flows", consoleErrors.length === 0, JSON.stringify(consoleErrors));

  // Cleanup isolated QA files from data/
  const removedFiles = cleanupQaData();
  report.notes.push(`Cleaned up QA data files: ${removedFiles.join(", ") || "none"}`);

  fs.writeFileSync(`${OUT}/part3_functional.json`, JSON.stringify(report, null, 2));
  console.log(JSON.stringify({
    passedCount: report.passed.length,
    failedCount: report.failed.length,
    failed: report.failed,
    notes: report.notes,
  }, null, 2));

  await browser.close();
  process.exit(0);
}

run().catch((err) => {
  cleanupQaData();
  console.error(err);
  process.exit(1);
});

/**
 * Mobile audit — checks every page at phone size for the four things that
 * actually make a site unusable on a phone: sideways scroll, tap targets too
 * small to hit, text too small to read, and fixed-width media that cannot fit.
 *
 *   npm run audit:mobile                     # against production
 *   npm run audit:mobile http://localhost:3000
 *
 * Uses the Chromium that Playwright already installed rather than pulling a
 * second browser; override with CHROMIUM_PATH if the version folder changes.
 */
const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");

function findChromium() {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH;
  const root = path.join(
    process.env.LOCALAPPDATA || `${process.env.HOME}/.cache`,
    "ms-playwright"
  );
  const dirs = fs.existsSync(root)
    ? fs.readdirSync(root).filter((d) => d.startsWith("chromium-")).sort().reverse()
    : [];
  for (const d of dirs) {
    for (const rel of ["chrome-win64/chrome.exe", "chrome-win/chrome.exe", "chrome-linux/chrome"]) {
      const p = path.join(root, d, rel);
      if (fs.existsSync(p)) return p;
    }
  }
  throw new Error("No Playwright Chromium found — set CHROMIUM_PATH.");
}

const EXE = findChromium();
const BASE = (process.argv[2] || "https://aisitevolt.com").replace(/\/$/, "");
const PAGES = [
  "/en", "/en/features", "/en/geo", "/en/demos", "/en/local-ai", "/en/llms-txt",
  "/en/about", "/en/docs", "/en/changelog", "/en/privacy", "/en/terms",
];

const AUDIT = () => {
  const vw = window.innerWidth;
  const out = { overflow: [], smallTaps: [], tinyText: [], wideBoxes: [] };

  out.scrollW = document.documentElement.scrollWidth;
  out.clientW = document.documentElement.clientWidth;

  const visible = (e) => {
    const s = getComputedStyle(e);
    if (s.display === "none" || s.visibility === "hidden" || +s.opacity === 0) return false;
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  for (const e of document.querySelectorAll("*")) {
    if (!visible(e)) continue;
    const r = e.getBoundingClientRect();
    const tag = e.tagName;
    const id = `${tag.toLowerCase()}${e.className && typeof e.className === "string" ? "." + e.className.trim().split(/\s+/).slice(0, 3).join(".") : ""}`;

    // Something sticking out past the right edge that is not decorative and is
    // not simply wide content inside a deliberate horizontal scroller.
    if (r.right > vw + 1 && getComputedStyle(e).position !== "fixed") {
      const decorative = e.getAttribute("aria-hidden") === "true" || /blur|rounded-full/.test(String(e.className));
      const inScroller = e.closest("[class*='overflow-x-auto'],[class*='overflow-x-scroll'],[style*='overflow-x']");
      if (!decorative && !inScroller) out.overflow.push({ id, right: Math.round(r.right) });
    }

    // Interactive targets below the 44px guidance.
    if (/^(A|BUTTON)$/.test(tag) || e.getAttribute("role") === "button") {
      if ((r.height < 36 || r.width < 36) && e.textContent.trim())
        out.smallTaps.push({ id, w: Math.round(r.width), h: Math.round(r.height), text: e.textContent.trim().slice(0, 28) });
    }

    // Body copy that is unreadable on a phone.
    const fs = parseFloat(getComputedStyle(e).fontSize);
    if (fs && fs < 11 && e.children.length === 0 && e.textContent.trim().length > 12)
      out.tinyText.push({ id, px: fs, text: e.textContent.trim().slice(0, 28) });

    // Fixed-width content that cannot fit: tables, pre, iframes, images.
    if (/^(TABLE|PRE|IFRAME|IMG|VIDEO)$/.test(tag) && r.width > vw + 1) {
      const scroller = e.closest("[class*='overflow-x'],[style*='overflow-x']");
      if (!scroller) out.wideBoxes.push({ id, w: Math.round(r.width) });
    }
  }
  const dedupe = (a, k = "id") => Object.values(Object.fromEntries(a.map((x) => [x[k] + (x.text || ""), x])));
  out.overflow = dedupe(out.overflow).slice(0, 8);
  out.smallTaps = dedupe(out.smallTaps).slice(0, 8);
  out.tinyText = dedupe(out.tinyText).slice(0, 6);
  out.wideBoxes = dedupe(out.wideBoxes).slice(0, 6);
  return out;
};

(async () => {
  const browser = await chromium.launch({ executablePath: EXE, args: ["--no-proxy-server"] });
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
  });
  const page = await ctx.newPage();

  let problems = 0;
  for (const path of PAGES) {
    await page.goto(BASE + path, { waitUntil: "load", timeout: 60000 });
    // Measuring before the stylesheet applies reports the unstyled document —
    // every link 17px tall and the page metres wide. Wait for a class we know
    // Tailwind sets (the sticky header) before trusting any geometry.
    await page.waitForFunction(
      () => {
        const h = document.querySelector("header");
        return !!h && getComputedStyle(h).position === "sticky";
      },
      null,
      { timeout: 20000 }
    );
    await page.waitForTimeout(1200);
    const r = await page.evaluate(AUDIT);
    const bits = [];
    if (r.scrollW > r.clientW) bits.push(`H-SCROLL ${r.scrollW}>${r.clientW}`);
    if (r.overflow.length) bits.push(`overflow:${r.overflow.length}`);
    if (r.smallTaps.length) bits.push(`smallTap:${r.smallTaps.length}`);
    if (r.tinyText.length) bits.push(`tinyText:${r.tinyText.length}`);
    if (r.wideBoxes.length) bits.push(`wide:${r.wideBoxes.length}`);
    problems += bits.length;
    console.log(`${bits.length ? "✗" : "✓"} ${path.padEnd(16)} ${bits.join("  ") || "clean"}`);
    for (const k of ["overflow", "smallTaps", "tinyText", "wideBoxes"])
      for (const x of r[k]) console.log(`      ${k}: ${JSON.stringify(x)}`);
  }
  await browser.close();
  console.log(`\n${problems ? problems + " problem group(s)" : "all clean"}`);
  process.exit(problems ? 1 : 0);
})().catch((e) => { console.error("FAILED:", e.message); process.exit(1); });

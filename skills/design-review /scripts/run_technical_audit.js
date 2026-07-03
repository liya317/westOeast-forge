#!/usr/bin/env node
/*
 * Technical UI audit helper for design-review.
 *
 * Usage:
 *   node scripts/run_technical_audit.js --browser-snippet
 *   node scripts/run_technical_audit.js --url https://example.com --json
 *
 * The URL mode uses Playwright when it is available in the local environment.
 * If Playwright is not installed, use --browser-snippet and run the printed
 * snippet in any browser console or browser automation tool.
 */

const AUDIT_FUNCTION_SOURCE = String.raw`
async function designReviewTechnicalAudit(options = {}) {
  const minTouch = options.minTouch || 44;
  const maxItems = options.maxItems || 120;
  const contrastThreshold = 4.5;

  const textOf = (el) => (el.innerText || el.getAttribute("aria-label") || el.getAttribute("title") || el.getAttribute("name") || "").trim();
  const visible = (el) => {
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) !== 0 && rect.width > 0 && rect.height > 0;
  };
  const rgb = (value) => {
    const match = String(value).match(/rgba?\(([^)]+)\)/);
    if (!match) return null;
    const parts = match[1].split(",").map((part) => Number.parseFloat(part.trim()));
    if (parts.length < 3 || parts.some((n) => Number.isNaN(n))) return null;
    return parts.slice(0, 3);
  };
  const luminance = ([r, g, b]) => {
    const srgb = [r, g, b].map((v) => {
      const x = v / 255;
      return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
  };
  const contrast = (fg, bg) => {
    const a = rgb(fg);
    const b = rgb(bg);
    if (!a || !b) return null;
    const l1 = luminance(a);
    const l2 = luminance(b);
    return Math.round(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)) * 100) / 100;
  };
  const inheritedBackground = (el) => {
    let current = el;
    while (current && current !== document.documentElement) {
      const bg = getComputedStyle(current).backgroundColor;
      if (bg && !/rgba?\(0,\s*0,\s*0,\s*0\)|transparent/i.test(bg)) return bg;
      current = current.parentElement;
    }
    return getComputedStyle(document.body).backgroundColor || "rgb(255,255,255)";
  };

  const interactiveSelector = 'a,button,input,select,textarea,[role="button"],[role="link"],[tabindex]';
  const interactive = [...document.querySelectorAll(interactiveSelector)].filter(visible).slice(0, maxItems);
  const touchTargets = interactive.map((el) => {
    const rect = el.getBoundingClientRect();
    return {
      tag: el.tagName.toLowerCase(),
      text: textOf(el).slice(0, 60),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      small: rect.width < minTouch || rect.height < minTouch
    };
  });

  const textNodes = [...document.querySelectorAll("p,li,a,button,label,input,textarea,h1,h2,h3,h4,h5,h6")]
    .filter(visible)
    .slice(0, maxItems)
    .map((el) => {
      const style = getComputedStyle(el);
      const ratio = contrast(style.color, inheritedBackground(el));
      const fontSize = Number.parseFloat(style.fontSize);
      return {
        tag: el.tagName.toLowerCase(),
        text: textOf(el).slice(0, 60),
        fontSize,
        lineHeight: style.lineHeight,
        color: style.color,
        background: inheritedBackground(el),
        contrast: ratio,
        contrastRisk: ratio !== null && ratio < (fontSize >= 24 ? 3 : contrastThreshold)
      };
    });

  const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((el) => ({
    level: el.tagName.toLowerCase(),
    text: textOf(el).slice(0, 100)
  })).filter((h) => h.text);

  let stylesheetText = "";
  for (const sheet of [...document.styleSheets]) {
    try {
      stylesheetText += [...sheet.cssRules].map((rule) => rule.cssText).join("\n");
    } catch (error) {}
  }

  const nav = performance.getEntriesByType("navigation")[0];
  const resources = performance.getEntriesByType("resource");
  const transfer = resources.reduce((sum, item) => sum + (item.transferSize || 0), 0);

  const issues = [];
  const addIssue = (check, evidence, result, severity, businessImpact, fixDirection) => {
    issues.push({ check, evidence, result, severity, businessImpact, fixDirection });
  };

  const hasOverflow = document.documentElement.scrollWidth > window.innerWidth;
  if (hasOverflow) {
    addIssue("Responsive overflow", "[exact]", "Horizontal overflow detected", "P1", "Mobile users may see cropped content or accidental sideways scroll.", "Find fixed-width elements and constrain them with max-width: 100% or responsive grid rules.");
  }

  const smallTargets = touchTargets.filter((item) => item.small);
  if (smallTargets.length) {
    addIssue("Touch targets", "[exact]", smallTargets.length + " visible interactive targets below " + minTouch + "px", "P1", "Mobile users may mis-tap primary actions.", "Increase target boxes to at least 44x44px and add spacing between adjacent controls.");
  }

  const lowContrast = textNodes.filter((item) => item.contrastRisk);
  if (lowContrast.length) {
    addIssue("Contrast", "[exact]", lowContrast.length + " sampled text elements may miss contrast threshold", "P1", "Low-contrast content reduces trust and readability.", "Darken text, lighten background, or reserve low-contrast text for nonessential decoration.");
  }

  if (headings.filter((h) => h.level === "h1").length !== 1) {
    addIssue("Heading structure", "[exact]", "Expected exactly one clear h1", "P2", "Search engines, assistive tech, and fast-scanning users may miss the page promise.", "Use one descriptive h1 and keep subsequent headings in logical order.");
  }

  const imagesWithoutAlt = [...document.images].filter((img) => visible(img) && !img.alt && img.getAttribute("role") !== "presentation").length;
  if (imagesWithoutAlt) {
    addIssue("Image alt text", "[exact]", imagesWithoutAlt + " visible images missing alt text", "P2", "Informative visuals may be invisible to assistive technology.", "Add meaningful alt text or mark decorative images as presentation.");
  }

  const unnamedControls = interactive.filter((el) => !textOf(el)).length;
  if (unnamedControls) {
    addIssue("Accessible names", "[exact]", unnamedControls + " interactive controls have no visible/ARIA name", "P1", "Users relying on assistive tech may not understand actions.", "Add visible text, aria-label, or title values that describe the action.");
  }

  if (/animation\s*:|@keyframes|transition\s*:/i.test(stylesheetText) && !/prefers-reduced-motion/i.test(stylesheetText)) {
    addIssue("Reduced motion", "[exact]", "Motion CSS found but no prefers-reduced-motion rule detected", "P2", "Motion-sensitive users may have a worse experience.", "Add prefers-reduced-motion handling and reduce nonessential animation.");
  }

  const result = {
    url: location.href,
    title: document.title,
    viewport: {
      width: window.innerWidth,
      height: window.innerHeight,
      scrollWidth: document.documentElement.scrollWidth,
      hasHorizontalOverflow: hasOverflow
    },
    summary: {
      issueCount: issues.length,
      p0: issues.filter((i) => i.severity === "P0").length,
      p1: issues.filter((i) => i.severity === "P1").length,
      p2: issues.filter((i) => i.severity === "P2").length,
      p3: issues.filter((i) => i.severity === "P3").length,
      note: "True LCP/CLS/INP require Lighthouse, CrUX, RUM, or Web Vitals instrumentation."
    },
    issues,
    samples: {
      smallTouchTargets: smallTargets.slice(0, 20),
      lowContrast: lowContrast.slice(0, 20),
      headings,
      interactionCount: interactive.length
    },
    roughPerformance: {
      evidence: nav ? "[exact]" : "[unverified]",
      dclMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
      loadMs: nav ? Math.round(nav.loadEventEnd) : null,
      resourceCount: resources.length,
      transferKb: Math.round(transfer / 1024),
      webVitals: "[unverified]"
    },
    motion: {
      evidence: stylesheetText ? "[exact]" : "[unverified]",
      hasTransition: /transition\s*:/i.test(stylesheetText),
      hasAnimation: /animation\s*:|@keyframes/i.test(stylesheetText),
      hasReducedMotion: /prefers-reduced-motion/i.test(stylesheetText)
    }
  };

  return result;
}
`;

function printUsage() {
  console.log(`Usage:
  node scripts/run_technical_audit.js --browser-snippet
  node scripts/run_technical_audit.js --url <url> [--json]

Options:
  --browser-snippet   Print a self-contained browser-console snippet.
  --url <url>         Audit a URL with Playwright if available.
  --json              Print raw JSON for URL mode.
  --help              Show this message.`);
}

function browserSnippet() {
  return `(async () => {
${AUDIT_FUNCTION_SOURCE}
  const result = await designReviewTechnicalAudit();
  console.log(JSON.stringify(result, null, 2));
  return result;
})()`;
}

function renderMarkdown(result) {
  const rows = result.issues.length
    ? result.issues.map((issue) => `| ${issue.check} | ${issue.evidence} | ${issue.result} | ${issue.severity} | ${issue.businessImpact} | ${issue.fixDirection} |`).join("\n")
    : "| Baseline checks | [exact] | No P0-P2 issues detected by helper | P3 | Automated helper is not exhaustive. | Continue manual task-path, form, and keyboard checks. |";

  return `# Technical UI Audit Helper Output

URL: ${result.url}
Title: ${result.title}
Viewport: ${result.viewport.width}x${result.viewport.height}

## Summary

- Issues: ${result.summary.issueCount}
- P1: ${result.summary.p1}
- P2: ${result.summary.p2}
- Web Vitals: ${result.roughPerformance.webVitals}
- Note: ${result.summary.note}

## Evidence Table

| Check | Evidence | Result | Severity | Business impact | Fix direction |
|---|---|---|---|---|---|
${rows}

## Rough Performance

- DCL: ${result.roughPerformance.dclMs ?? "unverified"} ms
- Load: ${result.roughPerformance.loadMs ?? "unverified"} ms
- Resources: ${result.roughPerformance.resourceCount}
- Transfer: ${result.roughPerformance.transferKb} KB

## Motion

- Has transition: ${result.motion.hasTransition}
- Has animation: ${result.motion.hasAnimation}
- Has reduced motion: ${result.motion.hasReducedMotion}
`;
}

async function runUrl(url, asJson) {
  let chromium;
  try {
    ({ chromium } = require("playwright"));
  } catch (error) {
    console.error("Playwright is not installed. Use --browser-snippet, or install Playwright in your project.");
    process.exitCode = 2;
    return;
  }

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
  const result = await page.evaluate(`${AUDIT_FUNCTION_SOURCE}; designReviewTechnicalAudit()`);
  await browser.close();

  console.log(asJson ? JSON.stringify(result, null, 2) : renderMarkdown(result));
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.length === 0) {
    printUsage();
    return;
  }
  if (args.includes("--browser-snippet")) {
    console.log(browserSnippet());
    return;
  }
  const urlIndex = args.indexOf("--url");
  if (urlIndex !== -1 && args[urlIndex + 1]) {
    await runUrl(args[urlIndex + 1], args.includes("--json"));
    return;
  }
  printUsage();
  process.exitCode = 1;
}

main().catch((error) => {
  console.error(error && error.stack ? error.stack : String(error));
  process.exitCode = 1;
});

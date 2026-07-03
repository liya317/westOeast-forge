知识层级: 方法论层 + 判断层
最后更新日期: 2026-07-02
来源: westOeast design-review technical audit protocol, combining public WCAG/UI heuristics with B2B marketing review needs.

# UX/UI Technical Audit Protocol

Use this reference when the artifact is a website, landing page, web app, dashboard, form, or product interface, especially when the user asks for UX audit, UI audit, accessibility, responsive behavior, performance, interaction states, forms, or technical design quality.

When possible, use `scripts/run_technical_audit.js` for a first pass. It can print a browser-console snippet without dependencies, or run a URL through Playwright when Playwright is installed. Treat its output as evidence collection, not final judgment.

## Evidence Levels

Every technical finding must be labeled with one evidence level:

| Level | Meaning | Allowed claims |
|---|---|---|
| `[exact]` | Browser/DOM/CSS/tool inspected | computed CSS, DOM semantics, viewport overflow, focus styles, measured element sizes, rough browser performance signals |
| `[observed]` | Manually operated in browser | hover/focus/keyboard behavior, task path, form feedback, scroll behavior |
| `[est]` | Screenshot-only estimate | visible layout, approximate contrast, rough visual hierarchy, apparent touch size |
| `[unverified]` | Not testable with current input/tooling | keyboard, DOM semantics, form behavior, true Web Vitals, production analytics, error rates |

Never promote `[est]` or rough browser signals into `[exact]` Web Vitals.

## Required Audit Matrix

For website/app deep reviews, produce this table:

| Check | Evidence | Result | Severity | Business impact | Fix direction |
|---|---|---|---|---|---|
| Responsive overflow | `[exact/observed/est]` | pass/fail/unknown | P0-P3 | ... | ... |
| Typography readability | `[exact/est]` | ... | ... | ... | ... |
| Contrast | `[exact/est]` | ... | ... | ... | ... |
| Touch targets | `[exact/est]` | ... | ... | ... | ... |
| Heading/semantic structure | `[exact/unverified]` | ... | ... | ... | ... |
| Link/button accessible names | `[exact/unverified]` | ... | ... | ... | ... |
| Keyboard/focus path | `[observed/unverified]` | ... | ... | ... | ... |
| Interaction states | `[observed/exact/unverified]` | ... | ... | ... | ... |
| Forms/error states | `[observed/unverified]` | ... | ... | ... | ... |
| Motion/reduced motion | `[exact/observed/unverified]` | ... | ... | ... | ... |
| Rough performance signals | `[exact/unverified]` | ... | ... | ... | ... |
| True Web Vitals | `[unverified unless Lighthouse/field data]` | ... | ... | ... | ... |

Severity:

- P0: Blocks conversion, task completion, or legal/accessibility readiness.
- P1: High business risk; users can proceed but many will fail, mistrust, or abandon.
- P2: Noticeable quality or usability issue.
- P3: Polish issue; fix opportunistically.

## Browser Inspection Checklist

When browser tooling is available, inspect at least:

1. Viewports: 1440x900, 1024x768, 768x1024, 390x844.
2. Horizontal overflow: `document.documentElement.scrollWidth > window.innerWidth`.
3. Touch targets: primary nav, buttons, cards, inputs; target >= 44x44px.
4. Typography: body >= 16px on mobile, line-height body 1.4-1.7, headings 1.05-1.3.
5. Contrast: body text >= 4.5:1, large text >= 3:1, UI boundaries visible enough for the context.
6. Semantics: one clear H1, heading order does not skip wildly, images have meaningful `alt` when informative.
7. Forms: labels exist, required/error states are understandable, focus moves to or near the error.
8. Interactive states: hover/focus/active/disabled are visible and consistent.
9. Keyboard: tab order follows visual order, focus is visible, no keyboard trap.
10. Motion: animation duration usually 150-300ms for micro-interactions; avoid excessive continuous motion; check `prefers-reduced-motion`.
11. Rough performance: DCL/load/resource count/total transfer size/lazy loading. Mark real LCP/CLS/INP as unverified unless Lighthouse, CrUX, RUM, or Web Vitals instrumentation is available.

## Useful Browser Snippets

Run snippets only when the environment has a browser/page JS capability.

### Overflow

```js
(() => ({
  innerWidth: window.innerWidth,
  scrollWidth: document.documentElement.scrollWidth,
  hasHorizontalOverflow: document.documentElement.scrollWidth > window.innerWidth
}))()
```

### Touch Targets

```js
(() => [...document.querySelectorAll('a,button,input,select,textarea,[role="button"],[tabindex]')]
  .slice(0, 80)
  .map((el) => {
    const r = el.getBoundingClientRect();
    return {
      text: (el.innerText || el.getAttribute('aria-label') || el.getAttribute('name') || '').trim().slice(0, 40),
      tag: el.tagName.toLowerCase(),
      w: Math.round(r.width),
      h: Math.round(r.height),
      small: r.width < 44 || r.height < 44
    };
  }))()
```

### Semantics

```js
(() => ({
  title: document.title,
  h1: [...document.querySelectorAll('h1')].map(h => h.innerText.trim()).filter(Boolean),
  headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].slice(0, 80).map(h => ({
    level: h.tagName,
    text: h.innerText.trim().slice(0, 80)
  })),
  imagesWithoutAlt: [...document.images].filter(img => !img.alt && img.getAttribute('role') !== 'presentation').length,
  buttonsWithoutName: [...document.querySelectorAll('button,a,[role="button"]')].filter(el => !(el.innerText || el.getAttribute('aria-label') || el.getAttribute('title')).trim()).length
}))()
```

### Motion

```js
(() => {
  const styles = [...document.styleSheets];
  let text = '';
  for (const sheet of styles) {
    try {
      text += [...sheet.cssRules].map(r => r.cssText).join('\n');
    } catch (e) {}
  }
  return {
    hasTransition: /transition\s*:/.test(text),
    hasAnimation: /animation\s*:|@keyframes/.test(text),
    hasReducedMotion: /prefers-reduced-motion/.test(text),
    transitionSamples: [...text.matchAll(/transition[^;{}]*:[^;{}]+/g)].slice(0, 20).map(m => m[0])
  };
})()
```

### Rough Performance Signals

```js
(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  const resources = performance.getEntriesByType('resource');
  const transfer = resources.reduce((sum, r) => sum + (r.transferSize || 0), 0);
  return {
    dclMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
    loadMs: nav ? Math.round(nav.loadEventEnd) : null,
    resourceCount: resources.length,
    transferKb: Math.round(transfer / 1024),
    note: 'Rough browser signal only; not a substitute for Lighthouse/CrUX/RUM Web Vitals.'
  };
})()
```

## Output Rules

1. Put P0/P1 issues before polish issues.
2. Tie each technical issue to user/business impact, not only implementation taste.
3. Keep B2B marketing judgment separate from technical readiness: a page can be persuasive but technically risky, or technically clean but strategically weak.
4. If tooling is missing, include a "Not verified" row instead of silently omitting important checks.

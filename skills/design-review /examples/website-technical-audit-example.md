# Example Output: B2B SaaS Landing Page Technical Audit

Input summary:

```text
Use $design-review to review a synthetic B2B SaaS landing page.
The user asks whether the page is production-ready from a UX/UI technical perspective.
Browser access is available.
```

# Design Review: Client A SaaS Landing Page

**Score: 7.2 / 10**  
Basis: URL/browser path. CSS/DOM findings marked `[exact]`, manual interaction findings marked `[observed]`, true Web Vitals marked `[unverified]`.

## B2B Read

The page communicates the category and primary CTA clearly, but proof appears too late. The first viewport says what the product does, yet does not show enough evidence for a risk-aware B2B buyer to trust the claim within 5 seconds.

## UX/UI Technical Audit

| Check | Evidence | Result | Severity | Business impact | Fix direction |
|---|---|---|---|---|---|
| Responsive overflow | `[exact]` | 390px viewport has horizontal overflow from pricing cards | P1 | Mobile buyers may perceive the page as unfinished | Replace fixed card width with responsive grid and `max-width: 100%` |
| Touch targets | `[exact]` | 3 secondary nav links are below 44px height | P2 | Mobile navigation becomes harder to tap | Increase hit area without necessarily increasing visual text size |
| Contrast | `[exact]` | Secondary gray copy over light-blue surface is below AA | P1 | Important proof text becomes low-trust and harder to scan | Darken secondary text or reduce background tint |
| Heading structure | `[exact]` | One H1 exists; H2 sequence is logical | Pass | Supports scanning and assistive tech | Keep |
| Accessible names | `[exact]` | Icon-only integration buttons lack accessible names | P1 | Screen reader users cannot identify integration actions | Add `aria-label` or visible labels |
| Keyboard/focus | `[observed]` | Focus ring is visible; tab order skips one hero CTA after mobile menu opens | P1 | Keyboard users can miss the main conversion path | Keep DOM order aligned with visual order |
| Motion/reduced motion | `[exact]` | Scroll reveal exists; no `prefers-reduced-motion` rule found | P2 | Motion-sensitive users have no opt-out | Add reduced-motion CSS and reduce continuous reveal |
| Rough performance | `[exact]` | 92 resources, heavy hero video; DCL/load are rough signals only | P2 | First impression may feel slow on weaker networks | Lazy-load below-fold assets and provide poster fallback |
| True Web Vitals | `[unverified]` | LCP/CLS/INP require Lighthouse, CrUX, RUM, or Web Vitals instrumentation | Unknown | Cannot claim production performance readiness | Run Lighthouse + field data check before launch |

## Highest-Impact Fixes

1. **Move proof above the fold.**  
   Business impact: the hero currently asks for trust before showing evidence.  
   Executable brief: add one quantified customer proof point or short logo row directly under the hero claim.

2. **Fix mobile overflow and CTA tab order before launch.**  
   Business impact: these are production-readiness issues, not polish.  
   Executable brief: constrain pricing cards at mobile breakpoints and verify tab order with the menu open.

3. **Add reduced-motion support.**  
   Business impact: the page can keep its premium motion without excluding motion-sensitive users.  
   Executable brief: wrap reveal animations in `@media (prefers-reduced-motion: no-preference)` and provide static states.

## Worth Borrowing

- Clear hero promise + short CTA label.
- Restrained visual system with enough white space for enterprise credibility.
- Feature cards are scannable and consistent.

## Not Worth Borrowing

- Delaying trust evidence below the first major scroll.
- Icon-only controls without accessible names.
- Motion without reduced-motion handling.

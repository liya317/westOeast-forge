# Golden Example: From Vague Feedback to Tool-Ready Brief

This publish-safe example demonstrates the core promise of `design-review`: it does not stop at judging whether a design looks good or bad. It turns subjective B2B stakeholder feedback into business judgment, design problem diagnosis, Creative Reframe decision, tool path, and executable revision brief.

## Input

Source: screenshot-only review, so all visual values are `[est]`. No URL or editable file is available.

Scenario: a B2B enterprise infrastructure company has a campaign banner for a new server/cloud operations product. The current draft uses a busy neon technology background, an oversized white headline, a large promotional green CTA button, and a small brand mark in the upper-left corner.

Stakeholder feedback:

> "It feels too loud and not premium enough. Can you make it more low-key, but still keep it clickable?"

## Weak Baseline Response

Lower the saturation, darken the background, reduce contrast, and make the overall image more muted.

Why this fails:

- It treats "low-key" as a global image filter instead of a communication problem.
- It keeps the same oversized headline and promotional CTA, so the business tone is still loud.
- It makes the banner dull without improving hierarchy, credibility, or conversion path.
- It gives no usable next step for a designer, AI image tool, Figma, Photoshop, or website builder.

## design-review Output

### 1. Source Boundary

This is a screenshot-only assessment. Visual sizes, spacing, color, and contrast are `[est]`. Accessibility, DOM semantics, keyboard focus, responsive behavior, motion, and Web Vitals are `[unverified]` because no live URL or browser inspection is available.

### 2. Stakeholder Feedback Translation

"Low-key but still clickable" does not mean "make the whole image gray." It means:

- Reduce visual shouting while preserving attention.
- Move from campaign-poster tone to enterprise decision-maker tone.
- Make the product value easier to scan in 3-5 seconds.
- Keep one clear CTA, but make it feel like a business action instead of a sale button.

Translated problem statement:

> The banner needs calmer hierarchy, a more credible enterprise tone, and a clearer value path while retaining a visible next action.

### 3. B2B Business Judgment

| Question | Judgment |
|---|---|
| Who is it for? | `[observed]` IT operations, infrastructure, or enterprise procurement audiences. |
| What value is being offered? | `[observed]` Faster server startup and management efficiency, but the current headline does not make the product promise specific enough. |
| Why should the viewer believe it? | `[observed]` Product proof exists in the small supporting text, but it is visually secondary and easy to miss. |
| What is the next action? | `[observed]` CTA exists, but its oversized promotional style weakens enterprise credibility. |
| Main business risk | The draft may attract attention but reduce trust because it feels more like a loud ad than a serious enterprise solution. |

### 4. Core Design Problems

| Issue | Business impact | Fix direction |
|---|---|---|
| Oversized headline dominates the frame | Viewer remembers the complaint-style hook, not the product value | Shrink headline scale, split into calm headline + proof-led subline |
| Busy neon background competes with copy | Enterprise message feels noisy and less credible | Create a quiet copy zone with local background control, not global dulling |
| CTA looks like a mass-market promotion button | Weakens premium B2B tone | Use a smaller business CTA: "View solution", "Explore platform", or "Learn more" |
| Brand mark is present but not anchoring trust | The asset looks generic technology rather than brand-owned | Give the brand area more breathing room and align it with the main text grid |
| Product proof is visually buried | The strongest credibility point is easy to miss | Promote one quantified proof point near the headline |

### 5. Creative Reframe Decision

Creative Reframe: yes, but light.

The draft does not need a new concept from zero. It needs to move from "loud tech poster" to "controlled enterprise proof banner."

Recommended concept:

> Calm control room: one focused value claim, one proof point, one restrained CTA, and a background that supports infrastructure credibility without fighting the message.

Do not add more decorative technology elements. The problem is not missing decoration; it is weak information order.

### 6. Revision Brief

Use this as the handoff brief for a designer or production tool.

**Goal**  
Make the banner feel more enterprise, credible, and controlled while preserving click intent.

**Layout**  
Create a left-side or lower-left copy zone with a darker local overlay or simplified background plate. Keep background detail visible on the right side as atmosphere, but reduce detail directly behind text.

**Headline**  
Replace the complaint-style headline with a value-led headline:

```text
Accelerate server deployment with smarter operations
```

or, if Chinese copy is required:

```text
让服务器部署与管理更高效
```

**Proof line**  
Move one quantified proof point near the headline:

```text
Up to 30% faster startup and 3x faster virtual media operations
```

If the numbers are not legally approved, mark them `[unverified]` and use a safer alternative:

```text
Built for faster deployment, monitoring, and lifecycle management
```

**CTA**  
Replace the large promotional button with a smaller enterprise CTA:

```text
Explore solution
```

or:

```text
Learn more
```

Keep it visible, but reduce pill height and remove oversized icon decoration.

**Visual tone**  
Keep the brand accent color as a controlled highlight. Do not globally desaturate the image. Instead:

- Lower background intensity only behind text.
- Reduce purple/cyan competition near the headline.
- Use one accent color for CTA and one neutral color for proof text.
- Leave more negative space around the brand mark and CTA.

### 7. Tool Path

| Tool path | Use for | Instruction |
|---|---|---|
| AI image generation | Background simplification only | Generate or extend a calmer enterprise infrastructure background without text or logo. |
| Figma | Layout, hierarchy, CTA, responsive variants | Rebuild text, proof line, CTA, and safe area using editable layers. |
| Photoshop | Local background control | Add local blur/dim/contrast control behind copy; avoid global saturation reduction. |
| Website builder / HTML | If banner is web-rendered | Implement text and CTA as real DOM elements; preserve responsive wrapping and focus states. |

### 8. UX/UI Technical Audit Boundary

Because only a screenshot is available:

| Item | Status | Severity | Notes |
|---|---|---|---|
| Text contrast | `[est]` | P2 | Large white text likely passes on dark areas, but contrast behind detailed background varies. |
| Responsive behavior | `[unverified]` | P1 | Need mobile and desktop crops to confirm safe areas and text wrapping. |
| CTA focus/keyboard state | `[unverified]` | P2 | Requires live HTML or design-system spec. |
| Motion behavior | `[unverified]` | P3 | If animated, verify it does not reduce legibility or distract from CTA. |
| Performance / Web Vitals | `[unverified]` | P2 | Screenshot cannot provide LCP, CLS, INP, or asset-size evidence. |

### 9. Safety and Readiness

- Confirm brand/logo usage rights before publication.
- Confirm any quantified performance claims are approved for this channel and geography.
- If partner brands, real product UI, or customer logos appear in the final art, verify co-brand and usage scope.
- Keep final text and logo editable in Figma/PS or HTML; do not flatten them into an AI-generated bitmap.

### 10. Acceptance Criteria

The revision is successful when:

- A non-design stakeholder can explain the product value in 5 seconds.
- The banner feels calmer because hierarchy changed, not because the whole image became dull.
- One proof point is visible without creating small-text clutter.
- CTA remains visible but no longer feels like a mass-market promotion.
- The final handoff tells the next person exactly what to change in Figma, Photoshop, AI image generation, or HTML.

## Why This Is a Golden Example

This example covers the skill's full loop:

```text
vague feedback -> business judgment -> design problem -> Creative Reframe -> format fit -> UX/UI boundary -> safety readiness -> executable brief
```

It also captures a key failure mode: "low-key" is not a filter. For B2B marketing design, tone is mostly hierarchy, language, evidence, restraint, and tool-path discipline.

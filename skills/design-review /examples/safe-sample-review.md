# Safe Example: Screenshot-Only Brand KV Review

Input:

```text
Use $design-review to review this 1200x1200 LinkedIn KV draft for Client A, a synthetic B2B material technology brand.
The draft shows a product molecule, three application cards, and a headline. The stakeholder says it feels too flat and wants more elements.
Only a screenshot is available.
```

Expected condensed output shape:

```text
# Design Review: Client A LinkedIn Launch KV
Score: 5.5 / 10
Basis: screenshot-only path; visual values are [est], performance and exact tokens are unverified.

Main read:
The current draft is clean but behaves like an information card, not a launch KV. The business value is present, but the visual system does not make the material transformation memorable.

Key strengths:
- Clear product category and channel fit.
- Brand color appears consistently applied [est].

Key issues:
- Issue: product source, technology, and applications are split into parallel cards.
  Business impact: the audience has to assemble the story manually, so the launch loses memorability.
  Direction: reframe as a continuous material journey.
  Executable brief: create one integrated visual path from agricultural source -> molecular transformation -> end-use applications; reduce small labels and move precise text/logo into a Figma or PS finishing layer.

Format fit:
Use image synthesis or compositing for the no-text hero visual, then place headline, logo, trademark, and proof points in Figma/PS. Do not rely on pure image generation for exact text.
```

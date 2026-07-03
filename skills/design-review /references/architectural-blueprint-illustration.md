Knowledge level: methodology
Last updated: 2026-07-02
Source: Internal design-review pattern distilled from public blueprint/floor-plan visual conventions.

# Architectural Blueprint Illustration

Use this recipe when the reference is a top-down architectural/floor-plan illustration with a blueprint or hand-drafted look, especially when the user asks to review, extract style, or generate a reproduction prompt.

## Design Language

Name it as: **Architectural Blueprint Illustration + Hand-drafted Editorial Plan**.

Core DNA:
- Top-down orthographic floor plan, never perspective or 3D.
- Vivid cobalt/blueprint blue ink linework on off-white textured paper.
- Thick exterior walls, thinner interior partitions, finest annotation/detail lines.
- Technical drafting signals: dimension lines, tick marks, arrows, door-swing arcs, labels, symbols.
- Handwritten-style room labels and annotations; treat text as a visual texture unless exact copy is required.
- Interior detail density: furniture, fixtures, plants, books, decor, stairs, counters, bathroom fixtures.
- Surface patterns: herringbone wood flooring, tiled bathroom grid, deck planks, brick/linear floor patterns.
- Centered composition with generous white margin; editorial poster/architecture-magazine feel.

## Tokens To Extract

For screenshot-only extraction, mark all values `[est]`.

- background: warm white paper with subtle grain, approx `#f4f4f1` to `#fafafa` `[est]`
- primary ink: cobalt/blueprint blue, approx `#123fd8` / `#1f45d8` `[est]`
- secondary ink: same hue at lower opacity, approx 25-55% `[est]`
- exterior wall stroke: 6-12 px depending on canvas size `[est]`
- interior wall stroke: 2-5 px `[est]`
- detail stroke: 1-2 px `[est]`
- annotations: handwritten/casual drafting script, small scale, blue ink `[est]`
- layout: centered plan, wide paper margin, no full-bleed image crop.

## Nonstandard Lock Section

Always lock these items in reproduction prompts:

```
## Nonstandard Lock - STRICT, do not normalize
- View: top-down orthographic architectural floor plan only. Do not convert to perspective, 3D render, interior scene, or exterior facade.
- Palette: monochrome cobalt blue ink on textured white paper. Do not add multicolor rendering, neon glow, shadows, or photorealistic materials.
- Line hierarchy: exterior walls must stay much thicker than partitions and details. Do not flatten all strokes to one line weight.
- Drafting texture: keep slight hand-drafted imperfection, handwritten annotations, dimension marks, dashed door-swing arcs, and surface hatch patterns.
- Text handling: labels may be handwritten-style visual labels; do not rely on AI-generated text for exact spelling or construction documents.
```

## Reproduction Prompt Block

```
Top-down orthographic architectural floor plan illustration of a compact modern home, vivid cobalt blue ink linework on textured warm white paper, thick exterior walls and thin interior partition lines, technical dimension marks and arrow ticks, dashed curved door-swing arcs, handwritten-style room labels, furniture symbols and interior details including bed, sofa, coffee table, dining table with chairs, kitchen counter and stove, bathroom fixtures, closet, stairs, plants, books and small decor, herringbone wood flooring, tiled bathroom grid, deck plank pattern, crisp architectural drafting symbols, slightly imperfect hand-drafted lines, subtle paper grain and ink bleed, centered composition with generous white margins, editorial architecture magazine illustration, monochrome blue and white palette.

Negative: perspective view, 3D render, photorealistic interior, colorful materials, neon glow, heavy shadows, exterior facade, distorted floor plan, messy layout, blurry linework, unreadable dense text, exact construction document.
```

## Practical Caveat

Image-generation tools often fail at exact labels, measurements, and architectural validity. For commercial or technical use, generate the visual without relying on exact text, then add labels/dimensions later in Figma, Illustrator, CAD, HTML/SVG, or Photoshop.

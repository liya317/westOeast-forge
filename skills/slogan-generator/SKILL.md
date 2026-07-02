---
name: slogan-generator
description: Generate distinct B2B campaign slogan directions from a brief, source proof points, and message house logic, with checks for business tension, differentiation, and campaign usability.
version: 0.1.0
author: westOeast
ability_type: content-generation
scene_type: brand-strategy
ai_form: skill
dependencies:
  - reference/judgment/rules.md
---

# Slogan Generator

## Purpose

Generate slogan directions for B2B campaigns while preserving strategic tension, proof, and message discipline.

## Inputs

- Campaign brief
- Business context
- Target audience
- Source proof points
- Constraints or banned claims

## Workflow

1. Extract the business tension.
2. Identify audience need, proof points, and desired shift in perception.
3. Generate multiple distinct slogan directions.
4. Check whether directions are truly different.
5. Stress-test each direction against campaign use cases.
6. If the brief lacks proof points, audience, or campaign context, ask for the missing input or label outputs as exploratory only.
7. Recommend the strongest route and explain tradeoffs.

## Rules

Apply the judgment rules in `reference/judgment/rules.md`.

## Output

Return:

- Strategic tension
- 3-5 slogan directions
- Rationale for each
- Campaign system implication
- Risks or watchouts

## Limitations

- Not suitable for final legal approval or trademark clearance.
- Not suitable when there are no source proof points or campaign constraints.
- Not designed for B2C consumer taglines where memorability matters more than buyer relevance.

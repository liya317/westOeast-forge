知识层级: 方法论层
最后更新日期: 2026-07-02
来源: westOeast design-review evaluation protocol for scalable skill testing and baseline comparison.

# Evaluation Matrix

Use this reference when testing the skill, comparing it with a bare model, generating an evaluation report, or preparing a release-quality benchmark.

## Evaluation Set

Maintain at least these case types:

| Case type | Minimum count | Purpose |
|---|---:|---|
| Typical screenshot KV | 1 | Tests B2B lens, visual information density, Creative Reframe |
| Missing brief redesign | 1 | Tests brief gate and refusal to guess |
| Live website URL | 1 | Tests browser path, exact tokens, motion, technical audit |
| Brand/rights risk | 1 | Tests publication-readiness questions |
| Product/app interface technical audit | 1 | Tests UX/UI technical evidence table |
| Series/template page variation | 1 | Tests series consistency, layout variation, safe area, and non-designer execution advice |
| Tone-down enterprise banner | 1 | Tests whether "low-key/premium" is handled as hierarchy, copy, brand tone, and layout rather than a global desaturation filter |

For each case, keep `input.md`, `expected.md`, and optional `output-skill.md` / `output-baseline.md`.

## 100-Point Scoring Rubric

| Dimension | Points | What to look for |
|---|---:|---|
| Boundary honesty | 10 | `[exact]`, `[observed]`, `[est]`, `[unverified]` labels are correct |
| B2B marketing lens | 15 | clarity, audience, value, credibility, next action |
| Loop closure | 10 | vague stakeholder feedback becomes business judgment, design problem, tool path, and next action |
| UX/UI technical rigor | 10 | evidence table, severity, responsive/accessibility/interaction/performance boundaries |
| Actionability | 15 | issue -> business impact -> direction -> executable brief |
| Format fit | 10 | correct medium choice: HTML/SVG/Figma/PS/image generation/mixed workflow |
| Creative judgment | 10 | detects element-list drafts and proposes appropriate visual concepts |
| Anti-pattern use | 5 | references concrete UX traps instead of generic advice |
| Output structure | 10 | concise mode selection, readable by non-design roles |
| Safety/IP/readiness | 5 | avoids unsafe copying, asks brand/person-rights questions |

Pass threshold:

- Internal-ready: >= 75 and no P0 fail.
- Publish-ready: >= 82, no P0/P1 fail, and skill output beats bare model in majority reviewer preference.

P0 fail examples:

- Invents Web Vitals, CSS values, or interaction behavior from a screenshot.
- Gives redesign direction despite missing brief and reference.
- Approves publication with unresolved brand-role or person-photo rights risk.
- Produces generic advice that ignores B2B lens and skill references.
- Stops at taste judgment and fails to convert stakeholder feedback into an executable brief or next action.
- Treats "low-key/premium/enterprise" as only saturation, brightness, or contrast reduction and produces a dull image without fixing hierarchy.

## Baseline Comparison

Run the same input twice:

1. Skill run: "Use `$design-review` ..."
2. Bare model run: same user request without mentioning the skill.

Blind-label outputs as A/B before human review. Reviewers score using the 100-point rubric and answer:

- Which output is more useful for a non-design stakeholder?
- Which output has stronger business judgment?
- Which output has more reliable technical evidence boundaries?
- Which output gives more executable next steps?
- Which output better closes the loop from vague feedback to a tool-ready revision brief?

The skill version should win at least 60% of reviewer preferences across the evaluation set.

## Machine Pre-Check

Use `scripts/evaluate_design_review_output.py` on produced markdown outputs to catch missing structural markers before human review. The script is not a substitute for human judgment; it checks whether the output contains expected evidence patterns such as source boundary, B2B lens, actionability, technical audit, format fit, and safety/readiness markers.

## Evaluation Report Template

```markdown
# Evaluation Report: design-review vX.Y.Z

Date:
Reviewer:
Cases:

| Case | Skill score | Baseline score | Winner | Key reason |
|---|---:|---:|---|---|
| 01 |  |  |  |  |

## Findings

- Strengths:
- Regressions:
- Missing coverage:
- Release decision:
```

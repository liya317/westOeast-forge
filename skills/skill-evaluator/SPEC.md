# Skill Evaluator Specification

## Review Target

- Skill name: skill-evaluator
- Version: 0.1.0
- Review status: draft

## Required Structure

- `SKILL.md` includes required Jun2026 frontmatter and sections.
- `README.md` explains usage, fit, non-fit, and examples.
- `reference/methodology/harness-summary.md` summarizes formal checks.
- `reference/judgment/review-rubric.md` summarizes manual review criteria.
- `tests/` includes at least three cases with input and expected files.

## Acceptance Criteria

- Separates formal structure gaps from judgment-quality concerns.
- Uses the Jun2026 Skill Standard vocabulary consistently.
- Identifies missing tests, missing frontmatter, and missing limitations.
- Flags thin or generic judgment rules as a review risk.
- Returns pass, conditional pass, or revise.

## Manual Review Checklist

- Review comments are actionable.
- Open-source boundary concerns are explicit.
- The skill does not pretend to automate human business judgment.

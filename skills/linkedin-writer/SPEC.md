# LinkedIn Writer Specification

## Review Target

- Skill name: linkedin-writer
- Version: 0.1.0
- Review status: draft

## Required Structure

- `SKILL.md` includes required v2 frontmatter and sections.
- `README.md` explains usage, fit, non-fit, and examples.
- `reference/judgment/rules.md` contains public judgment rules.
- `tests/` includes at least three cases with input and expected files.

## Acceptance Criteria

- Preserves source facts and avoids invented claims.
- Identifies whether the source supports a LinkedIn post.
- Keeps the brand role visible when the source provides it.
- Adapts genre instead of forcing every source into thought leadership.
- Stops or asks for more input when the source is too thin.

## Manual Review Checklist

- The rewrite sounds credible for overseas B2B readers.
- The output avoids generic AI-style promotional wording.
- The diagnosis is useful enough to guide revision, not only a pass/fail label.

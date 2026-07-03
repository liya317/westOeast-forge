# Contributing

Thank you for improving `design-review`.

This skill is intentionally practical: it should help non-design teams make better B2B marketing design decisions, not only produce prettier language.

## Principles

- Keep outputs actionable: name the issue, business impact, design direction, and executable instruction.
- Mark source confidence clearly: `[exact]`, `[observed]`, `[est]`, or `[unverified]`.
- Protect client confidentiality: do not add real client names, private asset paths, unpublished work, or proprietary briefs.
- Prefer reusable judgment frameworks over one-off taste notes.
- Add a regression test for every failure mode that could plausibly happen again.

## Local Checks

Run the bundled structural QA script against at least one example:

```bash
python3 scripts/evaluate_design_review_output.py examples/golden-loop-closure-example.md
```

If you have the external skill harness available, run it from the repository parent:

```bash
python3 /path/to/skill-harness/harness/harness.py /path/to/design-review --ci
```

## Test Cases

Each test case should include:

- `input.md`: the user request, available source type, and relevant constraints.
- `expected.md`: required behavior, boundary language, and fail conditions.

Use sanitized, publish-safe descriptions. If a real project inspired the test, remove brand names, asset paths, client names, and any uniquely identifying campaign details.

## Pull Request Checklist

- README still explains installation and usage.
- `SKILL.md` version and `CHANGELOG.md` are updated for user-visible behavior changes.
- New references are linked from `SKILL.md` only when they are actually needed by the workflow.
- No private client names, local file paths, or unreleased assets are included.
- Structural QA or harness checks pass.

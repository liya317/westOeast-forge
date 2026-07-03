# Release Checklist

Use this checklist before publishing a public GitHub release.

## Required

- Confirm `SKILL.md` version matches the latest `CHANGELOG.md` entry.
- Run the external skill harness when available.
- Run the structural QA script on a representative example.
- Scan for private names, client brands, local paths, and unpublished asset references.
- Rebuild the zip from the final source state.

## Suggested Commands

From the parent directory that contains `design-review`:

```bash
python3 /path/to/skill-harness/harness/harness.py design-review --ci
python3 design-review/scripts/evaluate_design_review_output.py design-review/examples/golden-loop-closure-example.md
rg -n "/Users/|/Desktop/|/Downloads/|Hewlett|Packard|HPE|Ozon|OZON" design-review --glob '!RELEASE.md' --glob '!.github/**'
zip -r design-review-open-source.zip design-review
```

Adjust the sensitive-term scan for the actual project before release.

## Release Notes Template

```markdown
## design-review vX.Y.Z

### Added
- 

### Changed
- 

### Fixed
- 

### Validation
- Harness:
- Structural QA:
- Safety scan:
```

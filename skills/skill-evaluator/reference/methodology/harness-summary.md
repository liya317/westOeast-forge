# Harness Summary

- Knowledge layer: methodology
- Last updated: 2026-07-02
- Source: Skill Harness Alignment Draft v2, 2026-06-26

## Formal Checks

- Required files: `SKILL.md`, `README.md`, `SPEC.md`.
- Required test directory: `tests/` with at least three cases.
- Each test case includes an input file and an expected output traits file.
- Required `SKILL.md` frontmatter fields: `name`, `description`, `version`, `author`, `ability_type`, `scene_type`, `ai_form`.
- Required `SKILL.md` body sections: Purpose, Inputs, Workflow, Rules, Output, Limitations.
- Referenced `reference/` paths must exist.
- Reference files must be markdown or CSV and include knowledge layer, last updated date, and source.

## Warnings

- `SKILL.md` body over 500 lines should be reviewed for possible reference extraction.
- `examples/` is strongly recommended for GitHub publication but is not a formal harness blocker.

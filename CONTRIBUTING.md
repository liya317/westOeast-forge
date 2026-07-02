# Contributing

感谢你对 westOeast Forge 的兴趣。Forge 欢迎和 B2B 出海营销相关的 skill、example、方法论补充和问题反馈。

This file is the source of truth for contribution standards. The current skill standard is the **Jun2026 Skill Standard**.

## What Makes A Forge Skill

A Forge skill is not just a prompt. It should:

1. Solve a real, repeated B2B global marketing problem.
2. Add judgment beyond a generic model response.
3. Declare what inputs it needs and what output it produces.
4. Include tests so quality can be checked.
5. Protect customer data and internal westOeast know-how.

## Jun2026 Skill Standard

Every public skill submission must include:

- `SKILL.md`
- `README.md`
- `SPEC.md`
- `tests/` with at least 3 cases
- At least 1 `typical` case and 1 `edge` case
- Each test case has `input.md` and `expected.md`

`SKILL.md` must include frontmatter:

- `name`
- `description`
- `version`
- `author`
- `ability_type`
- `scene_type`
- `ai_form`
- `dependencies` when the skill references `reference/`, another skill, or an external tool

`SKILL.md` must include these sections:

- `Purpose`
- `Inputs`
- `Workflow`
- `Rules`
- `Output`
- `Limitations`

Optional slots:

- `reference/`: include only when the Rules section depends on separate knowledge files. Referenced paths must exist.
- `examples/`: strongly recommended for real sanitized examples, but do not invent examples just to fill the folder.
- `assets/` and `scripts/`: include only when needed.
- `reference-internal/`: for private knowledge only; do not publish customer data or full internal decision trees.

Reference files must be Markdown or CSV. Each public reference file should state its knowledge layer, last updated date, and source.

## How To Submit A Skill

1. Open a Skill Proposal issue if the contribution is substantial.
2. Copy `skills/_template/`.
3. Rename the folder using kebab-case.
4. Fill `README.md`, `SKILL.md`, `SPEC.md`, and `tests/`.
5. Add `reference/` only if the skill needs separate rules or knowledge files.
6. Add real sanitized examples only when available.
7. Open a pull request and complete the skill checklist.

## Review Criteria

Maintainers review two kinds of rules:

- Formal rules: required files, fields, sections, tests, naming, and referenced paths.
- Quality rules: judgment density, semantic consistency, knowledge specificity, useful edge cases, and open-source safety.

Public candidates must pass formal rules before deeper quality review.

## Open Source Boundary

Public version: teach how to think.  
Internal version: preserve the full answer library.

Do not submit:

- Customer names, private data, or unpublished business information
- Details that can reveal a customer identity by inference
- Full client case libraries, deep decision trees, or internal reviewer notes
- Supplier, employee, or partner private information
- Full third-party materials without permission

## Methodology Changes

`methodology/` represents westOeast's public methodology skeleton. Changes there need stricter review. Please open an issue before making large edits.

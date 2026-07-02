# LinkedIn Editor Skill Package

LinkedIn Editor is a three-skill package for turning Chinese B2B marketing source material into a reviewed English LinkedIn post.

## Package Contents

| Skill | Role | Path |
|---|---|---|
| LinkedIn Editor | Orchestrates writer, reviewer, repair, and final check | [`linkedin-editor/`](./linkedin-editor/) |
| LinkedIn Editor Writer | Drafts source-faithful English LinkedIn posts | [`linkedin-editor-writer/`](./linkedin-editor-writer/) |
| LinkedIn Editor Reviewer | Reviews publish safety, reader pull, and repair needs | [`linkedin-editor-reviewer/`](./linkedin-editor-reviewer/) |

## How To Install

Install the whole package folder, not only one child skill. The three skills are designed to work together.

```text
linkedin-editor/
├── linkedin-editor/
├── linkedin-editor-writer/
└── linkedin-editor-reviewer/
```

If your agent platform requires flat skill folders, copy the three child folders together into that platform's skills directory.

## How To Use

Use the orchestrator for normal publishing work:

```text
Use linkedin-editor to turn this Chinese B2B source into a reviewed English LinkedIn post.
Source-only mode.
Target audience: overseas distributors and operations leaders.

[paste source]
```

Use `linkedin-editor-writer` only when you need a first draft. Use `linkedin-editor-reviewer` only when you already have a draft and want a stricter source-faithfulness review.

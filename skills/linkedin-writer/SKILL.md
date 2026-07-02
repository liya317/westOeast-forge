---
name: linkedin-writer
description: Diagnose and rewrite Chinese B2B outbound marketing source content into English LinkedIn feed posts while preserving source facts, brand role, genre, and overseas B2B reader fit.
version: 0.1.0
author: westOeast
ability_type: content-generation
scene_type: b2b-content-marketing
ai_form: skill
dependencies:
  - reference/judgment/rules.md
---

# LinkedIn Writer

## Purpose

Transform Chinese B2B marketing source content into an English LinkedIn feed post for overseas audiences.

## Inputs

- Source text
- Brand or company context
- Target audience
- Target market, if known
- Fact constraints, if any

## Workflow

1. Diagnose whether the source is suitable for a LinkedIn feed post.
2. Extract a source-only fact list.
3. Identify the source genre: PR news, event recap, case story, product update, or point-of-view article.
4. Decide whether to rewrite, lightly adapt, or stop with a limitation note.
5. Draft the LinkedIn post.
6. If the source is too thin, missing brand context, or asks for unsupported claims, stop and ask for the missing input or return a limitation note.
7. Check for invented facts, brand disappearance, genre drift, and AI-like wording.

## Rules

Apply the judgment rules in `reference/judgment/rules.md`.

## Output

Return:

- Suitability diagnosis
- LinkedIn post draft
- Source-fact notes
- Revision risks

## Limitations

- Not suitable for creating net-new thought leadership without source material.
- Not suitable for legal, financial, technical, or customer claims that are absent from the source.
- Not a channel strategy skill; it produces or diagnoses a single LinkedIn feed post.

---
name: linkedin-writer
description: Diagnose and rewrite Chinese B2B outbound marketing source content into English LinkedIn feed posts while preserving source facts, brand role, genre, and overseas B2B reader fit.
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
6. Check for invented facts, brand disappearance, genre drift, and AI-like wording.

## Rules

- Do not invent facts, numbers, quotes, use cases, or customer claims.
- Do not turn thin source material into fake expertise.
- Preserve the brand's role unless there is a clear reason not to.
- If the source cannot support a strong LinkedIn post, say so.

## Output

Return:

- Suitability diagnosis
- LinkedIn post draft
- Source-fact notes
- Revision risks


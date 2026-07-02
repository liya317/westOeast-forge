# LinkedIn Editor

Turn Chinese B2B marketing material into one clear, source-faithful English LinkedIn post — readable, but never fabricated. This is the **orchestrator**: it runs the writer and the independent reviewer for you, with a bounded repair limit, and returns a reviewed, repaired post plus a short change log.

## What it does

`linkedin-editor` sequences two companion skills so you do not have to invoke them by hand:

`Writer draft → Reviewer repair plan → Writer exact local fix → Reviewer final check → Delivery`

- Stays close to the source; no invented numbers, customers, outcomes, award names, or narrowed categories.
- Keeps useful specifics instead of flattening everything into generic marketing language.
- Separates **Publish Safety** (is it safe to post?) from **Reader Pull** (is it engaging?), and never ships a fact-safety failure.

## What it does not do

It does not outperform an expert human writer, invent claims the source cannot support, turn thin material into deep thought leadership, judge real market performance, or replace final human review. It improves on the realistic default — a marketer using a naked LLM with no source-safety guardrails — not on a strong human draft.

## How to use

1. Drop the three `skills/` folders (`linkedin-editor`, `linkedin-editor-writer`, `linkedin-editor-reviewer`) into your agent platform's skills directory.
2. Point `linkedin-editor` at a Chinese B2B source and ask for a reviewed, repaired English LinkedIn post.
3. You get back: final draft, source ceiling, review summary (Publish Safety / Reader Pull / Genre Fit), repair log, and optional alternate angles when the source supports them.

## Which entry to use

| Situation | Use | Result |
|---|---|---|
| You have a Chinese B2B source and want one publishable English LinkedIn post | `linkedin-editor` | Full pipeline: final draft, source ceiling, review summary, repair log, proof requests, optional angles |
| You already have an English draft and want to check whether it overclaims | `linkedin-editor-reviewer` | Publish-safety review, issue list, proof requests, bounded repair plan |
| You want a first draft and source-supported directions before full review | `linkedin-editor-writer` | Draft, evidence notes, craft notes, proof requests, optional angles |
| The source is thin, such as an award note or product announcement | `linkedin-editor` | A modest honest version plus the limits of what the source can support |
| You want public context added | Ask for `research-assisted mode` | Public context can add background, but cannot prove the client's own results |

Use the full `linkedin-editor` pipeline when the draft may be published. Use the standalone writer or reviewer when you only need one side of the workflow.

## When to use / not use

- **Use** for: articles, PR announcements, trade-show recaps, product cases, brochures, thought-leadership drafts → one English LinkedIn feed post.
- **Not for**: consumer/B2C viral posts, carousels or images, multi-post series, or judging which message will actually perform in-market.

## Example

**Input:** a 2,000-character Chinese cross-border-payments brochure, full of capability lists and marketing superlatives.

**Output:** one English LinkedIn post that leads with a concrete, source-supported angle, keeps the real specifics (markets served, what the product does), drops the unsupported superlatives, and carries a review summary confirming zero fabrication. Repair log: 1 round, one over-claim trimmed.

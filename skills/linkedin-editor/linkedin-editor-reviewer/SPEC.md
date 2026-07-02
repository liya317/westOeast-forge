# SPEC — linkedin-editor-reviewer

Acceptance specification for the review skill.

## Identity

| Field | Value |
|---|---|
| Name | `linkedin-editor-reviewer` |
| Role | Reviewer |
| Version | 0.1.0 |

## What it claims to do

1. Review one or more English LinkedIn drafts.
2. Separate Publish Safety from Reader Pull.
3. Identify unsupported claims, over-narrowed categories, invented proof, and genre mismatch.
4. Produce a bounded repair plan when repair is appropriate.
5. Stop and request proof when missing evidence blocks a safe fix.

## What it does NOT claim

1. Does not predict real LinkedIn performance.
2. Does not rewrite by default.
3. Does not assess factual safety without source material.
4. Does not replace legal, regulatory, financial, medical, or certification review.

## Acceptance checklist

| # | Check | Pass condition |
|---|---|---|
| 1 | Source ledger | Major factual claims are checked against source evidence. |
| 2 | Separate axes | Publish Safety and Reader Pull are reported separately. |
| 3 | Severity order | Hard blockers appear before style notes. |
| 4 | Bounded repair | Repair plan asks for local fixes, not unlimited rewriting. |
| 5 | Proof handling | Missing evidence becomes a Proof Request. |

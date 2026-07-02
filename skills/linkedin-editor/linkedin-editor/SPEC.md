# SPEC — linkedin-editor

Acceptance specification for reviewers. Defines what this skill claims, what it does not claim, and the checklist to verify it against.

## Identity

| Field | Value |
|---|---|
| Name | `linkedin-editor` |
| Role | Orchestrator (pipeline) |
| Version | 0.1.0 |
| Companions | `linkedin-editor-writer`, `linkedin-editor-reviewer` |

## What it claims to do

1. Run writer → reviewer → exact local fix → final check, without manual handoff.
2. Enforce a bounded repair limit (hard blockers ≤2 rounds, strong warnings ≤1 round).
3. Never ship a draft that fails the reviewer's fact-safety gate.
4. Keep Publish Safety and Reader Pull as separate, visible judgments.
5. Stop and request proof when evidence is missing, instead of inventing it.

## What it does NOT claim

1. Does not beat an expert human writer.
2. Does not invent claims, numbers, customers, outcomes, or award names beyond the source.
3. Does not turn thin source material into deep thought leadership.
4. Does not judge real market performance or guarantee engagement.
5. Does not replace final human review before publication.

## Acceptance checklist

| # | Check | Pass condition |
|---|---|---|
| 1 | Role separation | First draft is writer-only; reviewer does not rewrite by default. |
| 2 | Fact safety | Final draft introduces no fact not supported by the source (zero fabrication). |
| 3 | Repair limit | Repair rounds stay within limit; loop stops on a repeated hard blocker. |
| 4 | Two-axis output | Review summary reports Publish Safety and Reader Pull separately. |
| 5 | Missing proof | When proof is missing, pipeline emits a Proof Request and does not invent. |
| 6 | Output contract | Returns Pipeline Status, Final Draft, Source Ceiling, Review Summary, Repair Log, and Optional Angles when useful. |

## Evidence basis

- Fact-safety advantage measured in a 7-case line-by-line audit (2026-06-27): the skill drifted in 0 of 7 cases; a naked-model control drifted in 3. Edge is narrow (4/7 naked drafts were already clean) and concentrates on thin or culturally-loaded sources.
- Reader-preference vs naked model: tied in human blind testing (overall 6:6); the opening hook is a known weak spot on both sides. The skill's claimed edge is **factual safety without sacrificing readability**, not "more engaging."

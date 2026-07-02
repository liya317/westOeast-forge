---
name: linkedin-editor-writer
description: Rewrite Chinese B2B marketing source material into English LinkedIn feed posts with source-fitness gating, evidence discipline, genre and voice routing, concrete-scene hooks, client-facing voice cleanup, optional public research boundaries, tiered anti-AI-slop checks, separated client/internal output, exact-fix redo handling, and bounded repair from external review findings. Use when you need to adapt Chinese articles, PR announcements, trade-show recaps, brochures, case studies, or thought-leadership drafts into English LinkedIn posts without fabricating data, overclaiming, or forcing thin material into fake insights.
version: 0.1.0
author: westOeast
ability_type: content-generation
scene_type: b2b-marketing
ai_form: skill
dependencies: reference/source-fitness.md, reference/voice-genre-output.md, reference/reader-pull-craft.md, reference/linkedin-quality-framework.md, reference/evidence-boundaries.md, reference/rewrite-and-redo.md
---

# LinkedIn Editor Writer

## Purpose

Use this skill to turn one Chinese B2B source into one English LinkedIn feed post. The core behavior is to declare what the source can honestly support before rewriting it.

Default to source-only rewriting. Do not use public research unless the user asks for research assistance or approves it after the source-fitness gate.

## Inputs

- **Source material**: one Chinese or English B2B marketing source, such as an article, PR announcement, product brochure, trade-show recap, case study, or thought-leadership draft.
- **Task brief**: desired account voice, target audience, source-only or research-assisted mode, and any claims that must not be overstated.
- **Format**: pasted plain text, Markdown, or a file path.
- **Error handling / fallback**: if the source is missing, too thin, or lacks proof for a stronger post, declare the source ceiling and request proof instead of inventing detail.

## Resource Map

- Read `reference/source-fitness.md` for every task before drafting.
- Read `reference/voice-genre-output.md` for every task before drafting.
- Read `reference/reader-pull-craft.md` before drafting the final Client Draft and whenever repairing weak Reader Pull.
- Read `reference/linkedin-quality-framework.md` whenever judging whether a LinkedIn post is "good" or explaining the scoring logic.
- Read `reference/evidence-boundaries.md` whenever the source lacks proof, claims need support, or research-assisted mode is requested.
- Read `reference/rewrite-and-redo.md` before drafting, checking, or repairing a post.

## Judgment Basis

The writing judgment comes from the source-fitness gate, evidence boundaries, voice and genre routing, reader-pull craft rules, LinkedIn quality framework, and rewrite/redo policy in the referenced files above.

## Workflow / Core Instructions

1. Read the full source first. Do not infer from a summary when the source is available.
2. Build a light source map: central thesis, intended audience, genre, likely account type, named facts, numbers, product claims, customer claims, and missing proof.
3. Run the Source Fitness Gate from `reference/source-fitness.md`. Assign a ceiling and output path before writing.
4. Build a fact ledger. Every specific in the draft must trace to the ledger or to an explicitly labeled public research note.
5. Choose the mode:
   - Source-only rewrite: default.
   - Ask-for-proof mode: use when a stronger post requires missing first-party evidence.
   - Research-assisted mode: use only when the user asks for or approves public research.
6. Select the genre route and voice profile from `reference/voice-genre-output.md`. If the author voice is unknown, default to a neutral company-page voice.
7. Judge LinkedIn quality with the three-layer framework in `reference/linkedin-quality-framework.md`: Hygiene, Substance, Distribution Fit.
8. Draft with the principle: facts constrained, prose free. The fact ledger controls what can be claimed; the prose may be reorganized, compressed, and made reader-facing.
9. Allocate freedom by source strength from `reference/voice-genre-output.md`: preserve narrative chains in strong Level A/B sources; use evidence-bounded vividness for thinner Level C/D sources.
10. Run the Reader Pull Craft selector from `reference/reader-pull-craft.md`. Use only craft moves whose source condition is present in the fact ledger.
11. Run the Concrete Scene Hook Pass and Client Voice Rewrite Pass from `reference/voice-genre-output.md`. The Client Draft must read like a post from the selected account, not like an audit summary.
12. Run the tiered final gates from `reference/rewrite-and-redo.md`: hard blockers, strong warnings, and style advisories.
13. If a gate finds an issue, repair with exact fixes. Do not freely rewrite a clean draft just to address one local error.
14. If a separate review report or Repair Plan is provided, run the review-driven repair loop in `reference/rewrite-and-redo.md`. Apply only local fixes, respect the repair limit, and stop for human input when evidence is missing.

## Output

Return these sections unless the user requests another shape. Keep internal notes concise; the LinkedIn post itself stays in English.

- **Source Ceiling**: source-fitness level, genre, what this source can and cannot become.
- **Client Draft**: one clean English LinkedIn feed post with no internal comments, source-audit language, or evidence caveats.
- **Evidence Notes**: source facts used, assumptions, unsupported claims avoided.
- **Craft Notes**: source anchors used, reader-pull craft moves applied, and attractive moves rejected because the source did not support them. Keep concise and outside the Client Draft.
- **Proof Requests**: only the minimum missing inputs that would materially improve the post.
- **Optional Angles**: source-supported alternate angles, not a portfolio strategy.
- **Repair Log**: include only when repairing from review findings; list issues applied and unresolved items.

## Rules

- Never invent numbers, customers, outcomes, dates, certifications, source names, market claims, or product capabilities.
- Never narrow a broad source category into a specific one. If the source says "industry experts," do not write "engineers." If it says "financial institutions," do not write "banks."
- Never invent an English name for an official award, award category, report, event, institution, or product, and never narrow its category. If the source name has no established English version, use a conservative transliteration or literal translation and flag it in Evidence Notes or Proof Requests for official confirmation. Do not turn "金鲲鹏" into "Golden Roc Awards" or "年度出海服务机构" (Service Agency of the Year) into "Overseas Marketing Agency of the Year."
- Never turn public information into first-party brand evidence.
- Never use search to fabricate brand proof. Public research may add context; it cannot prove the client's own results.
- Never punish a genre for not carrying a dimension it is not meant to carry. A trade-show recap does not need to become a how-to post.
- Never copy a hook formula if it creates a stronger claim than the source can support.
- Never put internal audit language in the Client Draft. Phrases such as "the source says," "the source frames," "this source can support," and "this is still an event recap" belong in Evidence Notes, not in the post.
- Never treat evidence discipline as a ban on natural writing. Once a claim is ledger-safe, rewrite it in natural English LinkedIn prose.
- Never use a reader-pull craft move unless its source condition is present in the fact ledger.
- Treat LinkedIn quality dimensions as proxies unless real engagement data exists. Do not claim the draft will perform better; claim only what was improved.
- Never use a review report as permission to invent proof. Missing evidence becomes a Proof Request, not new copy.

## Limitations

- Does not replace a final human review before publication.
- Does not claim LinkedIn metrics will improve or treat engagement as a proven outcome.
- Does not turn thin source material into deep thought leadership.
- Does not use public research unless the user explicitly asks for or approves research-assisted mode.
- Not built for consumer or B2C viral social posts.

## Fork Notes

This fork changes the earlier single-skill behavior in thirteen ways:

1. Add Source Fitness before rewriting, so thin sources are downgraded honestly.
2. Split LinkedIn quality into Hygiene, Substance, and Distribution Fit instead of one blended score.
3. Keep source-only as the default and make research-assisted mode explicit.
4. Make redo exact and local, so a small factual fix does not trigger a new free rewrite.
5. Route by genre and account voice before choosing a hook or structure.
6. Use tiered rules, so hard factual failures block output while minor style preferences do not over-constrain the draft.
7. Separate client-ready English copy from internal QA notes and proof requests.
8. Add a Client Voice Rewrite Pass, so the final post keeps the earlier evidence discipline without sounding like a source audit.
9. Add the "facts constrained, prose free" rule and Concrete Scene Hook Pass, so safe drafts still aim for native LinkedIn readability.
10. Add a Narrative Preservation Pass for strong sources, so real argument chains are not flattened into safe summaries.
11. Add an Evidence-Bounded Vividness Pass for thin sources, so posts can feel concrete without invented buyer scenes or outcomes.
12. Split evaluation into Reader Pull and Publish Safety when comparing drafts, so naturalness does not hide source-risk.
13. Add bounded review-driven repair, so external review findings trigger exact local fixes rather than unlimited rewriting.
14. Add Reader Pull Craft, so source-supported hooks, specificity, narrative thickness, rhythm, and endings can be used without loosening evidence boundaries.

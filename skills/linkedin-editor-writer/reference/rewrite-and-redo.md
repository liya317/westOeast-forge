<!--
知识层级: 判断层 (judgment)
最后更新: 2026-06-27
来源: westOeast / linkedin-editor
-->

# Rewrite And Redo

Use this file before drafting and when repairing a draft.

## Drafting Rules

- Produce one English LinkedIn feed post by default.
- Keep the post around 180-400 words unless the source ceiling calls for a shorter version.
- Use short paragraphs, but do not make every sentence isolated.
- Lead with a source-supported reason to read.
- Prefer a concrete source-supported scene or anchor before an abstract claim.
- Preserve the source's best proof.
- Cut empty vendor language.
- Keep a visually separated brand signature when vendor identity is relevant and source-supported.
- Match the selected genre route and account voice. Do not add first-person experience unless the source or user established it.
- After the evidence-safe draft, run a client-facing voice pass so the post does not sound like a source audit.
- Keep facts constrained and prose free: factual scope is strict, but sentence structure, order, rhythm, and reader-facing framing should feel natural.
- For strong Level A/B sources, preserve the main narrative chain instead of flattening the material into a safe summary.
- For thin Level C/D sources, make the post concrete only with source-contained scenes, stakeholders, products, actions, and signals.

## Genre-Aware Drafting

| Source route | Draft behavior |
|---|---|
| Level A Ready | Write a strong post with a clear point and proof |
| Level B Proof-light | Write cautiously; mark proof requests after the draft |
| Level C Fact-rich but point-light | Build a practical angle from the facts; avoid fake contrarian framing |
| Level D Thin genre piece | Make the genre more concrete and human; do not turn it into a how-to |
| Level E Under-specified | Return diagnosis and needed inputs; draft only a low-risk version if useful |

## Rule Tiers

Use tiers so the model does not over-converge on style rules at the expense of meaning.

### Hard Blockers

Must fix before output:

- Fabricated or untraceable numbers, customers, outcomes, dates, certifications, source names, or capabilities.
- Scope narrowing, such as changing "industry experts" to "engineers" or "financial institutions" to "banks."
- Invented English names for an official award, award category, report, event, institution, or product, or any narrowing of its category, such as rendering "金鲲鹏" as "Golden Roc Awards" or "年度出海服务机构" as "Overseas Marketing Agency of the Year." Without an established English name, use a conservative transliteration or literal translation and move the open question to Proof Requests.
- Public context presented as first-party brand proof.
- A hook or takeaway that exceeds the source ceiling.
- Unsupported first-person or founder/expert voice.
- Thin-source vividness that invents a buyer scene, field condition, inspection result, customer outcome, or technical proof.
- Internal audit language inside Client Draft, such as "the source says," "the source frames," "this source can support," or "this is still an event recap."

### Strong Warnings

Usually fix, but do not destroy a good source-grounded sentence just to satisfy style:

- Formulaic "not X but Y" or "the real question is" framing.
- Generic vendor claims without concrete nouns.
- A trade-show recap forced into a how-to or manifesto.
- A CTA that asks for an action the source does not justify.
- Safe-summary behavior: a factually correct draft that lacks a reader-facing point.
- Abstract opening when a concrete source-supported scene or anchor is available.
- Over-compressing a strong thought-leadership source so its problem, mechanism, proof, and implication chain disappears.
- Treating a weak event recap as a manifesto instead of making its real scene more concrete.

### Style Advisories

Improve when easy; do not block an otherwise credible draft:

- Paragraph rhythm.
- Repeated sentence length.
- Mildly plain wording.
- Length outside the preferred range when the genre needs it.

## Anti-Slop Checks

Remove:

- "The real question is..." and similar authority templates.
- Repeated "not X but Y" patterns.
- Multi-problem pileups used as formulaic openings, especially "not a X problem; it is A, B, C, and D" when the source can support a more concrete hook.
- Generic words such as seamless, robust, transformative, empower, unlock, journey, landscape, ecosystem, unless they are specific product terms.
- Rule-of-three padding when it adds no information.
- Translation residue from Chinese PR language.
- Overuse of em dashes.

Keep legitimate punch when it is grounded in source facts.

## Final Gates

Before delivering, check:

- Every specific claim traces to the fact ledger or labeled public research.
- No broad source category has been narrowed.
- No first-party claim is created from public or inferred material.
- The post respects the source ceiling.
- The opening hook does not overpromise the source.
- A concrete source-supported hook was considered before using an abstract opening.
- The draft does not use an unsupported first-person brand voice.
- Thin sources stay honest and do not pretend to be thought leadership.
- Strong sources keep their main narrative chain when the source provides one.
- Thin-source concrete detail comes from source-contained scenes rather than invented scenes.
- Rule-tier decisions are respected: hard blockers are fixed; style advisories do not trigger full rewrites.
- Client Draft reads as a LinkedIn post from the selected account, not as an evaluator's summary of the source.

## Redo Protocol

When a gate finds a problem, repair locally.

For each issue, produce or apply:

- `issue`: what failed.
- `quote`: the exact problematic phrase.
- `fix`: the exact replacement or deletion.
- `applied`: true after repair.

Use only these actions:

- Delete unsupported detail.
- Replace with the exact broader source wording.
- Rephrase a local AI-slop sentence.
- Smooth the sentence with connectors only.

Do not:

- Rewrite the whole post when one phrase failed.
- Add new facts to replace a deleted one.
- Let the model decide whether the gate was right.
- Produce a "cleaner" but less source-grounded version.

## Review-Driven Repair Loop

Use this when an external reviewer provides findings or a Repair Plan.

The writer may repair the draft, but the reviewer does not become the writer.

### Repair Limit

Default limit:

- Hard blockers: at most 2 repair rounds.
- Strong warnings: at most 1 repair round.
- Reader Pull weak with Publish Safety pass: at most 1 targeted prose pass.
- Style notes: no standalone repair round; fix only while touching nearby text.
- Missing proof: no repair round unless the user provides the proof.

If a hard blocker remains after 2 repair rounds, stop and flag for human review.

### Repair Order

Apply in this order:

1. Hard blockers.
2. Strong warnings that affect credibility, genre fit, or reader-facing point.
3. Reader Pull improvements that do not change factual scope.
4. Style notes only if local and low-risk.

### Allowed Review-Driven Fixes

- Delete unsupported details.
- Broaden narrowed categories back to source wording.
- Soften proof claims into signals, interest, discussion, or capability.
- Replace an invented scene with a source-contained scene.
- Move a source-supported concrete anchor into the opening.
- Preserve a source-supported narrative chain that was over-compressed.
- Smooth a local sentence after the fact change.
- Move missing evidence into Proof Requests.

### Not Allowed

- Do not rewrite the full post to satisfy a local review note.
- Do not add new facts to make the revised sentence more persuasive.
- Do not use public research unless the user approved research-assisted mode.
- Do not make a strong claim just because the reviewer asked for more punch.
- Do not fix a missing-proof finding by inventing a safer-sounding number, customer, or outcome.

### Repair Log

When repairing from review findings, include a concise Repair Log after the Client Draft:

- `round`: 1 or 2.
- `applied`: exact issue and local fix.
- `not applied`: review notes skipped and why.
- `needs input`: proof or decision required from the user.

## Human-Review Flag

Flag for human review when:

- A precise gate fix is obvious but repeated redo fails.
- The only strong angle requires proof the source lacks.
- Public research and source facts conflict.
- The source asks for claims with legal, financial, medical, regulatory, or safety risk.
- A review-driven hard blocker remains after 2 repair rounds.

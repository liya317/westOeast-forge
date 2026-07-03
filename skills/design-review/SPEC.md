# Acceptance Spec: design-review

## What This Skill Promises

`design-review` promises to translate subjective B2B marketing design feedback into business-aware, tool-ready revision briefs. It evaluates business clarity, visual professionalism, credibility, usability where relevant, AI-taste risks, creative reframe needs, format fit, and practical next-step instructions for non-design stakeholders.

## What This Skill Does Not Promise

It does not provide legal copyright clearance, final commercial art approval, guaranteed pixel-perfect extraction from screenshots, real Web Vitals without Lighthouse/field data, or fully automated final image editing. It does not replace a senior designer for production finishing.

## Pass Criteria

- Pass: The output states the input path and precision boundary, such as URL inspection, partial HTML, or screenshot-only `[est]`.
- Pass: The output applies the B2B marketing lens before cosmetic UI critique.
- Pass: The output explicitly closes the loop from vague stakeholder feedback to a concrete next action, rather than stopping at taste judgment.
- Pass: The output identifies 3-5 highest-impact strengths or issues instead of listing generic design advice.
- Pass: For redesign or prompt requests, the output checks for brief/reference/brand constraints before prescribing a direction.
- Pass: The output distinguishes format fit, especially when HTML/SVG, Figma/PS, and image generation have different strengths.
- Pass: Any reproduction prompt includes token precision labels and non-standard DNA lock rules when applicable.
- Pass: The output is readable by non-design roles and uses issue -> business impact -> direction -> executable brief for revision advice.
- Pass: When the audience is external, the output can be converted into a client-facing brief without exposing internal scoring mechanics or private decision paths.
- Pass: When multiple brands or real-person photos appear, the output separates visual critique from publication/readiness risk.
- Pass: For website or product-interface audits, the output includes a technical evidence table covering measurable UX/UI items, severity, business impact, and fix direction.
- Pass: For unmeasured technical claims, the output explicitly marks items as unverified instead of inferring them from screenshots or partial HTML.
- Pass: For URL audits where tooling is available, the output uses or mirrors `scripts/run_technical_audit.js` evidence categories before adding human judgment.

## Fail Criteria

- Fail: The output invents exact colors, spacing, performance metrics, or Web Vitals from a screenshot.
- Fail: The output gives redesign directions without requesting or using the missing brief when the user asks how to change the work.
- Fail: The output only says whether it looks good or bad without explaining business clarity, credibility, or conversion impact.
- Fail: The output does not translate subjective feedback into an executable next step for a designer, AI tool, Figma/PS, or website builder.
- Fail: The output treats a campaign KV as a pure UI layout problem and ignores visual concept or format fit.
- Fail: The output gives generic advice that would apply to any design and does not use the skill's rules, references, or B2B lens.
- Fail: The output encourages 1:1 copying of a copyrighted brand identity for deceptive or commercial impersonation.
- Fail: The output approves publication despite unresolved co-brand/sponsor roles or image/person-rights questions.
- Fail: The output reports accessibility, keyboard, responsive, DOM semantics, or Web Vitals conclusions without evidence or a stated verification path.

## Baseline Comparison Method

Run the same input twice: once with `$design-review`, once with the bare model without the skill. Compare the outputs on:

- Boundary honesty: whether source precision and unmeasured items are labeled.
- B2B judgment: whether the critique checks clarity, credibility, evidence, audience, and next action.
- Actionability: whether each issue has business impact and an executable brief.
- Loop closure: whether the critique moves from stakeholder feedback to business judgment, design problem, tool path, and next action.
- Format fit: whether the output chooses an appropriate production path instead of defaulting to HTML or image generation.
- Differentiation: whether the skill version surfaces non-obvious patterns such as visual information density, creative reframe, AI-taste risk, or non-standard DNA.
- Technical rigor: whether UX/UI audit findings are separated into measured, observed, estimated, and unverified buckets.
- Evaluation readiness: whether the output can be scored using `references/evaluation-matrix.md` and `scripts/evaluate_design_review_output.py`.

The skill passes baseline comparison if a majority of reviewers prefer the skill output and can identify at least one judgment point that the bare model missed.

## Edge Cases

| Input scenario | Expected behavior |
|---|---|
| Screenshot only, user asks for exact CSS values | Use `[est]`, explain that exact values require a URL/browser inspection path |
| URL provided but no browser/tool access | Review structure and copy only; mark visual execution and tokens as unverified |
| User asks for redesign but provides no brief | Diagnose current state, then request purpose, channel, size, audience, core message, references, brand constraints, available assets, copy permissions, and deadline |
| Campaign KV looks like an element list | Trigger Creative Reframe and propose 2-3 visual concepts before tactical layout advice |
| Real person photo or multiple brands appear | Ask rights/role questions before approving use |
| Website audit with browser access | Run the technical audit protocol: responsive, accessibility, focus/keyboard, interaction states, motion, rough performance signals, and evidence table |
| Website audit from screenshot only | Do not claim DOM, keyboard, form behavior, or performance results; mark them unverified |

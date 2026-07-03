# design-review

Created by Lili / westOeast.

`design-review` is a B2B marketing design communication skill that turns subjective stakeholder feedback into business-aware, tool-ready revision briefs.

It helps non-design teams move from "this feels wrong" to "here is what to change, why it matters, and which tool path can execute it."

## Positioning

The starting point is not design taste. The starting point is the communication gap in B2B marketing design: stakeholders often know a draft feels wrong, unclear, too AI-generated, too loud, or not premium enough, but cannot translate that reaction into instructions a designer, AI image tool, Figma, Photoshop, or website builder can execute.

It is built for AE teams, marketing teams, PMs, clients, AI image users, website builders, and junior designers who need to judge, communicate, and push B2B communication design forward.

The skill closes the loop from vague feedback to practical next action:

| Stage | Common blocker | Skill intervention |
|---|---|---|
| Client or AE reviews a draft | "It does not feel premium" or "something is wrong" | Translates the reaction into concrete design problems |
| Marketing or PM reviews the message | Unsure whether the design communicates business value | Judges message clarity, credibility, and information order |
| AI image or website user tries to revise | Prompt is vague or image instruction is only an element list | Rebuilds the request into a usable creative brief |
| Designer receives feedback | Feedback is fragmented and subjective | Produces clear revision direction and execution notes |
| Final production | Multiple rounds of avoidable rework | Moves the draft faster toward a commercially usable result |

Compared with a normal design review skill, this skill does not stop at "good or bad." It asks whether the design serves B2B communication goals, whether it needs a creative reframe, what format or tool path is appropriate, and what the next executable brief should say.

Not a taste checker. Not a UI checklist. It is a feedback-to-brief translator for B2B marketing design.

Core loop:

```text
vague feedback -> business judgment -> design problem -> creative reframe decision -> tool path -> executable brief
```

## Use Cases

Use this skill when you need to:

- Review whether a B2B marketing design is clear, professional, credible, and persuasive.
- Score a website, deck, poster, long image, social graphic, or brand KV.
- Explain why a design feels generic, unclear, low-trust, too AI-generated, or hard to use.
- Produce an actionable revision brief for a designer, AI image workflow, Figma, Photoshop, or web implementation.
- Extract design language and create a reproduction prompt from a reference.
- Run evidence-based UX/UI technical audits for websites and product interfaces, including accessibility, responsive behavior, interaction states, motion, forms, and performance boundaries.

Do not use this skill for legal copyright advice, production-ready final art approval, pure UI engineering QA, or unrelated file operations such as opening links or downloading images.

## Installation

Copy the folder into your Codex skills directory:

```bash
mkdir -p ~/.codex/skills
cp -R design-review ~/.codex/skills/design-review
```

Then invoke it explicitly as `$design-review`, or rely on automatic triggering when a request asks for a B2B marketing design review.

## Inputs

The skill can work from:

- A live URL, if a browser or page inspection tool is available.
- Screenshots or exported images.
- PPT, poster, social graphic, long image, or KV drafts.
- A design brief, moodboard, reference image, brand colors, copy, and asset list.

Precision depends on the input. Live page inspection can produce `[exact]` tokens for CSS-derived values. Screenshots only support `[est]` values. If the user asks for a redesign or prompt without a brief, the skill should stop at diagnosis and ask for the missing brief context.

## Output Modes

- Quick review: 1-page score, rationale, key strengths, key issues.
- Deep review: B2B lens, visual quality, information order, trust evidence, AI-taste diagnosis, format fit, and selected checklist scoring.
- Creative reframe: identifies when a draft is only an element list and proposes 2-3 stronger visual concepts.
- Revision brief: issue, business impact, direction, and executable instruction.
- Reproduction prompt: design tokens, component specs, non-standard DNA lock, and tool-adapted prompt.
- UX/UI technical audit: evidence table with measured/estimated/unverified status, severity, business impact, and fix direction.

Outputs can be written in two delivery modes:

- Internal review: keeps assumptions, scoring rationale, unverified items, and risk notes for team collaboration.
- Client-facing brief: rewrites findings into constructive language with issue, business impact, direction, and executable instruction while avoiding unnecessary internal scoring detail.

## Example

Input:

```text
Use $design-review to review this LinkedIn brand launch KV draft.
The brand is a B2B material technology company. The user says the current image is "too flat" and "needs more elements."
Only a screenshot is available.
```

Expected behavior:

- State that the screenshot path only supports `[est]` visual values.
- Judge whether the KV communicates who it is for, what value it provides, why it is credible, and what action comes next.
- Identify whether "more elements" means text density or visual information density.
- If the draft is only a module collage, recommend a creative reframe such as material journey, transformation, proof chain, ecosystem, or before-after.
- Avoid promising a final commercial image from pure image generation; recommend image synthesis plus Figma/PS text and logo finishing when needed.

For the strongest end-to-end sample, see `examples/golden-loop-closure-example.md`.

## Open-Source Boundary

This public package includes the review workflow, scoring framework, controlled vocabulary, prompt structure, anti-pattern checklist, and sanitized case pattern. It excludes private client materials, complete internal decision trees, live customer examples, and any asset paths that could identify a client.

## Evaluation

Use `references/evaluation-matrix.md` to run baseline comparisons against a bare model. For quick structural checks on a produced review, run:

```bash
python3 scripts/evaluate_design_review_output.py examples/golden-loop-closure-example.md
```

For URL-based UX/UI technical evidence collection:

```bash
node scripts/run_technical_audit.js --browser-snippet
node scripts/run_technical_audit.js --url https://example.com --json
```

The URL mode uses Playwright when available. The browser-snippet mode works without local dependencies.

## Tests

The `tests/` directory contains publish-safe regression fixtures. Each test has an `input.md` scenario and an `expected.md` behavior contract. These cases cover screenshot reviews, missing-brief boundaries, URL reviews, rights-readiness risk, UX/UI technical audit behavior, series-template variation, and "low-key" enterprise banner requests.

If you have the external skill harness available:

```bash
python3 /path/to/skill-harness/harness/harness.py /path/to/design-review --ci
```

See `tests/README.md` and `CONTRIBUTING.md` for contribution rules.

## Publishing

Before publishing, follow `RELEASE.md`:

- Update `SKILL.md` version and `CHANGELOG.md`.
- Run structural QA and, when available, the external harness.
- Scan for private client names, local paths, unreleased assets, and identifying case details.
- Rebuild the release zip from the final source state.

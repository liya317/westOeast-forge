# Route Evaluation

> Knowledge level: judgment | Last updated: 2026-07-02 | Source: westOeast project experience (desensitized)

## Table of Contents

- Hard fails
- Divergence gate
- Unexpected-but-inevitable gate
- Scoring rubric
- Decision table template
- Recommendation logic
- Red-team prompts

## Hard Fails

Reject or demote a route when it:

- Depends on product claims the source material cannot support.
- Sounds like a category hygiene statement any competitor can say.
- Is reasonable but entirely expected, using only high-probability category language without a fresh strategic angle.
- Works only as copy, not as a strategic territory.
- Is understandable to internal experts but not translatable to buyers or users.
- Creates legal, sustainability, efficacy, or origin claims that need proof but lack evidence.
- Is too narrow for a brand platform and should be a pillar or campaign idea.
- Is too broad to shape choices in product, message, audience, and experience.
- In campaign/slogan work, differs only by wording from another option while sharing the same tension, brand role, proposition, proof base, language metaphor, and audience takeaway.

## Divergence Gate

Run this before recommending a route when multiple routes, territories, or slogans are being compared.

Two routes can be presented as different only if at least three fields differ:

| Field | What To Check |
| --- | --- |
| Tension | Are they solving different contradictions? |
| Brand role | Does the brand show up differently? |
| Proposition | Is the strategic bridge meaningfully different? |
| Proof base | Do they rely on different evidence clusters? |
| Language metaphor | Do they live in different language worlds? |
| Audience takeaway | Would the audience repeat different meanings? |

Decision rules:

- If fewer than three fields differ, merge the options as variations under one territory.
- If the strongest option makes all others look like wording edits, regenerate using `divergent-territory-generation.md`.
- Do not recommend a winner until weak duplicate routes have been merged or rewritten.
- For campaign work, never use a slogan table as proof that the strategic territories are different.

## Unexpected-But-Inevitable Gate

Use this gate after divergence and before recommendation when the assignment needs brainstorming, fresher routes, campaign territories, or slogans.

A route is strong when it is:

```text
Outside high-probability category language,
but inside the brand's evidence boundary.
```

Check four fields:

| Field | Question |
| --- | --- |
| Category default | What would this category usually say? |
| Surprise move | How does this route break or reframe that default? |
| Reasonable anchor | What product truth, market tension, customer proof, or brand asset makes it credible? |
| Audience click | What makes the audience think "actually, yes" after one explanation? |

Decision rules:

- Safe but expected: keep as support layer or improve.
- Unexpected but unsupported: drop or re-anchor in proof.
- Unexpected and reasonable: candidate for recommendation.
- Generic and unsupported: reject.

## Scoring Rubric

Score each dimension 1-5. Use the score to structure judgment, not to replace judgment.

| Dimension | 1 | 3 | 5 |
| --- | --- | --- | --- |
| Product truth support | Mostly invented | Some facts support it | Strong proof base across features, origin, performance, or experience |
| Market tension | Generic category language | Addresses a known pain or stale convention | Reframes a clear category contradiction |
| Tension sharpness | No real contradiction | Tension is plausible but broad | Tension exposes a category cliche, invisible value, business pressure, or audience gap the brand can answer |
| Public-communication fit | Internal or expert language only | Understandable with explanation | Easy for broader business, media, partner, Line of Business, or non-specialist audiences to understand and repeat |
| Brand ownability | Any competitor could say it | Partly linked to brand assets | Distinctive to the brand's technology, heritage, ecosystem, behavior, or proof |
| Strategic distance | Wording variation | Moderately different angle | Different strategic question or value frame |
| Campaign territory distance | Same territory with wording changes | Some differences in metaphor or proof | At least three differences across tension, brand role, proposition, proof base, language metaphor, audience takeaway |
| Surprise | Category-average language | Some fresh angle | Breaks the category default without becoming strange |
| Inevitability | Needs too much explanation | Plausible after setup | Feels obvious after the proof is shown |
| Platform elasticity | One message only | Can support a few pillars | Can organize portfolio, proof, tone, campaigns, and future growth |
| Risk control | High overclaim or vagueness | Risks are manageable | Clear boundaries and defensible language |
| Proposal clarity | Hard to explain | Needs a careful setup | Easy to defend in a client room |

## Decision Table Template

| Route | Core Idea | Tension | Proof Base | Public-Communication Fit | Ownability | Key Risk | Best Role | Score / Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Route A |  |  |  |  |  |  |  |  |
| Route B |  |  |  |  |  |  |  |  |
| Route C |  |  |  |  |  |  |  |  |

For campaign/slogan work, add this comparison before choosing:

| Territory | Tension | Brand Role | Campaign Proposition | Proof Base | Language Metaphor | Audience Takeaway | Same Or Different? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A |  |  |  |  |  |  |  |
| B |  |  |  |  |  |  |  |
| C |  |  |  |  |  |  |  |

For brainstorming or campaign route work, add this check:

| Route / Slogan | Category Default | Surprise Move | Reasonable Anchor | Audience Click | Verdict |
| --- | --- | --- | --- | --- | --- |
| A |  |  |  |  |  |
| B |  |  |  |  |  |
| C |  |  |  |  |  |

Use the final column to mark one of:

- Different territory
- Same territory, keep as slogan variation
- Too weak, drop
- Needs regeneration

## Recommendation Logic

A strong recommendation should answer:

- What problem does the chosen route solve better than the current/default direction?
- Why does it open a richer brand role or audience meaning?
- What facts make it credible?
- What makes it ownable rather than generic?
- What makes it unexpected but still reasonable?
- What are its boundaries?
- Which rejected route still has value as a pillar, campaign expression, proof layer, or reserve narrative?
- What evidence is still needed before presenting it as final?

Use this sentence structure when helpful:

```text
Recommend [Route] as [proposal role], because it shifts the strategic question from [old frame] to [new frame]. It is supported by [proof base], translates to [audience meaning], and gives the brand a more ownable role in [category/context]. Its main risk is [risk], so the language must avoid [guardrail].
```

## Red-Team Prompts

```text
Attack this route as a skeptical client. What would you challenge first, and what evidence would you demand?
```

```text
Which parts of this route are strategy, and which parts are just attractive language?
```

```text
If a competitor copied this tomorrow, what would still belong to our brand?
```

```text
Where does this route overreach beyond the product truth?
```

```text
Could this route support a brand platform for three years, or is it only a launch campaign?
```

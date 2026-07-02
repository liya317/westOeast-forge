# Human Planner Language

> Knowledge level: judgment | Last updated: 2026-07-02 | Source: westOeast project experience (desensitized)

Use this reference before final user-facing or client-facing output. The goal is to make strategy language sound like a planner making choices, not a generic AI producing polished filler.

## Table of Contents

- Principle
- AI-language signals
- Rewrite rules
- Title rules
- Bilingual language pass
- Output check

## Principle

Good planner language has judgment, specificity, and restraint.

It should:

- Say what matters.
- Explain why it matters.
- Name the tradeoff.
- Tie abstract ideas to scenes, proof, or business stakes.
- Avoid sounding like a generic marketing template.

## AI-Language Signals

Watch for overused terms:

```text
empower, enable, unlock, drive, transform, build, create, ecosystem,
innovation, leading, premium, excellence, sustainable future,
multi-dimensional value, end-to-end solution, deepening, synergy,
赋能、引领、打造、构建、生态、创新、卓越、深耕、共创未来、
多维价值、全链路、可持续未来、持续进化、行业标杆
```

These words are not banned, but they cannot replace judgment. Keep them only when proof, scene, or action makes them specific.

## Rewrite Rules

Before final output:

1. Replace generic adjectives with concrete stakes.
2. Replace abstract nouns with scenes, actions, proof, or audience meaning.
3. Keep one clear judgment per paragraph.
4. Use "why this wins / why not that" instead of listing every possible benefit.
5. Avoid repeated paired phrases such as "efficient and sustainable", "innovative and reliable", unless the distinction matters.
6. Do not explain the internal framework unless the user needs it.
7. Make client-facing titles claims, not labels.

Examples:

| AI-like | Planner-like |
| --- | --- |
| "Build a sustainable innovation ecosystem" | "Turn sustainability from a corporate claim into proof from customer operations" |
| "Empower industrial upgrading with intelligent solutions" | "Help quality teams see defects earlier without asking them to rebuild the whole line" |
| "Deepen local market influence" | "Show that 30 years in China changed how the brand responds to Chinese industry scenes" |
| "Create multi-dimensional brand value" | "Make one route serve PR credibility, video structure, and sales retelling" |

## Title Rules

Client-facing section titles should carry a judgment:

| Weak Label | Better Title |
| --- | --- |
| Market Background | Policy pressure is turning efficiency from a claim into a purchase criterion |
| Route Options | Three routes answer three different client doubts |
| Slogan Recommendation | Lead with the line that creates memory; use the support line to carry proof |
| Proof Pillars | Each pillar must prove a different part of the promise |

## Bilingual Language Pass

When output is Chinese-English or translated/transcreated:

- Keep planner reasoning in the user's preferred language unless instructed otherwise.
- Make client-facing English sound native, not translated.
- Make client-facing Chinese sound natural, not like translated English.
- Do not use English jargon inside Chinese output unless it is clearer for the intended team.
- Do not force literal equivalence between Chinese and English headlines; preserve strategic meaning.
- Check that bilingual titles do not make different claims.
- For English, prefer concrete verbs and nouns over abstract ideals.
- For Chinese, avoid over-poetic slogans that lose the product truth.

Common repairs:

| Problem | Repair |
| --- | --- |
| English sounds like translated Chinese | Rewrite from the audience meaning, not source words |
| Chinese sounds like translated English | Restore natural Chinese sentence rhythm and concrete subject |
| Bilingual headlines imply different claims | Re-anchor both to the same proposition and proof |
| English line uses generic global B2B language | Replace with concrete scene, action, or business consequence |

## Output Check

Before final answer, ask:

- Does this sound like a planner taking responsibility for a recommendation?
- Can a client repeat the main point without the framework?
- Are abstract words backed by scene, proof, or business consequence?
- Is the language sharp without overclaiming?
- Did we remove filler that only makes the answer sound more "AI"?

Use this short note internally:

```text
Human planner language pass complete:
- Removed generic AI language:
- Replaced with concrete stakes:
- Kept as technical/proposal language because:
```

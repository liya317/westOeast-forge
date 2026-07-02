# Skill Evaluator

Skill Evaluator reviews whether a proposed skill meets the westOeast harness standards for structure, judgment density, testing, and open-source readiness.

## When to use

Use this skill when you have:

- A skill draft or existing skill folder
- A prompt or workflow you may want to turn into a reusable skill
- A need to prepare a skill for internal review or GitHub release

## When not to use

Do not use this skill when:

- You only need feedback on one piece of copy
- You need a model benchmark run instead of a review checklist
- The draft contains private customer data that has not been sanitized

## What judgment it adds

This skill separates formal harness compliance from manual judgment review. It checks whether the skill has enough structure to run, then flags whether its rules are specific enough to make the output better than a generic prompt.

## How to use

Provide:

1. The skill draft or folder path
2. Intended use case and user
3. Any existing examples or tests
4. Release target: internal, GitHub, or client-facing

The skill returns a structure summary, missing harness items, judgment-density notes, open-source boundary risks, test gaps, and a recommendation.

## Example

See [`tests/`](./tests/) for structured review cases.

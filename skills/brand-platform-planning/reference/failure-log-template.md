# Failure Log Template

> Knowledge level: methodology | Last updated: 2026-07-02 | Source: Industry planning frameworks adapted through westOeast project practice

Use this template after benchmark runs, test cases, or any strategy output that reveals a repeatable skill weakness.

## Failure Log

| Field | Notes |
| --- | --- |
| Test ID | Brief or case name |
| Skill version | Version tested |
| Prompt type | Normal generation / benchmark / slogan / GTM / PR / other |
| Expected behavior | What a good planning answer should do |
| Actual behavior | What the output did |
| Failure type | Routing / tension / route convergence / evidence / public fit / slogan / GTM / bad brief / language |
| Severity | Low / medium / high |
| Root cause hypothesis | Why it happened |
| Fix type | No change / prompt usage / SKILL.md / reference file / benchmark improvement |
| Proposed patch | Smallest reusable change |
| Retest case | Which case should prove the fix works |

## Failure Type Guide

Use one primary type and optional secondary types:

- `routing`: wrong workflow or endpoint.
- `tension`: no real contradiction.
- `route-convergence`: options are variations.
- `evidence`: overclaim, missing proof, or fact/inference mixing.
- `public-fit`: technical, vague, or not repeatable by non-specialists.
- `slogan`: accurate but flat, unsupported, too similar, or too clever.
- `gtm`: buyer journey, channel roles, or nurture logic flattened.
- `bad-brief`: obeyed a broken premise.
- `language`: generic AI-like expression.

## Update Rule

Only patch the skill when a failure is reusable. If a single brief is thin, first improve the evidence request or benchmark design. If three or more cases show the same weakness, update the workflow.

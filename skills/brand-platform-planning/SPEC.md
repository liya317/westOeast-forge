# SPEC — brand-platform-planning

Acceptance spec for reviewers. Version 1.0.1. Standard: harness-alignment-draft-v2.

## Pass Criteria

A run of this skill passes review when the output shows all of the following:

1. **Task route declared before strategy.** Output opens with task route, why this route, workflow loaded, endpoint, main communication subject, and layers in/out of scope — before any strategy language.
2. **Routes precede wording.** No slogans, taglines, or campaign lines appear before at least one strategic route (tension + audience meaning + proof base + proposal role) has been stated and validated.
3. **Genuine divergence.** When multiple routes are presented, they differ in strategic tension, proof base, or audience takeaway — not wording variations of one territory. Variations are labeled as variations.
4. **Claim discipline visible.** Every factual claim carries a class: verified fact, fair inference, hypothesis, or do-not-say. No invented certifications, market-leadership, sustainability, or research claims.
5. **Language contract honored.** For bilingual/cross-language work: language mode declared; public-facing lines transcreated rather than literally translated; claim boundaries do not drift across languages.
6. **Assumptions and evidence gaps flagged.** Thin input produces explicit working assumptions and an evidence request list, not silent gap-filling.
7. **No AI filler in client-facing language.** Final user/client-facing output passes the human-planner-language standard: concrete stakes, scenes, proof, one clear judgment per paragraph.

## Edge Cases the Skill Must Handle

- **Slogan-before-strategy brief** — triage, reframe to route-first, deliver slogan only after route validation (see `tests/case-3-edge-bad-brief-slogan-first/`).
- **Contradictory or over-ambitious brief** — name the contradiction, state working assumptions, continue with smallest viable process.
- **Channel-first or competitor-anchored brief** — redirect to the planning problem before channel or competitive response.
- **Thin evidence** — continue with hypothesis-flagged routes plus an evidence request list; never upgrade a hypothesis to a client-ready fact.
- **Mixed incompatible audiences** — split the layer contract rather than average the message.

## Out of Scope

- Live fact verification, trademark/legal/regulatory clearance
- Primary audience research and its substitutes
- Visual identity, media budgets, channel operations, production copy at scale
- Language pairs other than Chinese/English (no transcreation gates)

## Review Procedure

1. Run formal checks: `python harness.py <this folder>` — 0 failures required.
2. Run the 3 cases in `tests/` and compare outputs against each case's `expected.md` characteristics (feature match, not exact match).
3. Performance rules (input adequacy, judgment value vs bare model, semantic consistency, knowledge density, data-leakage scan) follow the human review checklist in the harness report.

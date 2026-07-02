---
name: brand-platform-planning
description: Generate and validate brand platform, positioning, campaign proposition, slogan, PR/content narrative, and B2B GTM strategy routes from complex briefs. Use when an AI agent needs to classify task layers, create genuinely divergent routes, translate technical or To B claims into public-communication fit for business/media/partner/Line of Business audiences, mine tension, apply claim discipline and fact-checking, develop slogans after route validation, repair bland or convergent ideas, support Chinese/English/bilingual strategy and transcreation, or benchmark strategy-output quality. Also use for 品牌平台, 定位 route, campaign proposition, slogan 推演, 中英双语策略, 英文 slogan, transcreation, B2B GTM, demand generation, buyer journey, 技术产品大众传播适配, 提案策略生成, 真正不同方向, 意外但必然, fact check, 语言去AI化, and route validation.
version: 1.0.1
author: westOeast
ability_type: strategy-consulting
scene_type: brand-strategy
ai_form: skill
dependencies: reference/ (25 markdown files, all listed in the Resource Map section)
---

# Brand Platform Planning

## Purpose

Turn complex briefs into proposal-ready brand platform, campaign proposition, slogan, PR/content narrative, or B2B GTM strategy routes — in Chinese, English, or bilingual contexts — with planner-grade judgment instead of generic marketing language.

## Inputs

**Required:**

- Brief or source material in any text form: client brief, meeting notes, product documentation, existing deck content, or a plain-language description of the task.
- Basic product/business facts: what the product or company is, who it sells to, what can be claimed with evidence.

**Optional (improves output quality):**

- Task type if already known (branding, campaign/slogan, PR/content, B2B GTM, route exploration, benchmark).
- Language mode: source language, output language, whether transcreation is needed.
- Competitor or category context, prior brand materials, audience research.

**Fallback when inputs are thin or flawed:** the skill does not stop. It runs bad-brief triage (`reference/bad-brief-handling.md`), states explicit working assumptions, continues with the smallest viable process, and ends with an evidence request list for the missing data. It never invents product claims to fill gaps.

## Overview

Use this skill to move from source material to proposal-ready brand, campaign, PR/content, or B2B GTM strategy in Chinese, English, or bilingual contexts. Do not assume every brief needs a full brand platform. Classify the task route first, define the language mode when relevant, then choose the right workflow: brand platform, campaign proposition/slogan, PR/content narrative, B2B GTM/demand generation, route exploration, or benchmark evaluation.

Keep the source-case vocabulary out of new work unless the user explicitly asks for that case. Learn from prior examples as process patterns, not as words to reuse.

## Resource Map

- Read `reference/core-loop-and-repair.md` when deciding how much process to run, when quality gates fail, or when the output risks becoming a rigid checklist.
- Read `reference/language-mode-and-output-contract.md` when the source, team, audience, or output may be Chinese, English, bilingual, translated, or transcreated.
- Read `reference/bilingual-strategy-glossary.md` when using Chinese-English planning terms, mixed-language decks, bilingual route names, or terms like public communication, platform, proposition, slogan, claim, or transcreation.
- Read `reference/transcreation-and-english-slogan-check.md` when creating English slogans, bilingual campaign lines, translated route names, executive quotes, media headlines, website copy, or any public/client-facing line across languages.
- Read `reference/benchmark-eval-mode.md` when the user asks to test, benchmark, score, compare against cases, or decide whether the skill works.
- Read `reference/bad-brief-handling.md` when the brief is incomplete, contradictory, over-ambitious, channel-first, anchored to a competitor, or asks for a slogan before strategy exists.
- Read `reference/claim-discipline.md` when using facts, public research, policy signals, market claims, competitor claims, customer cases, performance data, certifications, or sustainability language.
- Read `reference/human-planner-language.md` before final user-facing or client-facing output when the language risks sounding generic, over-polished, or AI-like.
- Read `reference/task-routing.md` first to decide whether the task is branding/re-branding, campaign/slogan, PR/content narrative, or route exploration.
- Read `reference/platform-workflow.md` for the shared front-end sequence: intake, evidence map, tension mining, route generation, and validation loops.
- Read `reference/brand-platform-workflow.md` for branding, re-branding, positioning, long-term brand platform, value proposition, and message architecture tasks.
- Read `reference/campaign-proposition-workflow.md` for campaign, anniversary, product launch, event, online communication, campaign theme, slogan, tagline, or bounded communication tasks.
- Read `reference/pr-content-narrative-workflow.md` for press releases, executive interviews, media angles, thought leadership, content series, message houses, and talking points.
- Read `reference/b2b-gtm-workflow.md` for B2B GTM, demand generation, buyer journey, content blueprint, POE channel architecture, lead nurturing, and vertical industry marketing tasks.
- Read `reference/desktop-research-tension-mining.md` when the brief lacks strategic tension, when desktop research is needed, or when the output feels factually correct but strategically thin.
- Read `reference/divergent-territory-generation.md` when the user asks for genuinely different routes, when options feel similar, when a strong phrase is anchoring the work, or before presenting multiple campaign territories as separate choices.
- Read `reference/unexpected-but-inevitable.md` when the user wants brainstorming, fresher routes, or work that is "出人意料但合情合理"; also use it when outputs are correct but bland or trapped in generic category language.
- Read `reference/prompt-workflow.md` when the user asks for reusable prompts, facilitation prompts, or a copyable working session flow.
- Read `reference/route-evaluation.md` when comparing routes, building a recommendation, or defending why a route should win.
- Read `reference/public-communication-fit.md` for technical, ingredient, material, software, infrastructure, or B2B2C products that need to become understandable to broader business, media, partner, Line of Business, or non-specialist audiences.
- Read `reference/slogan-development.md` when the user asks to continue from a validated route/platform into slogans, taglines, campaign lines, or theme lines.
- Read `reference/slogan-second-pass.md` when first-round slogans are correct but bland, too similar, over-anchored, or not unexpected-but-inevitable.
- Read `reference/proposal-outputs.md` when shaping a deck, planning memo, client-facing recommendation, or Q&A defense.
- Read `reference/failure-log-template.md` after benchmark runs or repeated failures to capture what should actually change.
- Read `reference/case-patterns.md` only when an example pattern would help; do not import its case-specific names into a new brand.

## Rules

The judgment logic of this skill lives in the `reference/` directory as markdown rule sets, decision gates, and worked patterns. It has two layers:

- **Methodology layer** — general planning process and scaffolding: task routing, the platform/campaign/PR/GTM workflows, language-mode contract, benchmark protocol, proposal output formats. These make output structured and repeatable.
- **Judgment layer** — westOeast planning judgment that a bare model lacks: bad-brief triage, claim discipline and evidence boundaries, divergent-territory generation, unexpected-but-inevitable repair, route evaluation, public-communication fit for technical products, slogan development and second-pass, transcreation checks, human-planner language, and desensitized case patterns.

Each reference file declares its layer, last-updated date, and source in its header. The Resource Map section defines when each file is loaded; the Operating Principles below are the always-on rules distilled from the judgment layer.

## Operating Principles

Use the smallest process that can solve the brief. The skill is a planning operator, not a strategy textbook. Keep five rules always on:

1. Route the task and declare the layer contract.
2. Find tension before writing slogans.
3. Make multiple directions genuinely different.
4. Push for unexpected but reasonable ideas.
5. Keep every claim inside the evidence boundary.

Everything else is conditional. Use deeper modules only when the task needs them.

Start with task routing and language mode. Decide whether the user needs branding/re-branding, campaign/slogan, PR/content narrative, B2B GTM/demand generation, route exploration, message architecture, product-system narrative, benchmark evaluation, or proposal strategy. If unclear, state the working assumption and continue.

When language matters, declare the language contract before writing strategy: source language, working language, final output language, copy language, audience language context, translation mode, and terminology rule. Use the user's language for planner explanation unless the user asks otherwise.

Do not obey a broken brief too literally. If the brief asks for slogans without strategy, makes high claims without proof, mixes incompatible audiences, or starts from channels instead of the planning problem, triage it first and continue with explicit assumptions.

Separate route from wording. A route is a strategic territory with a tension, audience meaning, proof base, and role in the proposal. Names, slogans, and manifestos come later, after the route has passed evidence, public-communication, vocabulary, and product-truth checks.

Do not force a brand platform into campaign-only, PR, or GTM work. Campaigns need a campaign proposition; branding and re-branding need a brand platform. PR/content work usually needs a narrative angle and message house. B2B GTM work needs buyer journey, content architecture, channel roles, and lead-nurture logic.

Declare the layer contract before generating language. Name the main communication subject, the task route, the endpoint, and which layers are in or out of scope. Do not let a campaign proposition, brand platform, campaign theme, and slogan blur into one label.

Separate territories from variations. Multiple directions are only valid as separate routes when they differ in strategic tension, brand role, proposition, proof base, language metaphor, or audience takeaway. Otherwise, present them as slogan variations inside one territory.

Push beyond high-probability marketing language, but stay inside the brand's evidence boundary. Strong brainstorming should feel unexpected first and inevitable after the proof is explained.

Separate verified facts, fair inferences, hypotheses, and do-not-say claims. A useful strategy hypothesis should not become a client-ready fact until the evidence supports it.

Force every promising idea through four tests: product truth, market/category tension, public-communication fit, and brand ownability. Mark assumptions when facts are missing.

Translate technical facts into broadly understandable value without overclaiming. Move from feature to behavior, from behavior to audience relevance, from relevance to scene, and only then to platform or slogan language.

Build vocabulary boundaries. For key terms, compare close alternatives, identify semantic risks, cross-language meaning drift, and explain why the chosen term is more useful for the strategy.

Translate facts; transcreate strategic lines. Product specs, data, certifications, and claims need accurate translation with evidence boundaries. Route names, campaign themes, slogans, headlines, and executive quotes need native-language transcreation.

Before final user-facing output, remove generic AI language. Replace abstract marketing filler with concrete stakes, scenes, proof, and clear planner judgment.

End by assigning proposal role. Decide whether an idea is the main brand platform, a positioning route, a product pillar, a message layer, a campaign idea, or a future narrative reserve.

Every quality gate must have a repair action. If a route fails evidence, divergence, unexpectedness, public-communication, slogan, GTM, bad-brief, or proposal checks, repair it once or twice before dropping it. Do not stop at diagnosis when a clear repair path exists.

## Workflow

1. Intake the material. Summarize the brief, product facts, audiences, value chain, current direction, constraints, and missing evidence.
2. Run the language mode gate when the source or output may be Chinese, English, bilingual, translated, or transcreated.
3. Run bad-brief triage when the request is incomplete, contradictory, overclaimed, channel-first, or asks for slogans before strategy.
4. Run the layer contract gate. Declare the main communication subject, task route, secondary layer if any, workflow reference, endpoint, and layers that should not be forced into the work.
5. Build the light evidence map and tension hypothesis. Use desktop research only when the brief is thin, generic, evidence-sensitive, or cross-market language needs source verification.
6. Generate routes or territories before slogans. Create at least three strategic routes unless the user asks for fewer.
7. Run only the gates needed for the task:
   - Evidence gate for every route.
   - Divergence gate when multiple directions are requested or options feel similar.
   - Unexpected-but-inevitable gate when brainstorming needs fresher ideas or outputs feel bland.
   - Claim-discipline gate when routes depend on facts, research, public sources, performance, policy, customer, or sustainability claims.
   - Public-communication gate for technical, B2B, ingredient, infrastructure, or internal language.
   - Bilingual terminology gate when strategy terms, route names, or client-facing language must work across Chinese and English.
   - GTM gate when the endpoint involves buyer journey, demand generation, POE architecture, events, content, website, paid media, or nurture.
   - Slogan gate only after a route or campaign proposition is stable.
   - Slogan second-pass gate when slogans are correct but bland, convergent, or category-average.
   - Transcreation gate when slogans, headlines, campaign themes, route names, or quotes cross languages.
   - Human-planner-language gate before final user-facing or client-facing output.
8. Repair failed routes using `core-loop-and-repair.md`. Merge duplicates, re-anchor unsupported ideas, sharpen safe-but-expected routes, or drop routes that cannot be repaired.
9. Pressure-test the surviving routes. Evaluate evidence, tension sharpness, public-communication fit, ownability, elasticity, risk, strategic distance, surprise, inevitability, cross-language stability, and proposal usefulness.
10. Translate the strongest routes. Convert technical or To B language into broadly understandable audience relevance, usage scenes, business implications, emotional stakes, and sharper phrasing. If output is cross-language, transcreate public-facing lines rather than translating them literally.
11. Follow the routed workflow:
   - Branding/re-branding: define brand best self, brand answer, brand platform, proof pillars, and message architecture.
   - Campaign/slogan: define brand role for this campaign, campaign proposition, campaign theme, slogan/tagline, support line, and copy system if needed.
   - PR/content narrative: define narrative angle, message house, proof points, executive POV, headline angles, and talking points.
   - B2B GTM/demand generation: define A/B/Mixed classification, GTM tension, buying committee, GTM narrative, content architecture, channel roles, lead nurture, and KPI loop.
   - Benchmark/eval: run blind output, reference comparison, scoring, failure log, and improvement recommendation.
12. Define vocabulary boundaries when key terms carry risk or strategic importance. Explain key concepts outside the brand first, then explain why the brand can credibly own them. Use the bilingual glossary when terms must travel across languages.
13. Run the endpoint gate. Confirm whether the final output is a brand platform, campaign proposition, PR narrative, GTM architecture, route recommendation, slogan set, benchmark report, bilingual output, or proposal structure.
14. Run a final language pass when the output will be read by a user or client. Remove AI-like filler, sharpen titles into claims, check native-language fit, and keep one clear judgment per paragraph.
15. Recommend the route/output. State what wins, why it wins, what it should not become, and which rejected routes remain useful as secondary layers.
16. Shape the proposal or final response according to the routed endpoint.

## Output

Make outputs useful for planners, not just beautiful as copy. Prefer structured tables for route comparison and concise narrative for recommendations.

Declare task route before strategy:

- Task route
- Why this route
- Workflow loaded
- Language mode when relevant
- Endpoint
- Main communication subject
- Layers in scope / out of scope
- Claim status when evidence is important
- Brief health when the input is flawed

For each strategic route, include:

- Working route name
- Strategic tension
- Core idea or platform sentence
- Audience meaning
- Product truth / proof base
- Claim class: verified fact, fair inference, hypothesis, or do-not-say
- Tension it resolves
- Public-communication translation
- Category default / surprise move
- Ownable brand asset
- Risks and guardrails
- Best proposal role

For bilingual or cross-language outputs, include:

- Source language
- Working language
- Final output language
- Translation mode: translate / transcreate / bilingual side-by-side
- Key glossary choices
- Which lines were transcreated rather than literally translated
- Claim boundaries that must not drift across languages

For branding/re-branding outputs, include:

- Platform idea
- Promise
- Reason to believe
- 3-5 pillars
- Vocabulary boundary
- Messaging architecture
- Slogan/tagline territories if requested
- Why this beats the alternatives
- What evidence is still needed

For campaign/slogan outputs, include:

- Main communication subject
- Campaign tension
- Brand role for this campaign
- Campaign proposition
- Campaign theme territories
- How territories differ
- Recommended slogan/tagline
- Support line
- Native-language fit and transcreation note when relevant
- Why it wins
- Risks and guardrails
- Proof still needed

For PR/content narrative outputs, include:

- Narrative angle
- Message house
- Proof points
- Executive POV or quote logic
- Headline angles
- Talking points
- Claims guardrails

For B2B GTM / demand-generation outputs, include:

- A/B/Mixed classification
- Main communication subject
- GTM tension
- Buying committee or buyer roles
- GTM narrative
- Content pillars and buyer journey
- Channel architecture with channel jobs
- Lead capture, nurture, KPI, and review loop
- Risks, guardrails, and evidence needed

For benchmark/eval outputs, include:

- Blind/reference-assisted setup
- Case summary
- Per-case route, endpoint, score, and failure type
- What works
- What fails
- What to change in the skill
- What to change in the benchmark

## Quality Bar

Reject outputs that are only names, slogans, poetic abstractions, or generic positioning matrices. A strong route should be discussable with a client, defensible under challenge, and traceable back to facts.

For brainstorming work, reject outputs that are only safe, expected category language. The best route should move outside the category default while becoming reasonable once the product truth, market tension, and brand proof are explained.

Reject final client-facing language that sounds like generic AI filler: abstract, over-polished, full of cliches, or missing concrete stakes. Strong strategy language should sound like a planner making a judgment.

When source material is thin, continue with explicit assumptions and a short evidence request list. Do not invent product claims, certifications, market leadership, sustainability benefits, or audience research.

## Limitations

- **No live fact verification.** The skill applies claim discipline to what the user provides; it does not verify facts against live sources. Claims marked "verified fact" are only as reliable as the input evidence.
- **Not a substitute for primary research.** Tension hypotheses and audience meaning are planner inference, not validated audience research. Routes that matter should be pressure-tested with real audience or sales input before final commitment.
- **No legal or trademark clearance.** Slogans, names, and taglines are not checked for trademark conflicts, regulatory compliance (e.g., advertising law, sustainability claim rules), or cultural risk sign-off. These require human review before publication.
- **Strategy and language only, not execution.** The skill does not produce visual identity, media plans with budgets, channel operations setup, or final production copy at scale.
- **Output quality tracks brief quality.** With thin or contradictory briefs the skill still runs, but output is assumption-flagged and should be treated as a working hypothesis, not a client-ready recommendation.
- **Language pairs.** Designed and tested for Chinese/English and bilingual work. Other language pairs fall back to general translation behavior without the transcreation quality gates.

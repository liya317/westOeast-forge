# brand-platform-planning

Turn complex briefs into proposal-ready brand platform, campaign proposition, slogan, PR/content narrative, or B2B GTM strategy routes — in Chinese, English, or bilingual contexts.

## How to Use

**Agent skill (Codex or compatible skill runners):**

```bash
mkdir -p ~/.codex/skills
cp -R skills/brand-platform-planning ~/.codex/skills/brand-platform-planning
```

Then in a new session:

```text
Use brand-platform-planning to classify this brief and generate route options.
```

**Claude:** upload `SKILL.md` and the `reference/` folder as project knowledge, or use the workflows in the package-level `docs/` folder. See the package root README for details.

Provide the skill with: the brief or source material (any text form), basic product/business facts, and — if known — the task type and language mode. See the Inputs section of `SKILL.md`.

## When to Use It

- Brand platform, positioning, and re-branding route generation
- Campaign proposition, campaign theme, and slogan development (including slogan repair when first-round options are bland or convergent)
- PR/content narrative, message house, and talking points
- B2B GTM, demand generation, buyer journey, and channel architecture planning
- Translating technical or B2B product truths into public-communication language
- Chinese / English / bilingual strategy work and transcreation
- Benchmarking strategy-output quality against reference cases

## When Not to Use It

- Final production copy at scale, visual identity, or media plans with budgets
- Fact verification against live sources, trademark or legal clearance
- Primary audience research — routes are planner inference until validated
- Language pairs other than Chinese/English (falls back to general translation without transcreation gates)

## Example

**Input (abridged brief):**

> Industrial sensor manufacturer, 90% of revenue from OEM contracts, launching first branded product line for factory-automation integrators in Europe. Founder wants "a slogan like Intel Inside." Product facts: 10-year field failure rate below 0.1%, certified for explosive environments, 48-hour replacement guarantee. No audience research available.

**Output (abridged):**

> **Brief health:** slogan requested before strategy — running bad-brief triage. Working assumption: real task is a brand platform for the branded line, slogan comes after route validation.
> **Task route:** branding (new branded product line), endpoint = brand platform + slogan territories.
> **Route A — "Uptime is the product":** tension = integrators are paid for uptime but sensor failures are invisible until they are catastrophic; proof base = 0.1% 10-year failure rate (verified fact), 48h replacement (verified fact); public-communication translation = "the sensor you never think about again"; proposal role = main platform candidate.
> **Route B / Route C:** [two genuinely different territories with tension, proof base, claim class, risks]
> **Recommendation:** Route A wins on ownability and evidence; "Intel Inside" analogy rejected because ingredient-brand strategy requires end-customer pull the brief shows no evidence for. **Evidence still needed:** integrator interviews on switching triggers; competitor warranty benchmarks.

## Files

- `SKILL.md` — core instructions: Purpose, Inputs, Rules, Workflow, Output standards, Limitations
- `reference/` — 25 methodology-layer and judgment-layer rule files (each header declares its layer, last-updated date, and source)
- `tests/` — 3 test cases (2 typical, 1 edge), each with `input.md` + `expected.md`
- `SPEC.md` — acceptance spec for reviewers
- `agents/openai.yaml` — agent runner metadata

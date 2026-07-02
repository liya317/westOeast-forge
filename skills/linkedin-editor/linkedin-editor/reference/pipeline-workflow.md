<!--
知识层级: 方法论层 (methodology)
最后更新: 2026-06-27
来源: westOeast / linkedin-editor
-->

# Pipeline Workflow

Use this for every pipeline run.

## Roles

Keep roles separate:

- **Writer**: produces and repairs the LinkedIn post using source evidence.
- **Reviewer**: audits the draft, scores axes, and creates a Repair Plan.
- **Orchestrator**: passes only the necessary artifacts between roles and enforces stop conditions.

The orchestrator should not invent copy, override evidence boundaries, or merge both roles into one blended prompt.

## Required Inputs

Collect:

- Source material.
- Desired account voice, if provided.
- Whether public research is allowed.
- Whether the user wants one post, variants, or a regression run.
- Any known claims that must not be overstated.

If source is missing or too thin, still run the writer's source-fitness gate before asking for more input.

## Standard Run

### Step 1: Writer v1

Ask the writer role to produce:

- Source Ceiling.
- Client Draft.
- Evidence Notes.
- Craft Notes.
- Proof Requests.
- Optional Angles.

Do not include reviewer rubric in the writer's first pass beyond normal writer skill rules.

### Step 2: Reviewer v1

Ask the reviewer role to review these inputs: original source, Source Ceiling, Client Draft, Evidence Notes, Craft Notes, and Proof Requests.

Reviewer must return:

- Publish Safety.
- Reader Pull.
- Genre/Task Fit.
- Hard Blockers.
- Strong Warnings.
- Repair Plan.
- Proof Requests.

### Step 3: Decide

Use this decision table:

| Reviewer result | Action |
|---|---|
| No hard blockers, no material warnings | Deliver |
| Hard blocker with exact local fix | Send Repair Plan to writer |
| Hard blocker caused by missing proof | Stop and ask user |
| Strong warning with local fix | Send once to writer |
| Reader Pull weak, Publish Safety pass | Allow one targeted prose pass |
| Style notes only | Deliver or fix locally only if touching same sentence |

### Step 4: Writer Repair

Send the writer only the materials needed for an exact local fix:

- Original source.
- Current Client Draft.
- Evidence Notes.
- Craft Notes, if present.
- Repair Plan.
- Current repair round number.

The writer must output:

- Revised Client Draft.
- Repair Log.
- Any unresolved Proof Requests.

### Step 5: Final Review

Give the reviewer: original source, revised Client Draft, Evidence Notes, Craft Notes, Repair Log, and any unresolved Proof Requests. Re-run the fact-safety gates on the full revised draft, not only the items that changed.

Stop when:

- Publish Safety passes.
- Repair limit is exhausted.
- Missing proof blocks the needed claim.
- The same hard blocker appears twice.

## Delivery

Return a concise pipeline summary plus the final draft.

Do not include full internal reasoning. Include enough repair history for the user to trust what changed.

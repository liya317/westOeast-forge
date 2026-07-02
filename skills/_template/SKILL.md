---
name: skill-name
description: Short trigger description. Use this skill when...
version: 0.1.0
author: westOeast
ability_type: strategy-consulting
scene_type: client-proposal
ai_form: skill
dependencies:
  - reference/methodology/
  - reference/judgment/
---

# Skill Name

## Purpose

Describe the job this skill helps with.

## Inputs

- Source material
- Target audience
- Target market
- Any constraints

## Workflow

1. Check whether the input fits the skill boundary.
2. Extract facts, assumptions, and constraints.
3. Apply the judgment rules in `reference/`.
4. Produce the requested output.
5. If required inputs are missing, ask for the missing context or return a limitation note instead of guessing.
6. Run a short self-check against the examples and rules.

## Rules

Use the public methodology in `reference/methodology/` and the public judgment notes in `reference/judgment/`. Keep any private case library or complete decision tree in `reference-internal/`.

## Output

Describe the expected output format.

## Limitations

Do not invent facts, use private customer data, or claim unsupported results.

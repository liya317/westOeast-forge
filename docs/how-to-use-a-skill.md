# How to Use a Skill

Each skill folder usually includes:

- `README.md`: human-facing explanation
- `SKILL.md`: AI-agent-facing workflow
- `SPEC.md`: reviewer-facing acceptance criteria
- `reference/`: optional judgment rules and supporting notes
- `examples/`: sanitized examples, when available
- `tests/`: structured input and expected-output cases
- `assets/`: optional templates or files

Some entries, such as `skills/linkedin-editor/`, are packages that contain multiple child skills. Install or copy the whole package unless the README says otherwise.

## Basic Steps

1. Read the skill README.
2. Check whether your task fits the "When to use" section.
3. Prepare the requested input materials.
4. Run the skill in your AI environment.
5. Compare the output with the tests, examples, and rules.

## Important

Forge skills are not final answers. They are reusable workflows. You still need to judge whether the output fits your business context.

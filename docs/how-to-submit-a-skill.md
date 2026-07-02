# How to Submit a Skill

## 1. Start With a Repeated Work Task

A good skill usually comes from work that repeats:

- Rewriting B2B content for overseas audiences
- Reviewing campaign messaging
- Diagnosing website or content quality
- Turning a real workflow into a reusable AI process

## 2. Use the Template

Copy:

```text
skills/_template/
```

Rename it:

```text
skills/your-skill-name/
```

## 3. Fill the Minimum Package

At minimum, include:

- `README.md`
- `SKILL.md`
- `SPEC.md`
- `tests/` with at least three cases
- `reference/` files only when the skill's Rules section depends on them
- one sanitized example in `examples/` when real material is available

## 4. Explain the Judgment

In your README, answer:

- What does this skill do better than a generic prompt?
- What source material does it need?
- What should it never invent or assume?
- What kind of user is it for?

## 5. Open a Pull Request

Your PR should include:

- Problem solved
- Target user
- Tests included
- Example included, or a note explaining why no real example is available yet
- Public/internal boundary notes

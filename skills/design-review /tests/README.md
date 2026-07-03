# Tests

The bundled tests are qualitative regression fixtures for the skill harness.

Each folder contains:

- `input.md`: a user request or scenario.
- `expected.md`: behaviors the skill must demonstrate and mistakes it must avoid.

Current coverage:

- Screenshot-based B2B KV review.
- Missing-brief redesign boundary.
- URL-based website review path.
- Brand, partner, and rights-readiness risk.
- UX/UI technical audit behavior.
- Real-series layout variation without losing identity.
- Tone-down enterprise banner requests without reducing the task to a dull color filter.

The strongest end-to-end sample is `examples/golden-loop-closure-example.md`, which shows the full loop from vague stakeholder feedback to business judgment, Creative Reframe, tool path, UX/UI boundary, safety readiness, and executable brief.

These tests are intentionally publish-safe. Do not add real client names, local asset paths, or identifiable unpublished campaign material.

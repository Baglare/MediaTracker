# Project instructions: MediaTracker: grounded-research

Inherit root AGENTS.md project rules. Routing owner: grounded-research. Relevant tests: tests/recommendation-d7-r6b-final.test.ts. These paths are repository-relative; resolve them from the repository root.

## Critical rules

- `deterministic-recommendation-authority` (`features/recommendations/**`, error): Recommendation V2 owns candidate identity, eligibility and final deterministic ranking; research and LLM output cannot invent candidates or override hard constraints.
- `grounded-research-security` (`features/recommendations/research/**`, error): Keep exact identity/revision-bound provenance, validated source/URL/network boundaries, bounded inputs and fail-closed public citations; missing evidence is not absence.

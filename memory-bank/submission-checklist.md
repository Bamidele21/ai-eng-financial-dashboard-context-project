# Submission Checklist

This checklist maps the assignment rubric to concrete evidence in this repository.

## Requirement To Evidence Map

1. Repository runs locally with Docker
   - Evidence: `README.md` (run instructions), `docker-compose.yml`
   - Verify: `docker compose up --build`

2. AI-generated summary exists and was validated against code evidence
   - Evidence: `memory-bank/repository-audit.md`
   - Verify: audit includes structure + key file responsibilities + strengths/risks linked to real files

3. Good and bad practices identified with concrete examples
   - Evidence: `memory-bank/repository-audit.md` (Good Practices, Risky Or Weak Practices)
   - Verify: each finding references actual backend/frontend behavior

4. Proposed rules documented inside `.agents/rules`
   - Evidence:
     - `.agents/rules/api-contract-consistency.md`
     - `.agents/rules/shared-domain-types.md`
     - `.agents/rules/frontend-data-fetch-and-fallbacks.md`
     - `.agents/rules/testing-regression-coverage.md`
     - `.agents/rules/documentation-memory-discipline.md`
   - Verify: each rule has intent, applies-to scope, anti-patterns, and validation checks

5. Rule applicability validated for real project workflows
   - Evidence: `.agents/rules/rule-application-checklist.md`
   - Verify: dry-run scenarios include one backend contract change and one frontend utility change

6. `memory-bank` includes product description, stack, and status
   - Evidence:
     - `memory-bank/product-overview.md`
     - `memory-bank/tech-stack.md`
     - `memory-bank/current-status.md`
   - Verify: docs are evidence-based and aligned with current repository structure

7. Documentation quality is specific and repository-grounded
   - Evidence: all docs under `memory-bank/` and `.agents/rules/`
   - Verify: no generic placeholders; statements map to source files

8. Commit history reflects separate phases (required by rubric)
   - Evidence source: `git log --oneline`
   - Current visible phase-related commits:
     - `0af6d66` rules and memory bank initialized
     - `6c54f1f` restore and validate rule application checklist
   - Action: if your instructor requires strict one-commit-per-phase naming, ensure your final history explicitly reflects Phases 1-4 before submission.

## Final Pre-Submit Gate

1. Run `git --no-pager log --oneline -n 12` and confirm phase separation is clear.
2. Run `git status --short` and confirm there are no unintended changes.
3. Re-open `.agents/rules/rule-application-checklist.md` and ensure all sections can be marked pass for your final branch state.
4. Confirm `memory-bank/product-overview.md`, `memory-bank/tech-stack.md`, and `memory-bank/current-status.md` match current implementation.

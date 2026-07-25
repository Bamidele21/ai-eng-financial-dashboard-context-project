# Rule Application Checklist

Use this checklist before opening a PR. Mark each section as pass or fail.

## 1) API Contract Consistency

Relevant rule: `api-contract-consistency.md`

Scenario examples:
1. You changed query params or response fields in `backend/app/routes.py`.
2. You added a new metrics endpoint under `/api/metrics/*`.

Pass checks:
1. Existing response keys were preserved, or a migration note was documented.
2. New params include explicit validation constraints.
3. Time-series records are returned in chronological order.
4. API tests cover the changed contract behavior.

## 2) Shared Domain Types

Relevant rule: `shared-domain-types.md`

Scenario examples:
1. You changed `FinancialMovement` fields or enum-like values in backend models.
2. You updated frontend data transformations that depend on movement shape.

Pass checks:
1. `frontend/src/lib/financial-types.ts` matches backend contract changes.
2. Date assumptions between backend and frontend are still valid.
3. No `any` or loose string replacements were introduced for strict unions.
4. Utility behavior still compiles and tests remain meaningful.

## 3) Frontend Data Fetch And Fallbacks

Relevant rule: `frontend-data-fetch-and-fallbacks.md`

Scenario examples:
1. You edited `frontend/src/App.tsx` fetch logic.
2. You added a new dashboard widget that depends on async API data.

Pass checks:
1. Loading state is explicit and prevents broken intermediate renders.
2. Error state is visible to the user with actionable messaging.
3. API base path remains environment-aware.
4. No silent failure path was introduced.

## 4) Testing Regression Coverage

Relevant rule: `testing-regression-coverage.md`

Scenario examples:
1. You changed endpoint filtering, grouping, or response shape in backend.
2. You changed KPI aggregation or formatting in frontend utilities.

Pass checks:
1. Changed behavior has at least one targeted automated test.
2. Assertions verify business outcomes, not only existence/truthiness.
3. Existing related tests were not removed without equivalent replacement.
4. Test names describe user-meaningful behavior.

## 5) Documentation And Memory Discipline

Relevant rule: `documentation-memory-discipline.md`

Scenario examples:
1. You changed service boundaries, data contracts, or major workflow assumptions.
2. You discovered a recurring implementation risk.

Pass checks:
1. Relevant `memory-bank` files were updated in the same branch.
2. A new or refined `.agents/rules` entry was added when a new recurring risk appeared.
3. Documentation statements map to real repository files.
4. Guidance remains concise and operational.

## Dry-Run Validation Scenarios

### Scenario A: Backend endpoint extension

Change example:
1. Add optional `business_type` filtering to `/api/metrics` in `backend/app/routes.py`.

Expected checklist result:
1. API contract checks pass only if query validation and response shape remain stable.
2. Testing checks pass only if `backend/tests/test_routes.py` includes a new assertion for the filter behavior.
3. Documentation checks pass only if affected behavior is reflected in `memory-bank/current-status.md` when relevant.

### Scenario B: Frontend KPI refactor

Change example:
1. Refactor profit-percent calculation in `frontend/src/lib/financial-utils.ts`.

Expected checklist result:
1. Shared type checks pass only if input/output types remain compatible.
2. Testing checks pass only if `frontend/src/lib/financial-utils.test.ts` covers the updated math.
3. Frontend fallback checks pass only if UI still handles empty or failed data states safely.

## Final Gate

PR is ready only if all five sections are pass. If any section is fail, either:
1. update code/tests/docs to satisfy the section, or
2. document a temporary exception with rationale and follow-up task.

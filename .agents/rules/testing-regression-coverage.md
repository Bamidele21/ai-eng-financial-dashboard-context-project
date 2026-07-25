# Rule: Testing Regression Coverage

## Intent

Protect core behavior when changing route logic, filters, and financial calculations.

## Applies To

- Backend route and helper changes in `backend/app/routes.py`
- Backend tests in `backend/tests/test_routes.py`
- Frontend aggregation and formatting logic in `frontend/src/lib/financial-utils.ts`

## Required Behavior

1. Any endpoint behavior change must include or update an API test.
2. Any utility aggregation or formatting change must include or update a unit test.
3. Tests should assert business-relevant outcomes (shape, ordering, filter behavior, numeric outputs).
4. Do not remove existing assertions unless replacement assertions cover the same risk.

## Anti-Patterns

- Merging route/utility logic changes without targeted test updates.
- Replacing specific behavioral assertions with broad truthy checks only.
- Ignoring deterministic assumptions introduced by seeded mock generation.

## Evidence In This Repo

- `backend/tests/test_routes.py` validates filters, ordering, facets, summary, comparison, alerts, and B2B/B2C endpoints.
- `frontend/src/lib/financial-utils.test.ts` validates KPI aggregation, monthly grouping, and formatting.

## Validation Checklist

1. Updated code paths have direct test coverage.
2. Test names describe behavior, not implementation detail.
3. Existing baseline tests remain passing after change.

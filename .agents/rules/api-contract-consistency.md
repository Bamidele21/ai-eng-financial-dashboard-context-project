# Rule: API Contract Consistency

## Intent

Prevent accidental API contract breaks across backend routes and frontend consumers.

## Applies To

- Changes in `backend/app/routes.py`
- Changes in route registration in `backend/app/main.py`
- Any frontend fetch logic that consumes `/api/metrics*`

## Required Behavior

1. Preserve response field names for existing endpoints unless a migration plan is documented.
2. Keep endpoint outputs deterministic for identical query params by using a stable seed for mock data.
3. Validate all new query params with type constraints or explicit ranges.
4. Return chronologically ordered collections when endpoints represent time-series records.

## Anti-Patterns

- Renaming response keys without frontend updates and rule-level migration notes.
- Returning mixed ordering in movement arrays.
- Adding unbounded numeric query params without validation.

## Evidence In This Repo

- `backend/app/routes.py` defines typed response models and seeded movement generation.
- `backend/tests/test_routes.py` asserts endpoint response shapes and sorting behavior.
- `frontend/src/App.tsx` depends on `/api/metrics` response shape.

## Validation Checklist

1. Existing API tests still pass.
2. Any new endpoint has at least one test for response shape.
3. Frontend parsing logic remains compatible with returned payload keys.
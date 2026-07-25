# Rule: Shared Domain Type Alignment

## Intent

Keep financial data models consistent between backend contracts and frontend types.

## Applies To

- `backend/app/routes.py` model and response changes
- `frontend/src/lib/financial-types.ts`
- Frontend utility functions that transform movement records

## Required Behavior

1. When backend movement fields change, update frontend `FinancialMovement` and dependent types in the same task.
2. Use explicit literal unions for constrained fields (`operation_type`, `category`, `business_type`).
3. Preserve date representation conventions across layers (`date` in backend models, ISO string at frontend boundary).

## Anti-Patterns

- Adding backend fields without deciding if frontend must consume them.
- Loosening strict unions to generic `string` without reason.
- Implicit date parsing assumptions without test coverage.

## Evidence In This Repo

- Backend uses Pydantic models and `Literal` values in `backend/app/routes.py`.
- Frontend mirrors those unions in `frontend/src/lib/financial-types.ts`.
- Utility behavior depends on `create_date` and operation labels in `frontend/src/lib/financial-utils.ts`.

## Validation Checklist

1. TypeScript compile succeeds after model changes.
2. Utility tests covering transformed movement data still pass.
3. No `any` or untyped casts added to bypass model mismatch.

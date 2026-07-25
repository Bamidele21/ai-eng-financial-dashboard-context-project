# Repository Audit

## Scope

Audit target: `ai-eng-financial-dashboard-context-project`.

Goal: summarize file structure and responsibilities, then identify practical engineering strengths and risks to drive repository rules.

## High-Level Structure

1. `backend/`
   - FastAPI service and tests.
2. `frontend/`
   - React + TypeScript dashboard app.
3. `docker-compose.yml`
   - Local two-service runtime orchestration.
4. `guidelines-context.md`
   - Delivery rubric and required workflow phases.
5. `AGENTS.md`
   - Agent operating contract for rules, skills, and memory-bank usage.

## Key File Responsibilities

1. `backend/app/main.py`
   - FastAPI app initialization, CORS config, route registration.
2. `backend/app/routes.py`
   - Domain models, mock data generation, filtering, summaries, comparisons, and API endpoints.
3. `backend/tests/test_routes.py`
   - API and helper validation for sorting, filters, endpoint shapes, and business-type slices.
4. `frontend/src/App.tsx`
   - Frontend fetch orchestration, loading/error state, KPI and chart input preparation.
5. `frontend/src/lib/financial-types.ts`
   - Shared frontend financial type definitions.
6. `frontend/src/lib/financial-utils.ts`
   - KPI and monthly aggregation logic plus format helpers.
7. `frontend/src/lib/financial-utils.test.ts`
   - Utility regression checks for aggregation and formatting.
8. `frontend/package.json`
   - Frontend scripts, dependencies, lint/test workflow.
9. `docker-compose.yml`
   - Containerized local development entrypoint for frontend/backend.

## Good Practices Observed

1. Deterministic backend data generation (`seed=42`) supports repeatable tests and reproducible local behavior.
2. Clear typed contracts in backend models and frontend unions reduce accidental payload drift.
3. Endpoint tests cover filters, shape validation, and sorted outputs.
4. Frontend utility tests validate core financial transformations independently of UI.
5. Separation of concerns between app shell, dashboard components, and utility modules.

## Risky Or Weak Practices Observed

1. Wide-open CORS policy (`allow_origins=["*"]`) is acceptable for local dev but risky without environment gating.
2. Frontend currently consumes only one endpoint (`/api/metrics`) while several richer endpoints exist but are not integrated.
3. No preexisting formal project memory bank before this implementation phase.
4. No preexisting repository-level rule files before this implementation phase.
5. Backend mock-data approach is useful for training scenarios but may conceal real-data integration constraints.

## Rule Mapping Summary

1. API contract risks -> `.agents/rules/api-contract-consistency.md`
2. Type drift risks -> `.agents/rules/shared-domain-types.md`
3. Frontend resilience risks -> `.agents/rules/frontend-data-fetch-and-fallbacks.md`
4. Regression risks -> `.agents/rules/testing-regression-coverage.md`
5. Knowledge loss risks -> `.agents/rules/documentation-memory-discipline.md`

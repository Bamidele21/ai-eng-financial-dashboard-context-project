# Tech Stack

## Frontend

1. Runtime and framework
   - React 19 + TypeScript 6
   - Vite 8 dev/build tooling
2. UI and visualization
   - Recharts for charts
   - Tailwind CSS + utility helpers (`clsx`, `tailwind-merge`)
3. Quality tooling
   - ESLint 9
   - Vitest 4 with optional coverage

## Backend

1. Runtime and framework
   - Python 3.13 image
   - FastAPI application server
2. Data and validation
   - Pydantic models + typed literals
   - Mock movement generation seeded for deterministic outputs
3. Quality tooling
   - Pytest + FastAPI TestClient + httpx

## Infrastructure And Local DX

1. Docker Compose
   - `frontend` service on port 5173
   - `backend` service on port 8000
2. Dev loop
   - Bind-mounted code for local iteration
   - Frontend proxy and optional env override for API origin

## Key Dependency Notes

1. Frontend request path uses `/api/metrics` from `frontend/src/App.tsx`.
2. Backend endpoint behavior is centralized in `backend/app/routes.py`.
3. Tests exist for both API behavior and frontend data utilities.

# Product Overview

## Purpose

This repository delivers a financial metrics dashboard with a React + TypeScript frontend and a FastAPI backend. The project emphasizes maintainability practices and AI-assisted repository stewardship.

## Core User Value

1. View yearly movement records containing income and outcome operations.
2. Inspect aggregated indicators (total income, total outcome, profit, and margin).
3. Explore charted trends derived from monthly grouped movement data.
4. Filter and compare financial metrics by date ranges and business segments (B2B/B2C) through API endpoints.

## Service Boundaries

1. Backend (`backend/app`)
   - Provides `/api/metrics*` endpoints and business logic for generation, filtering, and aggregation.
2. Frontend (`frontend/src`)
   - Fetches metrics data, computes KPI/chart-ready values, and renders dashboard components.
3. Local orchestration (`docker-compose.yml`)
   - Runs frontend and backend together for local development.

## Primary Entry Points

1. Backend app bootstrap: `backend/app/main.py`
2. Backend API and business logic: `backend/app/routes.py`
3. Frontend app shell and data orchestration: `frontend/src/App.tsx`

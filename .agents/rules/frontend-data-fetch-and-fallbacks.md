# Rule: Frontend Data Fetch And Fallbacks

## Intent

Ensure dashboard data loading failures remain visible, recoverable, and non-breaking.

## Applies To

- `frontend/src/App.tsx`
- Dashboard components receiving computed KPI/chart props
- Any future frontend API integration code

## Required Behavior

1. Keep explicit `loading` and `error` states for async data requests.
2. Keep user-facing fallback messaging when API calls fail.
3. Avoid rendering computed chart/KPI values from undefined data.
4. Keep API base URL configurable through environment settings.

## Anti-Patterns

- Silent fetch failures with no user feedback.
- Removing loading guards from KPI/chart containers.
- Hard-coding non-local API origins in component logic.

## Evidence In This Repo

- `frontend/src/App.tsx` includes loading/error state and fallback rendering.
- `frontend/src/lib/financial-utils.ts` expects valid movement arrays.
- `frontend/vite.config.ts` and frontend env usage support proxy/base URL behavior.

## Validation Checklist

1. Simulated failed API call shows visible error content.
2. Components still render safely while loading.
3. API path configuration still works with local proxy and env override.

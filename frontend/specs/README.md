# Frontend Specs Data Contracts

This document defines the API contract usage for the three requested dashboard features.

## Shared Type Files

- Response types: ./api-types.ts
- Query parameter types: ./param-types.ts

## Feature 1: Date Range Filter on Home Dashboard

Endpoints consumed:
- GET /api/metrics/facets
- GET /api/metrics with optional filters

Request types used:
- DateRangeFilter for start_date and end_date

Response types used:
- FacetsResponse from /api/metrics/facets

Parameter values and constraints:
- start_date: optional string in YYYY-MM-DD format
- end_date: optional string in YYYY-MM-DD format
- If both are omitted, the dashboard shows full dataset
- If both are provided, start_date must be less than or equal to end_date

UI contract:
- Show available dataset boundaries using FacetsResponse.min_date and FacetsResponse.max_date.
- Send only the date params that are currently filled.

Edge cases:
1. Only start_date provided
- UI behavior: apply open-ended filtering from start_date forward.
- API params: send start_date only.

2. Only end_date provided
- UI behavior: apply open-ended filtering up to end_date.
- API params: send end_date only.

3. start_date later than end_date
- UI behavior: block apply, show inline validation, keep previous valid dashboard state.

4. Facets request fails
- UI behavior: keep inputs usable, show fallback hint text that available range is unavailable.

## Feature 2: Anomaly Alerts Table on Home Dashboard

Endpoint consumed:
- GET /api/metrics/alerts

Request types used:
- AlertsParams
- DateRangeFilter (via AlertsParams extension)

Response types used:
- AlertsResponse
- AlertEntry

Parameter values and constraints:
- threshold: optional number
- Product input rule: 0.01 to 1.0
- Backend default when omitted: 0.3
- Backend accepts threshold greater than or equal to 0
- start_date and end_date: optional YYYY-MM-DD date strings

UI contract:
- Render four columns from AlertEntry:
  - period
  - outcome_total
  - baseline_average
  - increase_ratio
- Increase ratio is displayed as a percentage value.
- Alerts table must always render container, including empty state.

Edge cases:
1. Alerts response is empty array
- UI behavior: show explicit empty state message, not hidden table.

2. Threshold input below 0.01
- UI behavior: show validation error and clamp to 0.01 on commit.

3. Threshold input above 1.0
- UI behavior: show validation error and clamp to 1.0 on commit.

4. Date range active with no anomalies in that range
- UI behavior: keep active filters visible and show empty state message for current threshold and range.

## Feature 3: B2B vs B2C Comparison View

Endpoints consumed:
- GET /api/metrics/categories/top?operation_type=income&limit=5
- GET /api/metrics/facets

Request types used:
- TopCategoriesParams
- DateRangeFilter (via TopCategoriesParams extension)

Response types used:
- TopCategoriesResponse
- CategoryEntry
- FacetsResponse

Parameter values and constraints:
- operation_type: required, valid values are income or outcome
- Feature rule: use income
- limit: required number
- Backend constraint: integer from 1 to 20
- Feature rule: use 5
- business_type: optional in API contract, required by this feature flow to split panels
- Feature rule: B2B panel sends business_type=B2B, B2C panel sends business_type=B2C
- start_date and end_date: optional YYYY-MM-DD strings

UI contract:
- Render two side-by-side sections: B2B and B2C.
- Each section shows top 5 income categories table.
- Table columns:
  - category name
  - total income
  - percentage of group total
- Percentage is computed in frontend per section:
  - total_amount divided by sum of section total_amount values multiplied by 100
- Bottom chart shows two data points:
  - total income for B2B
  - total income for B2C

Edge cases:
1. One business section has no rows
- UI behavior: render that section with explicit empty state while still rendering the other section.

2. Both sections have no rows
- UI behavior: show empty states in both tables and show chart empty message for selected date range.

3. limit outside backend constraints
- UI behavior: do not send invalid value; enforce feature value 5 in UI layer.

4. Facets categories unavailable
- UI behavior: keep comparison content visible, but replace category hint content with unavailable state.

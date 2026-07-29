# Component Specifications

## Feature 1: Date Range Filter (Home Dashboard)

### Component: HomeDateRangeFilter
Purpose: capture optional start and end dates and expose a normalized filter payload.

Props:
- value: DateRangeFilter
- minDate: string (YYYY-MM-DD from FacetsResponse.min_date)
- maxDate: string (YYYY-MM-DD from FacetsResponse.max_date)
- onChange: (nextValue: DateRangeFilter) => void
- onApply: () => void
- onClear: () => void

Layout:
- Horizontal row at the top of the home dashboard content area.
- Left input: start date.
- Right input: end date.
- Small hint text below inputs: Available range: minDate to maxDate.
- Apply and Clear actions aligned to the right of the input group.

Behavior rules:
- Both inputs are optional.
- If only start_date is filled, API requests include only start_date and keep end_date omitted.
- If only end_date is filled, API requests include only end_date and keep start_date omitted.
- If both are empty, no date filter parameters are sent.
- If start_date is later than end_date, show an inline validation message and disable apply.

### Component: HomeDateRangeHint
Purpose: render the available dataset boundaries from facets.

Props:
- minDate: string
- maxDate: string

Rendering:
- Text format: Available range: YYYY-MM-DD to YYYY-MM-DD.
- If facets are unavailable, render fallback text: Available range: not available.

## Feature 2: Anomaly Alerts Table (Home Dashboard)

### Component: AlertsThresholdControl
Purpose: capture and validate the threshold ratio for anomaly detection.

Props:
- value: number
- min: number (0.01)
- max: number (1.0)
- step: number (0.01)
- onChange: (value: number) => void
- onCommit: () => void

Threshold validation:
- Accepted range for UI input is 0.01 to 1.0.
- If user enters value below 0.01, show validation message and clamp to 0.01 on commit.
- If user enters value above 1.0, show validation message and clamp to 1.0 on commit.
- If input is non-numeric or empty, revert to the last valid value.

### Component: AlertsTable
Purpose: render anomaly rows from AlertsResponse.

Props:
- rows: AlertsResponse
- isLoading: boolean
- threshold: number

Columns and data types:
- period: string
- recorded outcome: number (maps to outcome_total)
- rolling average of previous periods: number (maps to baseline_average)
- percentage increase: number (maps to increase_ratio; rendered as percentage)

Empty state:
- If rows is empty and not loading, render a dedicated row or panel message:
	No anomalies detected for the current threshold and date range.
- The table container remains visible even when empty.

### Component: HomeAlertsSection
Purpose: compose threshold control and alerts table and keep filters in sync with Feature 1 date range.

Props:
- dateRange: DateRangeFilter
- defaultThreshold: number (0.3)

Behavior:
- Requests alerts with threshold plus active date range filter.
- Re-fetches when threshold changes or date range changes.

## Feature 3: B2B vs B2C Comparison View

### Component: BusinessComparisonPage
Purpose: page-level container for two-panel comparison and income comparison chart.

Props:
- dateRange: DateRangeFilter
- onDateRangeChange: (nextValue: DateRangeFilter) => void

Layout:
- Top: date range controls and facets-driven hints.
- Middle: two side-by-side panels, left B2B and right B2C.
- Bottom: one chart comparing total income for B2B and B2C.

### Component: BusinessTopCategoriesPanel
Purpose: render one business-line section with top 5 income categories.

Props:
- title: string (B2B or B2C)
- rows: TopCategoriesResponse
- groupTotalIncome: number
- isLoading: boolean

Rendering rules:
- Always show table header: category, total income, percent of group total.
- Panel data source call uses TopCategoriesParams with:
	- operation_type: "income"
	- limit: 5
	- business_type: "B2B" for left panel and "B2C" for right panel
	- active date range params when present
- Percent of group total is computed client-side as total_amount / groupTotalIncome * 100.
- If groupTotalIncome is 0, all percentage cells render 0% to avoid division errors.
- If rows is empty, render panel-local empty state:
	No income categories available for this business line and date range.

### Component: BusinessTopCategoriesTable
Purpose: reusable table for top category rows.

Props:
- rows: TopCategoriesResponse
- groupTotalIncome: number

Columns:
- category name: string
- total income: number
- percentage of group total: number (formatted as percent)

### Component: BusinessIncomeComparisonChart
Purpose: visualize total income comparison between the two business lines.

Props:
- b2bTotalIncome: number
- b2cTotalIncome: number
- isLoading: boolean

Chart data definition:
- Two data points only:
	- B2B total income
	- B2C total income
- If both totals are zero, render chart shell with message:
	No income data to compare for the selected date range.

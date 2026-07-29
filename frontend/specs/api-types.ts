/**
 * Supported movement operation types returned by the metrics API.
 * Valid values are constrained by the backend contract.
 */
export type OperationType = "income" | "outcome";

/**
 * Supported business lines returned by the metrics API.
 * Valid values are constrained by the backend contract.
 */
export type BusinessType = "B2B" | "B2C";

/**
 * Supported movement categories returned by the metrics API.
 * Valid values are constrained by the backend contract.
 */
export type Category =
	| "suppliers"
	| "sales"
	| "operational"
	| "administrative"
	| "others";

/**
 * Response shape for GET /api/metrics/facets.
 * Provides valid filter values and dataset date boundaries.
 */
export interface FacetsResponse {
	/**
	 * Distinct operation types available in the dataset.
	 * Valid values: "income", "outcome".
	 */
	operation_types: OperationType[];

	/**
	 * Distinct business lines available in the dataset.
	 * Valid values: "B2B", "B2C".
	 */
	business_types: BusinessType[];

	/**
	 * Distinct categories available in the dataset.
	 * Valid values: "suppliers", "sales", "operational", "administrative", "others".
	 */
	categories: Category[];

	/**
	 * Earliest date present in the dataset.
	 * Format: YYYY-MM-DD.
	 */
	min_date: string;

	/**
	 * Latest date present in the dataset.
	 * Format: YYYY-MM-DD.
	 */
	max_date: string;
}

/**
 * Single anomaly row returned by GET /api/metrics/alerts.
 */
export interface AlertEntry {
	/**
	 * Time bucket label used for grouping.
	 * Examples: month key (YYYY-MM), week key (YYYY-Www), or day key (YYYY-MM-DD).
	 */
	period: string;

	/**
	 * Recorded total outcome amount for the period.
	 * Unit: numeric currency amount.
	 */
	outcome_total: number;

	/**
	 * Baseline average outcome used for comparison.
	 * Unit: numeric currency amount.
	 */
	baseline_average: number;

	/**
	 * Relative increase ratio over the baseline.
	 * Example: 0.3 means a 30% increase.
	 */
	increase_ratio: number;
}

/**
 * Response shape for GET /api/metrics/alerts.
 * The array can be empty when no anomalies match the active threshold.
 */
export type AlertsResponse = AlertEntry[];

/**
 * Single top-category row returned by GET /api/metrics/categories/top.
 */
export interface CategoryEntry {
	/**
	 * Category identifier for the aggregated total.
	 * Valid values: "suppliers", "sales", "operational", "administrative", "others".
	 */
	category: Category;

	/**
	 * Operation type used to compute this category total.
	 * Valid values: "income", "outcome".
	 */
	operation_type: OperationType;

	/**
	 * Aggregated total amount for this category.
	 * Unit: numeric currency amount.
	 */
	total_amount: number;
}

/**
 * Response shape for GET /api/metrics/categories/top.
 * The array can be empty when filters produce no matching records.
 */
export type TopCategoriesResponse = CategoryEntry[];

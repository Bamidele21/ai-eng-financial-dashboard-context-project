import type { BusinessType, OperationType } from "./api-types";

/**
 * Shared optional date range filter used by dashboard features.
 */
export interface DateRangeFilter {
	/**
	 * Inclusive lower bound for data filtering.
	 * Format: YYYY-MM-DD.
	 * Optional: when omitted, filtering starts from the earliest available record.
	 */
	start_date?: string;

	/**
	 * Inclusive upper bound for data filtering.
	 * Format: YYYY-MM-DD.
	 * Optional: when omitted, filtering ends at the latest available record.
	 */
	end_date?: string;
}

/**
 * Query parameters for GET /api/metrics/alerts.
 */
export interface AlertsParams extends DateRangeFilter {
	/**
	 * Minimum relative increase ratio required to report an alert.
	 * Product constraint for the UI input: 0.01 to 1.0.
	 * Default used by backend when omitted: 0.3.
	 */
	threshold?: number;
}

/**
 * Query parameters for GET /api/metrics/categories/top.
 */
export interface TopCategoriesParams extends DateRangeFilter {
	/**
	 * Operation type to aggregate in top categories.
	 * Feature 3 uses "income".
	 */
	operation_type: OperationType;

	/**
	 * Business line used to split B2B and B2C panels.
	 * Valid values: "B2B", "B2C".
	 */
	business_type?: BusinessType;

	/**
	 * Maximum number of categories returned.
	 * Backend constraint: integer between 1 and 20.
	 * Feature 3 uses 5.
	 */
	limit: number;
}

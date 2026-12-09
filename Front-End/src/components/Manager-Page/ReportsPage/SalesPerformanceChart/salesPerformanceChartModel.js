//salesPerformanceChartModel.js
//responsible for preparing sales performance data.

export const initialPerformanceFilters = {
  category: "All Categories",
  type: "All Types",
  minDays: "",
  maxDays: "",
  minQuantity: "",
  maxQuantity: "",
};

//prepare the response received from the BE
export function preparePerformanceResponse(data) {
  return {
    performance: data.performance || [],
    categories: data.categories || [],
    types: data.types || [],
    maxAvailableDays: Number(data.maxAvailableDays || 0),
    maxAvailableQuantity: Number(data.maxAvailableQuantity || 0),
  };
}

//prepare performance data for Recharts
export function prepareChartData(performanceData) {
  return performanceData.map((product) => ({
    product_id: product.product_id,
    name: product.name,
    sold: product.units_sold == null ? null : Number(product.units_sold),
    target: product.min_sales == null ? null : Number(product.min_sales),
  }));
}

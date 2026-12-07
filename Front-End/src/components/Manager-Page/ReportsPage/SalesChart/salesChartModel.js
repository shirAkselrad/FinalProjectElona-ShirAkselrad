//salesChartModel.js
//responsible for preparing sales chart data.

//prepare sales data for the chart
export function prepareSalesData(sales) {
  return sales.map((item) => ({
    month: item.month,
    sales: Number(item.sales),
  }));
}

//useSalesChart.js
//responsible for managing sales chart data.

import { useState, useEffect } from "react";
import { fetchSalesData } from "./salesChartReqs.js";
import { prepareSalesData } from "./salesChartModel.js";

//load sales data
async function loadSalesData(from, to, setSalesData) {
  try {
    const data = await fetchSalesData(from, to);

    if (data.success) setSalesData(prepareSalesData(data.sales));
  } catch (error) {
    console.error("Error getting sales data:", error);
  }
}

//manage sales chart data
function useSalesChart(dateRange) {
  const [salesData, setSalesData] = useState([]);
  const { from, to } = dateRange;

  useEffect(() => {
    loadSalesData(from, to, setSalesData);
  }, [from, to]);

  return { salesData };
}

export default useSalesChart;

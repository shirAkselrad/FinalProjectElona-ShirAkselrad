//useSalesByCategory.js
//responsible for managing sales by category data.

import { useState, useEffect } from "react";
import { fetchSalesByCategory } from "./salesByCategoryReqs.js";
import {
  prepareCategories,
  prepareTypes,
  calculateTotalSales,
} from "./salesByCategoryModel.js";

//load sales data
async function loadSalesByCategory(from, to, setSalesData) {
  try {
    const data = await fetchSalesByCategory(from, to);
    if (data.success) setSalesData(data.sales);
  } catch (error) {
    console.error("Error getting sales by category:", error);
  }
}

//manage sales by category data
function useSalesByCategory(dateRange) {
  const [salesData, setSalesData] = useState([]);
  const { from, to } = dateRange;

  useEffect(() => {
    loadSalesByCategory(from, to, setSalesData);
  }, [from, to]);

  const categories = prepareCategories(salesData);
  const types = prepareTypes(salesData);
  const totalSales = calculateTotalSales(categories);

  return { categories, types, totalSales };
}

export default useSalesByCategory;

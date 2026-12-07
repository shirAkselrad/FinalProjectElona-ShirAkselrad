//useSalesPerformanceChart.js
//responsible for managing sales performance data and filters.

import { useState, useEffect } from "react";
import { fetchPerformanceData } from "./salesPerformanceChartReqs.js";
import {
  initialPerformanceFilters,
  preparePerformanceResponse,
  prepareChartData,
} from "./salesPerformanceChartModel.js";

//load performance data
async function loadPerformanceData(
  filters,
  signal,
  setData,
  setLoading,
  setError,
) {
  try {
    setLoading(true);
    setError("");

    const data = await fetchPerformanceData(filters, signal);
    if (!data.success) throw new Error("Couldn't get sales performance");

    setData(preparePerformanceResponse(data));
  } catch (error) {
    if (error.name === "AbortError") return;
    console.error("Error getting sales performance:", error);
    setError("Couldn't load sales performance data.");
  } finally {
    if (!signal.aborted) setLoading(false);
  }
}

//manage sales performance chart
function useSalesPerformanceChart() {
  const [filters, setFilters] = useState(initialPerformanceFilters);

  const [data, setData] = useState({
    performance: [],
    categories: [],
    types: [],
    maxAvailableDays: 0,
    maxAvailableQuantity: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { category, type, minDays, maxDays, minQuantity, maxQuantity } =
    filters;

  //fetch data whenever a filter changes
  useEffect(() => {
    const controller = new AbortController();

    loadPerformanceData(
      filters,
      controller.signal,
      setData,
      setLoading,
      setError,
    );

    return () => controller.abort();
  }, [category, type, minDays, maxDays, minQuantity, maxQuantity]);

  //change selected category and reset its type
  function handleCategoryChange(value) {
    setFilters((prev) => ({
      ...prev,
      category: value,
      type: "All Types",
    }));
  }

  //update selected category type
  function handleTypeChange(value) {
    setFilters((prev) => ({ ...prev, type: value }));
  }

  //update sales check period
  function handleDaysChange({ minValue, maxValue }) {
    setFilters((prev) => ({
      ...prev,
      minDays: minValue,
      maxDays: maxValue,
    }));
  }

  //update units sold range
  function handleQuantityChange({ minValue, maxValue }) {
    setFilters((prev) => ({
      ...prev,
      minQuantity: minValue,
      maxQuantity: maxValue,
    }));
  }

  //reset all filters
  function resetFilters() {
    setFilters({ ...initialPerformanceFilters });
  }

  const chartData = prepareChartData(data.performance);

  return {
    filters,
    ...data,
    chartData,
    loading,
    error,
    handleCategoryChange,
    handleTypeChange,
    handleDaysChange,
    handleQuantityChange,
    resetFilters,
  };
}

export default useSalesPerformanceChart;

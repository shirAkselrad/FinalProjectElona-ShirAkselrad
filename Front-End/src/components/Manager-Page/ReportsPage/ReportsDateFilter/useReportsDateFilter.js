//useReportsDateFilter.js
//responsible for managing the selected period and date range.

import { useState } from "react";
import {
  periodOptions,
  formatDate,
  getPeriodDateRange,
} from "./reportsDateFilterModel.js";

//manage reports date filter
function useReportsDateFilter(setDateRange) {
  const [period, setPeriod] = useState("Last Month");

  const today = formatDate(new Date());

  //handle selected display period
  function handlePeriodChange(value) {
    setPeriod(value);
    const nextRange = getPeriodDateRange(value);
    if (nextRange) setDateRange(nextRange);
  }

  //update a specific date
  function handleDateChange(field, value) {
    setDateRange((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  return {
    period,
    periodOptions,
    today,
    handlePeriodChange,
    handleDateChange,
  };
}

export default useReportsDateFilter;

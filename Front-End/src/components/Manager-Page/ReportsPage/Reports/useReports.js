//useReports.js
//responsible for managing the reports date range.

import { useState } from "react";
import { getDefaultPeriod } from "./reportsModel.js";

//manage reports date range
function useReports() {
  const [dateRange, setDateRange] = useState(getDefaultPeriod);

  return {
    dateRange,
    setDateRange,
  };
}

export default useReports;

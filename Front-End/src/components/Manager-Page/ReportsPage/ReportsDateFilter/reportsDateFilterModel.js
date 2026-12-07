//reportsDateFilterModel.js
//responsible for preparing and calculating reports date ranges.

export const periodOptions = [
  "Last Week",
  "Last Month",
  "Last 3 Months",
  "Last 6 Months",
  "Last Year",
  "All Time",
  "Custom Range",
];

//format date according to local time
export function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

//calculate the start date according to the selected period
function updateStartDate(period, date) {
  switch (period) {
    case "Last Week":
      date.setDate(date.getDate() - 7);
      break;
    case "Last Month":
      date.setDate(date.getDate() - 30);
      break;
    case "Last 3 Months":
      date.setDate(date.getDate() - 90);
      break;
    case "Last 6 Months":
      date.setDate(date.getDate() - 180);
      break;
    case "Last Year":
      date.setFullYear(date.getFullYear() - 1);
      break;
  }

  return date;
}

//get the date range according to the selected period
export function getPeriodDateRange(period) {
  if (period === "Custom Range") return null;

  if (period === "All Time") {
    return { from: "", to: "" };
  }

  const to = new Date();
  const from = updateStartDate(period, new Date(to));

  return {
    from: formatDate(from),
    to: formatDate(to),
  };
}

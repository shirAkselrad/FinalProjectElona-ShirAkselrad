//salesChartReqs.js
//responsible for fetching sales data.

//get sales data according to the selected date range
export async function fetchSalesData(from, to) {
  const response = await fetch(
    `/api/manager/salesChart?from=${from}&to=${to}`,
    { method: "GET" },
  );

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

//salesPerformanceChartReqs.js
//responsible for fetching sales performance data.

//get sales performance according to the selected filters
export async function fetchPerformanceData(filters, signal) {
  const params = new URLSearchParams(filters);

  const response = await fetch(
    `/api/manager/salesPerformance?${params.toString()}`,
    {
      method: "GET",
      signal,
    },
  );

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

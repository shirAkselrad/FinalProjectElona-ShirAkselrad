//salesByCategoryReqs.js
//responsible for fetching sales by category.

//get sales grouped by category and category type
export async function fetchSalesByCategory(from, to) {
  const response = await fetch(
    `/api/manager/salesByCategory?from=${from}&to=${to}`,
    { method: "GET" },
  );

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

//ordersByStatusReqs.js
//responsible for fetching orders grouped by status.

//get orders grouped by status
export async function fetchOrdersByStatus(from, to) {
  const response = await fetch(
    `/api/manager/ordersByStatus?from=${from}&to=${to}`,
    { method: "GET" },
  );

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

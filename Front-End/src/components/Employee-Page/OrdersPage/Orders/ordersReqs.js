//ordersReqs.js
//responsible for getting orders and submitting order changes to the BE.

//send a GET request to the BE
async function getRequest(url) {
  const response = await fetch(url);

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

//get the available order statuses
async function getFilterOptions(isManager, setStatuses) {
  try {
    const url = isManager
      ? "/api/manager/orders/filterOptions"
      : "/api/employee/orders/filterOptions";

    const data = await getRequest(url);

    if (data.success) setStatuses(data.statuses);
  } catch (error) {
    console.error("Error getting order filter options:", error);
  }
}

//get the filtered orders
async function getFilteredOrders(isManager, filters, setFilteredOrders) {
  try {
    const url = isManager ? "/api/manager/orders" : "/api/employee/orders";

    const status = encodeURIComponent(filters.selectedStatus);
    const search = encodeURIComponent(filters.searchValue);

    const data = await getRequest(`${url}?status=${status}&search=${search}`);

    if (data.success) setFilteredOrders(data.orders);
  } catch (error) {
    console.error("Error getting filtered orders:", error);
  }
}

//submit the edited order to the BE
async function submitOrderChanges(editedOrder, isManager) {
  const url = isManager
    ? `/api/manager/orders/${editedOrder.order_id}/edit`
    : `/api/employee/orders/${editedOrder.order_id}/edit`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ products: editedOrder.products }),
  });

  const data = await response.json();

  if (!response.ok || !data.success)
    throw new Error(data.message || `HTTP error! status:${response.status}`);
  if (!["PAID", "CANCELED"].includes(data.status))
    throw new Error("Invalid order status returned from server");

  return data;
}

export { getFilterOptions, getFilteredOrders, submitOrderChanges };

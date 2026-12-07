//storeOverviewReqs.js
//responsible for submitting order changes and refreshing orders.

//submit order changes
async function editOrder(editedOrder) {
  const response = await fetch(
    `/api/manager/orders/${editedOrder.order_id}/edit`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        products: editedOrder.products,
      }),
    },
  );

  const data = await response.json();

  if (!response.ok || !data.success)
    throw new Error(data.message || "Couldn't edit order");
}

//get the updated orders
async function getOrders() {
  const ordersResponse = await fetch("/api/manager/orders");
  const ordersData = await ordersResponse.json();

  if (!ordersResponse.ok || !ordersData.success)
    throw new Error("Couldn't refresh orders");

  return ordersData.orders;
}

export { editOrder, getOrders };

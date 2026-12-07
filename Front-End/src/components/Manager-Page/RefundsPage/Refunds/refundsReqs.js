//refundsReqs.js
//responsible for sending refund and order edit requests.

//get pending edits, pending refunds and canceled orders
async function getRefundData() {
  const [editsResponse, refundsResponse, ordersResponse] = await Promise.all([
    fetch("/api/manager/order/pendingEdits"),
    fetch("/api/manager/pendingRefunds"),
    fetch("/api/manager/orders?status=CANCELED"),
  ]);

  if (!editsResponse.ok || !refundsResponse.ok || !ordersResponse.ok)
    throw new Error("Couldn't get pending refunds");

  const editsData = await editsResponse.json();
  const refundsData = await refundsResponse.json();
  const ordersData = await ordersResponse.json();

  return { editsData, refundsData, ordersData };
}

//approve or reject an order edit
async function processOrderEdit(orderId, action) {
  const response = await fetch(`/api/manager/order/${orderId}/${action}`, {
    method: "POST",
  });

  if (!response.ok) throw new Error("Couldn't process order edit");
}

//approve a canceled order refund
async function approveOrderRefund(orderId) {
  const response = await fetch(`/api/manager/orders/${orderId}/approveRefund`, {
    method: "PUT",
  });

  if (!response.ok) throw new Error("Couldn't approve order refund");
}

//reject an order cancellation
async function rejectOrderRefund(orderId) {
  const response = await fetch(`/api/manager/orders/${orderId}/rejectRefund`, {
    method: "PUT",
  });

  if (!response.ok) throw new Error("Couldn't reject order cancellation");
}

export {
  getRefundData,
  processOrderEdit,
  approveOrderRefund,
  rejectOrderRefund,
};

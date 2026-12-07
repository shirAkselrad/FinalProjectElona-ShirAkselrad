//usePendingRefunds.js
//responsible for getting and approving pending refunds.
//also manages the refund list and messages.

import { useState, useEffect } from "react";

//get all pending refunds from the server
async function getPendingRefunds(setRefunds, setMessage) {
  try {
    const response = await fetch("/api/manager/pendingRefunds", {
      method: "GET",
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    if (data.success) setRefunds(data.refunds);
  } catch (error) {
    console.error("Couldn't get pending refunds:", error);
    setMessage({
      type: "error",
      text: "Couldn't load pending refunds.",
    });
  }
}

//send the refund approval request
async function approveRefundRequest(order_id) {
  const response = await fetch(
    `/api/manager/orders/${order_id}/approveRefund`,
    { method: "PUT" },
  );

  const data = await response.json();

  if (!response.ok || !data.success)
    throw new Error(data.message || "Couldn't approve refund");
}

//approve a refund and update the pending refunds list
async function approvePendingRefund(order_id, actions) {
  actions.setApprovingId(order_id);

  try {
    await approveRefundRequest(order_id);
    actions.setRefunds((prev) =>
      prev.filter((refund) => refund.order_id !== order_id),
    );

    actions.setMessage({
      type: "success",
      text: "Points have been refunded successfully!",
    });
  } catch (error) {
    console.error("Couldn't approve refund:", error);
    actions.setMessage({ type: "error", text: error.message });
  } finally {
    actions.setApprovingId(null);
  }
}

//manage the pending refunds data and actions
function usePendingRefunds(refundRefresh) {
  const [refunds, setRefunds] = useState([]);
  const [approvingId, setApprovingId] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    getPendingRefunds(setRefunds, setMessage);
  }, [refundRefresh]);

  const actions = { setApprovingId, setRefunds, setMessage };

  async function approveRefund(order_id) {
    await approvePendingRefund(order_id, actions);
  }

  const closeMessage = () => setMessage(null);

  return { refunds, approvingId, message, approveRefund, closeMessage };
}

export default usePendingRefunds;

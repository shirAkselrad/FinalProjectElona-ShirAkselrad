//useRefunds.js
//responsible for managing pending refunds and order edit decisions.
//also updates the order lists and popup messages.

import { useEffect, useState } from "react";
import {
  getRefundData,
  processOrderEdit,
  approveOrderRefund,
  rejectOrderRefund,
} from "./refundsReqs.js";

//get canceled orders which are waiting for a refund
function getPendingCanceledOrders(refunds, orders) {
  const pendingIds = refunds.map((refund) => String(refund.order_id));

  return orders.filter((order) => pendingIds.includes(String(order.order_id)));
}

//load all pending refund requests
async function getPendingOrders(
  setPendingOrders,
  setCanceledOrders,
  setMessage,
) {
  try {
    const { editsData, refundsData, ordersData } = await getRefundData();

    setPendingOrders(editsData.orders || []);

    const pendingCanceledOrders = getPendingCanceledOrders(
      refundsData.refunds,
      ordersData.orders,
    );
    setCanceledOrders(pendingCanceledOrders);
  } catch (error) {
    console.error("Couldn't get pending refunds:", error);
    setMessage({
      type: "error",
      text: "Couldn't load pending refund requests",
    });
  }
}

//remove a processed order from its list
function removeOrder(setOrders, orderId) {
  setOrders((prev) => prev.filter((order) => order.order_id !== orderId));
}

//get the order edit success message
function getEditSuccessMessage(action) {
  return action === "approveEdit"
    ? "Order edit approved successfully"
    : "Order edit rejected successfully";
}

//approve or reject an order edit
async function handleEditDecision(
  orderId,
  action,
  setPendingOrders,
  setMessage,
) {
  try {
    await processOrderEdit(orderId, action);
    removeOrder(setPendingOrders, orderId);

    setMessage({
      type: "success",
      text: getEditSuccessMessage(action),
    });
    return true;
  } catch (error) {
    console.error("Couldn't process order edit:", error);
    setMessage({
      type: "error",
      text: "Couldn't process order edit",
    });
    return false;
  }
}

//approve a full order refund
async function handleRefund(orderId, setCanceledOrders, setMessage) {
  try {
    await approveOrderRefund(orderId);
    removeOrder(setCanceledOrders, orderId);

    setMessage({
      type: "success",
      text: "Order refunded successfully",
    });
    return true;
  } catch (error) {
    console.error("Couldn't approve order refund:", error);
    setMessage({
      type: "error",
      text: "Couldn't approve order refund",
    });
    return false;
  }
}

//reject a full order refund
async function handleRejectRefund(orderId, setCanceledOrders) {
  try {
    await rejectOrderRefund(orderId);
    removeOrder(setCanceledOrders, orderId);

    return true;
  } catch (error) {
    console.error("Reject refund error:", error);
    return false;
  }
}

//manage refund actions
function getRefundActions(setPendingOrders, setCanceledOrders, setMessage) {
  return {
    handleEditDecision: (orderId, action) =>
      handleEditDecision(orderId, action, setPendingOrders, setMessage),

    handleRefund: (orderId) =>
      handleRefund(orderId, setCanceledOrders, setMessage),

    handleRejectRefund: (orderId) =>
      handleRejectRefund(orderId, setCanceledOrders),

    closeMessage: () => setMessage(null),
  };
}

//manage the refunds page data
function useRefunds() {
  const [pendingOrders, setPendingOrders] = useState([]);
  const [canceledOrders, setCanceledOrders] = useState([]);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    getPendingOrders(setPendingOrders, setCanceledOrders, setMessage);
  }, []);

  const actions = getRefundActions(
    setPendingOrders,
    setCanceledOrders,
    setMessage,
  );

  return { pendingOrders, canceledOrders, message, ...actions };
}

export default useRefunds;

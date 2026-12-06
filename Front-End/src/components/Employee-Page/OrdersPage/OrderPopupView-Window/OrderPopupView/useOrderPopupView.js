//useOrderPopupView.js
//responsible for loading the order summary.
//handles order editing conditions and refund information.

import { useState, useEffect } from "react";
import {
  calculateUpdatedSummary,
  calculateRefundPoints,
  calculateCanceledSummary,
  calculateCanceledRefundPoints,
} from "./orderRefundCalculations.js";

//get the order summary from the BE
async function getOrderSummary(orderId, isManager, setSummary) {
  try {
    setSummary(null);

    const url = isManager
      ? `/api/manager/orders/${orderId}/summary`
      : `/api/employee/orders/${orderId}/summary`;

    const response = await fetch(url);

    if (!response.ok) throw new Error("Couldn't get order summary");

    const data = await response.json();
    setSummary(data.order);
  } catch (error) {
    console.error("Couldn't get order summary:", error);
  }
}

//manage the order summary data
function useOrderSummary(orderId, isManager) {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    getOrderSummary(orderId, isManager, setSummary);
  }, [orderId, isManager]);

  return summary;
}

//check if the order has pending changes
function checkPendingEdit(summary, order) {
  return (
    summary?.items?.some((item) => item.status === "Inactive") ??
    Number(order.has_pending_refund) === 1
  );
}

//check if the order can be edited
function checkCanEdit(summary, order, hasPendingEdit) {
  return (
    summary &&
    Array.isArray(summary.items) &&
    (summary.status ?? order.status) === "PAID" &&
    !hasPendingEdit
  );
}

//check if the order has changed items
function checkChangedItems(summary) {
  return summary?.items?.some(
    (item) => item.status === "Inactive" || item.status === "Refunded",
  );
}

//prepare the order display conditions
function getOrderViewConditions(summary, order, isRefunds, refundType) {
  const isCanceledRefund = isRefunds && refundType === "canceled";
  const hasPendingEdit = checkPendingEdit(summary, order);
  const canEdit = checkCanEdit(summary, order, hasPendingEdit);
  const hasChangedItems = checkChangedItems(summary);
  const showRefundSummary = !isCanceledRefund && (isRefunds || hasChangedItems);

  return {
    isCanceledRefund,
    hasPendingEdit,
    canEdit,
    showRefundSummary,
  };
}

//prepare the refund information
function getRefundInformation(summary) {
  const updatedSummary = calculateUpdatedSummary(summary);

  return {
    updatedSummary,
    canceledSummary: calculateCanceledSummary(summary),
    refund: calculateRefundPoints(summary, updatedSummary),
    canceledRefund: calculateCanceledRefundPoints(summary),
  };
}

//prepare the customer's name
function getCustomerName(order) {
  return (
    [order.first_name, order.last_name].filter(Boolean).join(" ") ||
    order.client_email
  );
}

//manage the order view popup
function useOrderPopupView(order, isManager, isRefunds, refundType) {
  const summary = useOrderSummary(order.order_id, isManager);
  const conditions = getOrderViewConditions(
    summary,
    order,
    isRefunds,
    refundType,
  );

  return {
    summary,
    ...conditions,
    ...getRefundInformation(summary),
    customerName: getCustomerName(order),
  };
}

export default useOrderPopupView;

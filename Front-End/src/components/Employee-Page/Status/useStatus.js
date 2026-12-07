//useStatus.js
//responsible for managing order status changes.
//handles available statuses and validation errors.

import { useState } from "react";

const emptyPopup = {
  show: false,
  message: "",
  type: "",
};

const statusOptions = {
  PROCESSING: [],
  PAID: ["SHIPPED", "CANCELED"],
  SHIPPED: ["COMPLETED"],
  COMPLETED: [],
  CANCELED: [],
};

//check if the order cannot be shipped
function isShippingDisabled(status, hasPendingRefund) {
  return status === "SHIPPED" && hasPendingRefund;
}

//get the available status options
function getAvailableOptions(status, hasPendingRefund) {
  const options = statusOptions[status] || [];

  return options.filter(
    (option) => !isShippingDisabled(option, hasPendingRefund),
  );
}

//send a request to update the order status
async function updateOrderStatus(orderId, status, isManager) {
  const role = isManager ? "manager" : "employee";

  const response = await fetch(`/api/${role}/orders/${orderId}/status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  const data = await response.json();

  if (!response.ok)
    throw new Error(data.message || "Failed to update order status.");
}

//display a status update error
function showStatusError(setPopup, error) {
  setPopup({
    show: true,
    message: error.message || "Failed to update order status.",
    type: "error",
  });
}

//change the selected order status
async function changeOrderStatus(newStatus, props, actions) {
  if (actions.isUpdating) return;
  if (isShippingDisabled(newStatus, props.hasPendingRefund)) return;

  props.setOpenStatusOrderId(null);
  actions.setIsUpdating(true);

  try {
    await updateOrderStatus(props.order_id, newStatus, props.isManager);
    props.onStatusChange(props.order_id, newStatus);
  } catch (error) {
    showStatusError(actions.setPopup, error);
  } finally {
    actions.setIsUpdating(false);
  }
}

//manage the status update and message popup
function useStatusUpdate(props) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [popup, setPopup] = useState(emptyPopup);

  function changeStatus(newStatus) {
    return changeOrderStatus(newStatus, props, {
      isUpdating,
      setIsUpdating,
      setPopup,
    });
  }

  function closePopup() {
    setPopup(emptyPopup);
  }

  return { isUpdating, popup, changeStatus, closePopup };
}

//open or close the status options
function toggleStatusOptions(props, isOpen, availableOptions) {
  if (availableOptions.length === 0) return;

  props.setOpenStatusOrderId(isOpen ? null : props.order_id);
}

//manage the order status
function useStatus(props) {
  const statusUpdate = useStatusUpdate(props);
  const isOpen = props.openStatusOrderId === props.order_id;

  const availableOptions = getAvailableOptions(
    props.status,
    props.hasPendingRefund,
  );

  function toggleOptions() {
    if (statusUpdate.isUpdating) return;
    toggleStatusOptions(props, isOpen, availableOptions);
  }

  return { ...statusUpdate, isOpen, availableOptions, toggleOptions };
}

export default useStatus;

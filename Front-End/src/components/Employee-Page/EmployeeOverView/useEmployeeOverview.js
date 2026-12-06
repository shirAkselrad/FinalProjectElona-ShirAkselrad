//useEmployeeOverview.js
//responsible for managing the employee overview data.
//handles order updates, order editing and popups.

import { useState } from "react";
import { useOutletContext } from "react-router-dom";

//update the order status in the orders array
function updateOrderStatus(setOrders, orderId, newStatus) {
  setOrders((prev) =>
    prev.map((order) =>
      Number(order.order_id) === Number(orderId)
        ? { ...order, status: newStatus }
        : order,
    ),
  );
}

//send the edited order to the BE
async function editOrder(editedOrder) {
  const url = `/api/employee/orders/${editedOrder.order_id}/edit`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      products: editedOrder.products,
    }),
  });

  const data = await response.json();

  if (!response.ok || !data.success)
    throw new Error(data.message || "Couldn't edit order");
  return data;
}

//get the updated orders from the BE
async function refreshOrders(setOrders) {
  const response = await fetch("/api/employee/orders");
  const data = await response.json();

  if (!response.ok || !data.success) throw new Error("Couldn't refresh orders");

  setOrders(data.orders);
}

//save the edited order and refresh the orders
async function saveEditedOrder(editedOrder, setOrders, closeEdit) {
  try {
    const data = await editOrder(editedOrder);

    if (!["PAID", "CANCELED"].includes(data.status)) {
      console.error("Invalid status from server:", data);
      closeEdit();
      return;
    }

    await refreshOrders(setOrders);
    closeEdit();
  } catch (error) {
    console.error("Error saving order:", error);
  }
}

//manage the order popups
function useOrderPopups() {
  const [viewOrder, setViewOrder] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  function openEdit() {
    setSelectedOrder(viewOrder);
    setViewOrder(null);
  }

  function closeView() {
    setViewOrder(null);
  }

  function closeEdit() {
    setSelectedOrder(null);
  }

  return {
    viewOrder,
    selectedOrder,
    setViewOrder,
    openEdit,
    closeView,
    closeEdit,
  };
}

//manage the employee overview
function useEmployeeOverview() {
  const { orders, setOrders } = useOutletContext();
  const popups = useOrderPopups();
  const [openStatusOrderId, setOpenStatusOrderId] = useState(null);
  const unshippedOrders = orders.filter((order) => order.status === "PAID");

  function onStatusChange(orderId, newStatus) {
    updateOrderStatus(setOrders, orderId, newStatus);
  }

  function onSaveOrder(editedOrder) {
    return saveEditedOrder(editedOrder, setOrders, popups.closeEdit);
  }

  return {
    ...popups,
    unshippedOrders,
    openStatusOrderId,
    setOpenStatusOrderId,
    onStatusChange,
    onSaveOrder,
  };
}

export default useEmployeeOverview;

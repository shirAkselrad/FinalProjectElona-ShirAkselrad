//useEmployeeOverview.js
//responsible for managing the employee overview data.
//handles local order updates and order popups.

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

//manage the order popups
function useOrderPopups() {
  const [viewOrder, setViewOrder] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  //open the order edit popup
  function openEdit() {
    setSelectedOrder(viewOrder);
    setViewOrder(null);
  }

  //close the order view popup
  function closeView() {
    setViewOrder(null);
  }

  //close the order edit popup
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

  //update the local order status
  function onStatusChange(orderId, newStatus) {
    updateOrderStatus(setOrders, orderId, newStatus);
  }

  return {
    ...popups,
    unshippedOrders,
    setOrders,
    openStatusOrderId,
    setOpenStatusOrderId,
    onStatusChange,
  };
}

export default useEmployeeOverview;

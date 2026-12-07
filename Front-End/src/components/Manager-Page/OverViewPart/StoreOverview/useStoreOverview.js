//useStoreOverview.js
//responsible for managing the store overview data and actions.
//also handles inventory alerts, orders and popups.

import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { editOrder, getOrders } from "./storeOverviewReqs.js";

//get products which require restocking
function getStockAlerts(inventory) {
  const outOfStock = inventory.filter(
    (product) =>
      Number(product.restock_required) === 1 && Number(product.quantity) === 0,
  );

  const lowStock = inventory.filter(
    (product) =>
      Number(product.restock_required) === 1 &&
      Number(product.quantity) > 0 &&
      Number(product.quantity) <= Number(product.min_stock),
  );

  const stockAlerts = [...outOfStock, ...lowStock];

  return { outOfStock, lowStock, stockAlerts };
}

//calculate the store overview data
function getOverviewData(inventory, managerOrders) {
  const totalProducts = inventory.length;
  const stockData = getStockAlerts(inventory);

  const unshippedOrders = managerOrders.filter(
    (order) => order.status === "PAID",
  );

  return { totalProducts, unshippedOrders, ...stockData };
}

//update the order status
function updateOrderStatus(setManagerOrders, order_id, newStatus) {
  setManagerOrders((prevOrders) =>
    prevOrders.map((order) =>
      order.order_id === order_id ? { ...order, status: newStatus } : order,
    ),
  );
}

//save order changes and refresh the orders
async function saveOrder(editedOrder, setManagerOrders, setRefundRefresh) {
  try {
    await editOrder(editedOrder);

    const orders = await getOrders();

    setManagerOrders(orders);
    setRefundRefresh((prev) => prev + 1);
  } catch (error) {
    console.error("Error saving order:", error);
  }
}

//manage order actions and refund refresh
function useOverviewOrders(setManagerOrders) {
  const [openStatusOrderId, setOpenStatusOrderId] = useState(null);
  const [refundRefresh, setRefundRefresh] = useState(0);

  function onStatusChange(order_id, newStatus) {
    updateOrderStatus(setManagerOrders, order_id, newStatus);
    if (newStatus === "CANCELED") setRefundRefresh((prev) => prev + 1);
  }

  async function onSaveOrder(editedOrder) {
    await saveOrder(editedOrder, setManagerOrders, setRefundRefresh);
  }
  return {
    openStatusOrderId,
    setOpenStatusOrderId,
    refundRefresh,
    onStatusChange,
    onSaveOrder,
  };
}

//manage the selected order and product popups
function useOverviewPopups() {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [viewOrder, setViewOrder] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  function editViewedOrder() {
    setSelectedOrder(viewOrder);
    setViewOrder(null);
  }

  return {
    selectedOrder,
    setSelectedOrder,
    viewOrder,
    setViewOrder,
    selectedProduct,
    setSelectedProduct,
    editViewedOrder,
  };
}

//manage the store overview
function useStoreOverview() {
  const { inventory, onSave, managerOrders, setManagerOrders } =
    useOutletContext();

  const orders = useOverviewOrders(setManagerOrders);
  const popups = useOverviewPopups();
  const overview = getOverviewData(inventory, managerOrders);

  return { ...overview, ...orders, ...popups, onSave };
}

export default useStoreOverview;

//useOrders.js
//responsible for managing the orders page data.
//handles filters, order changes and popup messages.

import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import {
  getFilterOptions,
  getFilteredOrders,
  submitOrderChanges,
} from "./ordersReqs.js";
import {
  buildOrderFilters,
  updateEditedOrders,
  updateOrderStatus,
} from "./orders.js";

//get the orders according to the user's role
function useOrdersContext(isManager) {
  const context = useOutletContext();

  return {
    orders: isManager ? context.managerOrders : context.orders,
    setOrders: isManager ? context.setManagerOrders : context.setOrders,
  };
}

//manage the order filters
function useOrderFilters(isManager) {
  const [searchValue, setSearchValue] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [statuses, setStatuses] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    getFilterOptions(isManager, setStatuses);
  }, [isManager]);

  return {
    searchValue,
    setSearchValue,
    selectedStatus,
    statuses,
    showFilters,
    setShowFilters,
    filters: buildOrderFilters(statuses, selectedStatus, setSelectedStatus),
  };
}

//load the filtered orders
function useFilteredOrders(isManager, filterState, refresh) {
  const [filteredOrders, setFilteredOrders] = useState(null);
  const { selectedStatus, searchValue } = filterState;

  useEffect(() => {
    const timer = setTimeout(() => {
      getFilteredOrders(
        isManager,
        { selectedStatus, searchValue },
        setFilteredOrders,
      );
    }, 300);

    return () => clearTimeout(timer);
  }, [selectedStatus, searchValue, isManager, refresh]);

  return { filteredOrders, setFilteredOrders };
}

//update the orders after submitting an edited order
function applyEditedOrder(editedOrder, status, actions) {
  const { setOrders, setFilteredOrders } = actions;

  setOrders((prev) => updateEditedOrders(prev, editedOrder, status));

  setFilteredOrders((prev) =>
    prev ? updateEditedOrders(prev, editedOrder, status) : prev,
  );
}

//save the edited order
async function saveEditedOrder(editedOrder, isManager, actions) {
  try {
    const data = await submitOrderChanges(editedOrder, isManager);
    applyEditedOrder(editedOrder, data.status, actions);
    actions.refreshOrders();

    actions.setMessage({
      type: "success",
      text: "Order changes submitted for manager approval",
    });
    return true;
  } catch (error) {
    console.error("Couldn't submit order changes:", error);
    actions.setMessage({
      type: "error",
      text: error.message || "Couldn't submit order changes",
    });
    return false;
  }
}

//prepare the available order actions
function getOrderActions(isManager, actions) {
  const { setOrders, refreshOrders } = actions;

  function onSave(editedOrder) {
    return saveEditedOrder(editedOrder, isManager, actions);
  }

  function onStatusChange(orderId, newStatus) {
    setOrders((prev) => updateOrderStatus(prev, orderId, newStatus));
    refreshOrders();
  }

  return { onSave, onStatusChange };
}

//manage the order data and popup messages
function useOrderData(isManager, filterState) {
  const { orders, setOrders } = useOrdersContext(isManager);
  const [message, setMessage] = useState(null);
  const [refresh, setRefresh] = useState(0);
  const { filteredOrders, setFilteredOrders } = useFilteredOrders(
    isManager,
    filterState,
    refresh,
  );

  const actions = getOrderActions(isManager, {
    setOrders,
    setFilteredOrders,
    setMessage,
    refreshOrders: () => setRefresh((prev) => prev + 1),
  });

  return {
    ...actions,
    results: filteredOrders ?? orders,
    message,
    setMessage,
  };
}

//manage the orders page
function useOrders(isManager) {
  const filterState = useOrderFilters(isManager);
  const orderData = useOrderData(isManager, filterState);

  return { ...filterState, ...orderData };
}

export default useOrders;

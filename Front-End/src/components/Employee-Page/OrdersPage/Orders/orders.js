//orders.js
//responsible for preparing order filters and legend items.
//also updates the orders array after changes.

//prepare the order filters
function buildOrderFilters(statuses, selectedStatus, setSelectedStatus) {
  return [
    {
      title: "STATUS",
      options: ["All Statuses", ...statuses],
      selected: selectedStatus,
      setSelected: setSelectedStatus,
      defaultValue: "All Statuses",
    },
  ];
}

//count the active filters
function getActiveFilterCount(filters) {
  return filters.filter((filter) => filter.selected !== filter.defaultValue)
    .length;
}

//count the orders according to their status
function countOrdersByStatus(orders, status) {
  return orders.filter((order) => order.status === status).length;
}

//prepare the order legend items
function getLegendItems(orders, statuses, styles) {
  return statuses.map((status) => ({
    label: status,
    count: countOrdersByStatus(orders, status),
    className: styles[status.toLowerCase()],
  }));
}

//update the order after submitting its changes
function updateEditedOrders(orders, editedOrder, status) {
  return orders.map((order) =>
    Number(order.order_id) === Number(editedOrder.order_id)
      ? {
          ...order,
          status,
          has_pending_refund: 1,
        }
      : order,
  );
}

//update the status of the selected order
function updateOrderStatus(orders, orderId, newStatus) {
  return orders.map((order) =>
    order.order_id === orderId ? { ...order, status: newStatus } : order,
  );
}

export {
  buildOrderFilters,
  getActiveFilterCount,
  getLegendItems,
  updateEditedOrders,
  updateOrderStatus,
};

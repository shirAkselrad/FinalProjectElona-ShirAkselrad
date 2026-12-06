//useOrdersTable.js
//responsible for managing the order popups and actions.
//handles saving, approving and rejecting order changes.

import { useState } from "react";

//manage the selected order and its popup
function useOrderPopup() {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [editOrder, setEditOrder] = useState(false);

  function closePopup() {
    setSelectedOrder(null);
    setEditOrder(false);
  }

  return {
    selectedOrder,
    editOrder,
    openView: setSelectedOrder,
    openEdit: () => setEditOrder(true),
    cancelEdit: () => setEditOrder(false),
    closePopup,
  };
}

//close the popup after a successful action
async function handleOrderAction(action, data, closePopup) {
  const success = await action(data);

  if (success) closePopup();
}

//manage the orders table
function useOrdersTable(onSave, onApprove, onReject) {
  const popup = useOrderPopup();
  const [openStatusOrderId, setOpenStatusOrderId] = useState(null);

  const handleSave = (editedOrder) =>
    handleOrderAction(onSave, editedOrder, popup.closePopup);

  const handleApprove = (orderId) =>
    handleOrderAction(onApprove, orderId, popup.closePopup);

  const handleReject = (orderId) =>
    handleOrderAction(onReject, orderId, popup.closePopup);

  return {
    ...popup,
    openStatusOrderId,
    setOpenStatusOrderId,
    handleSave,
    handleApprove,
    handleReject,
  };
}

export default useOrdersTable;

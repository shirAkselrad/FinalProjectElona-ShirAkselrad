//useOrderPopupEdit.js
//responsible for managing the order editing process.
//loads the order summary and handles product quantity changes.

import { useState, useEffect } from "react";
import {
  getActiveProducts,
  calculateUpdatedSummary,
  prepareEditedOrder,
} from "./orderEditCalculations.js";

//save the original quantity of each order item
function prepareOrderItems(items) {
  return items.map((product) => ({
    ...product,
    original_quantity: Number(product.quantity),
  }));
}

//get the order summary from the BE
async function getOrderSummary(orderId, isManager, setSummary, setProducts) {
  try {
    setSummary(null);
    setProducts([]);

    const url = isManager
      ? `/api/manager/orders/${orderId}/summary`
      : `/api/employee/orders/${orderId}/summary`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Couldn't get order summary");

    const data = await response.json();
    setSummary(data.order);
    setProducts(prepareOrderItems(data.order.items));
  } catch (error) {
    console.error("Couldn't get order summary:", error);
  }
}

//manage the order summary data
function useOrderData(orderId, isManager) {
  const [summary, setSummary] = useState(null);
  const [editedProducts, setEditedProducts] = useState([]);

  useEffect(() => {
    getOrderSummary(orderId, isManager, setSummary, setEditedProducts);
  }, [orderId, isManager]);

  return { summary, editedProducts, setEditedProducts };
}

//check if the product quantity can be changed
function canChangeQuantity(product, orderItemId, quantity) {
  return (
    product.order_item_id === orderItemId &&
    product.status === "Active" &&
    Number.isInteger(quantity) &&
    quantity >= 0 &&
    quantity <= product.original_quantity
  );
}

//update the selected product quantity
function updateProductQuantity(products, orderItemId, quantity) {
  return products.map((product) =>
    canChangeQuantity(product, orderItemId, quantity)
      ? { ...product, quantity }
      : product,
  );
}

//manage product quantity changes
function changeQuantity(setEditedProducts, orderItemId, value) {
  if (value === "") return;

  const quantity = Number(value);

  setEditedProducts((prev) =>
    updateProductQuantity(prev, orderItemId, quantity),
  );
}

//manage the order editing popup
function useOrderPopupEdit(order, isManager, onSave) {
  const { summary, editedProducts, setEditedProducts } = useOrderData(
    order.order_id,
    isManager,
  );

  const activeProducts = getActiveProducts(editedProducts);
  const updatedSummary = calculateUpdatedSummary(summary, activeProducts);
  const editedOrder = prepareEditedOrder(order.order_id, activeProducts);

  function handleQuantityChange(orderItemId, value) {
    changeQuantity(setEditedProducts, orderItemId, value);
  }

  function handleSave() {
    if (summary && editedOrder.products.length > 0) onSave(editedOrder);
  }

  return {
    summary,
    editedProducts,
    updatedSummary,
    handleQuantityChange,
    handleSave,
  };
}

export default useOrderPopupEdit;

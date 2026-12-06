//useInventoryRow.js
//responsible for updating the product status.
//also handles stock conditions and popup messages.

import { useState } from "react";

const emptyPopup = {
  show: false,
  message: "",
  type: "",
};

//send the new product status to the BE
async function updateProductStatus(invData, isManager) {
  const url = isManager
    ? "/api/manager/changeProductStatus"
    : "/api/employee/changeProductStatus";

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(invData),
  });

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

//change the selected product status
async function changeProductStatus(inv, isManager, onRemove, setPopup) {
  const newStatus = inv.status === "Active" ? "Not Active" : "Active";
  const invData = { product_id: inv.product_id, status: newStatus };

  try {
    const data = await updateProductStatus(invData, isManager);

    if (!data?.success)
      throw new Error(data?.message || "Couldn't update product status");

    onRemove({ ...inv, status: newStatus });
  } catch (error) {
    console.error("Error updating product status:", error);
    setPopup({
      show: true,
      message: error.message || "Couldn't update product status",
      type: "error",
    });
  }
}

//check the product stock condition
function getStockCondition(inv) {
  if (inv.status === "Not Active") return "removed";

  if (Number(inv.restock_required) !== 1) return "";

  const quantity = Number(inv.quantity);

  if (quantity === 0) return "outOfStock";

  if (quantity > 0 && quantity <= Number(inv.min_stock)) return "lowStock";

  return "";
}

//manage the inventory row actions
function useInventoryRow(inv, isManager, onRemove) {
  const [displayMessagePopup, setDisplayMessagePopup] = useState(emptyPopup);

  function changeStatus() {
    return changeProductStatus(
      inv,
      isManager,
      onRemove,
      setDisplayMessagePopup,
    );
  }

  function closePopup() {
    setDisplayMessagePopup(emptyPopup);
  }

  return {
    displayMessagePopup,
    changeStatus,
    closePopup,
    stockCondition: getStockCondition(inv),
  };
}

export default useInventoryRow;

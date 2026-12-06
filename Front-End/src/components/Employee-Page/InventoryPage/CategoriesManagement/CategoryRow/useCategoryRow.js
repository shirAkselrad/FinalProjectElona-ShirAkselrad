//useCategoryRow.js
//responsible for managing the category row actions.
//handles status changes and adding category types.

import { useState } from "react";

//change the category status
async function changeCategoryStatus(category, onRefreshCategories) {
  const newStatus = category.status === "Active" ? "Not Active" : "Active";

  try {
    const response = await fetch("/api/manager/changeCategoryStatus", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category_id: category.category_id,
        status: newStatus,
      }),
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    onRefreshCategories?.();
  } catch (error) {
    console.error("Couldn't update category status", error);
  }
}

//manage the category types section
function useCategoryTypes(onRefreshCategories) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAddingType, setIsAddingType] = useState(false);

  function openAddType() {
    setIsOpen(true);
    setIsAddingType(true);
  }

  function handleSaved() {
    setIsAddingType(false);
    onRefreshCategories?.();
  }

  return {
    isOpen,
    isAddingType,
    openAddType,
    handleSaved,
    toggleOpen: () => setIsOpen((prev) => !prev),
    cancelAddType: () => setIsAddingType(false),
  };
}

//manage the category row
function useCategoryRow(category, onRefreshCategories) {
  const typesState = useCategoryTypes(onRefreshCategories);

  function handleStatusChange() {
    return changeCategoryStatus(category, onRefreshCategories);
  }

  return { ...typesState, handleStatusChange };
}

export default useCategoryRow;

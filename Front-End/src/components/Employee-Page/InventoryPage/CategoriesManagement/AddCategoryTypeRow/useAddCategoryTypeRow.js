//useAddCategoryTypeRow.js
//responsible for managing and saving a new category type.
//handles form validation and popup messages.

import { useState } from "react";
import { validationCategoryType } from "./categoryTypeValidation";

const emptyType = {
  name: "",
  min_sales: "",
  sales_check_days: "",
};

const emptyPopup = {
  show: false,
  message: "",
  type: "",
};

//prepare the category type details
function prepareCategoryType(categoryId, type) {
  return {
    category_id: categoryId,
    name: type.name.trim(),
    min_sales: Number(type.min_sales),
    sales_check_days: Number(type.sales_check_days),
  };
}

//send the new category type to the BE
async function addCategoryType(categoryId, type, showPopup) {
  try {
    const response = await fetch("/api/manager/addCategoryType", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prepareCategoryType(categoryId, type)),
    });

    const data = await response.json();

    if (!response.ok)
      return showPopup(data.message || "Couldn't add category type", "error");

    showPopup("Category type added successfully", "success");
  } catch (error) {
    showPopup("Couldn't add category type", "error");
  }
}

//manage the popup messages
function useCategoryTypePopup(onSaved) {
  const [popup, setPopup] = useState(emptyPopup);

  function showPopup(message, type) {
    setPopup({ show: true, message, type });
  }

  function handleClosePopup() {
    const success = popup.type === "success";
    setPopup(emptyPopup);

    if (success) onSaved();
  }

  return { popup, showPopup, handleClosePopup };
}

//manage the new category type form
function useAddCategoryTypeRow(categoryId, existingTypes, onSaved) {
  const [type, setType] = useState(emptyType);
  const popupState = useCategoryTypePopup(onSaved);
  const errors = validationCategoryType(type, existingTypes);
  const isFormValid =
    Object.keys(errors).length === 0 && existingTypes.length < 15;

  function handleInputChange(field, value) {
    setType((prev) => ({ ...prev, [field]: value }));
  }

  function handleSave() {
    if (!isFormValid) return;
    return addCategoryType(categoryId, type, popupState.showPopup);
  }

  return {
    ...popupState,
    type,
    errors,
    isFormValid,
    handleInputChange,
    handleSave,
  };
}

export default useAddCategoryTypeRow;

//useAddCategoryPopup.js
//responsible for managing the category form and saving a new category.
//also handles validation and popup messages.

import { useState } from "react";
import {
  checkCategoryValidation,
  checkDuplicateCategory,
} from "./categoryValidation";
import { onlyFirstLetterCapital } from "../../../../utils/inputValidation";

//check the category form validation
function getCategoryValidation(
  name,
  types,
  categories,
  nameError,
  nameTouched,
) {
  const categoryNames = categories.map((category) => category.name);
  const isDuplicateCategory = checkDuplicateCategory(name, categoryNames);

  const isFormValid =
    checkCategoryValidation(name, types) &&
    !isDuplicateCategory &&
    nameError === "";

  const categoryError =
    nameTouched && name.trim() === ""
      ? "Category name is required"
      : isDuplicateCategory
        ? "Category already exists"
        : nameError;

  return { isFormValid, categoryError };
}

//prepare the category data before saving
function prepareCategoryData(name, types) {
  return {
    name: onlyFirstLetterCapital(name.trim()),
    types: types.map((type) => ({
      name: onlyFirstLetterCapital(type.name.trim()),
      min_sales: Number(type.min_sales),
      sales_check_days: Number(type.sales_check_days),
    })),
  };
}

//handle the server response
function handleCategoryResponse(response, data, setNameError, setMessagePopup) {
  if (!response.ok) {
    setMessagePopup({
      show: true,
      message: data.message,
      type: "error",
    });
    return;
  }
  if (response.status === 409) {
    setNameError(data.message);
    return;
  }
  setMessagePopup({
    show: true,
    message: data.message || "Category added successfully",
    type: "success",
  });
}

//save the new category and its types
async function saveCategory(categoryData, setNameError, setMessagePopup) {
  try {
    const response = await fetch("/api/manager/addCategory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(categoryData),
    });
    const data = await response.json();
    handleCategoryResponse(response, data, setNameError, setMessagePopup);
  } catch (error) {
    console.error("Couldn't add category: ", error);
    setMessagePopup({
      show: true,
      message: "Couldn't add category",
      type: "error",
    });
  }
}

//manage the category form fields
function useCategoryFields(categories) {
  const [nameError, setNameError] = useState("");
  const [name, setName] = useState("");
  const [types, setTypes] = useState([
    { name: "", min_sales: "", sales_check_days: "" },
  ]);
  const [nameTouched, setNameTouched] = useState(false);
  const validation = getCategoryValidation(
    name,
    types,
    categories,
    nameError,
    nameTouched,
  );

  function handleNameChange(e) {
    setName(e.target.value);
    setNameError("");
  }
  return {
    name,
    types,
    setTypes,
    setNameError,
    ...validation,
    handleNameChange,
    handleNameBlur: () => setNameTouched(true),
  };
}

//manage the category message popup
function useCategoryMessage(onClose, onRefreshCategories) {
  const [messagePopup, setMessagePopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  function handleCloseMessage() {
    const isSuccess = messagePopup.type === "success";
    setMessagePopup((prev) => ({ ...prev, show: false }));

    if (isSuccess) {
      onRefreshCategories?.();
      onClose();
    }
  }

  return { messagePopup, setMessagePopup, handleCloseMessage };
}

//manage the category form and actions
function useAddCategoryPopup(categories, onClose, onRefreshCategories) {
  const fields = useCategoryFields(categories);
  const popup = useCategoryMessage(onClose, onRefreshCategories);

  async function handleSave() {
    if (!fields.isFormValid) return;

    const categoryData = prepareCategoryData(fields.name, fields.types);

    await saveCategory(
      categoryData,
      fields.setNameError,
      popup.setMessagePopup,
    );
  }

  return { ...fields, ...popup, handleSave };
}

export default useAddCategoryPopup;

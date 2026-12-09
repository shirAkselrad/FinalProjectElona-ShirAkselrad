//useAddCategoryPopup.js
//responsible for managing, validating and saving the category form.

import { useState } from "react";
import {
  checkCategoryValidation,
  checkDuplicateCategory,
} from "./categoryValidation";
import { onlyFirstLetterCapital } from "../../../../utils/inputValidation";

//check the category form validation
function getCategoryValidation(name, types, categories, nameTouched) {
  const categoryNames = categories.map((category) => category.name);
  const isDuplicate = checkDuplicateCategory(name, categoryNames);

  let categoryError = "";

  if (nameTouched && name.trim() === "")
    categoryError = "Category name is required";
  else if (isDuplicate) categoryError = "Category already exists";

  const isFormValid = checkCategoryValidation(name, types) && !isDuplicate;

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

//send the new category to the server
async function saveCategory(categoryData, setMessagePopup) {
  try {
    const response = await fetch("/api/manager/addCategory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(categoryData),
    });

    const data = await response.json();

    setMessagePopup({
      show: true,
      message: response.ok
        ? data.message || "Category added successfully"
        : data.message,
      type: response.ok ? "success" : "error",
    });
  } catch (error) {
    setMessagePopup({
      show: true,
      message: "Couldn't add category",
      type: "error",
    });
  }
}

//manage the category form fields
function useCategoryFields(categories) {
  const [name, setName] = useState("");
  const [types, setTypes] = useState([
    { name: "", min_sales: "", sales_check_days: "" },
  ]);
  const [nameTouched, setNameTouched] = useState(false);

  const validation = getCategoryValidation(
    name,
    types,
    categories,
    nameTouched,
  );

  return {
    name,
    types,
    setTypes,
    ...validation,
    handleNameChange: (e) => setName(e.target.value),
    handleNameBlur: () => setNameTouched(true),
  };
}

//manage the category form and actions
function useAddCategoryPopup(categories, onClose, onRefreshCategories) {
  const fields = useCategoryFields(categories);
  const [messagePopup, setMessagePopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  //save the category if the form is valid
  async function handleSave() {
    if (!fields.isFormValid) return;
    const categoryData = prepareCategoryData(fields.name, fields.types);
    await saveCategory(categoryData, setMessagePopup);
  }

  //close the message and refresh categories after success
  function handleCloseMessage() {
    setMessagePopup((prev) => ({ ...prev, show: false }));
    if (messagePopup.type === "success") {
      onRefreshCategories?.();
      onClose();
    }
  }
  return { ...fields, messagePopup, handleSave, handleCloseMessage };
}

export default useAddCategoryPopup;

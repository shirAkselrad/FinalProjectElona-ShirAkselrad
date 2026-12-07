//useCategoryTypesList.js
//responsible for managing category types and their validation.

import { useState } from "react";
import { checkDuplicateType } from "../AddCategoryPopup/categoryValidation";

//mark a field as touched
function markFieldTouched(setTouched, index, field) {
  setTouched((prev) => {
    const updated = [...prev];
    updated[index] = {
      ...updated[index],
      [field]: true,
    };
    return updated;
  });
}

//add an empty category type
function addType(types, maxTypes, onChange) {
  if (types.length >= maxTypes) return;

  onChange([
    ...types,
    {
      name: "",
      min_sales: "",
      sales_check_days: "",
    },
  ]);
}

//update a specific category type field
function updateType(types, onChange, index, field, value) {
  const updatedTypes = [...types];

  updatedTypes[index] = {
    ...updatedTypes[index],
    [field]: value,
  };

  onChange(updatedTypes);
}

//remove a category type
function removeType(types, onChange, setTouched, index) {
  if (types.length === 1) return;

  onChange(types.filter((_, i) => i !== index));
  setTouched((prev) => prev.filter((_, i) => i !== index));
}

//validate a numeric field
function getNumberError(types, touched, index, field) {
  if (!touched[index]?.[field]) return "";

  const value = types[index][field];

  if (String(value).trim() === "") return "This field is required";

  if (!Number.isInteger(Number(value)) || Number(value) <= 0)
    return "Enter a positive integer";

  return "";
}

//validate the category type name
function getNameError(types, touched, existingTypes, index) {
  const type = types[index];

  if (touched[index]?.name && type.name.trim() === "")
    return "Type name is required";

  if (checkDuplicateType(types, index, existingTypes))
    return "Type already exists in this category";

  return "";
}

//manage category type actions
function getTypeActions(types, onChange, maxTypes, setTouched) {
  return {
    handleBlur: (index, field) => markFieldTouched(setTouched, index, field),

    handleAdd: () => addType(types, maxTypes, onChange),

    handleChange: (index, field, value) =>
      updateType(types, onChange, index, field, value),

    handleRemove: (index) => removeType(types, onChange, setTouched, index),
  };
}

//manage category types and validation
function useCategoryTypesList(types, onChange, maxTypes, existingTypes) {
  const [touched, setTouched] = useState([]);

  const actions = getTypeActions(types, onChange, maxTypes, setTouched);

  return {
    ...actions,

    getNumberError: (index, field) =>
      getNumberError(types, touched, index, field),

    getNameError: (index) => getNameError(types, touched, existingTypes, index),
  };
}

export default useCategoryTypesList;

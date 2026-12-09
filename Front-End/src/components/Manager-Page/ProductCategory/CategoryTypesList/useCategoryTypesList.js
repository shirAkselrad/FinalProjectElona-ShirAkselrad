//useCategoryTypesList.js
//responsible for managing category types and their validation.

import { useState } from "react";
import { checkDuplicateType } from "../AddCategoryPopup/categoryValidation";

function useCategoryTypesList(types, onChange, maxTypes, existingTypes) {
  const [touched, setTouched] = useState([]);

  //mark a field as touched
  function handleBlur(index, field) {
    const updated = [...touched];
    updated[index] = { ...updated[index], [field]: true };
    setTouched(updated);
  }

  //add a new type
  function handleAdd() {
    if (types.length >= maxTypes) return;

    onChange([...types, { name: "", min_sales: "", sales_check_days: "" }]);
  }

  //update a type field
  function handleChange(index, field, value) {
    const updated = [...types];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  }

  //remove a type
  function handleRemove(index) {
    if (types.length === 1) return;

    onChange(types.filter((_, i) => i !== index));
    setTouched(touched.filter((_, i) => i !== index));
  }

  //validate a numeric field
  function getNumberError(index, field) {
    if (!touched[index]?.[field]) return "";

    const value = types[index][field];

    if (String(value).trim() === "") return "This field is required";

    if (!Number.isInteger(Number(value)) || Number(value) <= 0)
      return "Enter a positive integer";

    return "";
  }

  //validate the type name
  function getNameError(index) {
    if (touched[index]?.name && types[index].name.trim() === "")
      return "Type name is required";

    if (checkDuplicateType(types, index, existingTypes))
      return "Type already exists in this category";

    return "";
  }

  return {
    handleBlur,
    handleAdd,
    handleChange,
    handleRemove,
    getNumberError,
    getNameError,
  };
}

export default useCategoryTypesList;

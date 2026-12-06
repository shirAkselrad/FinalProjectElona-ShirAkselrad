//categoryTypeValidation.js
//responsible for validating the category type details.

//check if the category type already exists
function checkExistingType(name, existingTypes) {
  return existingTypes.some(
    (type) => type.name.trim().toLowerCase() === name.trim().toLowerCase(),
  );
}

//validate the category type name
function validateTypeName(name, existingTypes) {
  if (!name.trim()) return "Type name is required";

  if (name.trim().length > 50) return "Type name cannot exceed 50 characters";

  if (checkExistingType(name, existingTypes))
    return "Type already exists in this category";

  return "";
}

//validate positive whole numbers
function validatePositiveNumber(value, requiredMessage) {
  if (value === "") return requiredMessage;

  if (!Number.isInteger(Number(value)) || Number(value) <= 0)
    return "Enter a positive whole number";

  return "";
}

//validate all category type fields
export const validationCategoryType = (type, existingTypes = []) => {
  const errors = {
    name: validateTypeName(type.name, existingTypes),
    min_sales: validatePositiveNumber(
      type.min_sales,
      "Minimum sales is required",
    ),
    sales_check_days: validatePositiveNumber(
      type.sales_check_days,
      "Sales check days is required",
    ),
  };

  return Object.fromEntries(
    Object.entries(errors).filter(([, error]) => error !== ""),
  );
};

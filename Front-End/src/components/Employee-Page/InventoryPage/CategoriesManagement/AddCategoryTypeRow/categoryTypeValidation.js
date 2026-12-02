//checking if all form inputs are valid
export const validationCategoryType = (type, exitingTypes = []) => {
  const errors = {};
  //checking type name validation
  if (!type.name.trim()) errors.name = "Type name is required";
  else if (type.name.trim().length > 50)
    errors.name = "Type name cannot exceed 50 characters";
  else if (
    exitingTypes.some(
      (exitingType) =>
        exitingType.name.trim().toLowerCase() ===
        type.name.trim().toLowerCase(),
    )
  )
    errors.name = "Type already exists in this category";

  //checking min sales validation
  if (type.min_sales === "") errors.min_sales = "Minimum sales is required";
  else if (
    !Number.isInteger(Number(type.min_sales)) ||
    Number(type.min_sales) <= 0
  )
    errors.min_sales = "Enter a positive whole number";

  //checking slaes check days validation
  if (type.sales_check_days === "")
    errors.sales_check_days = "Sales check days is required";
  else if (
    !Number.isInteger(Number(type.sales_check_days)) ||
    Number(type.sales_check_days) <= 0
  )
    errors.sales_check_days = "Enter a positive whole number";
  return errors;
};

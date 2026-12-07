//categoryValidation.js
//responsible for validating categories and category types.

//check duplicate category types
export function checkDuplicateType(types, index, existingTypes = []) {
  const name = types[index].name.trim().toLowerCase();
  if (name == "") return false;

  //check duplicates in the current form
  const duplicateInForm = types.some(
    (type, i) => i !== index && type.name.trim().toLowerCase() === name,
  );

  //check duplicates in existing category types
  const duplicateInExisting = existingTypes.some(
    (type) => type.name.trim().toLowerCase() === name,
  );

  return duplicateInForm || duplicateInExisting;
}

//check duplicate category names
export function checkDuplicateCategory(name, categoryNames) {
  return categoryNames.some(
    (categoryName) =>
      categoryName.trim().toLowerCase() === name.trim().toLowerCase(),
  );
}

//validate a category type
function isValidCategoryType(type) {
  return (
    type.name.trim() !== "" &&
    type.min_sales !== "" &&
    Number.isInteger(Number(type.min_sales)) &&
    Number(type.min_sales) > 0 &&
    type.sales_check_days !== "" &&
    Number.isInteger(Number(type.sales_check_days)) &&
    Number(type.sales_check_days) > 0
  );
}

//validate the category form
export function checkCategoryValidation(name, types) {
  const validName = name.trim() != "";

  const validTypes = types.length > 0 && types.every(isValidCategoryType);

  return validName && validTypes;
}

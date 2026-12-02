export function checkDuplicateType(types, index, existingTypes=[]) {
  const name = types[index].name.trim().toLowerCase();
  if (name == "") return false;
  //checking duplicates in the current form 
  const duplicateInForm=types.some((type,i)=> i!==index&& type.name.trim().toLowerCase()===name); 
  //check duplicates in existing category types
  const duplicateInExisting=existingTypes.some((type)=>type.name.trim().toLowerCase()===name)
  return duplicateInForm||duplicateInExisting; 
}

export function checkDuplicateCategory(name, categoryNames) {
  return categoryNames.some(
    (categoryName) =>
      categoryName.trim().toLowerCase() === name.trim().toLowerCase(),
  );
}
export function checkCategoryValidation(name, types) {
  //checking the the category name is not empty
  const validName = name.trim() != "";

  //checking types which are not empty
  const validTypes =
    types.length > 0 &&
    types.every(
      (type) =>
        type.name.trim() !== "" &&
        type.min_sales !== "" &&
        Number.isInteger(Number(type.min_sales)) &&
        Number(type.min_sales) > 0 &&
        type.sales_check_days !== "" &&
        Number.isInteger(Number(type.sales_check_days)) &&
        Number(type.sales_check_days) > 0,
    );
  return validName && validTypes;
}

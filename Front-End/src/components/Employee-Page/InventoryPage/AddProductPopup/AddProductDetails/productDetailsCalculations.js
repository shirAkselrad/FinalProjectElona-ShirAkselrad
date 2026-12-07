//productDetailsCalculations.js
//responsible for calculating product prices and sales targets.

//calculate the product price before VAT
function calculatePriceBeforeVat(price, vatPercentage) {
  if (
    price === "" ||
    price == null ||
    !Number.isFinite(Number(price)) ||
    vatPercentage === null ||
    !Number.isFinite(vatPercentage)
  )
    return "";

  return (Number(price) / (1 + vatPercentage / 100)).toFixed(2);
}

//check if the sales settings need to be updated
function checkSalesSettingsChanged(details, originalProduct, isEdit) {
  return (
    isEdit &&
    (details.category !== originalProduct.category ||
      details.type !== originalProduct.type ||
      Number(details.quantity) !== Number(originalProduct.quantity))
  );
}

//calculate the minimum sales according to the product type
function calculateMinSales(selectedType, quantity) {
  if (!selectedType) return "";

  return quantity === ""
    ? selectedType.min_sales
    : Math.min(selectedType.min_sales, Number(quantity));
}

//calculate the sales check date
function calculateSalesCheckDate(selectedType) {
  if (!selectedType) return "";

  const date = new Date();
  date.setDate(date.getDate() + Number(selectedType.sales_check_days));

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${day}-${month}-${year}`;
}

//convert the date to the DB format
function formatDateForDB(date) {
  if (!date) return null;

  const [day, month, year] = date.split("-");
  return `${year}-${month}-${day}`;
}

//get the product sales settings
function getSalesSettings(details, selectedType, originalProduct, isEdit) {
  const changed = checkSalesSettingsChanged(details, originalProduct, isEdit);

  if (isEdit && !changed) {
    return {
      minSales: Number(originalProduct.min_sales),
      salesCheckDate: originalProduct.sales_check_date,
      salesCheckDateForDB: originalProduct.sales_check_date,
    };
  }

  const salesCheckDate = calculateSalesCheckDate(selectedType);
  return {
    minSales: calculateMinSales(selectedType, details.quantity),
    salesCheckDate,
    salesCheckDateForDB: formatDateForDB(salesCheckDate),
  };
}

export { calculatePriceBeforeVat, getSalesSettings };

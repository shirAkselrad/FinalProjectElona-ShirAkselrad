//useAddProductDetails.js
//responsible for loading product settings and preparing product details.

import { useEffect, useState } from "react";
import useProductDetails from "./useProductDetails.js";
import {
  calculatePriceBeforeVat,
  getSalesSettings,
} from "./productDetailsCalculations.js";

//get the VAT percentage from the BE
async function getVatPercentage(setVatPercentage) {
  try {
    const response = await fetch("/api/shop/vatSettings");

    if (!response.ok) throw new Error("Couldn't get VAT settings");

    const data = await response.json();

    if (data.success) {
      const percentage = Number(data.vat_percentage);
      if (Number.isFinite(percentage) && percentage >= 0)
        setVatPercentage(percentage);
    }
  } catch (error) {
    console.error("Couldn't get VAT settings:", error);
  }
}

//get all categories and their types
async function getCategories(isManager, setCategories) {
  try {
    const url = isManager
      ? "/api/manager/categories"
      : "/api/employee/categories";

    const response = await fetch(url);

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    setCategories(data.categories);
  } catch (error) {
    console.error("Couldn't get categories:", error);
  }
}

//load the product settings
function useProductSettings(isManager) {
  const [categories, setCategories] = useState([]);
  const [vatPercentage, setVatPercentage] = useState(null);

  useEffect(() => {
    getVatPercentage(setVatPercentage);
  }, []);

  useEffect(() => {
    getCategories(isManager, setCategories);
  }, [isManager]);

  return { categories, vatPercentage };
}

//get the selected category and type
function getSelectedCategory(categories, details) {
  const selectedCategory = categories.find(
    (category) => category.name === details.category,
  );
  const selectedType = selectedCategory?.types?.find(
    (type) => type.name === details.type,
  );

  return { selectedCategory, selectedType };
}

//prepare the product details for the next step
function prepareProductDetails(details, salesSettings) {
  return {
    ...details,
    min_sales: salesSettings.minSales,
    sales_check_date: salesSettings.salesCheckDateForDB,
  };
}

//manage the add and edit product details
function useAddProductDetails(props) {
  const { savedDetails, isManager, isEdit, originalProduct, onNext } = props;
  const form = useProductDetails(savedDetails, isEdit);
  const { categories, vatPercentage } = useProductSettings(isManager);
  const { selectedCategory, selectedType } = getSelectedCategory(
    categories,
    form.details,
  );
  const salesSettings = getSalesSettings(
    form.details,
    selectedType,
    originalProduct,
    isEdit,
  );
  const priceBeforeVat = calculatePriceBeforeVat(
    form.details.price,
    vatPercentage,
  );

  const handleNext = () =>
    onNext(prepareProductDetails(form.details, salesSettings));
  return {
    form,
    categories,
    selectedCategory,
    priceBeforeVat,
    salesSettings,
    handleNext,
  };
}

export default useAddProductDetails;

//useEditInventoryPopup.js
//responsible for managing the product editing process.
//loads existing images and saves the updated product.

import { useEffect } from "react";
import useAddProduct from "../AddProductPopup/AddProduct/useAddProduct.js";
import { getProductImgs, updateProduct } from "./editInventoryReqs.js";

//prepare the existing product details
function getInitialProduct(product) {
  return {
    ...product,
    colors: Array.isArray(product.colors)
      ? product.colors
      : product.colors.split(",").map((color) => color.trim()),
  };
}

//update the product details in the inventory table
async function updateInventoryDetails(productToSave, onSave) {
  const { images, ...productData } = productToSave;

  await onSave({
    ...productData,
    colors: productData.colors.join(","),
  });
}

//save the edited product
async function saveEditedProduct(productToSave, props) {
  const { product, isManager, onSave, onClose } = props;

  try {
    const data = await updateProduct(
      productToSave,
      product.product_id,
      isManager,
    );

    if (data.success) {
      await updateInventoryDetails(productToSave, onSave);
      onClose();
    } else console.error(data.message);

    return data;
  } catch (error) {
    console.error("Couldn't update product:", error);
    return { success: false, message: "Couldn't update product" };
  }
}

//manage the edit product popup
function useEditInventoryPopup(props) {
  const { product, isManager } = props;
  const form = useAddProduct(getInitialProduct(product));
  const { setProductImgs } = form;

  useEffect(() => {
    getProductImgs(product.product_id, isManager, setProductImgs);
  }, [product.product_id, isManager, setProductImgs]);

  function savedEditedProduct(productToSave) {
    return saveEditedProduct(productToSave, props);
  }

  return { ...form, savedEditedProduct };
}

export default useEditInventoryPopup;

//useProductPreview.js
//responsible for getting product images and preparing the product preview.

import { useState, useEffect } from "react";

//get the product images from the BE
async function getProductImages(productId, isManager, setImages) {
  try {
    const url = isManager
      ? `/api/manager/getProductImages/${productId}`
      : `/api/employee/getProductImages/${productId}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data?.success) setImages(data.files);
  } catch (error) {
    console.error("Error getting product images:", error);
  }
}

//get the front image of the product
function getFrontImage(images) {
  return images.find((img) => Number(img.file_number) === 1) ?? images[0];
}

//prepare the product colors
function prepareColors(colors) {
  return typeof colors === "string"
    ? colors.split(",").map((color) => color.trim())
    : (colors ?? []);
}

//prepare the product details for the preview
function preparePreviewProduct(product) {
  return {
    ...product,
    colors: prepareColors(product.colors),
  };
}

//manage the product preview data
function useProductPreview(product, isManager) {
  const [images, setImages] = useState([]);

  useEffect(() => {
    getProductImages(product.product_id, isManager, setImages);
  }, [product.product_id, isManager]);

  return {
    images,
    frontImg: getFrontImage(images),
    previewProduct: preparePreviewProduct(product),
  };
}

export default useProductPreview;

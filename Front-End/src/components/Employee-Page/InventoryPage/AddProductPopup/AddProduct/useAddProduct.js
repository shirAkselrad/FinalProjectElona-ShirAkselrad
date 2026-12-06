//useAddProduct.js
//responsible for managing the add and edit product process.
//handles the product details, steps and images.

import { useState } from "react";

//change the order of the additional product images
function reorderImages(images, fromIndex, toIndex) {
  const frontImg = images.find((image) => Number(image.file_number) === 1);
  const otherImgs = images.filter((image) => Number(image.file_number) !== 1);

  if (!frontImg || fromIndex < 0 || fromIndex >= otherImgs.length)
    return images;

  if (toIndex < 0 || toIndex >= otherImgs.length) return images;

  const [draggedImg] = otherImgs.splice(fromIndex, 1);
  otherImgs.splice(toIndex, 0, draggedImg);

  return [frontImg, ...otherImgs];
}

//manage the product steps
function useAddProduct(initialProduct = null) {
  const [step, setStep] = useState(1);
  const [productDetails, setProductDetails] = useState(initialProduct);
  const [productImgs, setProductImgs] = useState([]);

  function handleDetailsNext(details) {
    setProductDetails(details);
    setStep(2);
  }

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);
  const handleImagesReorder = (fromIndex, toIndex) =>
    setProductImgs((prev) => reorderImages(prev, fromIndex, toIndex));

  return {
    step,
    productDetails,
    productImgs,
    setProductImgs,
    handleDetailsNext,
    handleNext,
    handleBack,
    handleImagesReorder,
  };
}

export default useAddProduct;

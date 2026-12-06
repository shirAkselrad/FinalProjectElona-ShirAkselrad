//useAddProductFrontImg.js
//responsible for choosing and updating the product front image.
//also checks for duplicate images.

import { useRef, useState } from "react";
import { getUniqueFiles } from "../imageValidation";

//check if the image is the front image
function isFrontImage(image) {
  return Number(image.file_number) === 1;
}

//update the product front image
function updateFrontImage(file, setProductImgs) {
  const newFrontImg = {
    file_name: file.name,
    file: file,
    file_number: 1,
  };

  setProductImgs((prev) => [
    newFrontImg,
    ...prev.filter((image) => !isFrontImage(image)),
  ]);
}

//check if the selected image already exists
async function checkFrontImage(file, images, setProductImgs, setPopup) {
  try {
    const otherImgs = images.filter((image) => !isFrontImage(image));
    const uniqueFiles = await getUniqueFiles([file], otherImgs);

    if (uniqueFiles.length === 0)
      return setPopup({ message: "Image already exists", type: "info" });

    updateFrontImage(file, setProductImgs);
  } catch (error) {
    setPopup({ message: "Couldn't check image", type: "error" });
  }
}

//manage the file input
function useFrontImageInput(checkingImages, onFileSelected) {
  const fileInputRef = useRef(null);

  function handleImageClick() {
    if (!checkingImages) fileInputRef.current?.click();
  }

  function handleFrontImageChange(e) {
    const file = e.target.files[0];
    e.target.value = "";

    if (!file || checkingImages) return;
    return onFileSelected(file);
  }

  return { fileInputRef, handleImageClick, handleFrontImageChange };
}

//manage the front image selection
function useAddProductFrontImg(productImgs, setProductImgs) {
  const [popup, setPopup] = useState(null);
  const [checkingImages, setCheckingImages] = useState(false);
  const frontImg = productImgs.find(isFrontImage);

  async function onFileSelected(file) {
    setCheckingImages(true);
    try {
      await checkFrontImage(file, productImgs, setProductImgs, setPopup);
    } finally {
      setCheckingImages(false);
    }
  }

  const fileInput = useFrontImageInput(checkingImages, onFileSelected);

  return { ...fileInput, frontImg, popup, setPopup, checkingImages };
}

export default useAddProductFrontImg;

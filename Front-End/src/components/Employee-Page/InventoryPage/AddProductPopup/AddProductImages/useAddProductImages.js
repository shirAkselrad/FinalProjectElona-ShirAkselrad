//useAddProductImages.js
//responsible for managing the product images and saving the product.
//handles duplicate images, image removal and messages.

import { useState } from "react";
import { getUniqueFiles } from "../imageValidation";
import { createProduct } from "./productImagesReq";
const emptyPopup = {
  show: false,
  message: "",
  type: "",
};

//check if the image is the front image
function isFrontImage(image) {
  return Number(image.file_number) === 1;
}

//update the numbering of the product images
function numberImages(images) {
  return images.map((image, index) => ({
    ...image,
    file_number: index + 1,
  }));
}

//prepare the product with its updated images
function prepareProduct(product, productImgs) {
  return {
    ...product,
    images: numberImages(productImgs),
  };
}

//manage the message popup
function useImagePopup(onClose) {
  const [popup, setPopup] = useState(emptyPopup);

  function showImagePopup(message, type) {
    setPopup({
      show: true,
      message,
      type,
    });
  }

  function handleClosePopup() {
    setPopup(emptyPopup);
    if (popup.type === "success") onClose();
  }

  return { popup, showImagePopup, handleClosePopup };
}

//add the new images to the product images array
function addNewImages(files, setProductImgs) {
  const newImages = files.map((file) => ({
    file_name: file.name,
    file: file,
  }));

  setProductImgs((prev) => [...prev, ...newImages]);
}

//check and add images without duplicates
async function checkNewImages(files, productImgs, setProductImgs, showPopup) {
  try {
    const uniqueFiles = await getUniqueFiles(files, productImgs);

    if (uniqueFiles.length < files.length)
      showPopup("Some images were already added and were skipped", "info");

    addNewImages(uniqueFiles, setProductImgs);
  } catch (error) {
    showPopup("Couldn't check images", "error");
  }
}

//manage the selected image files
function useImageSelection(props, showPopup) {
  const { productImgs, setProductImgs } = props;
  const [checkingImages, setCheckingImages] = useState(false);

  async function handleImagesChange(e) {
    const files = Array.from(e.target.files);
    e.target.value = "";
    if (!files.length || checkingImages) return;
    setCheckingImages(true);

    try {
      await checkNewImages(files, productImgs, setProductImgs, showPopup);
    } finally {
      setCheckingImages(false);
    }
  }

  return { checkingImages, handleImagesChange };
}

//remove the selected product image
function removeImage(images, indexToRemove) {
  const frontImg = images.find(isFrontImage);
  const otherImgs = images.filter((image) => !isFrontImage(image));

  if (!frontImg) return images;

  const updatedImgs = otherImgs.filter((_, index) => index !== indexToRemove);

  return [frontImg, ...updatedImgs];
}

//manage the product images
function useProductImages(props, showPopup) {
  const { productImgs, setProductImgs } = props;
  const selection = useImageSelection(props, showPopup);
  const frontImg = productImgs.find(isFrontImage);
  const otherImgs = productImgs.filter((image) => !isFrontImage(image));

  function handleRemoveImage(indexToRemove) {
    setProductImgs((prev) => removeImage(prev, indexToRemove));
  }

  return {
    ...selection,
    frontImg,
    otherImgs,
    handleRemoveImage,
  };
}

//save the new product
async function saveNewProduct(props, showPopup) {
  const { product, productImgs, isManager, onProductAdded } = props;
  const productToSave = prepareProduct(product, productImgs);
  const result = await createProduct(productToSave, isManager);

  if (result?.success) {
    await onProductAdded();
    showPopup(result.message, "success");
  } else {
    showPopup(result?.message || "Couldn't add product", "error");
  }
}

//prepare the add and edit product save actions
function getSaveActions(props, checkingImages, showPopup) {
  const { product, productImgs, onSaveEdited } = props;

  function handleSave() {
    if (checkingImages) return;
    return saveNewProduct(props, showPopup);
  }

  function handleSaveEdited() {
    if (checkingImages) return;
    onSaveEdited(prepareProduct(product, productImgs));
  }

  return { handleSave, handleSaveEdited };
}

//manage the add and edit product images step
function useAddProductImages(props) {
  const popupState = useImagePopup(props.onClose);
  const imageState = useProductImages(props, popupState.showImagePopup);

  const saveActions = getSaveActions(
    props,
    imageState.checkingImages,
    popupState.showImagePopup,
  );

  return {
    ...popupState,
    ...imageState,
    ...saveActions,
  };
}

export default useAddProductImages;

import { useState } from "react";

export function checkFormValidation(errors, editedProduct, productImgs) {
  const noErrors = Object.values(errors).every((error) => error == "");
  const noEmptyInputs =
    editedProduct.name !== "" &&
    editedProduct.category !== "None" &&
    editedProduct.country_origin !== "None" &&
    editedProduct.colors.length > 0 &&
    editedProduct.price !== "" &&
    editedProduct.cost_price !== "" &&
    editedProduct.quantity !== "" &&
    editedProduct.min_stock !== "" &&
    editedProduct.discount !== "" &&
    editedProduct.min_sales !== "" &&
    editedProduct.sales_check_date !== "" &&
    editedProduct.description !== "";
  const hasImages = productImgs.length > 0;
  return noErrors && noEmptyInputs && hasImages;
}


function useEditProductImgs(setProductImgs, frontImg, setFrontImg) {
  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  //filtering files according to the allowed extensions
  const filterAllowedFiles = (files) => {
    const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];

    return Array.from(files).filter((file) =>
      allowedExtensions.some((ext) => file.name.toLowerCase().endsWith(ext)),
    );
  };

  //calculating the hash value of the file
  async function calculateFileHash(file) {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);

    return Array.from(new Uint8Array(hashBuffer))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  //calculating hash values for all the uploaded files
  async function calculateFilesHashes(files) {
    const filesWithHash = [];

    for (const file of files) {
      const fileHash = await calculateFileHash(file);
      filesWithHash.push({
        file: file,
        file_hash: fileHash,
      });
    }

    return filesWithHash;
  }

  //filtering duplicate images according to their hash values
  const filterDuplicateImages = (existingImages, newImages) => {
    const existingHashes = existingImages.map((img) => img.file_hash);

    return newImages.filter((img) => {
      if (existingHashes.includes(img.file_hash)) {
        return false;
      }

      existingHashes.push(img.file_hash);
      return true;
    });
  };

  //creating the structure for the new images
  const createImagesWithId = (images) => {
    return images.map((image) => ({
      id: crypto.randomUUID(),
      file: image.file,
      file_hash: image.file_hash,
      frontImg: 0,
    }));
  };


  function updateImagesSettings(prev, newImages, duplicateFlag) {
    if (duplicateFlag) {
      setPopup({
        show: true,
        message: "Some images were already added and were skipped",
        type: "info",
      });
    }
    if (prev.length === 0 && newImages.length > 0) {
      newImages[0].frontImg = 1;
      setFrontImg(newImages[0].id);
      setPopup({
        show: true,
        message: `${newImages[0].file.name} will be the front image of the product by default`,
        type: "info",
      });
    }
  }

  async function handleAddFiles(files) {
    const allowedFiles = filterAllowedFiles(files);
    const filesWithHash = await calculateFilesHashes(allowedFiles);

    setProductImgs((prev) => {
      const newFiles = filterDuplicateImages(prev, filesWithHash);
      const newFilesWithId = createImagesWithId(newFiles);
      const duplicateFlag = newFiles.length < filesWithHash.length;

      updateImagesSettings(prev, newFilesWithId, duplicateFlag);

      return [...prev, ...newFilesWithId];
    });
  }


  //This function update the selected frontImg by the user in the productsImgs array. also, keeps the id of the frontImg in a state variable
  function handleFrontImgChange(selectedId) {
    setFrontImg(selectedId);
    setProductImgs((prev) =>
      prev.map((img) => ({
        ...img,
        frontImg: img.id === selectedId ? 1 : 0,
      })),
    );
  }

  //this function resposible of removing the chosen images by the user (in case the chosen img is a frontImg takes care of the frontImg state variable )
  function handleRemoveFile(indexToRemove) {
    setProductImgs((prev) => {
      const imgToRemove = prev[indexToRemove];
      if (imgToRemove.id === frontImg) {
        setFrontImg("");
      }
      return prev.filter((img, index) => index !== indexToRemove);
    });
  }

  return {
    handleAddFiles,
    handleFrontImgChange,
    handleRemoveFile,
    popup,
    setPopup,
  };
}

export default useEditProductImgs;

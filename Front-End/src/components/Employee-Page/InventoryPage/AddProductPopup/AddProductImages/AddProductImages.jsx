//AddProductImages.jsx
//responsible for adding, removing and reordering product images.
//checks duplicate images and saves the product.

import styles from "./addProductImages.module.css";
import GeneralBtn from "../../../../General/GeneralBtn/GeneralBtn.jsx";
import ProductImagesGallery from "../../../../General/ProductImagesGallery/ProductImagesGallery.jsx";
import ProductDetails from "../../../../Shop-Page/ProductInfoPopup/ProductDetails/ProductDetails.jsx";
import MessagePopup from "../../../../General/MessagePopup/MessagePopup.jsx";
import { useState } from "react";
import { getUniqueFiles } from "../imageValidation";

//prepare the product and its images for the BE
function createProductFormData(productToSave) {
  const formData = new FormData();
  const { images, ...productData } = productToSave;

  formData.append("product", JSON.stringify(productData));

  const imagesData = images.map((image) => ({
    file_name: image.file_name,
    file_number: image.file_number,
  }));

  formData.append("images", JSON.stringify(imagesData));

  images.forEach((image) => {
    formData.append("uploading-files", image.file);
  });
  return formData;
}

//update the numbering of the product images
function numberImages(images) {
  return images.map((image, index) => ({
    ...image,
    file_number: index + 1,
  }));
}

//create the product in the DB
async function createProduct(productToSave, isManager) {
  try {
    const formData = createProductFormData(productToSave);
    const url = isManager
      ? "/api/manager/createProduct"
      : "/api/employee/createProduct";
    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });
    return await response.json();
  } catch (error) {
    console.error("Error at creating a new product: ", error);
    return {
      success: false,
      message: "Couldn't add product",
    };
  }
}

function AddProductImages({
  product,
  productImgs,
  setProductImgs,
  onReorder,
  onBack,
  onClose,
  onProductAdded,
  isManager = false,
  isEdit = false,
  onSaveEdited,
}) {
  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  //while checking the selected images
  const [checkingImages, setCheckingImages] = useState(false);

  const frontImg = productImgs.find((image) => Number(image.file_number) === 1);

  const otherImgs = productImgs.filter(
    (image) => Number(image.file_number) !== 1,
  );

  //display a message to the user
  function showImagePopup(message, type) {
    setPopup({
      show: true,
      message: message,
      type: type,
    });
  }

  //close the message popup
  function handleClosePopup() {
    setPopup({
      show: false,
      message: "",
      type: "",
    });

    if (popup.type === "success") {
      onClose();
    }
  }

  //add the new images to the product images array
  function addNewImages(files) {
    const newImages = files.map((file) => ({
      file_name: file.name,
      file: file,
    }));

    setProductImgs((prev) => [...prev, ...newImages]);
  }

  //check and add images without duplicates
  async function handleImagesChange(e) {
    const files = Array.from(e.target.files);
    e.target.value = "";
    if (!files.length || checkingImages) return;
    setCheckingImages(true);

    try {
      const uniqueFiles = await getUniqueFiles(files, productImgs);

      if (uniqueFiles.length < files.length)
        showImagePopup(
          "Some images were already added and were skipped",
          "info",
        );

      addNewImages(uniqueFiles);
    } catch (error) {
      showImagePopup("Couldn't check images", "error");
    } finally {
      setCheckingImages(false);
    }
  }

  //remove the selected product image
  function handleRemoveImage(indexToRemove) {
    setProductImgs((prev) => {
      const frontImg = prev.find((image) => Number(image.file_number) === 1);
      const otherImgs = prev.filter((image) => Number(image.file_number) !== 1);

      const updatedImgs = otherImgs.filter(
        (_, index) => index !== indexToRemove,
      );

      return [frontImg, ...updatedImgs];
    });
  }

  //save the new product
  async function handleSave() {
    if (checkingImages) return;

    const productToSave = {
      ...product,
      images: numberImages(productImgs),
    };

    const result = await createProduct(productToSave, isManager);

    if (result?.success) {
      await onProductAdded();
      showImagePopup(result.message, "success");
    } else {
      showImagePopup(result.message, "error");
    }
  }

  //save the edited product
  function handleSaveEdited() {
    if (checkingImages) return;

    onSaveEdited({
      ...product,
      images: numberImages(productImgs),
    });
  }

  return (
    <div className={styles.container}>
      {popup.show && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          onClose={handleClosePopup}
        />
      )}

      <div className={styles.heading}>
        <h2>{isEdit ? "Edit Product Images" : "Add Product Images"}</h2>
        <p>Preview how the product will appear to customers</p>
      </div>

      <div className={styles.productPreview}>
        <div className={styles.imagesSection}>
          <ProductImagesGallery
            frontImg={frontImg}
            otherImgs={otherImgs}
            onRemove={handleRemoveImage}
            onReorder={onReorder}
            onImagesChange={handleImagesChange}
            editable={true}
          />
        </div>

        <div className={styles.detailsSection}>
          <ProductDetails product={product} />
        </div>
      </div>

      <div className={styles.buttons}>
        <div className={styles.button}>
          <GeneralBtn text="BACK" onClick={onBack} disabled={checkingImages} />
        </div>

        <div className={styles.button}>
          <GeneralBtn
            text={isEdit ? "SAVE CHANGES" : "SAVE PRODUCT"}
            onClick={isEdit ? handleSaveEdited : handleSave}
            disabled={checkingImages}
          />
        </div>
      </div>
    </div>
  );
}

export default AddProductImages;

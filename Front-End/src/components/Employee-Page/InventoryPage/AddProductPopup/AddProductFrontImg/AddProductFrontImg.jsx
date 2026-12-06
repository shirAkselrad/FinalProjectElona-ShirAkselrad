//AddProductFrontImg.jsx
//responsible for choosing the front image of a product.

import styles from "./addProductFrontImg.module.css";
import ProductCard from "../../../../Shop-Page/ProductCard/ProductCard";
import GeneralBtn from "../../../../General/GeneralBtn/GeneralBtn";
import MessagePopup from "../../../../General/MessagePopup/MessagePopup.jsx";
import { useRef, useState } from "react";
import { getUniqueFiles } from "../imageValidation";

function AddProductFrontImg({
  product,
  productImgs,
  setProductImgs,
  onNext,
  onBack,
}) {
  const fileInputRef = useRef(null);
  const [popup, setPopup] = useState(null);
  const [checkingImages, setCheckingImages] = useState(false);

  //find the front image
  const frontImg = productImgs.find((image) => image.file_number === 1);

  //open the file input
  function handleImageClick() {
    if (!checkingImages) fileInputRef.current.click();
  }

  //update the front image
  function updateFrontImage(file) {
    const newFrontImg = {
      file_name: file.name,
      file: file,
      file_number: 1,
    };

    setProductImgs((prev) => [
      newFrontImg,
      ...prev.filter((image) => image.file_number !== 1),
    ]);
  }

  //check and add the selected front image
  async function handleFrontImageChange(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file || checkingImages) return;
    setCheckingImages(true);

    try {
      const otherImgs = productImgs.filter((image) => image.file_number !== 1);
      const uniqueFiles = await getUniqueFiles([file], otherImgs);
      if (uniqueFiles.length === 0)
        return setPopup({ message: "Image already exists", type: "info" });

      updateFrontImage(file);
    } catch (error) {
      setPopup({ message: "Couldn't check image", type: "error" });
    } finally {
      setCheckingImages(false);
    }
  }

  return (
    <div className={styles.container}>
      {popup && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          onClose={() => setPopup(null)}
        />
      )}

      <h2 className={styles.title}>Choose Front Image</h2>

      <div className={styles.productPreview}>
        <ProductCard
          product={product}
          image={frontImg}
          editable={true}
          onImageClick={handleImageClick}
        />
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        hidden
        disabled={checkingImages}
        onChange={handleFrontImageChange}
      />

      <div className={styles.buttons}>
        <GeneralBtn text="BACK" onClick={onBack} disabled={checkingImages} />

        <GeneralBtn
          text="NEXT"
          onClick={onNext}
          disabled={!frontImg || checkingImages}
        />
      </div>
    </div>
  );
}

export default AddProductFrontImg;

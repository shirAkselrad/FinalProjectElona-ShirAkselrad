//AddProductFrontImg.jsx
//responsible for displaying the front image selection step.

import styles from "./addProductFrontImg.module.css";
import ProductCard from "../../../../Shop-Page/ProductCard/ProductCard";
import GeneralBtn from "../../../../General/GeneralBtn/GeneralBtn";
import MessagePopup from "../../../../General/MessagePopup/MessagePopup.jsx";
import useAddProductFrontImg from "./useAddProductFrontImg.js";

function AddProductFrontImg({
  product,
  productImgs,
  setProductImgs,
  onNext,
  onBack,
}) {
  const {
    fileInputRef,
    frontImg,
    popup,
    setPopup,
    checkingImages,
    handleImageClick,
    handleFrontImageChange,
  } = useAddProductFrontImg(productImgs, setProductImgs);

  return (
    <div className={styles.container}>
      {/*display image validation messages*/}
      {popup && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          onClose={() => setPopup(null)}
        />
      )}

      <h2 className={styles.title}>Choose Front Image</h2>

      {/*display the product with the selected front image*/}
      <div className={styles.productPreview}>
        <ProductCard
          product={product}
          image={frontImg}
          editable={true}
          onImageClick={handleImageClick}
        />
      </div>

      {/*front image file input*/}
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        hidden
        disabled={checkingImages}
        onChange={handleFrontImageChange}
      />

      {/*navigation between the product steps*/}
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

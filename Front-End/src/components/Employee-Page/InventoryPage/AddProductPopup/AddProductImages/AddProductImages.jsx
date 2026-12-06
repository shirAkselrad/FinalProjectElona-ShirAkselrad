//AddProductImages.jsx
//responsible for displaying the product images and product details.
//displays the add and edit product images step.

import styles from "./addProductImages.module.css";
import GeneralBtn from "../../../../General/GeneralBtn/GeneralBtn.jsx";
import ProductImagesGallery from "../../../../General/ProductImagesGallery/ProductImagesGallery.jsx";
import ProductDetails from "../../../../Shop-Page/ProductInfoPopup/ProductDetails/ProductDetails.jsx";
import MessagePopup from "../../../../General/MessagePopup/MessagePopup.jsx";
import useAddProductImages from "./useAddProductImages.js";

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
  const {
    popup,
    checkingImages,
    frontImg,
    otherImgs,
    handleClosePopup,
    handleImagesChange,
    handleRemoveImage,
    handleSave,
    handleSaveEdited,
  } = useAddProductImages({
    product,
    productImgs,
    setProductImgs,
    onClose,
    onProductAdded,
    isManager,
    onSaveEdited,
  });

  return (
    <div className={styles.container}>
      {/*display product and image messages*/}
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

      {/*display the product preview*/}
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

      {/*navigation and save buttons*/}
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

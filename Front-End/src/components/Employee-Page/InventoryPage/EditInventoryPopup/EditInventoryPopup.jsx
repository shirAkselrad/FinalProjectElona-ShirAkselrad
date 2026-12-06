//EditInventoryPopup.jsx
//responsible for displaying the edit product popup.
//displays the current step of the product editing process.

import styles from "../AddProductPopup/AddProduct/addProduct.module.css";
import Remove from "../../../General/Remove/Remove.jsx";
import AddProductDetails from "../AddProductPopup/AddProductDetails/AddProductDetails.jsx";
import AddProductFrontImg from "../AddProductPopup/AddProductFrontImg/AddProductFrontImg.jsx";
import AddProductImages from "../AddProductPopup/AddProductImages/AddProductImages.jsx";
import useEditInventoryPopup from "./useEditInventoryPopup.js";

function EditInventoryPopup({ onClose, product, onSave, isManager = false }) {
  const {
    step,
    productDetails,
    productImgs,
    setProductImgs,
    handleDetailsNext,
    handleNext,
    handleBack,
    handleImagesReorder,
    savedEditedProduct,
  } = useEditInventoryPopup({
    product,
    isManager,
    onSave,
    onClose,
  });

  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        <div className={styles.closeBtn}>
          <Remove onClick={onClose} />
        </div>

        {/*step 1 - edit product details*/}
        {step === 1 && (
          <AddProductDetails
            savedDetails={productDetails}
            originalProduct={product}
            onNext={handleDetailsNext}
            isManager={isManager}
            isEdit={true}
          />
        )}

        {/*step 2 - edit the product front image*/}
        {step === 2 && (
          <AddProductFrontImg
            product={productDetails}
            productImgs={productImgs}
            setProductImgs={setProductImgs}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {/*step 3 - edit the additional product images*/}
        {step === 3 && (
          <AddProductImages
            product={productDetails}
            productImgs={productImgs}
            setProductImgs={setProductImgs}
            onReorder={handleImagesReorder}
            onBack={handleBack}
            onClose={onClose}
            isManager={isManager}
            isEdit={true}
            onSaveEdited={savedEditedProduct}
          />
        )}
      </div>
    </div>
  );
}

export default EditInventoryPopup;

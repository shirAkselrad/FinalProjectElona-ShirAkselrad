//AddProduct.jsx
//responsible for displaying the add product popup.
//displays the current step of the add product process.

import styles from "./addProduct.module.css";
import AddProductDetails from "../AddProductDetails/AddProductDetails.jsx";
import AddProductFrontImg from "../AddProductFrontImg/AddProductFrontImg.jsx";
import AddProductImages from "../AddProductImages/AddProductImages.jsx";
import Remove from "../../../../General/Remove/Remove.jsx";
import useAddProduct from "./useAddProduct.js";

function AddProduct({ onClose, onProductAdded, isManager = false }) {
  const {
    step,
    productDetails,
    productImgs,
    setProductImgs,
    handleDetailsNext,
    handleNext,
    handleBack,
    handleImagesReorder,
  } = useAddProduct();

  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        <div className={styles.closeBtn}>
          <Remove onClick={onClose} />
        </div>

        {/*step 1 - product details*/}
        {step === 1 && (
          <AddProductDetails
            savedDetails={productDetails}
            onNext={handleDetailsNext}
            isManager={isManager}
          />
        )}

        {/*step 2 - product front image*/}
        {step === 2 && (
          <AddProductFrontImg
            product={productDetails}
            productImgs={productImgs}
            setProductImgs={setProductImgs}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {/*step 3 - additional product images*/}
        {step === 3 && (
          <AddProductImages
            product={productDetails}
            productImgs={productImgs}
            setProductImgs={setProductImgs}
            onReorder={handleImagesReorder}
            onBack={handleBack}
            onClose={onClose}
            onProductAdded={onProductAdded}
            isManager={isManager}
          />
        )}
      </div>
    </div>
  );
}

export default AddProduct;

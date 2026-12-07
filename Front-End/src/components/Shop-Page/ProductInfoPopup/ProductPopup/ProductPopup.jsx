//ProductPopup.jsx
//responsible for displaying the product popup and its purchase options.
//manages product images, quantity selection and preview mode.

import styles from "./productPopup.module.css";
import Remove from "../../../General/Remove/Remove";
import ProductDetails from "../ProductDetails/ProductDetails";
import ProductImagesGallery from "../../../General/ProductImagesGallery/ProductImagesGallery";
import { useState } from "react";
import QuantitySelector from "../../QuantitySelector/QuantitySelector";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";

//displaying and managing the product popup
function ProductPopup({
  product,
  images,
  onClose,
  onAddToCart,
  previewMode = false,
}) {
  //checking whether the product is out of stock
  const isOutOfStock = Number(product.quantity) <= 0;

  //selected product quantity
  const [quantity, setQuantity] = useState(1);

  //increasing the selected quantity according to the available stock
  function handleIncrease() {
    if (previewMode) return;
    setQuantity((prev) => Math.min(prev + 1, Number(product.quantity)));
  }

  //decreasing the selected quantity without going below one
  function handleDecrease() {
    if (previewMode) return;
    setQuantity((prev) => Math.max(prev - 1, 1));
  }

  return (
    <div
      className={previewMode ? styles.previewWrapper : styles.overlay}
      onClick={previewMode ? undefined : onClose}
    >
      <div
        className={previewMode ? styles.previewPopup : styles.popup}
        onClick={(e) => e.stopPropagation()}
      >
        <Remove
          onClick={previewMode ? () => {} : onClose}
          className={styles.closeBtn}
        />

        <div className={styles.content}>
          <ProductImagesGallery
            frontImg={images.find((img) => Number(img.file_number) === 1)}
            otherImgs={images.filter((img) => Number(img.file_number) !== 1)}
            editable={false}
          />

          <div className={styles.productInfo}>
            <ProductDetails product={product} />

            {!isOutOfStock && (
              <div className={styles.purchaseSection}>
                <div className={styles.quantityRow}>
                  <span className={styles.quantityLabel}>QUANTITY</span>

                  <QuantitySelector
                    quantity={quantity}
                    onIncrease={handleIncrease}
                    onDecrease={handleDecrease}
                    maxQuantity={Number(product.quantity)}
                  />
                </div>

                <GeneralBtn
                  text="ADD TO CART"
                  type="button"
                  className={styles.addToCartBtn}
                  onClick={() => {
                    if (!previewMode) onAddToCart?.(product, quantity);
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPopup;

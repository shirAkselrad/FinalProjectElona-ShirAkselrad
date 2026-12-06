//ProductPreviewPopup.jsx
//responsible for displaying the product preview.
//displays the product card and product details as shown in the shop.

import styles from "./productPreviewPopup.module.css";
import ProductCard from "../../../Shop-Page/ProductCard/ProductCard";
import ProductPopup from "../../../Shop-Page/ProductInfoPopup/ProductPopup/ProductPopup";
import Remove from "../../../General/Remove/Remove";
import useProductPreview from "./useProductPreview.js";

function ProductPreviewPopup({ product, onClose, isManager = false }) {
  const { images, frontImg, previewProduct } = useProductPreview(
    product,
    isManager,
  );

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        <Remove onClick={onClose} className={styles.closeBtn} />

        <h2 className={styles.title}>PRODUCT PREVIEW</h2>

        {images.length > 0 && (
          <div className={styles.content}>
            {/*product card preview*/}
            <div className={styles.cardSection}>
              <h3>PRODUCT CARD</h3>

              <div className={styles.sectionFrame}>
                <ProductCard
                  product={previewProduct}
                  image={frontImg}
                  previewMode={true}
                />
              </div>
            </div>

            {/*product details preview*/}
            <div className={styles.detailsSection}>
              <h3>PRODUCT DETAILS</h3>

              <div className={styles.sectionFrame}>
                <ProductPopup
                  product={previewProduct}
                  images={images}
                  previewMode={true}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductPreviewPopup;

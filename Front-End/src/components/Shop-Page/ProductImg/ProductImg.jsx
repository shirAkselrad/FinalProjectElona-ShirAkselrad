//ProductImg.jsx
//responsible for displaying the product image or an empty image placeholder.
//supports image viewing and editing actions according to the current mode.

import styles from "./productImg.module.css";

//displaying the product image and its available actions
function ProductImg({ image, name, editable = false, onImageClick }) {
  return (
    <div className={styles.imageContainer} onClick={onImageClick}>
      {image ? (
        <div className={styles.imageWrapper}>
          <img src={image.path} alt={name} className={styles.productImage} />

          <div className={styles.imageOverlay}>
            <span>{editable ? "CHANGE IMAGE" : "VIEW DETAILS"}</span>
          </div>
        </div>
      ) : editable ? (
        <div className={styles.emptyImage}>
          <span>CLICK TO ADD FRONT IMAGE</span>
        </div>
      ) : null}
    </div>
  );
}

export default ProductImg;

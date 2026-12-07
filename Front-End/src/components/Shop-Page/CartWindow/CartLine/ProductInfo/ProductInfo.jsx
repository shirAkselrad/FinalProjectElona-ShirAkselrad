//ProductInfo.jsx
//responsible for displaying product information in the shopping cart.
//displays the product image, name and price, including discounts.

import styles from "./productInfo.module.css";

import ProductPrice from "../../../../Shop-Page/ProductPrice/ProductPrice";

//displaying the cart product information
function ProductInfo({ image, name, price, discount }) {
  return (
    <div className={styles.productInfo}>
      <img src={image} alt={name} className={styles.image} />

      <div className={styles.details}>
        <h3 className={styles.name}>{name}</h3>

        <ProductPrice price={price} discount={discount} />
      </div>
    </div>
  );
}

export default ProductInfo;

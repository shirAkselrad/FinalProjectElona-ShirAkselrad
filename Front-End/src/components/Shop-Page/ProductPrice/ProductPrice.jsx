//ProductPrice.jsx
//responsible for displaying the product price and discounted price.
//calculates the final product price according to the discount percentage.

import styles from "./productPrice.module.css";

//displaying the product price according to the discount
function ProductPrice({ price, discount }) {
  //checking whether the product has a discount
  const hasDiscount = Number(discount) > 0;

  //calculating the discounted product price
  const discountPrice = Number(price) * (1 - Number(discount) / 100);

  return (
    <div className={styles.container}>
      <p className={styles.label}>PRICE</p>

      <p className={hasDiscount ? styles.oldPrice : styles.price}>{price}₪</p>

      {hasDiscount && (
        <p className={styles.discountPrice}>{discountPrice.toFixed(2)}₪</p>
      )}
    </div>
  );
}

export default ProductPrice;

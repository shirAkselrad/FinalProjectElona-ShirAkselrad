//ProductDetails.jsx
//responsible for displaying the product details inside the product popup.
//displays the category, price, stock availability, colors and description.

import styles from "./productDetails.module.css";
import ProductColors from "../../ProductCard/ProductColors/ProductColors";
import ProductPrice from "../../ProductPrice/ProductPrice";

//displaying the product details and stock availability
function ProductDetails({ product }) {
  //checking whether the product is out of stock
  const isOutOfStock = Number(product.quantity) <= 0;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.category}>
          {product.category}/{product.type}
        </span>

        <h2 className={styles.name}>{product.name}</h2>

        {!product.restock_required && !isOutOfStock && (
          <span className={styles.limitedStock}>LIMITED STOCK</span>
        )}

        <div className={styles.price}>
          <ProductPrice price={product.price} discount={product.discount} />
        </div>

        <span
          className={`${styles.availableStock} ${
            isOutOfStock ? styles.outOfStock : ""
          }`}
        >
          {isOutOfStock
            ? "OUT OF STOCK"
            : `${product.quantity} units available`}
        </span>
      </div>

      <div className={styles.options}>
        <ProductColors colors={product.colors} />
      </div>

      <p className={styles.description}>{product.description}</p>
    </div>
  );
}

export default ProductDetails;

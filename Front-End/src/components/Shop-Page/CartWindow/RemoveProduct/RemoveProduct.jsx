//RemoveProduct.jsx
//responsible for displaying the product removal button in the shopping cart.
//triggers the removal action when the button is clicked.

import styles from "./removeProduct.module.css";

//displaying the product removal button
function RemoveProduct({ onClick }) {
  return (
    <button
      type="button"
      className={styles.removeProduct}
      onClick={onClick}
      aria-label="Remove product from cart"
    >
      ×
    </button>
  );
}

export default RemoveProduct;

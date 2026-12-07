//QuantitySelector.jsx
//responsible for displaying the product quantity selector.
//allows increasing and decreasing the quantity within the available stock limits.

import styles from "./quantitySelector.module.css";
import Plus from "../Plus/Plus.jsx";

//displaying the quantity selector and its available actions
function QuantitySelector({ quantity, onIncrease, onDecrease, maxQuantity }) {
  return (
    <div className={styles.container}>
      <Plus type="minus" onClick={onDecrease} disabled={quantity <= 1} />

      <span className={styles.quantity}>{quantity}</span>

      <Plus
        type="plus"
        onClick={onIncrease}
        disabled={quantity >= maxQuantity}
      />
    </div>
  );
}

export default QuantitySelector;

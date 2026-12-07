//Amount.jsx
//responsible for displaying the cart header and item count.
//provides the option to close the cart popup.

import styles from "./amount.module.css";

import Remove from "../../../General/Remove/Remove.jsx";

//displaying the cart header
function Amount({ amount, onClose }) {
  return (
    <div className={styles.amount}>
      <p className={styles.title}>
        YOUR CART <span>({amount})</span>
      </p>

      <Remove onClick={onClose} />
    </div>
  );
}

export default Amount;

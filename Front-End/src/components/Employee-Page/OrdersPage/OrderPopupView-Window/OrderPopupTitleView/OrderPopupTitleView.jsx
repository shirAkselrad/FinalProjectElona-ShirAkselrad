//OrderPopupTitleView.jsx
//responsible for displaying the order title, customer name and order date.

import styles from "./orderPopupTitleView.module.css";

function OrderPopupTitleView({ orderId, customerName, date }) {
  return (
    <div className={styles.orderPopupTitle}>
      <h2>Order #{orderId}</h2>

      <p>
        {customerName} · {date}
      </p>

      {/*title decoration*/}
      <div className={styles.decoration}>
        <span className={styles.line}></span>
        <span className={styles.diamond}></span>
        <span className={styles.line}></span>
      </div>
    </div>
  );
}

export default OrderPopupTitleView;

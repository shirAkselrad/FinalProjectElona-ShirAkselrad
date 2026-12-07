//OrderSummaryTotal.jsx
//responsible for displaying the order totals and estimated delivery dates.
//displays the VAT breakdown, discounts, points and shipping costs.

import styles from "./orderSummaryTotal.module.css";
import { calculateOrderVat } from "./orderSummaryTotal.js";

//displaying the order totals and delivery information
function OrderSummaryTotal({
  order,
  minDeliveryDate,
  maxDeliveryDate,
  isManagement = false,
  title = "ORDER TOTAL",
  vatPercentage,
}) {
  const { finalTotal, vatRate, hasVat, totalBeforeVat, vatAmount } =
    calculateOrderVat(order, vatPercentage);

  return (
    <div
      className={`${styles.orderSummaryTotal} ${
        isManagement ? styles.management : ""
      }`}
    >
      <h2>{title}</h2>

      <div className={styles.totalRow}>
        <span>Original Total</span>
        <span>{Number(order.original_total).toFixed(2)}₪</span>
      </div>

      <div className={styles.totalRow}>
        <span>Total Discounts</span>
        <span>-{Number(order.promotions_discount).toFixed(2)}₪</span>
      </div>

      <div className={styles.totalRow}>
        <span>Total After Promotions</span>
        <span>{Number(order.total_after_promotions).toFixed(2)}₪</span>
      </div>

      <div className={styles.totalRow}>
        <span>Loyalty Points ({order.points_used} points)</span>
        <span>-{Number(order.points_used).toFixed(2)}₪</span>
      </div>

      <div className={styles.totalRow}>
        <span>Shipping</span>
        <span>{Number(order.shipping).toFixed(2)}₪</span>
      </div>

      {hasVat && (
        <>
          <div className={styles.totalRow}>
            <span>Total Before VAT</span>
            <span>{totalBeforeVat.toFixed(2)}₪</span>
          </div>

          <div className={styles.totalRow}>
            <span>VAT ({vatRate}%)</span>
            <span>{vatAmount.toFixed(2)}₪</span>
          </div>
        </>
      )}

      <div className={styles.finalTotal}>
        <span>FINAL TOTAL (INCLUDING VAT)</span>
        <span>{finalTotal.toFixed(2)}₪</span>
      </div>

      {minDeliveryDate && maxDeliveryDate && (
        <div className={styles.deliveryRow}>
          <span>Estimated Delivery</span>
          <span>
            {minDeliveryDate} – {maxDeliveryDate}
          </span>
        </div>
      )}
    </div>
  );
}

export default OrderSummaryTotal;

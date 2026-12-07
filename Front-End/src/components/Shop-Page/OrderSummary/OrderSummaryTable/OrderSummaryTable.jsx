//OrderSummaryTable.jsx
//responsible for displaying the order summary table.
//renders order items, prices, quantities and calculated totals.

import styles from "./orderSummaryTable.module.css";
import OrderSummaryRow from "../OrderSummaryRow/OrderSummaryRow.jsx";

//displaying the order summary table and its items
function OrderSummaryTable({ items, isEditable = false, onQuantityChange }) {
  return (
    <div className={styles.orderSummaryTable}>
      <table>
        <thead>
          <tr>
            <th>PRODUCT ID</th>
            <th>PRODUCT NAME</th>
            <th>ORIGINAL PRICE</th>
            <th>SALE PRICE</th>
            <th>QUANTITY</th>
            <th>ORIGINAL TOTAL</th>
            <th>FINAL TOTAL</th>
          </tr>
        </thead>

        <tbody>
          {items.map((product) => (
            <OrderSummaryRow
              key={product.order_item_id ?? product.product_id}
              product={product}
              isEditable={isEditable && product.status === "Active"}
              onQuantityChange={onQuantityChange}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderSummaryTable;

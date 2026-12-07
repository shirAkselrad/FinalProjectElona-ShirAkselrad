//UnshippedOrdersRow.jsx
//responsible for displaying an unshipped order and its actions.

import styles from "./unshippedOrdersRow.module.css";
import Status from "../../../../Employee-Page/Status/Status.jsx";

//format the order date
function formatOrderDate(date) {
  return new Date(date).toLocaleDateString("en-GB");
}

function UnshippedOrdersRow({
  order,
  onStatusChange,
  openStatusOrderId,
  setOpenStatusOrderId,
  onView,
  isManager = false,
}) {
  return (
    <tr className={styles.row}>
      <td className={styles.order}>{order.order_id}</td>

      <td>{`${order.first_name} ${order.last_name}`}</td>

      <td>{formatOrderDate(order.created_at)}</td>

      <td className={styles.total}>{order.final_price}₪</td>

      <td>{order.total_items}</td>

      <td>
        <div className={styles.actions}>
          {/*order status*/}
          <Status
            status={order.status}
            order_id={order.order_id}
            onStatusChange={onStatusChange}
            openStatusOrderId={openStatusOrderId}
            setOpenStatusOrderId={setOpenStatusOrderId}
            isManager={isManager}
            hasPendingRefund={Number(order.has_pending_refund) === 1}
          />

          {/*view order details*/}
          <button
            type="button"
            className={styles.viewBtn}
            onClick={() => onView(order)}
          >
            View
          </button>
        </div>
      </td>
    </tr>
  );
}

export default UnshippedOrdersRow;

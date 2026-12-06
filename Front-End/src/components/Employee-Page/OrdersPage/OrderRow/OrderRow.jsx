//OrderRow.jsx
//responsible for displaying the order details in the orders table.
//also displays the order status and available actions.

import styles from "./orderRow.module.css";
import Status from "../../Status/Status.jsx";
import ViewBtn from "../../../General/ViewBtn/ViewBtn.jsx";

//format the order date
function formatDate(date) {
  return date ? new Date(date).toLocaleDateString("en-GB") : "—";
}

//format the delivery dates
function formatDeliveryDates(order) {
  if (!order.min_delivery_date || !order.max_delivery_date) return "—";

  const minDate = formatDate(order.min_delivery_date);
  const maxDate = formatDate(order.max_delivery_date);

  return `${minDate} - ${maxDate}`;
}

function OrderRow({
  order,
  onView,
  onStatusChange,
  openStatusOrderId,
  setOpenStatusOrderId,
  isManager = false,
}) {
  return (
    <tr className={styles.row}>
      {/*order details*/}
      <td className={styles.order}>{order.order_id}</td>
      <td>{`${order.first_name} ${order.last_name}`}</td>
      <td>{order.client_email}</td>
      <td className={styles.items}>{order.total_items}</td>
      <td>{formatDate(order.created_at)}</td>
      <td>{formatDeliveryDates(order)}</td>
      <td>{order.general_promotion || "—"}</td>

      <td className={styles.total}>{Number(order.final_price).toFixed(2)}₪</td>

      {/*order status*/}
      <td>
        <Status
          status={order.status}
          order_id={order.order_id}
          onStatusChange={onStatusChange}
          openStatusOrderId={openStatusOrderId}
          setOpenStatusOrderId={setOpenStatusOrderId}
          isManager={isManager}
          hasPendingRefund={Number(order.has_pending_refund) === 1}
        />
      </td>

      {/*view order details*/}
      <td>
        <ViewBtn onClick={onView} />
      </td>
    </tr>
  );
}

export default OrderRow;

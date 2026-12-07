//Refunds.jsx
//responsible for displaying pending order edits and canceled orders.
//also displays refund approval and rejection messages.

import styles from "./refunds.module.css";
import OrdersTable from "../../../Employee-Page/OrdersPage/OrdersTable/OrdersTable";
import MessagePopup from "../../../General/MessagePopup/MessagePopup";
import useRefunds from "./useRefunds.js";

function Refunds() {
  const {
    pendingOrders,
    canceledOrders,
    message,
    handleEditDecision,
    handleRefund,
    handleRejectRefund,
    closeMessage,
  } = useRefunds();

  return (
    <div className={styles.refunds}>
      <h2>Refunds</h2>

      {/*refund result message*/}
      {message && (
        <MessagePopup
          message={message.text}
          type={message.type}
          autoClose={false}
          onClose={closeMessage}
        />
      )}

      {/*pending order edits*/}
      <section>
        <h3>Pending Order Edits</h3>

        {pendingOrders.length === 0 ? (
          <p>No pending order edits</p>
        ) : (
          <OrdersTable
            orders={pendingOrders}
            onApprove={(orderId) => handleEditDecision(orderId, "approveEdit")}
            onReject={(orderId) => handleEditDecision(orderId, "rejectEdit")}
            isManager={true}
            isRefunds={true}
            refundType="edit"
          />
        )}
      </section>

      {/*canceled orders waiting for a refund*/}
      <section>
        <h3>Canceled Orders - Pending Refund</h3>

        {canceledOrders.length === 0 ? (
          <p>No canceled orders waiting for refund</p>
        ) : (
          <OrdersTable
            orders={canceledOrders}
            onApprove={handleRefund}
            onReject={handleRejectRefund}
            isManager={true}
            isRefunds={true}
            refundType="canceled"
          />
        )}
      </section>
    </div>
  );
}

export default Refunds;

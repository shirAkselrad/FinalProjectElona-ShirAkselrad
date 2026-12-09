//OrdersTable.jsx
//responsible for displaying the orders table.
//also displays the order view and edit popups.

import styles from "./ordersTable.module.css";
import OrderRow from "../OrderRow/OrderRow.jsx";
import OrderPopupView from "../OrderPopupView-Window/OrderPopupView/OrderPopupView.jsx";
import OrderPopupEdit from "../OrderPopupEdit-Window/OrderPopupEdit/OrderPopupEdit.jsx";
import useOrdersTable from "./useOrdersTable.js";

function OrdersTable({
  onSave,
  orders,
  onStatusChange,
  onApprove,
  onReject,
  isManager = false,
  isRefunds = false,
  refundType = "edit",
}) {
  const {
    selectedOrder,
    editOrder,
    openStatusOrderId,
    setOpenStatusOrderId,
    openView,
    openEdit,
    cancelEdit,
    closePopup,
    handleSave,
    handleApprove,
    handleReject,
  } = useOrdersTable(onSave, onApprove, onReject);

  return (
    <div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          {/*table headings*/}
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Client</th>
              <th>Client's Email</th>
              <th>Items</th>
              <th>Order Date</th>
              <th>Delivery Window</th>
              <th>Promotion</th>
              <th>Total</th>
              <th>Status</th>
              <th>Details</th>
            </tr>
          </thead>

          {/*display the order rows*/}
          <tbody>
            {orders.map((order) => (
              <OrderRow
                key={order.order_id}
                order={order}
                onView={() => openView(order)}
                onStatusChange={onStatusChange}
                openStatusOrderId={openStatusOrderId}
                setOpenStatusOrderId={setOpenStatusOrderId}
                isManager={isManager}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/*display the selected order details*/}
      {selectedOrder && !editOrder && (
        <OrderPopupView
          order={selectedOrder}
          onClose={closePopup}
          onEdit={openEdit}
          onApprove={() => handleApprove(selectedOrder.order_id)}
          onReject={() => handleReject(selectedOrder.order_id)}
          isManager={isManager}
          isRefunds={isRefunds}
          refundType={refundType}
        />
      )}

      {/*display the order editing popup*/}
      {selectedOrder && editOrder && (
        <OrderPopupEdit
          order={selectedOrder}
          onSave={handleSave}
          onClose={closePopup}
          onCancel={cancelEdit}
          isManager={isManager}
        />
      )}
    </div>
  );
}

export default OrdersTable;

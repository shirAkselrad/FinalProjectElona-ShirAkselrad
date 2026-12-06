//EmployeeOverview.jsx
//responsible for displaying the employee overview.
//displays unshipped orders and order popups.

import styles from "./employeeOverview.module.css";
import Title from "../../General/Title/Title.jsx";
import UnshippedOrders from "../../Manager-Page/OverViewPart/UnshippedOrdersPart/UnshippedOrders/UnshippedOrders.jsx";
import OrderPopupView from "../OrdersPage/OrderPopupView-Window/OrderPopupView/OrderPopupView.jsx";
import OrderPopupEdit from "../OrdersPage/OrderPopupEdit-Window/OrderPopupEdit/OrderPopupEdit.jsx";
import useEmployeeOverview from "./useEmployeeOverview.js";

function EmployeeOverview() {
  const {
    unshippedOrders,
    viewOrder,
    selectedOrder,
    setViewOrder,
    openStatusOrderId,
    setOpenStatusOrderId,
    onStatusChange,
    onSaveOrder,
    openEdit,
    closeView,
    closeEdit,
  } = useEmployeeOverview();

  return (
    <div className={styles.employeeOverview}>
      <Title text="Employee Overview" />

      {/*display the unshipped orders*/}
      <UnshippedOrders
        orders={unshippedOrders}
        onStatusChange={onStatusChange}
        openStatusOrderId={openStatusOrderId}
        setOpenStatusOrderId={setOpenStatusOrderId}
        onView={setViewOrder}
        isManager={false}
      />

      {/*display the selected order*/}
      {viewOrder && (
        <OrderPopupView
          order={viewOrder}
          isManager={false}
          onClose={closeView}
          onEdit={openEdit}
        />
      )}

      {/*display the order edit popup*/}
      {selectedOrder && (
        <OrderPopupEdit
          order={selectedOrder}
          isManager={false}
          onSave={onSaveOrder}
          onClose={closeEdit}
          onCancel={closeEdit}
        />
      )}
    </div>
  );
}

export default EmployeeOverview;

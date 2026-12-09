//EmployeeOverview.jsx
//responsible for displaying the employee overview.
//handles communication with the BE for editing orders.

import styles from "./employeeOverview.module.css";
import Title from "../../General/Title/Title.jsx";
import UnshippedOrders from "../../Manager-Page/OverViewPart/UnshippedOrdersPart/UnshippedOrders/UnshippedOrders.jsx";
import OrderPopupView from "../OrdersPage/OrderPopupView-Window/OrderPopupView/OrderPopupView.jsx";
import OrderPopupEdit from "../OrdersPage/OrderPopupEdit-Window/OrderPopupEdit/OrderPopupEdit.jsx";
import useEmployeeOverview from "./useEmployeeOverview.js";

//display the employee overview
function EmployeeOverview() {
  const {
    unshippedOrders,
    viewOrder,
    selectedOrder,
    setViewOrder,
    setOrders,
    openStatusOrderId,
    setOpenStatusOrderId,
    onStatusChange,
    openEdit,
    closeView,
    closeEdit,
  } = useEmployeeOverview();

  //send the edited order to the BE
  async function editOrder(editedOrder) {
    const url = `/api/employee/orders/${editedOrder.order_id}/edit`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        products: editedOrder.products,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success)
      throw new Error(data.message || "Couldn't edit order");

    return data;
  }

  //get the updated orders from the BE
  async function refreshOrders() {
    const response = await fetch("/api/employee/orders");
    const data = await response.json();

    if (!response.ok || !data.success)
      throw new Error("Couldn't refresh orders");

    setOrders(data.orders);
  }

  //save the edited order and refresh the orders
  async function onSaveOrder(editedOrder) {
    try {
      const data = await editOrder(editedOrder);

      if (!["PAID", "CANCELED"].includes(data.status)) {
        console.error("Invalid status from server:", data);
        closeEdit();
        return;
      }

      await refreshOrders();
      closeEdit();
    } catch (error) {
      console.error("Error saving order:", error);
    }
  }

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

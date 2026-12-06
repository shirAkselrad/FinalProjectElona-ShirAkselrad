//OrderPopupEdit.jsx
//responsible for displaying the order editing popup.
//displays the edited order items and the updated order summary.

import styles from "./OrderPopupEdit.module.css";
import OrderPopupTitleView from "../../OrderPopupView-Window/OrderPopupTitleView/OrderPopupTitleView.jsx";
import OrderSummaryTable from "../../../../Shop-Page/OrderSummary/OrderSummaryTable/OrderSummaryTable.jsx";
import OrderSummaryTotal from "../../../../Shop-Page/OrderSummary/OrderSummaryTotal/OrderSummaryTotal.jsx";
import GeneralBtn from "../../../../General/GeneralBtn/GeneralBtn.jsx";
import BrightGeneralBtn from "../../../../General/BrightGeneralBtn/BrightGeneralBtn.jsx";
import Remove from "../../../../General/Remove/Remove.jsx";
import useOrderPopupEdit from "./useOrderPopupEdit.js";

function OrderPopupEdit({
  order,
  onClose,
  onCancel,
  onSave,
  isManager = false,
}) {
  const {
    summary,
    editedProducts,
    updatedSummary,
    handleQuantityChange,
    handleSave,
  } = useOrderPopupEdit(order, isManager, onSave);

  return (
    <div className={styles.overlay}>
      <div className={styles.orderPopup}>
        <div className={styles.top}>
          {/*order details*/}
          <OrderPopupTitleView
            orderId={order.order_id}
            customerName={`${order.first_name} ${order.last_name}`}
            date={new Date(order.created_at).toLocaleDateString("en-GB")}
          />

          {/*order editing actions*/}
          <div className={styles.actions}>
            <GeneralBtn
              text="SAVE"
              onClick={handleSave}
              className={styles.saveBtn}
            />

            <BrightGeneralBtn text="CANCEL" onClick={onCancel} />

            <Remove onClick={onClose} className={styles.popupRemove} />
          </div>
        </div>

        {/*display the edited order summary*/}
        {summary && (
          <div className={styles.summary}>
            <OrderSummaryTable
              items={editedProducts}
              isEditable={true}
              onQuantityChange={handleQuantityChange}
            />

            <OrderSummaryTotal
              order={updatedSummary}
              minDeliveryDate={summary.min_delivery_date?.slice(0, 10)}
              maxDeliveryDate={summary.max_delivery_date?.slice(0, 10)}
              isManagement={true}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderPopupEdit;

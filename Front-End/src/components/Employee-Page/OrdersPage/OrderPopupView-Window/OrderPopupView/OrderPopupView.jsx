//OrderPopupView.jsx
//responsible for displaying the order details and summary.
//also displays order refunds and the available management actions.

import styles from "./orderPopupView.module.css";
import OrderPopupTitleView from "../OrderPopupTitleView/OrderPopupTitleView.jsx";
import EditBtn from "../../../../General/EditBtn/EditBtn.jsx";
import Remove from "../../../../General/Remove/Remove.jsx";
import GeneralBtn from "../../../../General/GeneralBtn/GeneralBtn.jsx";
import BrightGeneralBtn from "../../../../General/BrightGeneralBtn/BrightGeneralBtn.jsx";
import OrderSummaryTable from "../../../../Shop-Page/OrderSummary/OrderSummaryTable/OrderSummaryTable.jsx";
import OrderSummaryTotal from "../../../../Shop-Page/OrderSummary/OrderSummaryTotal/OrderSummaryTotal.jsx";
import useOrderPopupView from "./useOrderPopupView.js";

function OrderPopupView({
  order,
  onClose,
  onEdit,
  onApprove,
  onReject,
  isManager = false,
  isRefunds = false,
  refundType = "edit",
}) {
  const {
    summary,
    updatedSummary,
    canceledSummary,
    refund,
    canceledRefund,
    customerName,
    isCanceledRefund,
    hasPendingEdit,
    canEdit,
    showRefundSummary,
  } = useOrderPopupView(order, isManager, isRefunds, refundType);

  return (
    <div className={styles.overlay}>
      <div className={styles.orderPopup}>
        <div className={styles.top}>
          {/*order details*/}
          <OrderPopupTitleView
            orderId={order.order_id}
            customerName={customerName}
            date={new Date(order.created_at).toLocaleDateString("en-GB")}
          />

          {/*available order actions*/}
          <div className={styles.actions}>
            {isRefunds
              ? summary && (
                  <div className={styles.refundActions}>
                    <GeneralBtn
                      text={isCanceledRefund ? "APPROVE REFUND" : "APPROVE"}
                      onClick={onApprove}
                    />

                    <BrightGeneralBtn text="REJECT" onClick={onReject} />
                  </div>
                )
              : canEdit && (
                  <EditBtn onClick={onEdit} className={styles.popupEdit} />
                )}

            <Remove onClick={onClose} className={styles.popupRemove} />
          </div>
        </div>

        {summary && (
          <div className={styles.summary}>
            {/*order items*/}
            <OrderSummaryTable items={summary.items} />

            {isCanceledRefund ? (
              //full cancellation
              <div className={styles.totals}>
                <OrderSummaryTotal
                  order={summary}
                  title="ORIGINAL ORDER"
                  isManagement={true}
                />

                <OrderSummaryTotal
                  order={canceledSummary}
                  title="CANCELED ORDER"
                  isManagement={true}
                />

                {/*full cancellation points*/}
                <div className={styles.refund}>
                  <div>
                    <span>REFUND POINTS</span>
                    <strong>
                      {canceledRefund.refundPoints.toFixed(2)} points
                    </strong>
                  </div>

                  <div>
                    <span>RETURNED POINTS</span>
                    <strong>
                      +{canceledRefund.returnedPoints.toFixed(2)} points
                    </strong>
                  </div>

                  <div>
                    <span>REVERSED EARNED POINTS</span>
                    <strong>
                      -{canceledRefund.reversedEarnedPoints.toFixed(2)} points
                    </strong>
                  </div>

                  <div>
                    <span>TOTAL POINTS CHANGE</span>
                    <strong>
                      {canceledRefund.totalPointsChange.toFixed(2)} points
                    </strong>
                  </div>
                </div>
              </div>
            ) : showRefundSummary ? (
              //edited order
              <div className={styles.totals}>
                <OrderSummaryTotal
                  order={summary}
                  title="ORIGINAL ORDER"
                  isManagement={true}
                />

                <OrderSummaryTotal
                  order={updatedSummary}
                  title="UPDATED ORDER"
                  isManagement={true}
                />

                {/*pending refund points*/}
                {hasPendingEdit && (
                  <div className={styles.refund}>
                    <div>
                      <span>REFUND POINTS</span>
                      <strong>{refund.refundPoints.toFixed(2)} points</strong>
                    </div>

                    <div>
                      <span>RETURNED POINTS</span>
                      <strong>
                        +{refund.returnedPoints.toFixed(2)} points
                      </strong>
                    </div>

                    <div>
                      <span>REVERSED EARNED POINTS</span>
                      <strong>
                        -{refund.reversedEarnedPoints.toFixed(2)} points
                      </strong>
                    </div>

                    <div>
                      <span>UPDATED EARNED POINTS</span>
                      <strong>
                        {refund.updatedEarnedPoints.toFixed(2)} points
                      </strong>
                    </div>

                    <div>
                      <span>TOTAL POINTS CHANGE</span>
                      <strong>
                        {refund.totalPointsChange.toFixed(2)} points
                      </strong>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              //regular order
              <OrderSummaryTotal
                order={summary}
                minDeliveryDate={summary.min_delivery_date?.slice(0, 10)}
                maxDeliveryDate={summary.max_delivery_date?.slice(0, 10)}
                isManagement={true}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderPopupView;

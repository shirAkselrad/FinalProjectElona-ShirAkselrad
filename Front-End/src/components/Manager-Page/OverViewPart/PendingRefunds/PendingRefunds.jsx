//PendingRefunds.jsx
//responsible for displaying pending refunds and approval messages.

import styles from "./pendingRefunds.module.css";
import PendingRefundsTable from "./PendingRefundsTable/PendingRefundsTable.jsx";
import MessagePopup from "../../../General/MessagePopup/MessagePopup.jsx";
import AlertsTitle from "../AlertsTitle/AlertsTitle.jsx";
import usePendingRefunds from "./usePendingRefunds.js";

function PendingRefunds({ refundRefresh }) {
  const { refunds, approvingId, message, approveRefund, closeMessage } =
    usePendingRefunds(refundRefresh);

  return (
    <div className={styles.pendingRefunds}>
      {/*pending refunds table*/}
      {refunds.length > 0 && (
        <div>
          <AlertsTitle text="PENDING REFUNDS – APPROVAL REQUIRED" />

          <div className={styles.tableContainer}>
            <PendingRefundsTable
              refunds={refunds}
              approvingId={approvingId}
              onApprove={approveRefund}
            />
          </div>
        </div>
      )}

      {/*refund approval message*/}
      {message && (
        <MessagePopup
          message={message.text}
          type={message.type}
          onClose={closeMessage}
          autoClose={message.type === "success"}
        />
      )}
    </div>
  );
}

export default PendingRefunds;

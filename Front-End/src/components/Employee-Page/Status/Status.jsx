//Status.jsx
//responsible for displaying the current order status.
//displays the available options for changing the status.

import { FiChevronDown } from "react-icons/fi";
import MessagePopup from "../../General/MessagePopup/MessagePopup";
import styles from "./status.module.css";
import useStatus from "./useStatus.js";

function Status({
  status,
  order_id,
  onStatusChange,
  openStatusOrderId,
  setOpenStatusOrderId,
  isManager = false,
  hasPendingRefund = false,
}) {
  const {
    isOpen,
    isUpdating,
    popup,
    availableOptions,
    changeStatus,
    toggleOptions,
    closePopup,
  } = useStatus({
    status,
    order_id,
    onStatusChange,
    openStatusOrderId,
    setOpenStatusOrderId,
    isManager,
    hasPendingRefund,
  });

  return (
    <div className={styles.statusContainer}>
      {/*current order status*/}
      <button
        className={`${styles.status} ${styles[status?.toLowerCase()] || ""}`}
        disabled={isUpdating}
        onClick={toggleOptions}
      >
        {status}
        {availableOptions.length > 0 && <FiChevronDown />}
      </button>

      {/*available status options*/}
      {isOpen && availableOptions.length > 0 && (
        <div className={styles.options}>
          {availableOptions.map((option) => (
            <button
              key={option}
              className={styles[`${option.toLowerCase()}Option`]}
              disabled={isUpdating}
              onClick={() => changeStatus(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {/*display error messages*/}
      {popup.show && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          onClose={closePopup}
        />
      )}
    </div>
  );
}

export default Status;

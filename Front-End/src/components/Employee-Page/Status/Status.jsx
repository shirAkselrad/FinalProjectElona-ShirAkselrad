//Status.jsx
//responsible for displaying the current order status.
//displays the available options for changing the status.

import { createPortal } from "react-dom";
import { FiChevronDown } from "react-icons/fi";
import MessagePopup from "../../General/MessagePopup/MessagePopup";
import styles from "./status.module.css";
import useStatus from "./useStatus.js";
import useStatusDropdown from "./useStatusDropdown.js";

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

  const { buttonRef, dropdownRef } = useStatusDropdown(
    isOpen,
    availableOptions.length,
    setOpenStatusOrderId,
  );

  return (
    <div className={styles.statusContainer}>
      {/*current order status*/}
      <button
        ref={buttonRef}
        type="button"
        className={`${styles.status} ${styles[status?.toLowerCase()] || ""}`}
        disabled={isUpdating}
        onClick={toggleOptions}
        aria-expanded={availableOptions.length > 0 ? isOpen : undefined}
      >
        {status}
        {availableOptions.length > 0 && <FiChevronDown />}
      </button>

      {/*display the status options outside the table*/}
      {isOpen &&
        availableOptions.length > 0 &&
        createPortal(
          <div ref={dropdownRef} className={styles.options}>
            {availableOptions.map((option) => (
              <button
                key={option}
                type="button"
                className={styles[`${option.toLowerCase()}Option`]}
                disabled={isUpdating}
                onClick={() => changeStatus(option)}
              >
                {option}
              </button>
            ))}
          </div>,
          document.body,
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

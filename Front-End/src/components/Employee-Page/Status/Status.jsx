//Status.jsx
//responsible for displaying and changing the order status.

import { createPortal } from "react-dom";
import { FiChevronDown } from "react-icons/fi";
import MessagePopup from "../../General/MessagePopup/MessagePopup";
import styles from "./status.module.css";
import useStatus from "./useStatus.js";
import useStatusDropdown from "./useStatusDropdown.js";

//display the order status and its available options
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

  const hasOptions = availableOptions.length > 0;
  const statusClass = styles[status?.toLowerCase()] || "";

  return (
    <div className={styles.statusContainer}>
      {/*current order status*/}
      <button
        ref={buttonRef}
        type="button"
        className={`${styles.status} ${statusClass}`}
        disabled={isUpdating}
        onClick={toggleOptions}
        aria-expanded={hasOptions ? isOpen : undefined}
      >
        {status}
        {hasOptions && <FiChevronDown />}
      </button>

      {/*available status options*/}
      {isOpen &&
        hasOptions &&
        createPortal(
          <div ref={dropdownRef} className={styles.options}>
            {availableOptions.map((option) => (
              <button
                key={option}
                type="button"
                className={styles[option.toLowerCase() + "Option"]}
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

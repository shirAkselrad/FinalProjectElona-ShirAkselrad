import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import MessagePopup from "../../General/MessagePopup/MessagePopup";
import styles from "./status.module.css";

function Status({
  status,
  order_id,
  onStatusChange,
  openStatusOrderId,
  setOpenStatusOrderId,
  isManager = false,
  hasPendingRefund = false,
}) {
  const isOpen = openStatusOrderId === order_id;

  const [isUpdating, setIsUpdating] = useState(false);
  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  const statusOptions = {
    PROCESSING: [],
    PAID: ["SHIPPED", "CANCELED"],
    SHIPPED: ["COMPLETED"],
    COMPLETED: [],
    CANCELED: [],
  };

  const availableOptions = (statusOptions[status] || []).filter(
    (option) => !(option === "SHIPPED" && hasPendingRefund),
  );

  //check if the order can be shipped
  const isShippingDisabled = (option) => {
    return option === "SHIPPED" && hasPendingRefund;
  };

  //update the order status in the BE
  async function changeStatus(newStatus) {
    if (isShippingDisabled(newStatus) || isUpdating) return;

    setOpenStatusOrderId(null);
    setIsUpdating(true);

    try {
      const url = isManager
        ? `/api/manager/orders/${order_id}/status`
        : `/api/employee/orders/${order_id}/status`;

      const response = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();

      if (!response.ok)
        throw new Error(data.message || "Couldn't update order status.");

      onStatusChange(order_id, newStatus);
    } catch (error) {
      console.error("Couldn't update order status:", error);

      setPopup({
        show: true,
        message: error.message,
        type: "error",
      });
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className={styles.statusContainer}>
      <button
        className={`${styles.status} ${styles[status?.toLowerCase()] || ""}`}
        disabled={isUpdating}
        onClick={() => {
          if (availableOptions.length > 0)
            setOpenStatusOrderId(isOpen ? null : order_id);
        }}
      >
        {status}
        {availableOptions.length > 0 && <FiChevronDown />}
      </button>

      {isOpen && availableOptions.length > 0 && (
        <div className={styles.options}>
          {availableOptions.map((option) => (
            <button
              key={option}
              className={styles[`${option.toLowerCase()}Option`]}
              disabled={isUpdating || isShippingDisabled(option)}
              title={
                isShippingDisabled(option)
                  ? "Cannot ship an order with a pending refund."
                  : ""
              }
              onClick={() => changeStatus(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {popup.show && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          onClose={() =>
            setPopup({
              show: false,
              message: "",
              type: "",
            })
          }
        />
      )}
    </div>
  );
}

export default Status;

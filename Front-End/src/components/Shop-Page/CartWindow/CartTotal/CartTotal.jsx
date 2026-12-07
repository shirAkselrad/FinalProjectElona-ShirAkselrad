//CartTotal.jsx
//responsible for displaying the shopping cart total and checkout button.
//handles checkout operations, navigation and error messages.

import styles from "./cartTotal.module.css";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn.jsx";
import MessagePopup from "../../../General/MessagePopup/MessagePopup.jsx";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { startCheckoutReq } from "./cartTotalReqs.js";

//displaying the cart total and managing the checkout process
function CartTotal({ total, disabled, onClose }) {
  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  const navigate = useNavigate();

  //displaying a checkout error message
  function showError(message) {
    setPopup({
      show: true,
      message: message,
      type: "error",
    });
  }

  //calculating the final price in the BE and navigating to the order summary page
  async function handleCheckout() {
    try {
      const { response, data } = await startCheckoutReq();

      if (!response.ok || !data.success) {
        showError(data.message || "Couldn't proceed to checkout");
        return;
      }

      onClose();
      navigate("/orderSummary");
    } catch (error) {
      console.error("Error starting checkout: ", error);
      showError("Something went wrong. Please try again.");
    }
  }

  return (
    <div className={styles.cartTotal}>
      {popup.show && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          onClose={() => setPopup({ ...popup, show: false })}
        />
      )}

      <div className={styles.totalRow}>
        <span className={styles.totalText}>TOTAL</span>
        <span className={styles.price}>{Number(total).toFixed(2)}₪</span>
      </div>

      <GeneralBtn
        text="CHECKOUT"
        disabled={disabled}
        onClick={handleCheckout}
      />
    </div>
  );
}

export default CartTotal;

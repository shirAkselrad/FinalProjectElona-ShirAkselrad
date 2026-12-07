//PaymentPage.jsx
//responsible for displaying the PayPal payment page.
//manages payment errors and connects PayPal buttons to payment operations.

import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { useState } from "react";
import styles from "./paymentPage.module.css";

import {
  paypalOptions,
  handlePaymentFailure,
  handlePaymentError,
  handleCreateOrder,
  handleApprove,
} from "./paymentPage.js";

//displaying and managing the payment page
function PaymentPage() {
  const navigate = useNavigate();
  const { getCartAmount } = useCart();

  const [paymentError, setPaymentError] = useState("");

  return (
    <div className={styles.container}>
      <div className={styles.paymentCard}>
        <div className={styles.heading}>
          <span className={styles.subtitle}>ELONA · SECURE CHECKOUT</span>
          <h1>Complete Your Order</h1>
          <p>Choose your preferred payment method</p>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.paymentButtons}>
          <PayPalScriptProvider options={paypalOptions}>
            <PayPalButtons
              style={{
                layout: "vertical",
                shape: "rect",
                label: "paypal",
                height: 48,
              }}
              onError={(error) => handlePaymentError(error, setPaymentError)}
              onCancel={() =>
                handlePaymentFailure(navigate, "Your payment was canceled.")
              }
              onInit={() => {
                console.log("PayPal Buttons initialized");
              }}
              createOrder={() => handleCreateOrder(navigate, setPaymentError)}
              onApprove={(data) =>
                handleApprove(data, navigate, setPaymentError, getCartAmount)
              }
            />
          </PayPalScriptProvider>

          {paymentError && (
            <p role="alert" className={styles.paymentError}>
              {paymentError}
            </p>
          )}
        </div>

        <div className={styles.secureMessage}>
          <span>♢</span>
          <p>Secure payment powered by PayPal</p>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;

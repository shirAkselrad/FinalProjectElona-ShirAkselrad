//paymentPage.js
//responsible for managing the PayPal payment process.
//handles payment creation, approval, recovery, errors and navigation.

import {
  createOrderReq,
  captureOrderReq,
  recoveryPaymentReq,
} from "./paymentPageReqs.js";

//PayPal configuration
export const paypalOptions = {
  clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID,
  currency: "ILS",
  intent: "capture",
};

//the message displayed when the payment status is unknown
const paymentErrorMessage =
  "We couldn't confirm your payment. " +
  "Please check your order status before trying again.";

//redirecting the client to the payment failure page
export function handlePaymentFailure(navigate, message) {
  navigate("/paymentFailure", {
    replace: true,
    state: { message },
  });
}

//handling PayPal errors
export function handlePaymentError(error, setPaymentError) {
  console.error("PayPal error:", error);
  setPaymentError(paymentErrorMessage);
}

//creating a PayPal order
export async function handleCreateOrder(navigate, setPaymentError) {
  setPaymentError("");

  try {
    const data = await createOrderReq();
    console.log("PayPal order created:", data.paypal_order_id);
    return data.paypal_order_id;
  } catch (error) {
    console.error("PayPal create order error:", error);
    handlePaymentFailure(
      navigate,
      "Unable to start payment. Please try again.",
    );
    throw error;
  }
}

//recovering the payment and handling its status
async function handlePaymentRecovery(paypalOrderId, navigate, setPaymentError) {
  try {
    return await recoveryPaymentReq(paypalOrderId);
  } catch (recoveryError) {
    console.error("Payment recovery error:", recoveryError);

    //checking if PayPal confirmed that the payment failed
    if (recoveryError.code === "PAYMENT_FAILED") {
      handlePaymentFailure(navigate, "Your payment was declined or failed.");
      return null;
    }

    //payment status is still unknown
    setPaymentError(paymentErrorMessage);
    return null;
  }
}

//redirecting the client after successful payment and updating the cart
async function handlePaymentSuccess(result, navigate, getCartAmount) {
  navigate("/paymentSuccess", {
    replace: true,
    state: {
      order_id: result.order_id,
    },
  });

  try {
    await getCartAmount();
  } catch (error) {
    console.error("Couldn't update cart:", error);
  }
}

//confirming or recovering the approved payment
export async function handleApprove(
  data,
  navigate,
  setPaymentError,
  getCartAmount,
) {
  setPaymentError("");
  let result;

  try {
    result = await captureOrderReq(data.orderID);
  } catch (error) {
    console.error("Payment confirmation error:", error);
    result = await handlePaymentRecovery(
      data.orderID,
      navigate,
      setPaymentError,
    );

    if (!result) return;
  }

  await handlePaymentSuccess(result, navigate, getCartAmount);
}

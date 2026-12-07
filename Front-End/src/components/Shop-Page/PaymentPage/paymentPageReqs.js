//paymentPageReqs.js
//responsible for sending payment requests to the server.
//handles PayPal order creation, capture and payment recovery.

//creating a PayPal order
export async function createOrderReq() {
  const response = await fetch("/api/payment/createOrder", {
    method: "POST",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Couldn't create PayPal order");
  }

  return data;
}

//capturing the approved PayPal order
export async function captureOrderReq(paypalOrderId) {
  const response = await fetch("/api/payment/captureOrder", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ paypal_order_id: paypalOrderId }),
  });

  const result = await response.json();

  if (!response.ok || !result.success)
    throw new Error(result.message || "Payment confirmation failed");

  return result;
}

//recovering the payment when its confirmation fails
export async function recoveryPaymentReq(paypalOrderId) {
  const response = await fetch("/api/payment/recoverOrder", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ paypal_order_id: paypalOrderId }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    const error = new Error(result.message || "Payment recovery failed");
    error.code = result.code;
    throw error;
  }

  return result;
}

//paypalRequests.js
//Responsible for sending requests to PayPal.
//Includes creating orders, getting order details and capturing payments.

const { getPayPalAccessToken } = require("../../../../services/paypal");

//get the PayPal order URL
const getOrderUrl = (paypalOrderId) => {
  return `${process.env.PAYPAL_BASE_URL}/v2/checkout/orders/${encodeURIComponent(paypalOrderId)}`;
};

//convert the order data to PayPal format
const formatPayPalOrder = (order) => {
  return JSON.stringify({
    intent: "CAPTURE",
    purchase_units: [
      {
        custom_id: String(order.order_id),
        amount: {
          currency_code: "ILS",
          value: Number(order.final_price).toFixed(2),
        },
      },
    ],
  });
};

//send a request to create a PayPal order
const sendPayPalOrderRequest = async (order) => {
  const accessToken = await getPayPalAccessToken();

  return fetch(`${process.env.PAYPAL_BASE_URL}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: formatPayPalOrder(order),
  });
};

//get the order details from PayPal
const getPayPalOrderDetails = (paypalOrderId, accessToken) => {
  return fetch(getOrderUrl(paypalOrderId), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
};

//capture the PayPal payment
const capturePayPalPayment = (paypalOrderId, accessToken) => {
  return fetch(`${getOrderUrl(paypalOrderId)}/capture`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      "PayPal-Request-Id": `elona-capture-${paypalOrderId}`,
    },
  });
};

module.exports = {
  sendPayPalOrderRequest,
  getPayPalOrderDetails,
  capturePayPalPayment,
};

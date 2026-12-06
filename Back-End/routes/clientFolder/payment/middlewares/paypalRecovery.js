//paypalRecovery.js
//responsible for recovering an existing PayPal payment.
//checks if the payment was completed, failed or not captured.

const { getPayPalAccessToken } = require("../../../../services/paypal");

const { getPayPalOrderDetails } = require("./paypalRequests");

const {
  sendError,
  matchesPayPalOrder,
  hasCompletedCapture,
  hasFailedCapture,
} = require("./paypalPaymentChecks");

//return a payment recovery error
const sendRecoveryError = (res, status, message, paypalStatus, code) => {
  return res.status(status).json({
    success: false,
    ...(code ? { code } : {}),
    message,
    paypal_status: paypalStatus,
    capture_completed: false,
  });
};

//return a failed payment response
const sendFailedPayment = (res, paypalStatus) => {
  return sendRecoveryError(
    res,
    422,
    "Your payment was declined or failed.",
    paypalStatus,
    "PAYMENT_FAILED",
  );
};

//check the payment recovery results
const processRecovery = (req, res, next, details, order) => {
  const paypalStatus = details.status;

  if (!matchesPayPalOrder(details, order))
    return sendRecoveryError(
      res,
      409,
      "PayPal order verification failed",
      paypalStatus,
    );

  const captures = details.purchase_units?.[0]?.payments?.captures || [];
  if (hasCompletedCapture(captures, order)) {
    req.orderId = order.order_id;
    return next();
  }

  if (hasFailedCapture(captures)) return sendFailedPayment(res, paypalStatus);

  return sendRecoveryError(
    res,
    409,
    "Payment has not been captured",
    paypalStatus,
  );
};

//recover an existing PayPal payment
const recoverPayPalOrder = async (req, res, next) => {
  const { paypal_order_id } = req.body;
  const order = req.order;

  try {
    const accessToken = await getPayPalAccessToken();
    const response = await getPayPalOrderDetails(paypal_order_id, accessToken);
    const details = await response.json();
    if (!response.ok)
      return sendError(res, 502, "Couldn't verify PayPal order");

    return processRecovery(req, res, next, details, order);
  } catch (error) {
    console.error("PayPal recovery check error: ", error);
    return sendError(res, 500, "Couldn't check payment status");
  }
};

module.exports = { recoverPayPalOrder };

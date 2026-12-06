//paypalPaymentChecks.js
//responsible for checking PayPal order and payment details.
//includes order verification and payment status checks.

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//check if the PayPal order matches the local order
const matchesPayPalOrder = (details, order) => {
  const purchaseUnit = details.purchase_units?.[0];

  return (
    details.purchase_units?.length === 1 &&
    purchaseUnit?.custom_id === String(order.order_id) &&
    purchaseUnit?.amount?.currency_code === "ILS" &&
    purchaseUnit?.amount?.value === Number(order.final_price).toFixed(2)
  );
};

//check if the order is ready for capture
const getOrderVerificationError = (response, details, order) => {
  if (!response.ok)
    return { status: 502, message: "Couldn't verify PayPal order" };

  if (!matchesPayPalOrder(details, order))
    return { status: 409, message: "PayPal order verification failed" };

  if (details.status !== "APPROVED")
    return { status: 409, message: "PayPal order is not ready for capture" };

  return null;
};

//check if the captured payment was completed
const isCaptureConfirmed = (data, order) => {
  const capture = data.purchase_units?.[0]?.payments?.captures?.[0];

  return (
    data.status === "COMPLETED" &&
    capture?.status == "COMPLETED" &&
    capture?.amount?.currency_code == "ILS" &&
    capture?.amount?.value === Number(order.final_price).toFixed(2)
  );
};

//check if there is a completed capture
const hasCompletedCapture = (captures, order) => {
  return captures.some(
    (capture) =>
      capture.status === "COMPLETED" &&
      capture.amount?.currency_code === "ILS" &&
      capture.amount?.value === Number(order.final_price).toFixed(2),
  );
};

//check if all the captures failed
const hasFailedCapture = (captures) => {
  return (
    captures.length > 0 &&
    captures.every(
      (capture) => capture.status === "DECLINED" || capture.status === "FAILED",
    )
  );
};

module.exports = {
  sendError,
  matchesPayPalOrder,
  getOrderVerificationError,
  isCaptureConfirmed,
  hasCompletedCapture,
  hasFailedCapture,
};

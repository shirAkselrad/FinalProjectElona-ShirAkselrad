//paypalOperation.js
//responsible for managing PayPal payment operations.
//includes creating orders, verifying payments and checking order status.

const { getPayPalAccessToken } = require("../../../../services/paypal");

const {
  sendPayPalOrderRequest,
  getPayPalOrderDetails,
  capturePayPalPayment,
} = require("./paypalRequests");

const {
  sendError,
  getOrderVerificationError,
  isCaptureConfirmed,
} = require("./paypalPaymentChecks");

const { recoverPayPalOrder } = require("./paypalRecovery");

//capture and check the payment
const captureVerifiedOrder = async (req, res, next, accessToken) => {
  const { paypal_order_id } = req.body;
  const order = req.order;
  const response = await capturePayPalPayment(paypal_order_id, accessToken);
  const data = await response.json();

  if (!response.ok)
    return sendError(res, 502, "Couldn't capture PayPal payment");

  if (!isCaptureConfirmed(data, order))
    return sendError(res, 409, "Payment was not confirmed as completed");

  req.orderId = order.order_id;
  next();
};

//verify the order details before capturing the payment
const verifyPayment = async (req, res, next) => {
  const { paypal_order_id } = req.body;
  const order = req.order;

  try {
    const accessToken = await getPayPalAccessToken();
    const response = await getPayPalOrderDetails(paypal_order_id, accessToken);
    const details = await response.json();
    const error = getOrderVerificationError(response, details, order);
    if (error) return sendError(res, error.status, error.message);

    return await captureVerifiedOrder(req, res, next, accessToken);
  } catch (error) {
    console.error("PayPal captureOrder error:", error);
    return sendError(res, 500, "Payment service error");
  }
};

//create a new PayPal order
const createPayPalOrder = async (req, res) => {
  try {
    const response = await sendPayPalOrderRequest(req.order);
    const data = await response.json();

    if (!response.ok) {
      console.error("PayPal create order error: ", data);
      return sendError(res, 502, "Couldn't create PayPal order");
    }

    return res.status(201).json({ success: true, paypal_order_id: data.id });
  } catch (error) {
    console.error("PayPal error:", error);
    return sendError(res, 500, "Payment service error");
  }
};

//convert the PayPal response to the system format
const formatPayPalResponse = (data) => {
  const purchaseUnit = data.purchase_units?.[0];
  const captures = purchaseUnit?.payments?.captures || [];

  return {
    success: true,
    order_id: data.id,
    status: data.status,
    custom_id: purchaseUnit?.custom_id,
    amount: purchaseUnit?.amount,
    captures: captures.map((capture) => ({
      id: capture.id,
      status: capture.status,
      amount: capture.amount,
    })),
  };
};

//check the PayPal order status
const checkPayPalOrderStatus = async (req, res) => {
  try {
    const accessToken = await getPayPalAccessToken();
    const response = await getPayPalOrderDetails(
      req.params.paypalOrderId,
      accessToken,
    );
    const data = await response.json();

    if (!response.ok)
      return sendError(res, 502, "Couldn't get PayPal order status");

    return res.status(200).json(formatPayPalResponse(data));
  } catch (error) {
    console.error("PayPal status check error:", error);
    return sendError(res, 500, "Couldn't check PayPal order");
  }
};

module.exports = {
  verifyPayment,
  createPayPalOrder,
  recoverPayPalOrder,
  checkPayPalOrderStatus,
};

//orderSummary.js
//responsible for calculating and saving the order summary.
//includes discounts, points, shipping and the final order price.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//round prices to two decimal places
const round = (value) => Number(value.toFixed(2));

//calculate the original price before discounts
const calculateOriginalTotal = (items) => {
  return items.reduce(
    (sum, item) => sum + Number(item.original_price) * Number(item.quantity),
    0,
  );
};

//calculate the general promotion discount
const calculateGeneralDiscount = (totalPrice, promotion) => {
  if (!promotion || totalPrice < Number(promotion.min_order_price)) return 0;

  return round((totalPrice * Number(promotion.discount_percentage)) / 100);
};

//calculate the amount of points to redeem
const calculatePointsUsed = (
  totalAfterPromotions,
  pointsSettings,
  clientPoints,
) => {
  const maxPoints = round(
    (totalAfterPromotions * Number(pointsSettings.max_redemption_percentage)) /
      100,
  );

  return totalAfterPromotions >= Number(pointsSettings.min_order_price)
    ? Math.min(Math.max(0, clientPoints), maxPoints)
    : 0;
};

//calculate the order prices after promotions
const calculatePromotionPrices = (req) => {
  const originalTotal = calculateOriginalTotal(req.cartItems);
  const totalPrice = Number(req.cartTotals.total_price);
  const generalDiscount = calculateGeneralDiscount(
    totalPrice,
    req.activePromotion,
  );
  const totalAfterPromotions = round(totalPrice - generalDiscount);
  const promotionsDiscount = round(originalTotal - totalAfterPromotions);

  return {
    originalTotal,
    generalDiscount,
    totalAfterPromotions,
    promotionsDiscount,
  };
};

//calculate the order prices and points used
const calculateOrderPrices = (req) => {
  const prices = calculatePromotionPrices(req);
  const pointsUsed = calculatePointsUsed(
    prices.totalAfterPromotions,
    req.pointsSettings,
    req.clientPoints,
  );

  return { ...prices, pointsUsed };
};

//prepare the order summary details
const buildOrderSummary = (req, prices) => {
  const shipping = Number(req.shippingSettings.shipping_price);
  return {
    original_total: prices.originalTotal,
    promotions_discount: prices.promotionsDiscount,
    total_after_promotions: prices.totalAfterPromotions,
    available_points: req.clientPoints,
    points_used: prices.pointsUsed,
    shipping,
    min_delivery_days: Number(req.shippingSettings.min_delivery_days),
    max_delivery_days: Number(req.shippingSettings.max_delivery_days),
    final_total: round(
      prices.totalAfterPromotions - prices.pointsUsed + shipping,
    ),
    promotion_id:
      prices.generalDiscount > 0 ? req.activePromotion.promotion_id : null,
  };
};

//calculate and save the order summary in the request
const calculateOrderSummary = (req, res, next) => {
  const prices = calculateOrderPrices(req);

  req.orderSummary = buildOrderSummary(req, prices);
  next();
};

//prepare the order summary parameters
const getOrderSummaryParams = (req) => {
  const summary = req.orderSummary;
  return [
    summary.shipping,
    summary.final_total,
    summary.points_used,
    summary.promotion_id,
    req.cartOrderId,
    req.session.user.email,
  ];
};

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//save the order summary in the DB
const saveOrderSummary = (req, res, next) => {
  const query = `
    update orders
    set shipping=?, final_price=?, points_used=?, promotion_id=?
    where order_id=? and client_email=? and status='PROCESSING'
  `;

  db.query(query, getOrderSummaryParams(req), (err, results) => {
    if (err) return sendError(res, 500, "Couldn't update final price");

    if (results.affectedRows === 0)
      return sendError(res, 404, "Processing order not found");

    req.cartTotals.final_price = req.orderSummary.final_total;
    next();
  });
};

module.exports = {
  calculateOrderSummary,
  saveOrderSummary,
};

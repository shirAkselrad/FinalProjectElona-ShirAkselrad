//orderSettings.js
//responsible for getting the settings needed for the order summary.
//includes shipping settings, points settings and the active promotion.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//get the current shipping settings
const getShippingSettings = (req, res, next) => {
  const query = `
    select shipping_price, min_delivery_days, max_delivery_days
    from shipping_settings limit 1
  `;

  db.query(query, (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get shipping settings");

    if (results.length === 0)
      return sendError(res, 404, "Shipping settings not found");

    req.shippingSettings = results[0];
    next();
  });
};

//get the current points settings
const getPointsSettings = (req, res, next) => {
  const query = `
    select min_order_price, earning_percentage, max_redemption_percentage
    from points_settings limit 1
  `;

  db.query(query, (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get points settings");

    if (results.length === 0)
      return sendError(res, 404, "Points settings not found");

    req.pointsSettings = results[0];
    next();
  });
};

//get the current active promotion
const getActivePromotion = (req, res, next) => {
  const query = `
    select * from promotions_settings
    where start_date<=now() and end_date>now()
    limit 1
  `;

  db.query(query, (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get active promotion");

    req.activePromotion = results[0] || null;
    next();
  });
};

module.exports = {
  getShippingSettings,
  getPointsSettings,
  getActivePromotion,
};

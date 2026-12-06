//OrderConfirmation.js
//responsible for preparing the order details for the confirmation email.
//builds the email using the HTML template.

const {
  emailTemplate,
  productTemplate,
  deliveryTemplate,
  pointsTemplate,
} = require("./orderConfirmationTemplate");

//replace special HTML characters
const escapeHtml = (value) => {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return characters[char];
  });
};

//format the price
const formatPrice = (value) => {
  return `₪${Number(value || 0).toFixed(2)}`;
};

//format the points
const formatPoints = (value) => {
  return Number(value).toFixed(2);
};

//format the date
const formatDate = (value) => {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  });
};

//replace template fields with their values
const fillTemplate = (template, values) => {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] ?? "");
};

//create a row for each product
const createProductsRows = (items) => {
  return items
    .map((item) =>
      fillTemplate(productTemplate, {
        product_name: escapeHtml(item.product_name),
        quantity: Number(item.quantity),
        total_price: formatPrice(item.total_price),
      }),
    )
    .join("");
};

//create the delivery details
const createDeliverySection = (order) => {
  const minDelivery = formatDate(order.min_delivery_date);
  const maxDelivery = formatDate(order.max_delivery_date);

  if (!minDelivery || !maxDelivery) return "";

  return fillTemplate(deliveryTemplate, {
    minDelivery,
    maxDelivery,
  });
};

//check if all points values are valid
const checkPoints = (order) => {
  return [
    order.points_before,
    order.points_used,
    order.points_earned,
    order.total_points,
  ].every((value) => value != null && Number.isFinite(Number(value)));
};

//create the loyalty points details
const createPointsSection = (order) => {
  if (!checkPoints(order)) return "";

  return fillTemplate(pointsTemplate, {
    points_before: formatPoints(order.points_before),
    points_used: formatPoints(order.points_used),
    points_earned: formatPoints(order.points_earned),
    total_points: formatPoints(order.total_points),
  });
};

//create the order confirmation email
function OrderConfirmation(order, items) {
  return fillTemplate(emailTemplate, {
    order_id: escapeHtml(order.order_id),
    productsRows: createProductsRows(items),
    shipping: formatPrice(order.shipping),
    final_price: formatPrice(order.final_price),
    deliverySection: createDeliverySection(order),
    pointsSection: createPointsSection(order),
  });
}

module.exports = OrderConfirmation;

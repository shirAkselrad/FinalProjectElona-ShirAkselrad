//approvedOrderEmailTemplate.js
//responsible for preparing the order update email data.
//adds the order items, totals and points to the HTML template.

const {
  refundedLabel,
  itemHTML,
  emailHTML,
} = require("./approvedOrderEmailHTML");

//replace special HTML characters
const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => {
    const chars = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return chars[char];
  });

const money = (value) => Number(value || 0).toFixed(2);
const points = (value) => Number(value || 0).toFixed(2);

//add the values to the HTML template
const fillTemplate = (template, values) => {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key]);
};

//create the HTML row of an order item
const createItemRow = (item) => {
  const refunded = item.status === "Refunded";
  const style = refunded
    ? "color:#A89A96; text-decoration:line-through;"
    : "color:#4B1426;";

  return fillTemplate(itemHTML, {
    style,
    productName: escapeHtml(item.product_name),
    refundedLabel: refunded ? refundedLabel : "",
    quantity: Number(item.quantity),
    totalPrice: money(item.total_price),
  });
};

//get the active and refunded order items
const getOrderItems = (order) => {
  return order.items
    .filter((item) => item.status === "Active" || item.status === "Refunded")
    .map(createItemRow)
    .join("");
};

//get the email text according to the order changes
const getEmailText = (canceled) => {
  return {
    title: canceled
      ? "Your Order Has Been Canceled"
      : "Your Order Has Been Updated",
    message: canceled
      ? "Your order has been successfully canceled."
      : "Your order changes have been approved. Below are your updated order details.",
    updatedLabel: canceled ? "CANCELED ORDER" : "UPDATED ORDER",
  };
};

//get the order totals and points
const getEmailTotals = (order) => {
  const sign = Number(order.total_points_change) >= 0 ? "+" : "";

  return {
    originalTotal: money(order.original_total),
    updatedTotal: money(order.updated_total),
    refundPoints: points(order.refund_points),
    returnedPoints: points(order.returned_points),
    reversedEarnedPoints: points(order.reversed_earned_points),
    totalPointsChange: sign + points(order.total_points_change),
  };
};

//create the order update email
const approvedOrderEmailTemplate = (order) => {
  return fillTemplate(emailHTML, {
    ...getEmailText(order.is_full_cancellation),
    ...getEmailTotals(order),
    orderId: escapeHtml(order.order_id),
    items: getOrderItems(order),
  });
};

module.exports = approvedOrderEmailTemplate;

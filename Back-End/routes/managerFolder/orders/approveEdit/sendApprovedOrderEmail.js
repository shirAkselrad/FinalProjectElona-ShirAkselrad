//sendApprovedOrderEmail.js
//responsible for sending an email after approving order changes.
//gets the updated order items and prepares the email details.

const { transporter } = require("../../../../services/mailer");
const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

const approvedOrderEmailTemplate = require("./approvedOrderEmailTemplate");

const itemsQuery = `
  select order_item_id, product_name, quantity,
    total_price, status, replaces_order_item_id
  from order_items
  where order_id=?
    and status in ('Active', 'Refunded')
  order by order_item_id
`;

//get the active and refunded order items
const getOrderItems = (orderId) => {
  return new Promise((resolve, reject) => {
    db.query(itemsQuery, [orderId], (err, items) => {
      if (err) return reject(err);
      resolve(items);
    });
  });
};

//get the email subject and message
const getEmailText = (orderId, canceled) => {
  const subject = canceled
    ? `ELONA | Order #${orderId} Canceled`
    : `ELONA | Order #${orderId} Updated`;

  const message = canceled
    ? `Your order #${orderId} has been canceled.`
    : `Your order #${orderId} has been updated.`;

  return { subject, message };
};

//prepare the plain text version of the email
const getPlainText = (order, message) => {
  return [
    message,
    `Original total: ${Number(order.original_total).toFixed(2)} ILS`,
    `Updated total: ${Number(order.updated_total).toFixed(2)} ILS`,
    `Total points change: ${Number(order.total_points_change).toFixed(2)}`,
  ].join("\n");
};

//prepare the email details
const getEmailOptions = (orderId, order) => {
  const { subject, message } = getEmailText(
    orderId,
    order.is_full_cancellation,
  );

  return {
    from: process.env.EMAIL_USER,
    to: order.client_email,
    subject,
    text: getPlainText(order, message),
    html: approvedOrderEmailTemplate(order),
  };
};

//send the order update email
const sendApprovedOrderEmail = async (orderId, emailSummary) => {
  const items = await getOrderItems(orderId);

  const order = {
    order_id: orderId,
    ...emailSummary,
    items,
  };

  const info = await transporter.sendMail(getEmailOptions(orderId, order));

  console.log("Order update email sent:", orderId);
  return info;
};

module.exports = sendApprovedOrderEmail;

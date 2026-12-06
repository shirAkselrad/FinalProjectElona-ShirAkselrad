//sendStatusEmail.js
//responsible for sending emails after an order status update.
//also sends a cancellation email after refund approval.

const { transporter } = require("../../../../services/mailer");
const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();
const orderStatusTemplate = require("./orderStatusTemplate");

//get the email content by order status
const getEmailContent = (order) => {
  return {
    SHIPPED: {
      subject: `ELONA | Order #${order.order_id} Shipped`,
      message:
        "Your order has been shipped! Your delivery will arrive within 5 business days. The courier will contact you shortly before arrival.",
    },
    COMPLETED: {
      subject: `ELONA | Order #${order.order_id} Completed`,
      message:
        "Thank you for shopping with ELONA! We would love to hear about your shopping experience on our website.",
    },
    CANCELED: {
      subject: `ELONA | Order #${order.order_id} Canceled`,
      message: `Your order has been canceled, and ${order.final_price} points have been credited to your ELONA account. Thank you for shopping with ELONA!`,
    },
  };
};

//prepare and send the order status email
const sendOrderStatusEmail = async (order) => {
  const emailContent = getEmailContent(order);
  const content = emailContent[order.status];

  if (!content) return;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: order.client_email,
    subject: content.subject,
    text: content.message,
    html: orderStatusTemplate(order),
  };

  return await transporter.sendMail(mailOptions);
};

//send the email and check the sending result
const sendEmail = async (order, status, next) => {
  try {
    const info = await sendOrderStatusEmail(order);
    console.log("Email status:", status);
    console.log("Accepted:", info.accepted);
  } catch (error) {
    console.error("Couldn't send order status email:", error);
  }

  next();
};

//get the order details from the DB and send the email
const getOrderAndSendEmail = (order_id, status, next) => {
  const query = "select * from orders where order_id=?";

  db.query(query, [order_id], (err, results) => {
    if (err || !results.length) {
      console.error("Couldn't get order details:", err);
      return next();
    }

    sendEmail(
      {
        ...results[0],
        status,
      },
      status,
      next,
    );
  });
};

//check the order status and send the matching email
const sendStatusEmail = (req, res, next) => {
  const { order_id } = req.params;
  const status = req.refund ? "CANCELED" : req.body.status;

  //do not send a cancellation email before refund approval
  if (status === "CANCELED" && !req.refund) return next();

  //send the refund email
  if (req.refund) {
    return sendEmail(
      {
        ...req.refund,
        order_id,
        status,
      },
      status,
      next,
    );
  }

  getOrderAndSendEmail(order_id, status, next);
};

module.exports = { sendStatusEmail };

//OrderStatusTemplate.js
//responsible for creating a responsive email based on the order status.
//includes the cancellation points and the order review link.

//email content for each order status
const content = {
  SHIPPED: {
    icon: "✦",
    title: "Your Order Is On Its Way!",
    message: "Your order has been shipped!",
    details: "The courier will contact you shortly before arrival.",
  },
  COMPLETED: {
    icon: "♡",
    title: "Thank You for Shopping with ELONA!",
    message: "Your order has been completed!",
    details:
      "We would love to hear about your shopping experience on our website.",
  },
  CANCELED: {
    icon: "✦",
    title: "Your Order Has Been Canceled",
    message: "Your order has been successfully canceled.",
    details: "We hope to welcome you back soon.",
  },
};

//cancellation points design
const cancellationTemplate = `
  <table role="presentation" width="100%"
    cellpadding="0" cellspacing="0" border="0"
    style="margin:20px 0 25px; background-color:#F6F0E9;">
    <tr>
      <td align="center" class="pointsBox"
        style="padding:25px 15px;">

        <p class="pointsLabel" style="
          color:#76503A;
          font-size:10px;
          letter-spacing:2px;
          line-height:1.7;
          margin:0 0 12px;">
          POINTS CREDITED TO YOUR ACCOUNT
        </p>

        <p class="pointsValue" style="
          color:#4B1426;
          font-family:Georgia,serif;
          font-size:34px;
          margin:0 0 8px;
          overflow-wrap:anywhere;">
          {{final_price}}
        </p>

        <p style="
          color:#76503A;
          font-size:12px;
          margin:0;">
          ELONA Points
        </p>

      </td>
    </tr>
  </table>
`;

//order review button design
const reviewTemplate = `
  <table role="presentation" cellpadding="0"
    cellspacing="0" border="0"
    align="center"
    class="reviewTable"
    style="margin:0 auto 35px;">
    <tr>
      <td align="center" bgcolor="#4B1426"
        style="background-color:#4B1426;">

        <a href="{{reviewLink}}"
          class="reviewButton"
          style="
            display:block;
            padding:15px 30px;
            color:#F6F0E9;
            text-decoration:none;
            font-size:11px;
            letter-spacing:2px;
            line-height:1.6;
            font-family:Arial,sans-serif;">
          RATE YOUR EXPERIENCE
        </a>

      </td>
    </tr>
  </table>
`;

//order status email design
const emailTemplate = `
  <!DOCTYPE html>
  <html lang="en">

    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">

      <title>ELONA | Order Update</title>

      <style>
        @media only screen and (max-width:600px) {
          .emailWrapper {
            padding:20px 10px !important;
          }

          .emailCard {
            width:100% !important;
          }

          .emailHeader {
            padding:30px 15px !important;
          }

          .brandTitle {
            font-size:30px !important;
            letter-spacing:5px !important;
          }

          .brandSubtitle {
            font-size:9px !important;
            letter-spacing:1px !important;
          }

          .emailContent {
            padding:30px 20px !important;
          }

          .statusIcon {
            font-size:26px !important;
          }

          .statusTitle {
            font-size:22px !important;
          }

          .orderNumber {
            letter-spacing:1px !important;
            margin-bottom:24px !important;
          }

          .emailMessage {
            font-size:14px !important;
            margin-top:24px !important;
          }

          .emailDetails {
            font-size:13px !important;
          }

          .pointsBox {
            padding:20px 12px !important;
          }

          .pointsLabel {
            letter-spacing:1px !important;
          }

          .pointsValue {
            font-size:28px !important;
          }

          .reviewTable {
            width:100% !important;
            margin-bottom:25px !important;
          }

          .reviewButton {
            padding:15px 12px !important;
            font-size:11px !important;
            letter-spacing:1px !important;
          }

          .footerText {
            font-size:12px !important;
          }

          .footerSignature {
            font-size:9px !important;
            letter-spacing:1px !important;
          }
        }

        @media only screen and (max-width:360px) {
          .emailWrapper {
            padding:15px 5px !important;
          }

          .emailHeader {
            padding:25px 10px !important;
          }

          .brandTitle {
            font-size:27px !important;
            letter-spacing:4px !important;
          }

          .emailContent {
            padding:25px 12px !important;
          }

          .statusTitle {
            font-size:20px !important;
          }

          .pointsValue {
            font-size:25px !important;
          }

          .reviewButton {
            padding:14px 8px !important;
            letter-spacing:0.5px !important;
          }
        }
      </style>

    </head>

    <body style="
      margin:0;
      padding:0;
      background-color:#F6F0E9;">

      <table role="presentation" width="100%"
        cellpadding="0" cellspacing="0" border="0"
        style="
          background-color:#F6F0E9;
          font-family:Arial,sans-serif;">

        <tr>
          <td align="center" class="emailWrapper"
            style="padding:35px 12px;">

            <table role="presentation" width="100%"
              cellpadding="0" cellspacing="0" border="0"
              class="emailCard"
              style="
                max-width:560px;
                background-color:#FFFFFF;">

              <!-- HEADER -->

              <tr>
                <td align="center" bgcolor="#4B1426"
                  class="emailHeader"
                  style="
                    background-color:#4B1426;
                    padding:38px 20px;">

                  <h1 class="brandTitle" style="
                    color:#F6F0E9;
                    font-family:Georgia,serif;
                    font-size:36px;
                    font-weight:400;
                    letter-spacing:7px;
                    margin:0;">
                    ELONA
                  </h1>

                  <p class="brandSubtitle" style="
                    color:#E8C4A3;
                    font-size:10px;
                    letter-spacing:2px;
                    line-height:1.8;
                    margin:12px 0 0;">
                    EXCLUSIVE FASHION FOR STRONG WOMEN
                  </p>

                </td>
              </tr>

              <!-- ORDER UPDATE -->

              <tr>
                <td align="center" class="emailContent"
                  style="padding:40px 30px;">

                  <p style="
                    color:#B88C91;
                    font-size:10px;
                    letter-spacing:3px;
                    margin:0 0 20px;">
                    ORDER UPDATE
                  </p>

                  <p class="statusIcon" style="
                    color:#B88C91;
                    font-size:30px;
                    margin:0 0 18px;">
                    {{icon}}
                  </p>

                  <h2 class="statusTitle" style="
                    color:#4B1426;
                    font-family:Georgia,serif;
                    font-size:24px;
                    font-weight:400;
                    line-height:1.4;
                    margin:0 0 12px;
                    overflow-wrap:anywhere;">
                    {{title}}
                  </h2>

                  <p class="orderNumber" style="
                    color:#9C8581;
                    font-size:11px;
                    letter-spacing:2px;
                    margin:0 0 30px;
                    overflow-wrap:anywhere;">
                    ORDER #{{order_id}}
                  </p>

                  <div style="
                    border-top:1px solid #E8D8D2;
                    width:100%;">
                  </div>

                  <p class="emailMessage" style="
                    color:#51453E;
                    font-size:15px;
                    line-height:1.8;
                    margin:30px 0 15px;">
                    {{message}}
                  </p>

                  <!-- CANCELLATION POINTS -->

                  {{cancellationSection}}

                  <p class="emailDetails" style="
                    color:#76503A;
                    font-size:14px;
                    line-height:1.9;
                    margin:15px 0 30px;">
                    {{details}}
                  </p>

                  <!-- ORDER REVIEW -->

                  {{reviewSection}}

                  <div style="
                    border-top:1px solid #E8D8D2;
                    width:100%;">
                  </div>

                  <!-- FOOTER -->

                  <p class="footerText" style="
                    color:#51453E;
                    font-size:13px;
                    line-height:1.7;
                    margin:28px 0 12px;">
                    Thank you for choosing ELONA.
                  </p>

                  <p class="footerSignature" style="
                    color:#9A737A;
                    font-size:10px;
                    letter-spacing:2px;
                    line-height:1.8;
                    margin:0;">
                    WITH LOVE, THE ELONA TEAM
                  </p>

                </td>
              </tr>
            </table>

          </td>
        </tr>
      </table>
    </body>
  </html>
`;

//replace template fields with their values
const fillTemplate = (template, values) => {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
};

//create the cancellation points section
const createCancellationSection = (order) => {
  if (order.status !== "CANCELED") return "";

  return fillTemplate(cancellationTemplate, {
    final_price: order.final_price,
  });
};

//create the order review button
const createReviewSection = (order) => {
  if (order.status !== "COMPLETED") return "";

  const reviewLink = `${process.env.FRONTEND_URL}/orderReview?order_id=${order.order_id}`;

  return fillTemplate(reviewTemplate, { reviewLink });
};

//create the order status email
const OrderStatusTemplate = (order) => {
  const details = content[order.status];

  if (!details) return "";

  return fillTemplate(emailTemplate, {
    icon: details.icon,
    title: details.title,
    order_id: order.order_id,
    message: details.message,
    details: details.details,
    cancellationSection: createCancellationSection(order),
    reviewSection: createReviewSection(order),
  });
};

module.exports = OrderStatusTemplate;

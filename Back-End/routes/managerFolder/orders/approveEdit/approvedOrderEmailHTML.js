//approvedOrderEmailHTML.js
//contains the responsive HTML design of the order update email and its items.

const refundedLabel = `
  <p class="refundedLabel" style="
    margin:5px 0 0;
    color:#B88C91;
    font-size:10px;
    letter-spacing:1px;
  ">
    REFUNDED
  </p>
`;

const itemHTML = `
  <tr>
    <td class="productCell" style="
      padding:13px 8px;
      border-bottom:1px solid #E8D8D2;
      overflow-wrap:anywhere;
      word-wrap:break-word;
    ">
      <span style="{{style}}">
        {{productName}}
      </span>

      {{refundedLabel}}
    </td>

    <td align="center" class="productCell" style="
      padding:13px 8px;
      border-bottom:1px solid #E8D8D2;
    ">
      <span style="{{style}}">
        {{quantity}}
      </span>
    </td>

    <td align="right" class="productCell" style="
      padding:13px 8px;
      border-bottom:1px solid #E8D8D2;
      white-space:nowrap;
    ">
      <span style="{{style}}">
        {{totalPrice}}₪
      </span>
    </td>
  </tr>
`;

const emailHTML = `
  <!DOCTYPE html>
  <html lang="en">

    <head>
      <meta charset="UTF-8">
      <meta name="viewport"
        content="width=device-width, initial-scale=1.0">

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
            padding:28px 18px !important;
          }

          .mainTitle {
            font-size:22px !important;
          }

          .orderNumber {
            letter-spacing:1px !important;
          }

          .emailMessage {
            font-size:13px !important;
          }

          .sectionTitle {
            font-size:18px !important;
          }

          .productsTable {
            font-size:11px !important;
          }

          .productCell,
          .productHeading {
            padding:10px 4px !important;
          }

          .refundedLabel {
            font-size:9px !important;
            letter-spacing:0.5px !important;
          }

          .totalBox {
            padding:18px 8px !important;
          }

          .totalLabel {
            font-size:9px !important;
            letter-spacing:0.5px !important;
          }

          .totalValue {
            font-size:19px !important;
          }

          .pointsTable {
            font-size:11px !important;
          }

          .pointsTotalLabel {
            font-size:11px !important;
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
            padding:22px 10px !important;
          }

          .mainTitle {
            font-size:20px !important;
          }

          .sectionTitle {
            font-size:17px !important;
          }

          .productCell,
          .productHeading {
            padding:8px 3px !important;
          }

          .totalBox {
            padding:15px 5px !important;
          }

          .totalValue {
            font-size:17px !important;
          }

          .pointsTotalLabel {
            font-size:10px !important;
          }
        }
      </style>
    </head>

    <body style="
      margin:0;
      padding:0;
      background-color:#F6F0E9;
    ">

      <table role="presentation" width="100%"
        cellpadding="0" cellspacing="0" border="0"
        style="
          background-color:#F6F0E9;
          font-family:Arial,sans-serif;
        ">

        <tr>
          <td align="center" class="emailWrapper"
            style="padding:35px 12px;">

            <table role="presentation" width="100%"
              cellpadding="0" cellspacing="0" border="0"
              class="emailCard"
              style="
                max-width:560px;
                background-color:#FFFFFF;
              ">

              <!-- Header -->

              <tr>
                <td align="center" class="emailHeader"
                  bgcolor="#4B1426"
                  style="
                    background-color:#4B1426;
                    padding:38px 20px;
                  ">

                  <h1 class="brandTitle" style="
                    color:#F6F0E9;
                    font-family:Georgia,serif;
                    font-size:36px;
                    font-weight:400;
                    letter-spacing:7px;
                    margin:0;
                  ">
                    ELONA
                  </h1>

                  <p class="brandSubtitle" style="
                    color:#E8C4A3;
                    font-size:10px;
                    letter-spacing:2px;
                    line-height:1.8;
                    margin:12px 0 0;
                  ">
                    EXCLUSIVE FASHION FOR STRONG WOMEN
                  </p>

                </td>
              </tr>

              <!-- Content -->

              <tr>
                <td class="emailContent"
                  style="padding:35px 28px;">

                  <p align="center" style="
                    color:#B88C91;
                    font-size:10px;
                    letter-spacing:3px;
                    margin:0 0 16px;
                  ">
                    ORDER UPDATE
                  </p>

                  <h2 align="center" class="mainTitle" style="
                    color:#4B1426;
                    font-family:Georgia,serif;
                    font-size:24px;
                    font-weight:400;
                    line-height:1.4;
                    margin:0 0 12px;
                    overflow-wrap:anywhere;
                  ">
                    {{title}}
                  </h2>

                  <p align="center" class="orderNumber" style="
                    color:#9C8581;
                    font-size:11px;
                    letter-spacing:2px;
                    margin:0 0 28px;
                    overflow-wrap:anywhere;
                  ">
                    ORDER #{{orderId}}
                  </p>

                  <p class="emailMessage" style="
                    color:#51453E;
                    font-size:14px;
                    line-height:1.8;
                    margin:0 0 28px;
                    overflow-wrap:anywhere;
                  ">
                    {{message}}
                  </p>

                  <!-- Products -->

                  <h3 class="sectionTitle" style="
                    color:#4B1426;
                    font-family:Georgia,serif;
                    font-size:19px;
                    font-weight:400;
                    margin:0 0 15px;
                  ">
                    Order Items
                  </h3>

                  <table width="100%" cellpadding="0"
                    cellspacing="0"
                    class="productsTable"
                    style="
                      font-size:12px;
                      border-collapse:collapse;
                      table-layout:fixed;
                    ">

                    <tr style="background-color:#F6F0E9;">

                      <th align="left" width="50%"
                        scope="col"
                        class="productHeading"
                        style="
                          padding:12px 8px;
                          color:#76503A;
                        ">
                        PRODUCT
                      </th>

                      <th align="center" width="15%"
                        scope="col"
                        class="productHeading"
                        style="
                          padding:12px 8px;
                          color:#76503A;
                        ">
                        QTY
                      </th>

                      <th align="right" width="35%"
                        scope="col"
                        class="productHeading"
                        style="
                          padding:12px 8px;
                          color:#76503A;
                        ">
                        TOTAL
                      </th>

                    </tr>

                    {{items}}

                  </table>

                  <!-- Totals -->

                  <table width="100%" cellpadding="0"
                    cellspacing="0"
                    style="
                      margin-top:30px;
                      background-color:#F6F0E9;
                      table-layout:fixed;
                    ">

                    <tr>
                      <td align="center" width="50%"
                        class="totalBox"
                        style="
                          padding:22px 10px;
                          border-right:1px solid #E8D8D2;
                        ">

                        <p class="totalLabel" style="
                          color:#76503A;
                          font-size:10px;
                          letter-spacing:1px;
                          line-height:1.6;
                          margin:0 0 10px;
                        ">
                          ORIGINAL ORDER
                        </p>

                        <p class="totalValue" style="
                          color:#4B1426;
                          font-family:Georgia,serif;
                          font-size:22px;
                          margin:0;
                          overflow-wrap:anywhere;
                        ">
                          {{originalTotal}}₪
                        </p>

                      </td>

                      <td align="center" width="50%"
                        class="totalBox"
                        style="padding:22px 10px;">

                        <p class="totalLabel" style="
                          color:#76503A;
                          font-size:10px;
                          letter-spacing:1px;
                          line-height:1.6;
                          margin:0 0 10px;
                        ">
                          {{updatedLabel}}
                        </p>

                        <p class="totalValue" style="
                          color:#4B1426;
                          font-family:Georgia,serif;
                          font-size:22px;
                          margin:0;
                          overflow-wrap:anywhere;
                        ">
                          {{updatedTotal}}₪
                        </p>

                      </td>
                    </tr>
                  </table>

                  <!-- Loyalty points -->

                  <h3 class="sectionTitle" style="
                    color:#4B1426;
                    font-family:Georgia,serif;
                    font-size:19px;
                    font-weight:400;
                    margin:30px 0 15px;
                  ">
                    Loyalty Points Summary
                  </h3>

                  <table width="100%" cellpadding="0"
                    cellspacing="0"
                    class="pointsTable"
                    style="
                      font-size:12px;
                      color:#76503A;
                    ">

                    <tr>
                      <td style="padding:9px 10px 9px 0;">
                        Refund Points
                      </td>

                      <td align="right" style="
                        padding:9px 0;
                        white-space:nowrap;
                      ">
                        +{{refundPoints}}
                      </td>
                    </tr>

                    <tr>
                      <td style="padding:9px 10px 9px 0;">
                        Returned Points
                      </td>

                      <td align="right" style="
                        padding:9px 0;
                        white-space:nowrap;
                      ">
                        +{{returnedPoints}}
                      </td>
                    </tr>

                    <tr>
                      <td style="padding:9px 10px 9px 0;">
                        Reversed Earned Points
                      </td>

                      <td align="right" style="
                        padding:9px 0;
                        white-space:nowrap;
                      ">
                        -{{reversedEarnedPoints}}
                      </td>
                    </tr>

                    <tr>
                      <td class="pointsTotalLabel" style="
                        padding:16px 10px 16px 0;
                        border-top:1px solid #D8B8B5;
                        font-weight:bold;
                        color:#4B1426;
                      ">
                        TOTAL POINTS CHANGE
                      </td>

                      <td align="right" style="
                        padding:16px 0;
                        border-top:1px solid #D8B8B5;
                        font-weight:bold;
                        color:#4B1426;
                        white-space:nowrap;
                      ">
                        {{totalPointsChange}}
                      </td>
                    </tr>

                  </table>

                  <!-- Footer -->

                  <div style="
                    border-top:1px solid #E8D8D2;
                    margin-top:25px;
                  "></div>

                  <p align="center" class="footerText" style="
                    color:#51453E;
                    font-size:13px;
                    line-height:1.7;
                    margin:28px 0 12px;
                  ">
                    Thank you for choosing ELONA.
                  </p>

                  <p align="center" class="footerSignature" style="
                    color:#9A737A;
                    font-size:10px;
                    letter-spacing:2px;
                    line-height:1.8;
                    margin:0;
                  ">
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

module.exports = { refundedLabel, itemHTML, emailHTML };

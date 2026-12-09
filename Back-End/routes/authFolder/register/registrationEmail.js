//registrationEmail.js
//responsible for sending a registration confirmation email to a new user.
//defines the responsive registration email template.

const { transporter } = require("../../../services/mailer");

//registration email design
const registrationTemplate = `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">

      <style>
        @media only screen and (max-width: 600px) {
          .emailContainer {
            padding: 30px 15px !important;
          }

          .emailTitle {
            font-size: 24px !important;
            letter-spacing: 1px !important;
          }

          .emailText {
            font-size: 14px !important;
          }

          .emailFooter {
            font-size: 11px !important;
          }
        }

        @media only screen and (max-width: 360px) {
          .emailContainer {
            padding: 25px 10px !important;
          }

          .emailTitle {
            font-size: 21px !important;
          }
        }
      </style>
    </head>

    <body style="
      margin: 0;
      padding: 0;
      background-color: #fbf8f5;
    ">
      <table
        role="presentation"
        width="100%"
        cellspacing="0"
        cellpadding="0"
        border="0"
        style="background-color: #fbf8f5;"
      >
        <tr>
          <td align="center" class="emailContainer" style="
            font-family: Georgia, serif;
            padding: 40px 20px;
            text-align: center;
          ">
            <h1 class="emailTitle" style="
              color: #4b1426;
              font-size: 28px;
              font-weight: 400;
              letter-spacing: 2px;
              margin: 0 0 30px;
            ">
              WELCOME TO ELONA
            </h1>

            <p class="emailText" style="
              color: #80606b;
              font-size: 16px;
              line-height: 1.7;
              overflow-wrap: anywhere;
            ">
              Hello {{fullName}},
            </p>

            <p class="emailText" style="
              color: #80606b;
              font-size: 15px;
              line-height: 1.8;
            ">
              Your account has been created successfully.
            </p>

            <div style="
              margin: 30px 0;
              color: #d8afa6;
              font-size: 20px;
            ">
              ◆
            </div>

            <p class="emailFooter" style="
              color: #4b1426;
              font-size: 13px;
              letter-spacing: 1px;
              line-height: 1.7;
            ">
              Exclusive fashion for strong women
            </p>
          </td>
        </tr>
      </table>
    </body>
  </html>
`;

//send a registration confirmation email
async function sendRegisterationMail(email, fullName) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Welcome to ELONA",
    html: registrationTemplate.replace("{{fullName}}", () => fullName),
  });
}

module.exports = { sendRegisterationMail };

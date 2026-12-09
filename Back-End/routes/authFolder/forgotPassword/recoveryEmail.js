//recoveryEmail.js
//responsible for sending a password recovery code to the user's email.
//defines the responsive password recovery email template.

const { transporter } = require("../../../services/mailer");

//recovery email design
const recoveryTemplate = `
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
            font-size: 25px !important;
            letter-spacing: 1px !important;
            margin-bottom: 24px !important;
          }

          .emailText {
            font-size: 14px !important;
          }

          .codeBox {
            padding: 16px 10px !important;
          }

          .recoveryCode {
            font-size: 24px !important;
            letter-spacing: 5px !important;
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
            font-size: 22px !important;
          }

          .recoveryCode {
            font-size: 22px !important;
            letter-spacing: 3px !important;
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
              font-size: 30px;
              font-weight: 400;
              letter-spacing: 2px;
              margin: 0 0 30px;
            ">
              Password Recovery
            </h1>

            <p class="emailText" style="
              color: #80606b;
              font-size: 16px;
              overflow-wrap: anywhere;
            ">
              Hello {{fullName}},
            </p>

            <p class="emailText" style="
              color: #80606b;
              font-size: 15px;
              line-height: 1.8;
            ">
              Use the following code to reset your password:
            </p>

            <table
              role="presentation"
              width="100%"
              cellspacing="0"
              cellpadding="0"
              border="0"
              align="center"
              style="
                max-width: 320px;
                margin: 30px auto;
              "
            >
              <tr>
                <td class="codeBox" align="center" style="
                  padding: 20px;
                  background-color: #f6f0e9;
                  border: 1px solid #e2cdd2;
                ">
                  <span class="recoveryCode" style="
                    color: #4b1426;
                    font-family: Arial, sans-serif;
                    font-size: 28px;
                    font-weight: 600;
                    letter-spacing: 7px;
                  ">
                    {{code}}
                  </span>
                </td>
              </tr>
            </table>

            <p style="
              color: #9d6578;
              font-size: 12px;
              line-height: 1.8;
            ">
              This code will expire in 5 minutes.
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

//add the user name and recovery code to the template
const createRecoveryEmail = (fullName, code) => {
  const values = {
    fullName,
    code: code.join(""),
  };

  return recoveryTemplate.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
};

//send the recovery code to the user's email
async function sendRecoveryCode(email, fullName, code) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Password Recovery - ELONA",
    html: createRecoveryEmail(fullName, code),
  });
}

module.exports = { sendRecoveryCode };

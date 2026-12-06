//paypal.js
//Responsible for connecting to PayPal using the client ID and secret.
//Sends an authentication request and gets the access token.

//converting PayPal credentials to Base64 format
const formatPayPalCredentials = () => {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  if (!clientId || !clientSecret || !process.env.PAYPAL_BASE_URL)
    throw new Error("Missing PayPal env variables");

  return Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
};

//sending an authentication request to PayPal
const sendPayPalTokenRequest = (credentials) => {
  return fetch(`${process.env.PAYPAL_BASE_URL}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
};

//getting the access token from PayPal
async function getPayPalAccessToken() {
  const credentials = formatPayPalCredentials();
  const response = await sendPayPalTokenRequest(credentials);

  if (!response.ok) {
    throw new Error(`PayPal authentication failed: ${response.status}`);
  }

  const data = await response.json();
  return data.access_token;
}

module.exports = { getPayPalAccessToken };

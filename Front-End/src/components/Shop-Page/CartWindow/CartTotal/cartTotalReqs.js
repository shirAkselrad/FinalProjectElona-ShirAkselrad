//cartTotalReqs.js
//responsible for sending checkout requests to the server.
//returns the checkout response and its data.

//sending the checkout request to the server
export async function startCheckoutReq() {
  const response = await fetch("/api/cart/startCheckout", {
    method: "PUT",
  });

  const data = await response.json();

  return { response, data };
}

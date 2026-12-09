//cartReqs.js
//responsible for sending shopping cart requests to the server.
//handles cart retrieval, quantity updates and product removal.

//getting all cart information from the server
export async function getCartReq() {
  const response = await fetch("/api/cart/getCart", {
    method: "GET",
  });

  if (!response.ok)
    throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

//updating the product quantity in the cart
export async function updateQuantityReq(product_id, newQuantity) {
  const response = await fetch("/api/cart/updateQuantity", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product_id: product_id,
      quantity: newQuantity,
    }),
  });

  if (!response.ok)
    throw new Error(`HTTP error! status: ${response.status}`);
}

//removing a product from the cart
export async function removeProductReq(product_id) {
  const response = await fetch("/api/cart/removeProduct", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ product_id }),
  });

  if (!response.ok)
    throw new Error(`HTTP error! status: ${response.status}`);
}
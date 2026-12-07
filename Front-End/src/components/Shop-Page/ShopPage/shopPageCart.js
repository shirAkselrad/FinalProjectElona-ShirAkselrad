//shopPageCart.js
//responsible for handling the shop add-to-cart operation.
//refreshes the cart amount and displays success or error messages.

import { initialPopup } from "./shopPage.js";
import { addToCartReq } from "./shopPageReqs.js";

//displaying an automatically closing success message
function showAddToCartMessage(setPopup) {
  setPopup({
    show: true,
    message: "Product added to your cart!",
    type: "success",
    autoClose: true,
  });
}

//displaying an error message when adding a product to the cart fails
function showCartError(setPopup, message) {
  setPopup({
    ...initialPopup,
    show: true,
    message,
    type: "error",
  });
}

//adding a product to the cart and refreshing the cart amount
export async function handleAddToCart(product, quantity, cartData) {
  const { selectedProduct, setSelectedProduct, getCartAmount, setPopup } =
    cartData;

  try {
    const { response, data } = await addToCartReq(product, quantity);
    if (!response.ok || !data.success) {
      showCartError(setPopup, data.message);
      return;
    }

    await getCartAmount();
    if (selectedProduct) setSelectedProduct(null);
    else showAddToCartMessage(setPopup);
  } catch (error) {
    console.error("Error adding product to cart: ", error);
    showCartError(setPopup, "Couldn't connect to the server");
  }
}

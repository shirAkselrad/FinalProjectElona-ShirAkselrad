//Cart.jsx
//responsible for displaying and managing the shopping cart.
//handles cart state, product operations and cart information refresh.

import styles from "./cart.module.css";
import { useEffect, useState } from "react";
import Amount from "../Amount/Amount.jsx";
import Line from "../CartLine/Line/Line.jsx";
import CartTotal from "../CartTotal/CartTotal.jsx";
import { useCart } from "../../../../context/CartContext.jsx";
import { getCartReq, updateQuantityReq, removeProductReq } from "./cartReqs.js";

//managing and displaying the shopping cart
function Cart({ onClose }) {
  //all cart info
  const [cart, setCart] = useState({
    order_id: null,
    items: [],
    total_items: 0,
    total_price: 0,
  });

  //getting the total number of items from the cart context
  const { getCartAmount } = useCart();

  //getting all cart information
  async function getCart() {
    try {
      const data = await getCartReq();
      setCart(data);
    } catch (error) {
      console.error("Error getting cart:", error);
    }
  }

  //loading the cart when the component mounts
  useEffect(() => {
    getCart();
  }, []);

  //updates the product quantity and refreshes the cart information
  async function updateQuantity(product_id, newQuantity) {
    try {
      await updateQuantityReq(product_id, newQuantity);

      //refreshing the FE
      await getCart();
      await getCartAmount();
    } catch (error) {
      console.error("Error updating product quantity: ", error);
    }
  }

  //removes a product from the cart and refreshes the cart information
  async function removeProduct(product_id) {
    try {
      await removeProductReq(product_id);

      //refreshing the FE
      await getCart();
      await getCartAmount();
    } catch (error) {
      console.error("Error removing product from cart: ", error);
    }
  }

  return (
    <div className={styles.cart}>
      <Amount amount={cart.total_items} onClose={onClose} />

      <div className={styles.products}>
        {cart.items.map((product) => (
          <Line
            key={product.product_id}
            product_id={product.product_id}
            image={product.image}
            name={product.product_name}
            price={product.original_price}
            discount={product.discount}
            quantity={product.quantity}
            onQuantityChange={updateQuantity}
            onRemoveProduct={removeProduct}
          />
        ))}
      </div>

      <CartTotal
        total={Number(cart.total_price)}
        disabled={Number(cart.total_items) === 0}
        onClose={onClose}
      />
    </div>
  );
}

export default Cart;

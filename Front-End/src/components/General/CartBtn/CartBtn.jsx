//CartBtn.jsx
//responsible for displaying the cart button and the total amount of items.
//also handles opening and closing the cart popup.

import { FiShoppingBag } from "react-icons/fi";
import { useState } from "react";
import { useCart } from "../../../context/CartContext.jsx";
import Cart from "../../Shop-Page/CartWindow/Cart/Cart.jsx";
import styles from "./cartBtn.module.css";

function CartBtn() {
  const [showCart, setShowCart] = useState(false);
  const { totalItems, getCartAmount } = useCart();

  //open the cart and refresh the cart amount
  function handleOpenCart() {
    getCartAmount();
    setShowCart(true);
  }

  //close the cart and refresh the cart amount
  function handleCloseCart() {
    getCartAmount();
    setShowCart(false);
  }

  return (
    <div>
      {/*cart button and items count*/}
      <button
        type="button"
        className={styles.cart}
        onClick={handleOpenCart}
        aria-label={`Shopping cart, ${totalItems} items`}
        aria-expanded={showCart}
      >
        <FiShoppingBag />

        {totalItems > 0 && (
          <span className={styles.cartCount}>{totalItems}</span>
        )}
      </button>

      {/*display the cart popup*/}
      {showCart && (
        <div className={styles.overlay} onClick={handleCloseCart}>
          <div onClick={(e) => e.stopPropagation()}>
            <Cart onClose={handleCloseCart} />
          </div>
        </div>
      )}
    </div>
  );
}

export default CartBtn;

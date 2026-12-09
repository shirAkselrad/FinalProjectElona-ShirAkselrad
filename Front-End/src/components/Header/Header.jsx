//Header.jsx
//responsible for displaying the website header.
//displays navigation options according to the user's role.

import styles from "./header.module.css";
import AboutUs from "../General/aboutUs/AboutUs.jsx";
import Welcome from "../Login-Page/Welcome/Welcome.jsx";
import CartBtn from "../General/CartBtn/CartBtn.jsx";
import Login from "../General/LoginBtn/LoginBtn.jsx";
import SignIn from "../General/SignInBtn/SignInBtn.jsx";
import Logout from "../General/Logout/Logout.jsx";
import Logo from "../General/Logo/Logo.jsx";
import ShopBtn from "../General/ShopBtn/ShopBtn.jsx";
import UserBtn from "../General/UserBtn/UserBtn.jsx";
import CustomerReviewsBtn from "../General/CustomerReviewsBtn/CustomerReviewsBtn.jsx";
import useHeader from "./useHeader.js";

function Header() {
  const {
    user,
    logout,
    isCustomerOrGuest,
    showBackToSystem,
    backToSystem,
    openMyAccount,
  } = useHeader();

  return (
    <div>
      <header className={styles.header}>
        {/*left navigation area*/}
        <div className={styles.left}>
          <AboutUs />

          <span className={styles.diamond} />

          <ShopBtn />

          {isCustomerOrGuest && (
            <div className={styles.navigationGroup}>
              <span className={styles.diamond} />

              <CustomerReviewsBtn />
            </div>
          )}

          {showBackToSystem && (
            <div>
              <span className={styles.diamond} />

              <button
                type="button"
                onClick={backToSystem}
                className={styles.systemBtn}
              >
                {user.role === "Manager" ? "Manager" : "Employee"}
              </button>
            </div>
          )}
        </div>

        {/*store logo*/}
        <div className={styles.center}>
          <Logo />
        </div>

        {/*right navigation area*/}
        <div className={styles.right}>
          {isCustomerOrGuest && <CartBtn />}

          <span className={styles.diamond} />

          <Welcome name={user?.firstName} />

          <span className={styles.diamond} />

          {user && <UserBtn onClick={openMyAccount} />}

          {!user && (
            <div>
              <Login />

              <span className={styles.diamond} />

              <SignIn />
            </div>
          )}
          <span className={styles.diamond} />
          {user && <Logout out={logout} />}
        </div>
      </header>
    </div>
  );
}

export default Header;

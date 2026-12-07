//AuthLayout.jsx
//wraps authentication pages with the shared footer.

import { Outlet } from "react-router-dom";
import Footer from "../../components/Footer/Footer.jsx";
import styles from "./authLayout.module.css";

//displays the authentication layout.
function AuthLayout() {
  return (
    <div className={styles.authLayout}>
      <div className={styles.authContent}>
        <Outlet />
      </div>

      <Footer />
    </div>
  );
}

export default AuthLayout;

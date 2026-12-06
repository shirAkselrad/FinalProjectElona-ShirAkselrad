//Logo.jsx
//responsible for displaying the store logo and slogan.
//allows navigation to the home page.

import styles from "./logo.module.css";
import logo from "../../../assets/Logo-Elona.png";
import { Link } from "react-router-dom";

function Logo() {
  return (
    <div className={styles.logoContainer}>
      <Link to="/" className={styles.logo}>
        <img src={logo} alt="ELONA" className={styles.logoImage} />

        <span className={styles.slogan}>
          EXCLUSIVE FASHION FOR STRONG WOMEN
        </span>
      </Link>
    </div>
  );
}

export default Logo;

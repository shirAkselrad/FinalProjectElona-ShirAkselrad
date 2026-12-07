//SignInBtn.jsx
//responsible for navigating to the registration page.

import styles from "./signInBtn.module.css";
import { Link } from "react-router-dom";

function SignInBtn() {
  return (
    <Link to="/registerPage" className={styles.signIn}>
      SIGN IN
    </Link>
  );
}

export default SignInBtn;

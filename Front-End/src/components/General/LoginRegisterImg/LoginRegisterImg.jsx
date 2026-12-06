//LoginRegisterImg.jsx
//responsible for displaying the image on the authentication pages.

import styles from "./loginRegisterImg.module.css";
import loginImg from "../../../assets/LoginSignInPicture.png";

function LoginRegisterImg() {
  return (
    <div className={styles.container}>
      <img
        src={loginImg}
        alt="ELONA - Exclusive Fashion for Strong Women"
        className={styles.image}
      />
    </div>
  );
}

export default LoginRegisterImg;

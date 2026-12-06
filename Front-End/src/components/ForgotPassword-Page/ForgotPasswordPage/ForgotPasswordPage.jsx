//ForgotPasswordPage.jsx
//responsible for displaying the forgot password page.
//includes the authentication image and the forgot password form.

import styles from "./forgotPasswordPage.module.css";
import LoginRegisterImg from "../../General/LoginRegisterImg/LoginRegisterImg.jsx";
import ForgotPasswordForm from "../ForgotPasswordForm/ForgotPasswordForm.jsx";

function ForgotPasswordPage() {
  return (
    <main className={styles.forgotPasswordPage}>
      {/*authentication image*/}
      <section className={styles.imageSide}>
        <LoginRegisterImg />
      </section>

      {/*forgot password form*/}
      <section className={styles.formSide}>
        <ForgotPasswordForm />
      </section>
    </main>
  );
}

export default ForgotPasswordPage;

//ResetPasswordPage.jsx
//responsible for displaying the password reset page.
//combines the authentication image and password reset form.

import styles from "./resetPasswordPage.module.css";

import LoginRegisterImg from "../../General/LoginRegisterImg/LoginRegisterImg.jsx";
import ResetPasswordForm from "../ResetPasswordForm/ResetPasswordForm.jsx";

//displaying the password reset page
function ResetPasswordPage() {
  return (
    <main className={styles.resetPasswordPage}>
      <section className={styles.imageSide}>
        <LoginRegisterImg />
      </section>

      <section className={styles.formSide}>
        <ResetPasswordForm />
      </section>
    </main>
  );
}

export default ResetPasswordPage;

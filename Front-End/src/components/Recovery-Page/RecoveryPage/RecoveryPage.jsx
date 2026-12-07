//RecoveryPage.jsx
//responsible for displaying the password recovery page.
//combines the authentication image and recovery verification form.

import styles from "./recoveryPage.module.css";

import LoginRegisterImg from "../../General/LoginRegisterImg/LoginRegisterImg.jsx";
import RecoveryForm from "../RecoveryForm/RecoveryForm.jsx";

//displaying the password recovery page
function RecoveryPage() {
  return (
    <main className={styles.recoveryPage}>
      <section className={styles.imageSide}>
        <LoginRegisterImg />
      </section>

      <section className={styles.formSide}>
        <RecoveryForm />
      </section>
    </main>
  );
}

export default RecoveryPage;

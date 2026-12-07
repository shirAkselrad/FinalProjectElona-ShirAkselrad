//WelcomeRegisterLogin.jsx
//responsible for displaying the welcome titles and decoration.

import styles from "./welcomeRegisterLogin.module.css";

function WelcomeRegisterLogin({ smallTitle, title, italicText }) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.smallTitle}>{smallTitle}</p>

      <h1 className={styles.title}>
        {title} <span>{italicText}</span>
      </h1>

      <div className={styles.decoration}>
        <span className={styles.line} />
        <span className={styles.diamond} />
        <span className={styles.line} />
      </div>
    </div>
  );
}

export default WelcomeRegisterLogin;

//LoginForm.jsx
//responsible for displaying the login form.
//also displays validation errors and login messages.

import styles from "./loginForm.module.css";
import BackLink from "../../General/BackLink/BackLink.jsx";
import PageIntro from "../../General/PageIntro/PageIntro.jsx";
import InputField from "../../General/InputField/InputField.jsx";
import GeneralBtn from "../../General/GeneralBtn/GeneralBtn.jsx";
import AlreadyHave from "../../General/AlreadyHave/AlreadyHave.jsx";
import MessagePopup from "../../General/MessagePopup/MessagePopup.jsx";
import ForgotPassword from "../ForgotPassword/ForgotPassword.jsx";
import useLoginForm from "./useLoginForm.js";

function LoginForm() {
  const {
    errors,
    isFormValid,
    isLocked,
    isSubmitting,
    displayMessagePopup,
    handleChange,
    handleBlur,
    handleSubmit,
    handlePopupClose,
  } = useLoginForm();

  return (
    <div className={styles.loginForm}>
      <div className={styles.back}>
        <BackLink text="BACK TO SHOP" path="/" />
      </div>

      <PageIntro
        title="Welcome back."
        description="Sign in to your ELONA account."
      />

      <form onSubmit={handleSubmit} className={styles.form}>
        {/*username field*/}
        <InputField
          label="USERNAME"
          placeholder="Your username"
          type="text"
          maxLength={12}
          error={errors.userName}
          onChange={(e) => handleChange("userName", e.target.value)}
          onBlur={(e) => handleBlur("userName", e.target.value)}
        />

        {/*password field*/}
        <InputField
          label="PASSWORD"
          placeholder="Your password"
          type="password"
          error={errors.password}
          onChange={(e) => handleChange("password", e.target.value)}
          onBlur={(e) => handleBlur("password", e.target.value)}
        />

        <div className={styles.forgot}>
          <ForgotPassword />
        </div>

        {/*login button*/}
        <div className={styles.signIn}>
          <GeneralBtn
            disabled={!isFormValid || isLocked || isSubmitting}
            text={isSubmitting ? "LOGGING IN..." : "LOGIN"}
          />
        </div>

        {/*registration link*/}
        <div className={styles.account}>
          <AlreadyHave
            path="/registerPage"
            text="Don't have an account?"
            linkText="Create one"
          />
        </div>
      </form>

      {/*login result message*/}
      {displayMessagePopup.show && (
        <MessagePopup
          message={displayMessagePopup.message}
          type={displayMessagePopup.type}
          onClose={handlePopupClose}
        />
      )}
    </div>
  );
}

export default LoginForm;

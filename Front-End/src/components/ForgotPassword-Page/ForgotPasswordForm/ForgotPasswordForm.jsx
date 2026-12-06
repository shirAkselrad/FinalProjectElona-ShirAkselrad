//ForgotPasswordForm.jsx
//responsible for displaying the forgot password form.
//allows the user to request a password recovery code.

import styles from "./forgotPasswordForm.module.css";
import BackLink from "../../General/BackLink/BackLink.jsx";
import PageIntro from "../../General/PageIntro/PageIntro.jsx";
import InputField from "../../General/InputField/InputField.jsx";
import GeneralBtn from "../../General/GeneralBtn/GeneralBtn.jsx";
import MessagePopup from "../../General/MessagePopup/MessagePopup.jsx";
import useForgotPasswordForm from "./useForgotPasswordForm.js";

function ForgotPasswordForm() {
  const {
    userEmail,
    emailError,
    isFormValid,
    isSubmitting,
    displayMessagePopup,
    handleChange,
    handleBlur,
    handleSubmit,
    handlePopupClose,
  } = useForgotPasswordForm();

  return (
    <div className={styles.forgotPasswordForm}>
      {/*back to the login page*/}
      <div className={styles.back}>
        <BackLink path="/loginPage" text="BACK TO LOGIN" />
      </div>

      <PageIntro
        title="Forgot your password?"
        description="Enter your email address and we'll send you a verification code."
      />

      {/*password recovery form*/}
      <form onSubmit={handleSubmit} className={styles.form}>
        <InputField
          label="EMAIL ADDRESS"
          placeholder="your@email.com"
          type="email"
          value={userEmail}
          error={emailError}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={(e) => handleBlur(e.target.value)}
        />

        <div className={styles.sendCode}>
          <GeneralBtn
            text={isSubmitting ? "SENDING..." : "SEND CODE"}
            disabled={!isFormValid || isSubmitting}
          />
        </div>
      </form>

      {/*display the recovery request result*/}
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

export default ForgotPasswordForm;

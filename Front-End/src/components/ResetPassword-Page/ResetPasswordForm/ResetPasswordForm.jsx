//ResetPasswordForm.jsx
//responsible for displaying and managing the password reset form.
//handles user inputs, validation and password reset operations.

import styles from "./resetPasswordForm.module.css";
import BackLink from "../../General/BackLink/BackLink.jsx";
import PageIntro from "../../General/PageIntro/PageIntro.jsx";
import InputField from "../../General/InputField/InputField.jsx";
import GeneralBtn from "../../General/GeneralBtn/GeneralBtn.jsx";
import MessagePopup from "../../General/MessagePopup/MessagePopup.jsx";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  validatePasswordChange,
  validatePasswordBlur,
  checkResetPasswordValidation,
} from "./resetPasswordValidation.js";
import {
  submitResetPassword,
  closeResetPasswordPopup,
} from "./resetPasswordForm.js";

//managing the password reset process
function ResetPasswordForm() {
  const navigate = useNavigate();

  //current passwords (starts empty)
  const [passwords, setPasswords] = useState({
    password: "",
    verification: "",
  });
  //current errors also starts empty
  const [errors, setErrors] = useState({
    password: "",
    verification: "",
  });

  //if the form is being sent submitting is true
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [displayMessagePopup, setDisplayMessagePopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  //as long as there is no errors the form is valid
  const isFormValid = checkResetPasswordValidation(
    passwords.password,
    passwords.verification,
  );

  //updates input values
  function handleChange(field, value) {
    setPasswords((prev) => ({
      ...prev,
      [field]: value,
    }));
    setErrors((prev) => validatePasswordChange(field, value, passwords, prev));
  }

  //validates input when leaving the field
  function handleBlur(field, value) {
    setErrors((prev) => validatePasswordBlur(field, value, passwords, prev));
  }

  //submits new password
  async function handleSubmit(e) {
    e.preventDefault();
    if (!isFormValid || isSubmitting) return;
    await submitResetPassword(
      passwords,
      setIsSubmitting,
      setDisplayMessagePopup,
    );
  }

  //handles popup closing
  function handlePopupClose() {
    closeResetPasswordPopup(
      displayMessagePopup,
      navigate,
      setDisplayMessagePopup,
    );
  }

  return (
    <div className={styles.resetPasswordForm}>
      <div className={styles.back}>
        <BackLink path="/recoveryPage" text="BACK" />
      </div>

      <PageIntro
        title="Reset your password."
        description="Choose a new password for your account."
      />

      <form onSubmit={handleSubmit} className={styles.form}>
        <InputField
          label="NEW PASSWORD"
          placeholder="Your new password"
          type="password"
          maxLength={12}
          error={errors.password}
          onChange={(e) => handleChange("password", e.target.value)}
          onBlur={(e) => handleBlur("password", e.target.value)}
        />

        <InputField
          label="CONFIRM PASSWORD"
          placeholder="Repeat your password"
          type="password"
          maxLength={12}
          error={errors.verification}
          onChange={(e) => handleChange("verification", e.target.value)}
          onBlur={(e) => handleBlur("verification", e.target.value)}
        />

        <div className={styles.savePassword}>
          <GeneralBtn
            text={isSubmitting ? "SAVING..." : "SAVE NEW PASSWORD"}
            disabled={!isFormValid || isSubmitting}
          />
        </div>
      </form>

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

export default ResetPasswordForm;

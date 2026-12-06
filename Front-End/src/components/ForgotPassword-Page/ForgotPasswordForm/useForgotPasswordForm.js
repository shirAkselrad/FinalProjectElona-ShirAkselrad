//useForgotPasswordForm.js
//responsible for managing the forgot password form.
//handles email validation, recovery requests and popup messages.

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validateForgotPasswordEmail } from "./forgotPasswordValidation.js";

const emptyPopup = {
  show: false,
  message: "",
  type: "",
};

//send the recovery request to the BE
async function accountRecovery(userEmail) {
  try {
    const response = await fetch("/api/forgotPassword", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: userEmail }),
    });

    return await response.json();
  } catch (error) {
    console.error("The error is:", error);
    return {
      success: false,
      message: "Server error",
    };
  }
}

//manage the email input and its validation
function useEmailField() {
  const [userEmail, setUserEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const isFormValid = validateForgotPasswordEmail(userEmail) === "";

  function handleChange(value) {
    setUserEmail(value);
    setEmailError("");
  }

  function handleBlur(value) {
    setEmailError(validateForgotPasswordEmail(value));
  }

  return {
    userEmail,
    emailError,
    setEmailError,
    isFormValid,
    handleChange,
    handleBlur,
  };
}

//prepare the recovery response message
function getRecoveryMessage(data) {
  return {
    show: true,
    message: data.message || "Couldn't send recovery code",
    type: data.success ? "success" : "error",
  };
}

//manage the recovery popup messages
function useRecoveryPopup() {
  const navigate = useNavigate();
  const [displayMessagePopup, setDisplayMessagePopup] = useState(emptyPopup);

  function showResponse(data) {
    setDisplayMessagePopup(getRecoveryMessage(data));
  }

  function handlePopupClose() {
    if (displayMessagePopup.type === "success") {
      navigate("/recoveryPage");
    } else {
      setDisplayMessagePopup(emptyPopup);
    }
  }

  return { displayMessagePopup, showResponse, handlePopupClose };
}

//manage the form submission
function useRecoverySubmit(email, showResponse) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;
    const error = validateForgotPasswordEmail(email.userEmail);
    if (error) {
      email.setEmailError(error);
      return;
    }
    setIsSubmitting(true);
    try {
      showResponse(await accountRecovery(email.userEmail.trim()));
    } finally {
      setIsSubmitting(false);
    }
  }
  return { isSubmitting, handleSubmit };
}

//manage the forgot password form
function useForgotPasswordForm() {
  const email = useEmailField();
  const popup = useRecoveryPopup();
  const submission = useRecoverySubmit(email, popup.showResponse);

  return {
    ...email,
    ...popup,
    ...submission,
  };
}

export default useForgotPasswordForm;

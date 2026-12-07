//resetPasswordForm.js
//responsible for handling password reset form operations.
//handles password submission and popup closing.

import { resetPassword } from "./resetPasswordReqs.js";

//submitting the new password
export async function submitResetPassword(
  passwords,
  setIsSubmitting,
  setDisplayMessagePopup,
) {
  setIsSubmitting(true);
  try {
    const data = await resetPassword(passwords.password);
    setDisplayMessagePopup({
      show: true,
      message: data.message || "Couldn't reset password",
      type: data.success ? "success" : "error",
    });
  } finally {
    setIsSubmitting(false);
  }
}

//handling popup closing
export function closeResetPasswordPopup(
  displayMessagePopup,
  navigate,
  setDisplayMessagePopup,
) {
  if (displayMessagePopup.type === "success")
    navigate("/loginPage", { replace: true });
  else
    setDisplayMessagePopup({
      show: false,
      message: "",
      type: "",
    });
}

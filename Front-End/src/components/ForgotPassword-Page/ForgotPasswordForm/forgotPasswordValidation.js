//forgotPasswordValidation.js
//responsible for validating the email address in the forgot password form.

export const validateForgotPasswordEmail = (email) => {
  //empty email address
  if (!email.trim()) return "Email address cannot be empty";

  const emailRegex = /^[\w.-]+@[\w.-]+\.\w{2,}$/;

  //invalid email address
  if (!emailRegex.test(email)) return "Invalid email address";

  return "";
};

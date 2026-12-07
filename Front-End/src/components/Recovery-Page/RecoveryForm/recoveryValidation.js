//recoveryValidation.js
//responsible for validating the recovery code.
//checks that the recovery code contains exactly six digits.

//validating the recovery code
export const validateRecoveryCode = (code) => {
  if (!/^\d{6}$/.test(code))
    return "Recovery code must contain exactly 6 digits.";
  return "";
};

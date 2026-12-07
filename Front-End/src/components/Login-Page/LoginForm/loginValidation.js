//loginValidation.js
//responsible for validating the login fields and form.

//validate a specific login field
export const validateLoginField = (field, value) => {
  if (field === "userName" && !value.trim()) return "Username cannot be empty";

  if (field === "password" && !value) return "Password cannot be empty";

  return "";
};

//check if all login fields are valid
export const checkLoginValidation = (user) => {
  return (
    validateLoginField("userName", user.userName) === "" &&
    validateLoginField("password", user.password) === ""
  );
};

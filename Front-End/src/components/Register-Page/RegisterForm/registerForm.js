//registerForm.js
//responsible for defining and preparing the registration form data.
//handles initial values, field definitions and registration response messages.

import * as Validation from "../../../utils/inputValidation.js";

export const initialRegisterFields = {
  firstName: "",
  lastName: "",
  city: "",
  street: "",
  houseNum: "",
  email: "",
  phoneNum: "",
  userName: "",
  password: "",
  verifyPassword: "",
};

//registration fields grouped by rows
export const registerFieldRows = [
  [
    {
      name: "firstName",
      label: "FIRST NAME",
      placeholder: "Your first name",
      type: "text",
      maxLength: 30,
    },
    {
      name: "lastName",
      label: "LAST NAME",
      placeholder: "Your last name",
      type: "text",
      maxLength: 30,
    },
  ],
  [
    {
      name: "city",
      label: "CITY",
      placeholder: "Your city",
      type: "text",
      maxLength: 50,
    },
  ],
  [
    {
      name: "street",
      label: "STREET",
      placeholder: "Your street",
      type: "text",
      maxLength: 50,
    },
    {
      name: "houseNum",
      label: "HOUSE NUMBER",
      placeholder: "House number",
      type: "text",
      maxLength: 5,
    },
  ],
  [
    {
      name: "email",
      label: "EMAIL ADDRESS",
      placeholder: "your@email.com",
      type: "email",
      maxLength: 100,
    },
    {
      name: "phoneNum",
      label: "PHONE NUMBER",
      placeholder: "Your phone number",
      type: "tel",
      maxLength: 10,
    },
  ],
  [
    {
      name: "userName",
      label: "USERNAME",
      placeholder: "Choose a username",
      type: "text",
      maxLength: 12,
    },
    {
      name: "password",
      label: "PASSWORD",
      placeholder: "Your password",
      type: "password",
      maxLength: 12,
    },
  ],
  [
    {
      name: "verifyPassword",
      label: "VERIFY PASSWORD",
      placeholder: "Repeat your password",
      type: "password",
      maxLength: 12,
    },
  ],
];

//preparing the user data before sending it to the server
export function prepareUserData(user) {
  return {
    firstName: Validation.onlyFirstLetterCapital(user.firstName),
    lastName: Validation.onlyFirstLetterCapital(user.lastName),
    city: user.city.trim(),
    street: user.street.trim(),
    houseNum: user.houseNum.trim(),
    email: user.email.trim(),
    phoneNum: user.phoneNum.trim(),
    userName: user.userName.trim(),
    password: user.password,
  };
}

//preparing the registration response message
export function getRegisterMessage(data) {
  return {
    show: true,
    message:
      data.message ||
      (data.success
        ? "Account created successfully"
        : "Couldn't create your account"),
    type: data.success ? "success" : "error",
  };
}

//useClientForm.js
//responsible for managing the client form.
//validates the input fields and checks if the form is valid.

import { useState } from "react";
import * as Validation from "../../../../utils/inputValidation.js";

//get the initial client details
function getInitialClient(initialClient) {
  return {
    first_name: initialClient?.first_name ?? "",
    last_name: initialClient?.last_name ?? "",
    phone_num: initialClient?.phone_num ?? "",
    city: initialClient?.city ?? "",
    street: initialClient?.street ?? "",
    house_num: initialClient?.house_num ?? "",
    role: initialClient?.role ?? "Client",
  };
}

//the initial input errors
const initialErrors = {
  first_name: "",
  last_name: "",
  phone_num: "",
  city: "",
  street: "",
  house_num: "",
};

//validate the selected field
function validateField(field, value) {
  switch (field) {
    case "first_name":
    case "last_name":
    case "city":
    case "street":
      return Validation.checkStr(value)
        ? ""
        : "Only letters and spaces are allowed";

    case "phone_num":
      return Validation.checkPhoneNum(value)
        ? ""
        : "Invalid phone number format";

    case "house_num":
      return Validation.onlyNumbers(value) ? "" : "Only numbers allowed";
    default:
      return "";
  }
}

//update the selected field error
function updateFieldError(setErrors, field, value) {
  setErrors((prev) => ({
    ...prev,
    [field]: validateField(field, value),
  }));
}

//check if all the form fields are filled and valid
function checkFormValidation(client) {
  const allFieldsFilled = Object.values(client).every(
    (value) => String(value).trim() !== "",
  );

  const allFieldsValid = Object.entries(client).every(
    ([field, value]) => validateField(field, value) === "",
  );

  return allFieldsFilled && allFieldsValid;
}

//manage the client form
function useClientForm(initialClient) {
  const [client, setClient] = useState(() => getInitialClient(initialClient));
  const [errors, setErrors] = useState(initialErrors);

  function handleInputChange(field, value) {
    setClient((prev) => ({ ...prev, [field]: value }));
    updateFieldError(setErrors, field, value);
  }

  function handleInputBlur(field, value) {
    updateFieldError(setErrors, field, value);
  }

  return {
    client,
    errors,
    handleInputChange,
    handleInputBlur,
    isFormValid: checkFormValidation(client),
  };
}

export default useClientForm;

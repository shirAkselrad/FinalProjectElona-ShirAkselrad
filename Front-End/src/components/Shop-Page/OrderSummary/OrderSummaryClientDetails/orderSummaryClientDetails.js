//orderSummaryClientDetails.js
//responsible for defining the client form fields.
//prepares the updated client details before sending them to the server.

import * as Validation from "../../../../utils/inputValidation.js";

//the client details form fields
export const clientFields = [
  { name: "first_name", label: "FIRST NAME", maxLength: 30 },
  { name: "last_name", label: "LAST NAME", maxLength: 30 },
  { name: "phone_num", label: "PHONE NUMBER", maxLength: 10 },
  { name: "city", label: "CITY", maxLength: 50 },
  { name: "street", label: "STREET", maxLength: 50 },
  { name: "house_num", label: "HOUSE NUMBER", maxLength: 5 },
];

//preparing the updated client details
export function prepareClientData(clientData) {
  return {
    first_name: Validation.onlyFirstLetterCapital(clientData.first_name),
    last_name: Validation.onlyFirstLetterCapital(clientData.last_name),
    phone_num: clientData.phone_num,
    city: clientData.city.trim(),
    street: clientData.street.trim(),
    house_num: clientData.house_num,
  };
}

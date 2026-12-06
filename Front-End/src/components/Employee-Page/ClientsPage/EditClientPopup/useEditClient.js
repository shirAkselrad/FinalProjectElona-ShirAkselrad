//useEditClient.js
//responsible for preparing and saving updated user details.
//handles the form submission and sends the data to the BE.

import * as Validation from "../../../../utils/inputValidation.js";
import useClientForm from "./useClientForm.js";

//send the updated user details to the BE
async function updateClient(clientData, isManager) {
  try {
    const url = isManager
      ? "/api/manager/updateUser"
      : "/api/employee/updateClient";
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(clientData),
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    return await response.json();
  } catch (error) {
    console.error("Error updating user's details:", error);
  }
}

//prepare the updated user details
function getUserData(client, clientData, isManager) {
  return {
    ...client,
    first_name: Validation.onlyFirstLetterCapital(clientData.first_name),
    last_name: Validation.onlyFirstLetterCapital(clientData.last_name),
    phone_num: clientData.phone_num,
    city: clientData.city.trim(),
    street: clientData.street.trim(),
    house_num: clientData.house_num,
    ...(isManager && { role: clientData.role }),
  };
}

//manage the edit client form and save action
function useEditClient(client, onSave, onClose, isManager) {
  const form = useClientForm(client);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.isFormValid) return;

    const userData = getUserData(client, form.client, isManager);
    const data = await updateClient(userData, isManager);

    if (data?.success) {
      onSave(userData);
      onClose();
    }
  }

  return { ...form, handleSubmit };
}

export default useEditClient;

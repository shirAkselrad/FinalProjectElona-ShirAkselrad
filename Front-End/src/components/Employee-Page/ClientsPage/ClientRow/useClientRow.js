//useClientRow.js
//responsible for updating the user's status.
//also handles status update messages.

import { useState } from "react";

const emptyPopup = {
  show: false,
  message: "",
  type: "",
};

//send the new user status to the BE
async function updateClientStatus(clientData, isManager) {
  const url = isManager
    ? "/api/manager/changeUserStatus"
    : "/api/employee/changeClientStatus";

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(clientData),
  });

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

//change the user status
async function changeClientStatus(client, isManager, onRemove, setPopup) {
  const newStatus = client.status === "Active" ? "Not Active" : "Active";
  const userData = { email: client.email, status: newStatus };

  try {
    const data = await updateClientStatus(userData, isManager);
    if (!data?.success)
      throw new Error(data?.message || "Error updating user status");

    onRemove({ ...client, status: newStatus });
  } catch (error) {
    console.error("Error updating user's status:", error);
    setPopup({
      show: true,
      message: error.message || "Error updating user status",
      type: "error",
    });
  }
}

//manage the client row actions and messages
function useClientRow(client, isManager, onRemove) {
  const [displayMessagePopup, setDisplayMessagePopup] = useState(emptyPopup);

  function changeStatus() {
    return changeClientStatus(
      client,
      isManager,
      onRemove,
      setDisplayMessagePopup,
    );
  }

  function closePopup() {
    setDisplayMessagePopup(emptyPopup);
  }

  return { displayMessagePopup, changeStatus, closePopup };
}

export default useClientRow;

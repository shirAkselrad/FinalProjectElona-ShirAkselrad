//orderSummaryClientDetailsReqs.js
//responsible for sending client details update requests to the server.
//selects the appropriate API endpoint according to the form mode.

//updating the client details on the server
export async function updateClientReq(clientData, mode) {
  try {
    const url =
      mode === "account"
        ? "/api/editMyAccount/me"
        : "/api/client/UpdateDetails";

    const response = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(clientData),
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error updating user details: ", error);
    return null;
  }
}

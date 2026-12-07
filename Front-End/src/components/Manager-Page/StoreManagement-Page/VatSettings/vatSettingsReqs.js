//vatSettingsReqs.js
//responsible for sending VAT settings requests to the server.
//handles retrieving and updating the VAT percentage.

//getting the VAT settings from the server
export const getVatSettingsReq = async () => {
  const response = await fetch("/api/manager/vatSettings");

  if (!response.ok) {
    throw new Error("Couldn't get VAT settings");
  }

  const data = await response.json();

  if (!data.success || !data.settings) {
    throw new Error("Invalid VAT settings response");
  }

  return data;
};

//updating the VAT settings on the server
export const updateVatSettingsReq = async (percentage) => {
  const response = await fetch("/api/manager/updateVatSettings", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      vat_percentage: percentage,
    }),
  });
  if (!response.ok) {
    throw new Error("Couldn't update VAT settings");
  }
  const data = await response.json();
  if (!data.success) {
    throw new Error("Couldn't update VAT settings");
  }
  return data;
};

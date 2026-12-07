//shippingSettingsReqs.js
//responsible for sending shipping settings requests to the server.
//handles retrieving and updating the shipping settings.

//getting the shipping settings from the server
export const getShippingSettingsReq = async () => {
  const response = await fetch("/api/manager/shippingSettings", {
    method: "GET",
  });

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  const data = await response.json();
  return data;
};

//updating the shipping settings on the server
export const updateShippingSettingsReq = async (settings) => {
  const response = await fetch("/api/manager/updateShippingSettings", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(settings),
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();
  return data;
};

//pointsSettingsReqs.js
//responsible for sending loyalty points settings requests to the server.
//handles retrieving and updating the points settings.

//getting the points settings from the server
export const getPointsSettingsReq = async () => {
  const response = await fetch("/api/manager/pointsSettings", {
    method: "GET",
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data = await response.json();
  return data;
};

//updating the points settings on the server
export const updatePointsSettingsReq = async (settings) => {
  const response = await fetch("/api/manager/updatePointsSettings", {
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

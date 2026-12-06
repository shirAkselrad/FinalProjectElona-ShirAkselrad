//clientsReqs.js
//responsible for getting users, clients and cities from the BE.

//send a GET request to the BE
async function getRequest(url) {
  const response = await fetch(url, {
    method: "GET",
  });

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

//get all cities without duplicates
async function getCitiesNoRepeat(isManager, setCities, showError) {
  try {
    const url = isManager
      ? "/api/manager/citiesNoRepeat"
      : "/api/employee/citiesNoRepeat";

    const data = await getRequest(url);

    if (data.success) setCities(data.cities);
  } catch (error) {
    console.error("Error getting cities:", error);
    showError("Failed to load cities. Please try again.");
  }
}

//build the URL according to the selected filters
function getClientsURL(isManager, filters) {
  const url = isManager ? "/api/manager/users" : "/api/employee/clients";
  const params = new URLSearchParams({
    status: filters.selectedStatus,
    city: filters.selectedCity,
    search: filters.searchValue,
  });

  return `${url}?${params.toString()}`;
}

//get filtered users or clients
async function getFilteredClients(
  isManager,
  filters,
  setFilteredClients,
  showError,
) {
  try {
    const url = getClientsURL(isManager, filters);
    const data = await getRequest(url);

    if (data.success) setFilteredClients(isManager ? data.users : data.clients);
  } catch (error) {
    console.error("Error filtering clients:", error);
    showError(
      isManager
        ? "Failed to load users. Please try again."
        : "Failed to load clients. Please try again.",
    );
  }
}

export { getCitiesNoRepeat, getFilteredClients };

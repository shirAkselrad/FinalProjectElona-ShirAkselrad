//useClients.js
//responsible for managing users and clients data.
//handles filters, search, updates and messages.

import { useState, useEffect, useCallback } from "react";
import { useOutletContext } from "react-router-dom";
import { getCitiesNoRepeat, getFilteredClients } from "./ClientsReqs";
import {
  getClientCounts,
  getActiveFilterCount,
  getStatusLegendItems,
  getRoleLegendItems,
} from "./clients";

const emptyPopup = {
  show: false,
  message: "",
  type: "",
};

//manage filters and search
function useClientFilters() {
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [searchValue, setSearchValue] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  return {
    selectedStatus,
    setSelectedStatus,
    selectedCity,
    setSelectedCity,
    searchValue,
    setSearchValue,
    showFilters,
    setShowFilters,
  };
}

//manage the message popup
function useClientPopup() {
  const [messagePopup, setMessagePopup] = useState(emptyPopup);

  const showError = useCallback((message) => {
    setMessagePopup({
      show: true,
      message: message,
      type: "error",
    });
  }, []);

  function closePopup() {
    setMessagePopup(emptyPopup);
  }

  return { messagePopup, showError, closePopup };
}

//get the available cities
function useCities(isManager, refresh, showError) {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    getCitiesNoRepeat(isManager, setCities, showError);
  }, [isManager, refresh, showError]);

  return cities;
}

//get clients according to the selected filters
function useFilteredClients(isManager, filters, refresh, showError) {
  const [filteredClients, setFilteredClients] = useState(null);
  const { selectedStatus, selectedCity, searchValue } = filters;

  useEffect(() => {
    const timer = setTimeout(() => {
      getFilteredClients(
        isManager,
        { selectedStatus, selectedCity, searchValue },
        setFilteredClients,
        showError,
      );
    }, 300);

    return () => clearTimeout(timer);
  }, [
    selectedStatus,
    selectedCity,
    searchValue,
    isManager,
    refresh,
    showError,
  ]);

  return filteredClients;
}

//create the available filters
function buildFilters(filters, cities) {
  return [
    {
      title: "STATUS",
      options: ["All Statuses", "Active", "Not Active"],
      selected: filters.selectedStatus,
      setSelected: filters.setSelectedStatus,
      defaultValue: "All Statuses",
    },
    {
      title: "CITY",
      options: ["All Cities", ...cities],
      selected: filters.selectedCity,
      setSelected: filters.setSelectedCity,
      defaultValue: "All Cities",
    },
  ];
}

//update the client details and refresh the results
function updateClient(updatedClient, updateDisplayedClients, setRefresh) {
  updateDisplayedClients((prevClients) =>
    prevClients.map((client) =>
      client.email === updatedClient.email
        ? { ...client, ...updatedClient }
        : client,
    ),
  );

  setRefresh((prev) => !prev);
}

//prepare the counts and legend items
function getClientsViewData(results, filters, styles) {
  const counts = getClientCounts(results);

  return {
    totalCount: counts.totalCount,
    activeFilterCount: getActiveFilterCount(filters),
    statusLegendItems: getStatusLegendItems(
      counts.activeCount,
      counts.notActiveCount,
      styles,
    ),
    roleLegendItems: getRoleLegendItems(
      counts.managerCount,
      counts.employeeCount,
      counts.clientCount,
      styles,
    ),
  };
}

//manage the clients and users page
function useClients(isManager) {
  const { clients, setClients, users, setUsers } = useOutletContext();
  const displayedClients = isManager ? users : clients;
  const updateDisplayedClients = isManager ? setUsers : setClients;
  const [refresh, setRefresh] = useState(false);
  const filterState = useClientFilters();
  const popupState = useClientPopup();
  const cities = useCities(isManager, refresh, popupState.showError);
  const filteredClients = useFilteredClients(
    isManager,
    filterState,
    refresh,
    popupState.showError,
  );
  const results = filteredClients ?? displayedClients;
  const filters = buildFilters(filterState, cities);
  const handleUpdateClient = (updatedClient) =>
    updateClient(updatedClient, updateDisplayedClients, setRefresh);

  return {
    ...filterState,
    ...popupState,
    results,
    filters,
    handleUpdateClient,
  };
}

export { getClientsViewData };
export default useClients;

//Clients.jsx
//responsible for displaying the clients and users management page.
//includes search, filters, legends and the clients table.

import styles from "./clients.module.css";

import ClientsTable from "../ClientsTable/ClientsTable.jsx";
import SectionTitle from "../../SectionTitle/SectionTitle.jsx";
import SearchBar from "../../../General/SearchBar/SearchBar.jsx";
import ManagementFilters from "../../../General/ManagmentFilters/ManagementFilters.jsx";
import ManagementLegend from "../../../General/ManagementLegend/ManagementLegend.jsx";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn.jsx";
import MessagePopup from "../../../General/MessagePopup/MessagePopup.jsx";

import useClients, { getClientsViewData } from "./useClients";

function Clients({ isManager = false }) {
  const {
    results,
    filters,
    searchValue,
    setSearchValue,
    showFilters,
    setShowFilters,
    messagePopup,
    closePopup,
    handleUpdateClient,
  } = useClients(isManager);

  const { totalCount, activeFilterCount, statusLegendItems, roleLegendItems } =
    getClientsViewData(results, filters, styles);

  return (
    <div className={styles.clients}>
      <div className={styles.top}>
        <SectionTitle title={isManager ? "Users" : "Clients"} />
      </div>

      {/*search users and clients*/}
      <div className={styles.tools}>
        <div className={styles.search}>
          <SearchBar
            searchValue={searchValue}
            setSearchValue={setSearchValue}
          />
        </div>
      </div>

      <div className={styles.clientsToolbar}>
        {/*users and clients legend*/}
        <div className={styles.legendGroups}>
          <span className={styles.totalCount}>
            {totalCount} {isManager ? "Users" : "Clients"}
          </span>

          <div className={styles.legendDivider} />

          <ManagementLegend items={statusLegendItems} />

          {isManager && (
            <div className={styles.roleLegendSection}>
              <div className={styles.legendDivider} />
              <ManagementLegend items={roleLegendItems} />
            </div>
          )}
        </div>

        {/*available filters*/}
        <div className={styles.filtersArea}>
          <GeneralBtn
            type="button"
            text={`Filters${activeFilterCount ? ` (${activeFilterCount})` : ""} ${
              showFilters ? "−" : "+"
            }`}
            className={`${styles.filtersToggle} ${
              showFilters ? styles.filtersToggleActive : ""
            }`}
            onClick={() => setShowFilters((prev) => !prev)}
          />

          {showFilters && (
            <div className={styles.filtersDropdown}>
              <ManagementFilters
                title={isManager ? "FILTER USERS" : "FILTER CLIENTS"}
                filters={filters}
              />
            </div>
          )}
        </div>
      </div>

      {/*display the matching results*/}
      {results.length > 0 ? (
        <ClientsTable
          clients={results}
          onSave={handleUpdateClient}
          isManager={isManager}
        />
      ) : (
        <div className={styles.noResults}>
          <h3>NO MATCHING {isManager ? "USERS" : "CLIENTS"}</h3>
          <p>Try adjusting your search or filters.</p>
        </div>
      )}

      {/*display messages*/}
      {messagePopup.show && (
        <MessagePopup
          message={messagePopup.message}
          type={messagePopup.type}
          onClose={closePopup}
        />
      )}
    </div>
  );
}

export default Clients;

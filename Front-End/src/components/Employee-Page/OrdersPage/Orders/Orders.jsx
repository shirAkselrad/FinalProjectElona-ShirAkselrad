//Orders.jsx
//responsible for displaying the orders management page.
//includes order filters, legend and orders table.

import styles from "./orders.module.css";
import OrdersTable from "../OrdersTable/OrdersTable.jsx";
import SectionTitle from "../../SectionTitle/SectionTitle.jsx";
import SearchBar from "../../../General/SearchBar/SearchBar.jsx";
import MessagePopup from "../../../General/MessagePopup/MessagePopup.jsx";
import ManagementLegend from "../../../General/ManagementLegend/ManagementLegend.jsx";
import ManagementFilters from "../../../General/ManagmentFilters/ManagementFilters.jsx";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn.jsx";
import useOrders from "./useOrders.js";
import { getActiveFilterCount, getLegendItems } from "./orders.js";

function Orders({ isManager = false }) {
  const {
    searchValue,
    setSearchValue,
    statuses,
    filters,
    showFilters,
    setShowFilters,
    results,
    message,
    setMessage,
    onSave,
    onStatusChange,
  } = useOrders(isManager);

  const activeFilterCount = getActiveFilterCount(filters);
  const legendItems = getLegendItems(results, statuses, styles);

  return (
    <div className={styles.orders}>
      <div className={styles.top}>
        <SectionTitle title="Orders" />
      </div>

      {/*search orders*/}
      <div className={styles.search}>
        <SearchBar searchValue={searchValue} setSearchValue={setSearchValue} />
      </div>

      <div className={styles.ordersToolbar}>
        {/*order status legend*/}
        <div className={styles.legendGroups}>
          <span className={styles.totalCount}>{results.length} Orders</span>

          <div className={styles.legendDivider} />

          <ManagementLegend items={legendItems} />
        </div>

        {/*order filters*/}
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
              <ManagementFilters title="FILTER ORDERS" filters={filters} />
            </div>
          )}
        </div>
      </div>

      <div className={styles.tableContainer}>
        {/*display success and error messages*/}
        {message && (
          <MessagePopup
            message={message.text}
            type={message.type}
            autoClose={false}
            onClose={() => setMessage(null)}
          />
        )}

        {/*display the matching orders*/}
        {results.length > 0 ? (
          <OrdersTable
            onSave={onSave}
            orders={results}
            onStatusChange={onStatusChange}
            isManager={isManager}
          />
        ) : (
          <div className={styles.noResults}>
            <h3>NO MATCHING ORDERS</h3>
            <p>Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;

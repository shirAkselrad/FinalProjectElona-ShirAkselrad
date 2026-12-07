//ReportsDateFilter.jsx
//responsible for displaying the reports date filter.

import styles from "./reportsDateFilter.module.css";

import CategoryBtn from "../../../Shop-Page/CategoryBtn/CategoryBtn";
import DateTimePicker from "../../../General/DateTimePicker/DateTimePicker";

import useReportsDateFilter from "./useReportsDateFilter.js";

function ReportsDateFilter({ dateRange, setDateRange }) {
  const { period, periodOptions, today, handlePeriodChange, handleDateChange } =
    useReportsDateFilter(setDateRange);

  return (
    <div className={styles.dateFilter}>
      <div className={styles.periodSelection}>
        <label className={styles.label}>Display Period</label>

        <div className={styles.periodButtons}>
          {periodOptions.map((option) => (
            <CategoryBtn
              key={option}
              text={option}
              active={period === option}
              onClick={() => handlePeriodChange(option)}
              variant="light"
            />
          ))}
        </div>
      </div>

      {period === "Custom Range" && (
        <div className={styles.customRange}>
          <DateTimePicker
            label="From"
            value={dateRange.from}
            maxDate={dateRange.to || today}
            dateOnly={true}
            onChange={(value) => handleDateChange("from", value)}
          />

          <DateTimePicker
            label="To"
            value={dateRange.to}
            minDate={dateRange.from}
            maxDate={today}
            dateOnly={true}
            onChange={(value) => handleDateChange("to", value)}
          />
        </div>
      )}
    </div>
  );
}

export default ReportsDateFilter;

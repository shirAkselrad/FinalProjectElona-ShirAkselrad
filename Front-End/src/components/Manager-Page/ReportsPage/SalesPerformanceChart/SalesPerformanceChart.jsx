//SalesPerformanceChart.jsx
//responsible for displaying sales performance chart and filters.
//compares sold units to sales targets and supports horizontal scrolling.

import styles from "./salesPerformanceChart.module.css";

import GeneralSelection from "../../../General/GeneralSelection/GeneralSelection.jsx";
import GeneralRangeSlider from "../../../General/GeneralRangeSlider/GeneralRangeSlider.jsx";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import useSalesPerformanceChart from "./useSalesPerformanceChart.js";

//displaying the sales performance chart and filters
function SalesPerformanceChart() {
  const {
    filters,
    categories,
    types,
    maxAvailableDays,
    maxAvailableQuantity,
    chartData,
    performance,
    loading,
    error,
    handleCategoryChange,
    handleTypeChange,
    handleDaysChange,
    handleQuantityChange,
    resetFilters,
  } = useSalesPerformanceChart();

  const { category, type, minDays, maxDays, minQuantity, maxQuantity } =
    filters;

  return (
    <div className={styles.performanceChart}>
      <div className={styles.chartHeader}>
        <h3 className={styles.chartTitle}>PRODUCT SALES PERFORMANCE</h3>

        <p className={styles.chartSubtitle}>
          Units sold during the last configured sales period compared to sales
          targets
        </p>
      </div>

      {/*sales performance filters*/}
      <div className={styles.filters}>
        <div className={styles.selectionGroup}>
          <label>Category</label>

          <GeneralSelection
            value={category}
            options={["All Categories", ...categories]}
            onChange={(e) => handleCategoryChange(e.target.value)}
          />
        </div>

        <div className={styles.selectionGroup}>
          <label>Category Type</label>

          <GeneralSelection
            value={type}
            options={["All Types", ...types]}
            onChange={(e) => handleTypeChange(e.target.value)}
            disabled={category === "All Categories"}
          />
        </div>

        <div className={styles.rangeGroup}>
          <label>Sales Check Period</label>

          <GeneralRangeSlider
            min={0}
            max={maxAvailableDays}
            minValue={minDays}
            maxValue={maxDays}
            unit="days"
            onChange={handleDaysChange}
          />
        </div>

        <div className={styles.rangeGroup}>
          <label>Units Sold</label>

          <GeneralRangeSlider
            min={0}
            max={maxAvailableQuantity}
            minValue={minQuantity}
            maxValue={maxQuantity}
            unit="units"
            onChange={handleQuantityChange}
          />
        </div>
      </div>

      {/*matching products and reset filters*/}
      <div className={styles.filterFooter}>
        <span>{performance.length} products</span>

        <button
          type="button"
          className={styles.resetBtn}
          onClick={resetFilters}
        >
          RESET FILTERS
        </button>
      </div>

      {/*sales performance chart*/}
      <div className={styles.chartContainer}>
        {loading ? (
          <p className={styles.noResults}>Loading performance data...</p>
        ) : error ? (
          <p className={styles.noResults}>{error}</p>
        ) : chartData.length > 0 ? (
          <div
            className={styles.chartContent}
            style={{ minWidth: chartData.length * 100 }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 20, left: 0, bottom: 50 }}
              >
                <CartesianGrid stroke="#e8d7d2" strokeDasharray="3 3" />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                  height={80}
                  tick={{ fill: "#765563", fontSize: 10 }}
                />

                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#765563", fontSize: 11 }}
                />

                <Tooltip
                  formatter={(value, name) => [
                    `${Number(value).toLocaleString("en-US")} units`,
                    name,
                  ]}
                />

                <Legend verticalAlign="top" height={36} />

                {/*units sold during the monitoring period*/}
                <Bar
                  dataKey="sold"
                  name="Units Sold"
                  fill="#4b1426"
                  radius={[3, 3, 0, 0]}
                />

                {/*product sales target*/}
                <Bar
                  dataKey="target"
                  name="Sales Target"
                  fill="#d8afa6"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className={styles.noResults}>No matching products found.</p>
        )}
      </div>
    </div>
  );
}

export default SalesPerformanceChart;

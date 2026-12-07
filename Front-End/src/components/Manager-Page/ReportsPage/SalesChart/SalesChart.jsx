//SalesChart.jsx
//responsible for displaying sales chart.

import styles from "./salesChart.module.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import useSalesChart from "./useSalesChart.js";

function SalesChart({ dateRange }) {
  const { salesData } = useSalesChart(dateRange);

  return (
    <div className={styles.salesChart}>
      <div className={styles.chartHeader}>
        <h3 className={styles.chartTitle}>SALES OVER TIME</h3>

        <p className={styles.chartSubtitle}>
          Sales performance over the selected period
        </p>
      </div>

      <div className={styles.chartContainer}>
        {salesData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={salesData}>
              <CartesianGrid
                className={styles.chartGrid}
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="month"
                className={styles.chartAxis}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                className={styles.chartAxis}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                formatter={(value) => [
                  `₪${Number(value).toLocaleString("en-US")}`,
                  "Sales",
                ]}
              />

              <Line
                type="monotone"
                dataKey="sales"
                className={styles.salesLine}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className={styles.noResults}>No sales data available.</p>
        )}
      </div>
    </div>
  );
}

export default SalesChart;

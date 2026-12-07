//Reports.jsx
//responsible for displaying reports and analytics.

import styles from "./reports.module.css";

import SectionTitle from "../../../Employee-Page/SectionTitle/SectionTitle";

import ExportReports from "../ExportReports/ExportReports";
import SalesCharts from "../SalesChart/SalesChart";
import SalesByCategory from "../SalesByCategory/SalesByCategory";
import BestSellingProducts from "../BestSellingProducts/BestSellingProducts";
import OrderByStatus from "../OrdersByStatus/OrdersByStatus";
import SalesPerformanceChart from "../SalesPerformanceChart/SalesPerformanceChart";
import ReportsDateFilter from "../ReportsDateFilter/ReportsDateFilter";

import useReports from "./useReports.js";

function Reports() {
  const { dateRange, setDateRange } = useReports();

  return (
    <div className={styles.reports}>
      <SectionTitle title="Reports & Analytics" />

      <ExportReports />

      <div className={styles.analyticsSection}>
        <div className={styles.analyticsHeader}>
          <h2>Sales & Order Analytics</h2>

          <p>Monitor store sales and order activity over time.</p>
        </div>

        <ReportsDateFilter dateRange={dateRange} setDateRange={setDateRange} />

        <div className={styles.chartsGrid}>
          <div className={styles.chartCard}>
            <SalesCharts dateRange={dateRange} />
          </div>

          <div className={styles.chartCard}>
            <SalesByCategory dateRange={dateRange} />
          </div>

          <div className={styles.chartCard}>
            <BestSellingProducts dateRange={dateRange} />
          </div>

          <div className={styles.chartCard}>
            <OrderByStatus dateRange={dateRange} />
          </div>
        </div>
      </div>

      <div className={styles.performanceSection}>
        <SalesPerformanceChart />
      </div>
    </div>
  );
}

export default Reports;

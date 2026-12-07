//SalesByCategory.jsx
//responsible for displaying sales by category chart.

import styles from "./salesByCategory.module.css";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

import useSalesByCategory from "./useSalesByCategory.js";

function SalesByCategory({ dateRange }) {
  const { categories, types, totalSales } = useSalesByCategory(dateRange);

  return (
    <div className={styles.salesByCategory}>
      <div className={styles.chartHeader}>
        <h3 className={styles.chartTitle}>SALES BY CATEGORY</h3>

        <p className={styles.chartSubtitle}>
          Sales distribution by category and type over the selected period
        </p>
      </div>

      <div className={styles.chartContainer}>
        {categories.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categories}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={95}
              >
                {categories.map((category, index) => (
                  <Cell
                    key={category.name}
                    className={`${styles.innerSlice} ${
                      styles[`palette${index % 12}`]
                    }`}
                  />
                ))}
              </Pie>

              <Pie
                data={types}
                dataKey="value"
                nameKey="name"
                innerRadius={105}
                outerRadius={145}
                label={({ name, percent }) =>
                  percent >= 0.05 ? name.toUpperCase() : ""
                }
                labelLine={true}
              >
                {types.map((type, index) => (
                  <Cell
                    key={index}
                    className={`${styles.outerSlice} ${
                      styles[`palette${type.categoryIndex % 12}`]
                    } ${styles[`shade${type.typeIndex % 5}`]}`}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value) => [
                  `₪${Number(value).toLocaleString("en-US")}`,
                  "Sales",
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className={styles.noResults}>No sales data available.</p>
        )}

        {categories.length > 0 && (
          <div className={styles.chartCenter}>
            <span>TOTAL SALES</span>
            <strong>₪{totalSales.toLocaleString("en-US")}</strong>
          </div>
        )}
      </div>

      <div className={styles.legend}>
        {categories.map((category, index) => (
          <div className={styles.legendItem} key={category.name}>
            <span
              className={`${styles.legendColor} ${
                styles[`palette${index % 12}`]
              }`}
            />

            <span>{category.name.toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SalesByCategory;

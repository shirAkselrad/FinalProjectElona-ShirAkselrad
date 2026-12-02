const createUsersSummaryHTML = require("./usersPDF/createUsersSummaryHTML");
const createClientsSummaryHTML = require("./usersPDF/createClientsSummaryHTML");
const createTopClientsHTML = require("./usersPDF/createTopClientsHTML");
const createInventorySummaryHTML = require("./InventoryPDF/createInventorySummaryHTML");
const createProductProfitChartsHTML = require("./InventoryPDF/createProductProfitChartsHTML");
const createOrdersSummaryHTML = require("./ordersPDF/createOrdersSummaryHTML");
const createProductReturnsChartHTML = require("./ordersPDF/createProductReturnsChartHTML");
const createOrdersCancellationsChartHTML = require("./ordersPDF/createOrdersCancellationsChartHTML");

function escapeHTML(value) {
  //converting special chars to HTML format
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

//how each value will be displayed in the table
function formatValue(value, key) {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  if (value instanceof Date) {
    return value.toLocaleDateString("en-GB");
  }

  if (key === "difference" && Number(value) > 0) {
    return `+${value}`;
  }

  return String(value);
}

//determining cell color according to sales performance
function getCellClass(column, row) {
  if (column.key === "performance") {
    switch (row.performance) {
      case "Exceeded":
      case "Met":
        return "success";

      case "Below Target":
        return "danger";

      case "In Progress":
        return "warning";

      default:
        return "neutral";
    }
  }

  if (
    column.key === "difference" &&
    row.performance !== undefined &&
    row.difference !== null
  ) {
    if (row.performance === "In Progress") {
      return "warning";
    }

    if (row.difference > 0) return "success";
    if (row.difference < 0) return "danger";

    return "neutral";
  }

  return "";
}

//creating the report HTML
function createReportHTML(
  title,
  columns,
  rows,
  from,
  to,
  summary = null,
  type = null,
) {
  const generatedDate = new Date().toLocaleDateString("en-GB");

  const isUsersReport = type === "users";
  const isInventoryReport = type === "inventory";
  const isOrdersReport = type === "orders";

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />

        <style>

          * {
            box-sizing: border-box;
          }

          body {
            margin: 0;
            font-family: Arial, sans-serif;
            color: #382116;
            font-size: 11px;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          /* Report Header */

          .reportHeader {
            text-align: center;
            padding-bottom: 20px;
            border-bottom: 2px solid #4b1426;
          }

          .brand {
            margin: 0;
            font-family: Georgia, serif;
            font-size: 30px;
            font-weight: normal;
            letter-spacing: 5px;
            color: #4b1426;
          }

          .subtitle {
            margin-top: 8px;
            font-size: 9px;
            letter-spacing: 2px;
            color: #997783;
          }

          .reportTitle {
            margin: 22px 0 0;
            font-size: 18px;
            font-weight: 500;
            color: #4b1426;
          }

          /* Report Details */

          .reportDetails {
            display: flex;
            justify-content: space-between;
            margin: 22px 0;
            font-size: 11px;
            color: #765563;
          }

          .reportDetails p {
            margin: 5px 0;
          }

          /* Table */

          table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            font-size: 10px;
          }

          th,
          td {
            padding: 9px 7px;
            border: 1px solid #e8d7d2;
            text-align: left;
            overflow-wrap: anywhere;
          }

          th {
            background-color: #4b1426;
            color: white;
            font-weight: 600;
          }

          tbody tr:nth-child(even) {
            background-color: #f6f0e9;
          }

          thead {
            display: table-header-group;
          }

          tr {
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .emptyMessage {
            text-align: center;
            padding: 25px;
            color: #997783;
          }

          /* Sales Performance Colors */

          td.success {
            background-color: #e3f2e8;
            color: #26734d;
            font-weight: 600;
          }

          td.danger {
            background-color: #f8e2e2;
            color: #a12f39;
            font-weight: 600;
          }

          td.warning {
            background-color: #fff0d5;
            color: #986315;
            font-weight: 600;
          }

          td.neutral {
            background-color: #ededed;
            color: #666666;
            font-weight: 600;
          }

          /* Report Summary */

          .reportSummary {
            margin: 15px 0 18px;
          }

          .sectionTitle {
            margin: 18px 0 10px;
            padding-bottom: 6px;
            border-bottom: 1px solid #e8d7d2;
            color: #4b1426;
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 1px;
            break-after: avoid;
            page-break-after: avoid;
          }

          .summaryDescription {
            margin: 8px 0;
            color: #997783;
            font-size: 10px;
            line-height: 1.5;
          }

          /* Summary Cards */

          .summaryCards {
            display: flex;
            gap: 10px;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .summaryCard {
            flex: 1;
            min-width: 0;
            padding: 10px 8px;
            text-align: center;
            background-color: #f6f0e9;
            border: 1px solid #e8d7d2;
          }

          .summaryValue {
            color: #4b1426;
            font-family: Georgia, serif;
            font-size: 22px;
          }

          .summaryLabel {
            margin-top: 5px;
            color: #765563;
            font-size: 10px;
            letter-spacing: 0.3px;
          }

          /* Clients Section */

          .clientsSection {
            break-before: page;
            page-break-before: always;
            margin-top: 0;
          }

          .clientsSection > .sectionTitle:first-child {
            margin-top: 0;
          }

          /* Clients By City */

          .citiesContainer {
            padding: 15px;
            border: 1px solid #e8d7d2;
          }

          .cityRow {
            display: flex;
            align-items: center;
            gap: 15px;
            margin: 12px 0;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .cityName {
            width: 120px;
            overflow-wrap: anywhere;
            color: #765563;
          }

          .cityBar {
            flex: 1;
            height: 14px;
            background-color: #f6f0e9;
          }

          .cityBarFill {
            height: 100%;
            background-color: #4b1426;
          }

          .cityCount {
            width: 40px;
            text-align: right;
            font-weight: 600;
            color: #4b1426;
          }

          .cityPercentage {
            width: 50px;
            text-align: right;
            color: #997783;
          }

          /* Top Clients Section */

          .topClientsSection {
            margin-top: 25px;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .topClientsTable {
            margin-top: 12px;
          }

          .topClientsTable th:nth-child(1) {
            width: 8%;
          }

          .topClientsTable th:nth-child(2) {
            width: 25%;
          }

          .topClientsTable th:nth-child(3) {
            width: 37%;
          }

          .topClientsTable th:nth-child(4),
          .topClientsTable th:nth-child(5) {
            width: 15%;
          }

          .topClientsTable th:nth-child(1),
          .topClientsTable th:nth-child(4),
          .topClientsTable th:nth-child(5),
          .topClientsTable td:nth-child(1),
          .topClientsTable td:nth-child(4),
          .topClientsTable td:nth-child(5) {
            text-align: center;
          }

          /* Inventory Financial Section */

          .inventoryFinancialSection {
            margin-top: 10px;
            break-before: auto;
            page-break-before: auto;
          }

          .inventoryFinancialSection .reportSummary {
            margin: 0 0 8px;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .inventoryFinancialSection .sectionTitle {
            margin: 12px 0 7px;
            padding-bottom: 5px;
            font-size: 12px;
          }

          /* Compact Inventory Summary Cards */

          .inventoryFinancialSection .summaryCards {
            gap: 8px;
          }

          .inventoryFinancialSection .summaryCard {
            padding: 6px 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
            gap: 5px 10px;
          }

          .inventoryFinancialSection .summaryValue {
            font-size: 16px;
            overflow-wrap: anywhere;
          }

          .inventoryFinancialSection .summaryLabel {
            margin: 0;
            font-size: 9px;
            letter-spacing: 0;
          }

          .inventoryFinancialSection .summaryDescription {
            margin: 5px 0;
            font-size: 9px;
            line-height: 1.4;
          }

          /* Profit and Loss Cards */

          .summaryCard.positiveProfit {
            background-color: #e3f2e8;
            border-color: #b6d7c2;
          }

          .positiveProfit .summaryValue,
          .positiveProfit .summaryLabel {
            color: #26734d;
          }

          .summaryCard.negativeProfit {
            background-color: #f8e2e2;
            border-color: #e1b5b5;
          }

          .negativeProfit .summaryValue,
          .negativeProfit .summaryLabel {
            color: #a12f39;
          }

          .summaryCard.neutralProfit {
            background-color: #ededed;
            border-color: #d5d5d5;
          }

          .neutralProfit .summaryValue,
          .neutralProfit .summaryLabel {
            color: #666666;
          }

          /* Product Profitability */

          .profitabilitySection {
            margin-top: 10px;
          }

          /* Chart Legend */

          .chartLegend {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;
            gap: 15px;
            margin: 5px 0 8px;
            break-inside: avoid;
            page-break-inside: avoid;
            break-after: avoid;
            page-break-after: avoid;
          }

          .chartLegendItem {
            display: flex;
            align-items: center;
            gap: 5px;
            color: #765563;
            font-size: 9px;
          }

          .chartLegendItem span {
            display: inline-block;
            width: 9px;
            height: 9px;
            border-radius: 1px;
          }

          /* Main Categories */

          .profitCategory {
            margin-top: 10px;
          }

          .profitCategoryTitle {
            background-color: #4b1426;
            color: #ffffff;
            padding: 5px 10px;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            break-after: avoid;
            page-break-after: avoid;
          }

          /* Category and Type Financial Summary */

          .typeFinancialSummary {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 5px;
            padding: 4px 8px;
            margin: 4px 0;
            background-color: #f6f0e9;
            border: 1px solid #e8d7d2;
            color: #765563;
            font-size: 9px;
            break-inside: avoid;
            page-break-inside: avoid;
            break-after: avoid;
            page-break-after: avoid;
          }

          .typeFinancialSummary strong {
            margin-left: 2px;
            color: #382116;
          }

          /* Product Charts */

          .profitChartsGrid {
            display: block;
          }

          .profitChartBlock {
            width: 100%;
            margin: 0 0 8px;
            padding: 6px 10px;
            border: 1px solid #e8d7d2;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .profitTypeTitle {
            margin: 0 0 4px;
            padding-bottom: 4px;
            color: #4b1426;
            font-size: 11px;
            font-weight: 600;
            border-bottom: 1px solid #e8d7d2;
            break-after: avoid;
            page-break-after: avoid;
          }

          .profitChart {
            display: block;
            width: 100%;
            height: auto;
            font-family: Arial, sans-serif;
          }

          .profitChartBlock .typeFinancialSummary {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 5px;
            padding: 4px 8px;
            margin: 4px 0;
          }

          /* Orders Summary */

          .ordersSummary {
            margin: 10px 0 8px;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .ordersSummary .sectionTitle {
            margin: 12px 0 7px;
            padding-bottom: 5px;
            font-size: 12px;
          }

          .ordersSummary .summaryCards {
            gap: 6px;
          }

          .ordersSummary .summaryCard {
            padding: 6px 4px;
          }

          .ordersSummary .summaryValue {
            font-size: 16px;
            overflow-wrap: anywhere;
          }

          .ordersSummary .summaryLabel {
            margin-top: 3px;
            font-size: 9px;
            letter-spacing: 0;
          }

          .ordersSummary .summaryDescription {
            margin: 5px 0;
            font-size: 9px;
            line-height: 1.4;
          }

          /* Orders Analysis */

          .ordersAnalysisSection {
            margin-top: 12px;
          }

          .ordersAnalysisSection .sectionTitle {
            margin: 12px 0 7px;
            padding-bottom: 5px;
            font-size: 12px;
          }

          .ordersAnalysisSection .summaryDescription {
            margin: 5px 0;
            font-size: 9px;
            line-height: 1.4;
            break-after: avoid;
            page-break-after: avoid;
          }

          /* Orders Charts */

          .ordersChartBlock {
            width: 100%;
            padding: 6px 10px;
            margin: 0 0 8px;
            border: 1px solid #e8d7d2;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .ordersChartTitle {
            margin: 0 0 5px;
            padding-bottom: 4px;
            font-size: 11px;
            font-weight: 600;
            color: #4b1426;
            border-bottom: 1px solid #e8d7d2;
            break-after: avoid;
            page-break-after: avoid;
          }

          .ordersChart {
            display: block;
            width: 100%;
            height: auto;
            font-family: Arial, sans-serif;
          }

          /* Cancellation Summary */

          .cancellationSummaryCards {
            gap: 8px;
            margin-top: 8px;
          }

          .cancellationSummaryCards .summaryCard {
            padding: 6px 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
            gap: 5px 10px;
          }

          .cancellationSummaryCards .summaryValue {
            font-size: 16px;
          }

          .cancellationSummaryCards .summaryLabel {
            margin: 0;
            font-size: 9px;
            letter-spacing: 0;
          }

          .cancellationSummaryCards .summaryCard:nth-child(2) .summaryValue,
          .cancellationSummaryCards .summaryCard:nth-child(3) .summaryValue {
            color: #a12f39;
          }

        </style>
      </head>

      <body>

        <!-- Report Header -->

        <div class="reportHeader">
          <h1 class="brand">ELONA</h1>

          <div class="subtitle">
            EXCLUSIVE FASHION FOR STRONG WOMEN
          </div>

          <h2 class="reportTitle">
            ${escapeHTML(title)}
          </h2>
        </div>

        <!-- Report Details -->

        <div class="reportDetails">

          <div>
            <p>
              <strong>Generated:</strong>
              ${escapeHTML(generatedDate)}
            </p>

            <p>
              <strong>Total Records:</strong>
              ${rows.length}
            </p>
          </div>

          ${
            from && to
              ? `
                <div>
                  <p>
                    <strong>From:</strong>
                    ${escapeHTML(from)}
                  </p>

                  <p>
                    <strong>To:</strong>
                    ${escapeHTML(to)}
                  </p>
                </div>
              `
              : ""
          }

        </div>

        <!-- Users Overview -->

        ${isUsersReport && summary ? createUsersSummaryHTML(summary) : ""}

        <!-- Inventory Financial Summary -->

        ${
          isInventoryReport && summary
            ? `
              <section class="inventoryFinancialSection">

                ${createInventorySummaryHTML(summary)}

              </section>

              <h3 class="sectionTitle">
                INVENTORY DETAILS
              </h3>
            `
            : ""
        }

        <!-- Orders Overview -->

        ${isOrdersReport && summary ? createOrdersSummaryHTML(summary) : ""}

        <!-- Main Report Table -->

        <table>
          <thead>
            <tr>
              ${columns
                .map(
                  (column) => `
                    <th>${escapeHTML(column.label)}</th>
                  `,
                )
                .join("")}
            </tr>
          </thead>

          <tbody>
            ${
              rows.length
                ? rows
                    .map(
                      (row) => `
                        <tr>
                          ${columns
                            .map(
                              (column) => `
                                <td class="${getCellClass(column, row)}">
                                  ${escapeHTML(
                                    formatValue(row[column.key], column.key),
                                  )}
                                </td>
                              `,
                            )
                            .join("")}
                        </tr>
                      `,
                    )
                    .join("")
                : `
                  <tr>
                    <td
                      colspan="${columns.length}"
                      class="emptyMessage"
                    >
                      No records found for this report.
                    </td>
                  </tr>
                `
            }
          </tbody>
        </table>

        <!-- Clients Overview -->

        ${
          isUsersReport && summary
            ? createClientsSummaryHTML(summary, escapeHTML)
            : ""
        }

        <!-- Top 10 Clients -->

        ${
          isUsersReport && summary
            ? createTopClientsHTML(summary.topClients, escapeHTML)
            : ""
        }

        <!-- Inventory Profitability Charts -->

        ${
          isInventoryReport && summary
            ? `
              <section class="inventoryFinancialSection">

                ${createProductProfitChartsHTML(summary.categories, escapeHTML)}

              </section>
            `
            : ""
        }

        <!-- Orders Analysis Charts -->

        ${
          isOrdersReport && summary
            ? `
              ${createProductReturnsChartHTML(
                summary.productsReturns,
                escapeHTML,
              )}

              ${createOrdersCancellationsChartHTML(
                summary.ordersCancellations,
                escapeHTML,
              )}
            `
            : ""
        }

      </body>
    </html>
  `;
}

module.exports = createReportHTML;

//reportStyles.js
//Contains the CSS styles used in all PDF reports.

const reportStyles = `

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

`;

module.exports = reportStyles;

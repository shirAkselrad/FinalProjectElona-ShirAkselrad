//createReportHTML.js
//responsible for building the full report in HTML format.
//formats the data and adds the summaries and charts for each report type.

const createUsersSummaryHTML = require("./usersPDF/createUsersSummaryHTML");
const createClientsSummaryHTML = require("./usersPDF/createClientsSummaryHTML");
const createTopClientsHTML = require("./usersPDF/createTopClientsHTML");
const createInventorySummaryHTML = require("./InventoryPDF/createInventorySummaryHTML");
const createProductProfitChartsHTML = require("./InventoryPDF/createProductProfitChartsHTML");
const createOrdersSummaryHTML = require("./ordersPDF/createOrdersSummaryHTML");
const createProductReturnsChartHTML = require("./ordersPDF/createProductReturnsChartHTML");
const createOrdersCancellationsChartHTML = require("./ordersPDF/createOrdersCancellationsChartHTML");

const reportStyles = require("./reportStyles");

const {
  reportHTML,
  dateRangeHTML,
  tableHTML,
  emptyTableHTML,
  inventorySummaryHTML,
  inventoryChartsHTML,
  fillTemplate,
} = require("./reportHTMLTemplates");

//convert special characters to HTML format
function escapeHTML(value) {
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

//format values for the report table
function formatValue(value) {
  if (value === null || value === undefined || value === "") return "-";
  if (value instanceof Date) return value.toLocaleDateString("en-GB");
  return String(value);
}

//create the selected date range
function createDateRange(from, to) {
  if (!from || !to) return "";

  return fillTemplate(dateRangeHTML, {
    from: escapeHTML(from),
    to: escapeHTML(to),
  });
}

//create the table headers
function createTableHeaders(columns) {
  return columns
    .map((column) => `<th>${escapeHTML(column.label)}</th>`)
    .join("");
}

//create a row of the report table
function createTableRow(row, columns) {
  const cells = columns.map((column) => {
    const value = escapeHTML(formatValue(row[column.key]));
    return `<td>${value}</td>`;
  });

  return `<tr>${cells.join("")}</tr>`;
}

//create the report table rows
function createTableRows(rows, columns) {
  if (!rows.length)
    return fillTemplate(emptyTableHTML, {
      columnCount: columns.length,
    });

  return rows.map((row) => createTableRow(row, columns)).join("");
}

//create the main report table
function createTable(columns, rows) {
  return fillTemplate(tableHTML, {
    headers: createTableHeaders(columns),
    rows: createTableRows(rows, columns),
  });
}

//create the summary before the main table
function createReportSummary(type, summary) {
  if (!summary) return "";

  if (type === "users") return createUsersSummaryHTML(summary);
  if (type === "orders") return createOrdersSummaryHTML(summary);

  if (type === "inventory")
    return fillTemplate(inventorySummaryHTML, {
      summary: createInventorySummaryHTML(summary),
    });

  return "";
}

//create the users report sections after the main table
function createUsersSections(summary) {
  return (
    createClientsSummaryHTML(summary, escapeHTML) +
    createTopClientsHTML(summary.topClients, escapeHTML)
  );
}

//create the orders report charts
function createOrdersSections(summary) {
  return (
    createProductReturnsChartHTML(summary.productsReturns, escapeHTML) +
    createOrdersCancellationsChartHTML(summary.ordersCancellations, escapeHTML)
  );
}

//create the additional sections after the main table
function createAdditionalSections(type, summary) {
  if (!summary) return "";

  if (type === "users") return createUsersSections(summary);
  if (type === "orders") return createOrdersSections(summary);

  if (type === "inventory")
    return fillTemplate(inventoryChartsHTML, {
      charts: createProductProfitChartsHTML(summary.categories, escapeHTML),
    });

  return "";
}

//create the full report HTML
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
  return fillTemplate(reportHTML, {
    styles: reportStyles,
    title: escapeHTML(title),
    generatedDate: escapeHTML(generatedDate),
    totalRecords: rows.length,
    dateRange: createDateRange(from, to),
    summary: createReportSummary(type, summary),
    table: createTable(columns, rows),
    additionalSections: createAdditionalSections(type, summary),
  });
}

module.exports = createReportHTML;

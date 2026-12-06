//reportHTMLTemplates.js
//Contains the HTML templates for the report, date range and table.

const reportHTML = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <style>{{styles}}</style>
      </head>

      <body>
        <!-- Report Header -->
        <div class="reportHeader">
          <h1 class="brand">ELONA</h1>
          <div class="subtitle">
            EXCLUSIVE FASHION FOR STRONG WOMEN
          </div>
          <h2 class="reportTitle">{{title}}</h2>
        </div>

        <!-- Report Details -->
        <div class="reportDetails">
          <div>
            <p>
              <strong>Generated:</strong>
              {{generatedDate}}
            </p>
            <p>
              <strong>Total Records:</strong>
              {{totalRecords}}
            </p>
          </div>
          {{dateRange}}
        </div>

        <!-- Report Summary -->
        {{summary}}

        <!-- Main Report Table -->
        {{table}}

        <!-- Additional Report Sections -->
        {{additionalSections}}
      </body>
    </html>
  `;

//selected date range
const dateRangeHTML = `
  <div>
    <p>
      <strong>From:</strong>
      {{from}}
    </p>
    <p>
      <strong>To:</strong>
      {{to}}
    </p>
  </div>
`;

//main report table
const tableHTML = `
  <table>
    <thead>
      <tr>{{headers}}</tr>
    </thead>
    <tbody>
      {{rows}}
    </tbody>
  </table>
`;

//message when the table has no records
const emptyTableHTML = `
  <tr>
    <td colspan="{{columnCount}}" class="emptyMessage">
      No records found for this report.
    </td>
  </tr>
`;

//inventory summary and table title
const inventorySummaryHTML = `
  <section class="inventoryFinancialSection">
    {{summary}}
  </section>
  <h3 class="sectionTitle">
    INVENTORY DETAILS
  </h3>
`;

//inventory profitability charts
const inventoryChartsHTML = `
  <section class="inventoryFinancialSection">
    {{charts}}
  </section>
`;

//add the values to an HTML template
function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key]);
}

module.exports = {
  reportHTML,
  dateRangeHTML,
  tableHTML,
  emptyTableHTML,
  inventorySummaryHTML,
  inventoryChartsHTML,
  fillTemplate,
};

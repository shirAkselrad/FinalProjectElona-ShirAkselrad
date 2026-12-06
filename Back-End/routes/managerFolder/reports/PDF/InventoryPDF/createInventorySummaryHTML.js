//createInventorySummaryHTML.js
//responsible for creating the financial summary of the inventory report.
//displays sold units, total cost, total sales and estimated gross profit.

//HTML template for the inventory financial summary
const summaryHTML = `
    <section class="reportSummary">

      <h3 class="sectionTitle">
        INVENTORY FINANCIAL SUMMARY
      </h3>

      <div class="summaryCards">

        <div class="summaryCard">
          <div class="summaryValue">
            {{totalUnitsSold}}
          </div>
          <div class="summaryLabel">
            Units Sold
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            {{totalCost}}
          </div>
          <div class="summaryLabel">
            Total Cost
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            {{totalSales}}
          </div>
          <div class="summaryLabel">
            Total Sales
          </div>
        </div>

        <div class="summaryCard {{profitClass}}">
          <div class="summaryValue">
            {{totalProfit}}
          </div>
          <div class="summaryLabel">
            Estimated Gross Profit
          </div>
        </div>

      </div>

      <div class="summaryDescription">
        Financial results for products sold within the selected
        date range, based on current product costs and recorded
        item sales amounts, before adjustments for order-level
        discounts, loyalty points and VAT.
      </div>

    </section>
  `;

//format financial values
function formatMoney(value) {
  return Number(value).toLocaleString("en-US", {
    style: "currency",
    currency: "ILS",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

//choose the profit style according to its value
function getProfitClass(totalProfit) {
  if (totalProfit > 0) return "positiveProfit";
  if (totalProfit < 0) return "negativeProfit";
  return "neutralProfit";
}

//add the values to the HTML template
function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key]);
}

//create the inventory financial summary
function createInventorySummaryHTML(summary) {
  if (!summary) return "";

  const { totalUnitsSold, totalCost, totalSales, totalProfit } = summary;
  const profitSign = totalProfit > 0 ? "+" : "";

  return fillTemplate(summaryHTML, {
    totalUnitsSold,
    totalCost: formatMoney(totalCost),
    totalSales: formatMoney(totalSales),
    totalProfit: profitSign + formatMoney(totalProfit),
    profitClass: getProfitClass(totalProfit),
  });
}

module.exports = createInventorySummaryHTML;

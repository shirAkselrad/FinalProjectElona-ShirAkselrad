//formatting financial values
function formatMoney(value) {
  return Number(value).toLocaleString("en-US", {
    style: "currency",
    currency: "ILS",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

//creating the inventory financial summary
function createInventorySummaryHTML(summary) {
  if (!summary) return "";

  const { totalUnitsSold, totalCost, totalSales, totalProfit } = summary;

  const profitClass =
    totalProfit > 0
      ? "positiveProfit"
      : totalProfit < 0
        ? "negativeProfit"
        : "neutralProfit";

  return `
    <section class="reportSummary">

      <h3 class="sectionTitle">
        INVENTORY FINANCIAL SUMMARY
      </h3>

      <div class="summaryCards">

        <div class="summaryCard">
          <div class="summaryValue">
            ${totalUnitsSold}
          </div>
          <div class="summaryLabel">
            Units Sold
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            ${formatMoney(totalCost)}
          </div>
          <div class="summaryLabel">
            Total Cost
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            ${formatMoney(totalSales)}
          </div>
          <div class="summaryLabel">
            Total Sales
          </div>
        </div>

        <div class="summaryCard ${profitClass}">
          <div class="summaryValue">
            ${totalProfit > 0 ? "+" : ""}${formatMoney(totalProfit)}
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
}

module.exports = createInventorySummaryHTML;

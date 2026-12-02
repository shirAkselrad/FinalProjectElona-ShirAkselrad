//creating orders report summary
function createOrdersSummaryHTML(summary) {
  return `
    <section class="reportSummary ordersSummary">

      <h3 class="sectionTitle">
        ORDERS OVERVIEW
      </h3>

      <div class="summaryCards">

        <div class="summaryCard">
          <div class="summaryValue">
            ${summary.totalOrders}
          </div>

          <div class="summaryLabel">
            Total Orders
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            ${summary.processingOrders}
          </div>

          <div class="summaryLabel">
            Processing
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            ${summary.paidOrders}
          </div>

          <div class="summaryLabel">
            Paid
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            ${summary.shippedOrders}
          </div>

          <div class="summaryLabel">
            Shipped
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            ${summary.completedOrders}
          </div>

          <div class="summaryLabel">
            Completed
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            ${summary.canceledOrders}
          </div>

          <div class="summaryLabel">
            Canceled
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            ${summary.cancellationRate}%
          </div>

          <div class="summaryLabel">
            Cancellation Rate
          </div>
        </div>

      </div>

      <p class="summaryDescription">
        Orders created within the selected date range,
        based on their current status. The cancellation
        rate represents the percentage of canceled orders
        out of all orders created during this period.
      </p>

    </section>

    <h3 class="sectionTitle">
      ORDERS DETAILS
    </h3>
  `;
}

module.exports = createOrdersSummaryHTML;

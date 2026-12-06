//createOrdersSummaryHTML.js
//responsible for creating the orders report summary.
//displays the number of orders by status and the cancellation rate.

//HTML template for the orders summary
const ordersSummaryHTML = `
    <section class="reportSummary ordersSummary">

      <h3 class="sectionTitle">
        ORDERS OVERVIEW
      </h3>

      <div class="summaryCards">

        <div class="summaryCard">
          <div class="summaryValue">
            {{totalOrders}}
          </div>

          <div class="summaryLabel">
            Total Orders
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            {{processingOrders}}
          </div>

          <div class="summaryLabel">
            Processing
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            {{paidOrders}}
          </div>

          <div class="summaryLabel">
            Paid
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            {{shippedOrders}}
          </div>

          <div class="summaryLabel">
            Shipped
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            {{completedOrders}}
          </div>

          <div class="summaryLabel">
            Completed
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            {{canceledOrders}}
          </div>

          <div class="summaryLabel">
            Canceled
          </div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">
            {{cancellationRate}}%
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

//add the values to the HTML template
function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key]);
}

//create the orders report summary
function createOrdersSummaryHTML(summary) {
  return fillTemplate(ordersSummaryHTML, summary);
}

module.exports = createOrdersSummaryHTML;

//creating the chart legend
function createCancellationsChartLegend() {
  return `
    <div class="chartLegend">

      <div class="chartLegendItem">
        <span style="background-color: #4b1426"></span>
        Total Orders
      </div>

      <div class="chartLegendItem">
        <span style="background-color: #a12f39"></span>
        Canceled Orders
      </div>

    </div>
  `;
}

//formatting the period label
function formatPeriod(period) {
  const parts = period.split("-");

  //daily period
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0].slice(-2)}`;
  }

  //monthly period
  if (parts.length === 2) {
    return `${parts[1]}/${parts[0]}`;
  }

  return period;
}

//getting the chart scale
function getChartScale(ordersCancellations) {
  const maxValue = Math.max(
    1,
    ...ordersCancellations.flatMap((period) => [
      period.totalOrders,
      period.canceledOrders,
    ]),
  );

  const step = Math.max(1, Math.ceil(maxValue / 5));

  const upperLimit = Math.ceil(maxValue / step) * step;

  return {
    step,
    upperLimit,
  };
}

//creating the orders and cancellations chart
function createCancellationsChart(ordersCancellations, scale, escapeHTML) {
  if (!ordersCancellations.length) return "";

  const width = 1000;
  const height = 210;

  const padding = {
    top: 25,
    bottom: 45,
    left: 55,
    right: 20,
  };

  const chartWidth = width - padding.left - padding.right;

  const chartHeight = height - padding.top - padding.bottom;

  const { step, upperLimit } = scale;

  //converting quantity to chart coordinates
  function getY(value) {
    return padding.top + chartHeight - (value / upperLimit) * chartHeight;
  }

  const zeroY = getY(0);

  const groupWidth = chartWidth / ordersCancellations.length;

  const barWidth = Math.min(45, groupWidth / 3);

  const barGap = 6;

  //creating horizontal grid lines
  let gridLines = "";

  for (let value = 0; value <= upperLimit; value += step) {
    const y = getY(value);

    gridLines += `
      <line
        x1="${padding.left}"
        y1="${y}"
        x2="${width - padding.right}"
        y2="${y}"
        stroke="${value === 0 ? "#765563" : "#e8d7d2"}"
        stroke-width="0.8"
      />

      <text
        x="${padding.left - 10}"
        y="${y + 3}"
        text-anchor="end"
        font-size="10"
        fill="#765563"
      >
        ${value}
      </text>
    `;
  }

  //creating bars for each period
  const bars = ordersCancellations
    .map((period, index) => {
      const centerX = padding.left + index * groupWidth + groupWidth / 2;

      const ordersX = centerX - barWidth - barGap / 2;

      const cancellationsX = centerX + barGap / 2;

      const ordersY = getY(period.totalOrders);

      const cancellationsY = getY(period.canceledOrders);

      const ordersHeight = zeroY - ordersY;

      const cancellationsHeight = zeroY - cancellationsY;

      return `
        <!-- Total Orders -->

        <rect
          x="${ordersX}"
          y="${ordersY}"
          width="${barWidth}"
          height="${ordersHeight}"
          fill="#4b1426"
          rx="1"
        />

        <text
          x="${ordersX + barWidth / 2}"
          y="${ordersY - 5}"
          text-anchor="middle"
          font-size="10"
          font-weight="600"
          fill="#4b1426"
        >
          ${period.totalOrders}
        </text>

        <!-- Canceled Orders -->

        <rect
          x="${cancellationsX}"
          y="${cancellationsY}"
          width="${barWidth}"
          height="${cancellationsHeight}"
          fill="#a12f39"
          rx="1"
        />

        <text
          x="${cancellationsX + barWidth / 2}"
          y="${cancellationsY - 5}"
          text-anchor="middle"
          font-size="10"
          font-weight="600"
          fill="#a12f39"
        >
          ${period.canceledOrders}
        </text>

        <!-- Period Label -->

        <text
          x="${centerX}"
          y="${zeroY + 17}"
          text-anchor="middle"
          font-size="10"
          fill="#765563"
        >
          ${escapeHTML(formatPeriod(period.period))}
        </text>
      `;
    })
    .join("");

  return `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 ${width} ${height}"
      class="ordersChart"
    >

      <text
        x="${padding.left}"
        y="12"
        font-size="10"
        fill="#765563"
      >
        Number of Orders
      </text>

      ${gridLines}

      ${bars}

      <text
        x="${padding.left + chartWidth / 2}"
        y="${height - 5}"
        text-anchor="middle"
        font-size="10"
        fill="#765563"
      >
        Order Creation Date
      </text>

    </svg>
  `;
}

//creating cancellation statistics
function createCancellationSummary(ordersCancellations) {
  const totalOrders = ordersCancellations.reduce(
    (total, period) => total + period.totalOrders,
    0,
  );

  const canceledOrders = ordersCancellations.reduce(
    (total, period) => total + period.canceledOrders,
    0,
  );

  const cancellationRate =
    totalOrders > 0
      ? ((canceledOrders / totalOrders) * 100).toFixed(2)
      : "0.00";

  return `
    <div class="summaryCards cancellationSummaryCards">

      <div class="summaryCard">
        <div class="summaryValue">
          ${totalOrders}
        </div>

        <div class="summaryLabel">
          Total Orders
        </div>
      </div>

      <div class="summaryCard">
        <div class="summaryValue">
          ${canceledOrders}
        </div>

        <div class="summaryLabel">
          Canceled Orders
        </div>
      </div>

      <div class="summaryCard">
        <div class="summaryValue">
          ${cancellationRate}%
        </div>

        <div class="summaryLabel">
          Cancellation Rate
        </div>
      </div>

    </div>
  `;
}

//creating the orders cancellations section
function createOrdersCancellationsChartHTML(ordersCancellations, escapeHTML) {
  if (!ordersCancellations.length) {
    return `
      <section class="ordersAnalysisSection">

        <h3 class="sectionTitle">
          ORDERS VS CANCELLATIONS OVER TIME
        </h3>

        <div class="emptyMessage">
          No orders found during this period.
        </div>

      </section>
    `;
  }

  const periodsPerChart = 10;

  const charts = [];

  //splitting periods into smaller charts
  for (let i = 0; i < ordersCancellations.length; i += periodsPerChart) {
    charts.push(ordersCancellations.slice(i, i + periodsPerChart));
  }

  //using the same scale for all charts
  const scale = getChartScale(ordersCancellations);

  return `
    <section class="ordersAnalysisSection">

      <h3 class="sectionTitle">
        ORDERS VS CANCELLATIONS OVER TIME
      </h3>

      <p class="summaryDescription">
        Comparison between the total number of orders
        created during the selected period and the
        number of those orders currently canceled.
      </p>

      ${createCancellationsChartLegend()}

      ${charts
        .map(
          (periods, index) => `
            <div class="ordersChartBlock">

              ${
                charts.length > 1
                  ? `
                    <h4 class="ordersChartTitle">
                      Period (${index + 1}/${charts.length})
                    </h4>
                  `
                  : ""
              }

              ${createCancellationsChart(periods, scale, escapeHTML)}

            </div>
          `,
        )
        .join("")}

      ${createCancellationSummary(ordersCancellations)}

    </section>
  `;
}

module.exports = createOrdersCancellationsChartHTML;

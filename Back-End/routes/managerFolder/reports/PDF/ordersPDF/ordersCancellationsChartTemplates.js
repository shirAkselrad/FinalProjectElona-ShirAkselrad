//ordersCancellationsChartTemplates.js
//Contains the HTML and SVG templates for the orders and cancellations charts.

//chart legend
const chartLegendHTML = `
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

//horizontal grid line and its value
const gridLineHTML = `
  <line
    x1="{{left}}"
    y1="{{y}}"
    x2="{{right}}"
    y2="{{y}}"
    stroke="{{color}}"
    stroke-width="0.8"
  />

  <text
    x="{{labelX}}"
    y="{{labelY}}"
    text-anchor="end"
    font-size="10"
    fill="#765563"
  >
    {{value}}
  </text>
`;

//chart bar and its value
const barHTML = `
  <rect
    x="{{x}}"
    y="{{y}}"
    width="{{barWidth}}"
    height="{{barHeight}}"
    fill="{{color}}"
    rx="1"
  />

  <text
    x="{{labelX}}"
    y="{{labelY}}"
    text-anchor="middle"
    font-size="10"
    font-weight="600"
    fill="{{color}}"
  >
    {{value}}
  </text>
`;

//orders and cancellations bars for a period
const periodHTML = `
  <!-- Total Orders -->
  {{ordersBar}}

  <!-- Canceled Orders -->
  {{cancellationsBar}}

  <!-- Period Label -->
  <text
    x="{{centerX}}"
    y="{{labelY}}"
    text-anchor="middle"
    font-size="10"
    fill="#765563"
  >
    {{period}}
  </text>
`;

//complete SVG chart
const chartHTML = `
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 {{width}} {{height}}"
    class="ordersChart"
  >

    <text
      x="{{left}}"
      y="12"
      font-size="10"
      fill="#765563"
    >
      Number of Orders
    </text>

    {{gridLines}}

    {{bars}}

    <text
      x="{{titleX}}"
      y="{{titleY}}"
      text-anchor="middle"
      font-size="10"
      fill="#765563"
    >
      Order Creation Date
    </text>

  </svg>
`;

//cancellation statistics
const cancellationSummaryHTML = `
  <div class="summaryCards cancellationSummaryCards">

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
        {{canceledOrders}}
      </div>

      <div class="summaryLabel">
        Canceled Orders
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
`;

//message when there are no orders
const emptyOrdersHTML = `
  <section class="ordersAnalysisSection">

    <h3 class="sectionTitle">
      ORDERS VS CANCELLATIONS OVER TIME
    </h3>

    <div class="emptyMessage">
      No orders found during this period.
    </div>

  </section>
`;

//chart title when there is more than one chart
const chartTitleHTML = `
  <h4 class="ordersChartTitle">
    Period ({{index}}/{{totalCharts}})
  </h4>
`;

//single chart block
const chartBlockHTML = `
  <div class="ordersChartBlock">

    {{title}}

    {{chart}}

  </div>
`;

//complete orders and cancellations section
const ordersAnalysisHTML = `
  <section class="ordersAnalysisSection">

    <h3 class="sectionTitle">
      ORDERS VS CANCELLATIONS OVER TIME
    </h3>

    <p class="summaryDescription">
      Comparison between the total number of orders
      created during the selected period and the
      number of those orders currently canceled.
    </p>

    {{legend}}

    {{charts}}

    {{summary}}

  </section>
`;

//add the values to an HTML template
function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key]);
}

module.exports = {
  chartLegendHTML,
  gridLineHTML,
  barHTML,
  periodHTML,
  chartHTML,
  cancellationSummaryHTML,
  emptyOrdersHTML,
  chartTitleHTML,
  chartBlockHTML,
  ordersAnalysisHTML,
  fillTemplate,
};

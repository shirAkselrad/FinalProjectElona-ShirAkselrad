//productReturnsChartTemplates.js
//Contains the HTML and SVG templates for the product returns charts.

//chart legend
const chartLegendHTML = `
  <div class="chartLegend">

    <div class="chartLegendItem">
      <span style="background-color: #4b1426"></span>
      Ordered Units
    </div>

    <div class="chartLegendItem">
      <span style="background-color: #a12f39"></span>
      Returned Units
    </div>

  </div>
`;

//vertical grid line and its value
const gridLineHTML = `
  <line
    x1="{{x}}"
    y1="{{top}}"
    x2="{{x}}"
    y2="{{bottom}}"
    stroke="{{color}}"
    stroke-width="0.8"
  />

  <text
    x="{{x}}"
    y="{{labelY}}"
    text-anchor="middle"
    font-size="10"
    fill="#765563"
  >
    {{value}}
  </text>
`;

//product name line
const productNameHTML = `
  <text
    x="{{x}}"
    y="{{y}}"
    text-anchor="end"
    font-size="11"
    font-weight="600"
    fill="#382116"
  >
    {{name}}
  </text>
`;

//horizontal chart bar and its value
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
    font-size="10"
    font-weight="600"
    fill="{{color}}"
  >
    {{value}}
  </text>
`;

//product name and its bars
const productGroupHTML = `
  {{productName}}

  {{orderedBar}}

  {{returnedBar}}
`;

//complete SVG chart
const chartHTML = `
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 {{width}} {{height}}"
    class="ordersChart"
  >

    {{gridLines}}

    {{bars}}

    <text
      x="{{titleX}}"
      y="{{titleY}}"
      text-anchor="middle"
      font-size="10"
      fill="#765563"
    >
      Quantity (Units)
    </text>

  </svg>
`;

//message when there are no ordered products
const emptyReturnsHTML = `
  <section class="ordersAnalysisSection">

    <h3 class="sectionTitle">
      ORDERED VS RETURNED PRODUCTS
    </h3>

    <div class="emptyMessage">
      No ordered products found during this period.
    </div>

  </section>
`;

//chart title when there is more than one chart
const chartTitleHTML = `
  <h4 class="ordersChartTitle">
    Products ({{index}}/{{totalCharts}})
  </h4>
`;

//single chart block
const chartBlockHTML = `
  <div class="ordersChartBlock">

    {{title}}

    {{chart}}

  </div>
`;

//complete product returns section
const returnsSectionHTML = `
  <section class="ordersAnalysisSection">

    <h3 class="sectionTitle">
      ORDERED VS RETURNED PRODUCTS
    </h3>

    <p class="summaryDescription">
      Comparison between the original ordered quantities
      and refunded quantities for orders created within
      the selected date range.
    </p>

    {{legend}}

    {{charts}}

  </section>
`;

//add the values to an HTML template
function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key]);
}

module.exports = {
  chartLegendHTML,
  gridLineHTML,
  productNameHTML,
  barHTML,
  productGroupHTML,
  chartHTML,
  emptyReturnsHTML,
  chartTitleHTML,
  chartBlockHTML,
  returnsSectionHTML,
  fillTemplate,
};

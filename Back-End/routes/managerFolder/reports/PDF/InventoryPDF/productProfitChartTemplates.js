//productProfitChartTemplates.js
//contains the HTML and SVG templates for the product profitability charts.

//chart legend
const chartLegend = `
  <div class="chartLegend">
    <div class="chartLegendItem">
      <span style="background-color: #ad7949"></span>
      Total Cost
    </div>

    <div class="chartLegendItem">
      <span style="background-color: #4b1426"></span>
      Total Sales
    </div>

    <div class="chartLegendItem">
      <span style="background-color: #26734d"></span>
      Profit
    </div>

    <div class="chartLegendItem">
      <span style="background-color: #a12f39"></span>
      Loss
    </div>

    <div class="chartLegendItem">
      <span style="background-color: #999999"></span>
      Break Even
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
    stroke="#e8d7d2"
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

//financial value bar and its label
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

//product name line
const productNameHTML = `
  <text
    x="{{centerX}}"
    y="{{y}}"
    text-anchor="middle"
    font-size="11"
    font-weight="600"
    fill="#382116"
  >
    {{name}}
  </text>
`;

//product bars, name and sold units
const productGroupHTML = `
  {{productBars}}

  {{productName}}

  <text
    x="{{centerX}}"
    y="{{unitsY}}"
    text-anchor="middle"
    font-size="10"
    fill="#997783"
  >
    Units Sold: {{unitsSold}}
  </text>
`;

//complete SVG chart
const chartHTML = `
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 {{width}} {{height}}"
    class="profitChart"
  >

    <text
      x="{{left}}"
      y="12"
      font-size="11"
      fill="#765563"
    >
      Amount (₪)
    </text>

    {{gridLines}}

    <line
      x1="{{left}}"
      y1="{{zeroY}}"
      x2="{{right}}"
      y2="{{zeroY}}"
      stroke="#765563"
      stroke-width="1.2"
    />

    {{bars}}

  </svg>
`;

//financial summary for a category or category type
const typeSummaryHTML = `
  <div class="typeFinancialSummary">

    <div>
      Units Sold:
      <strong>{{totalUnitsSold}}</strong>
    </div>

    <div>
      Cost:
      <strong>₪{{totalCost}}</strong>
    </div>

    <div>
      Sales:
      <strong>₪{{totalSales}}</strong>
    </div>

    <div>
      Estimated Profit:
      <strong style="color: {{profitColor}}">
        ₪{{totalProfit}}
      </strong>
    </div>

  </div>
`;

//message when there are no product sales
const emptyChartsHTML = `
  <h3 class="sectionTitle">
    PRODUCT PROFITABILITY
  </h3>

  <div class="emptyMessage">
    No product sales found during this period.
  </div>
`;

//single chart block
const chartBlockHTML = `
  <div class="profitChartBlock">

    <h4 class="profitTypeTitle">
      {{type}}
      {{chartNumber}}
    </h4>

    {{summary}}

    {{chart}}

  </div>
`;

//category and its charts
const categoryHTML = `
  <div class="profitCategory">

    <div class="profitCategoryTitle">
      {{category}}
    </div>

    {{summary}}

    <div class="profitChartsGrid">
      {{charts}}
    </div>

  </div>
`;

//complete product profitability section
const profitabilityHTML = `
  <section class="profitabilitySection">

    <h3 class="sectionTitle">
      PRODUCT PROFITABILITY BY CATEGORY
    </h3>

    {{legend}}

    {{categories}}

  </section>
`;

//add the values to an HTML template
function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key]);
}

module.exports = {
  chartLegend,
  gridLineHTML,
  barHTML,
  productNameHTML,
  productGroupHTML,
  chartHTML,
  typeSummaryHTML,
  emptyChartsHTML,
  chartBlockHTML,
  categoryHTML,
  profitabilityHTML,
  fillTemplate,
};

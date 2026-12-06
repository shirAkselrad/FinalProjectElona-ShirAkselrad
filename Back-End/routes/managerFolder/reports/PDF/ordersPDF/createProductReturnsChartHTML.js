//createProductReturnsChartHTML.js
//Responsible for creating the product returns section.
//Splits products into charts and uses the same scale for all charts.

const { getChartScale, createReturnsChart } = require("./createReturnsChart");

const {
  chartLegendHTML,
  emptyReturnsHTML,
  chartTitleHTML,
  chartBlockHTML,
  returnsSectionHTML,
  fillTemplate,
} = require("./productReturnsChartTemplates");

//split products into groups of six
function splitProducts(productsReturns) {
  const charts = [];
  const productsPerChart = 6;

  for (let i = 0; i < productsReturns.length; i += productsPerChart) {
    charts.push(productsReturns.slice(i, i + productsPerChart));
  }

  return charts;
}

//create the chart title
function createChartTitle(index, totalCharts) {
  if (totalCharts <= 1) return "";

  return fillTemplate(chartTitleHTML, {
    index: index + 1,
    totalCharts,
  });
}

//create a single chart block
function createChartBlock(products, index, totalCharts, scale, escapeHTML) {
  return fillTemplate(chartBlockHTML, {
    title: createChartTitle(index, totalCharts),
    chart: createReturnsChart(products, scale, escapeHTML),
  });
}

//create all charts using the same scale
function createAllCharts(charts, scale, escapeHTML) {
  return charts
    .map((products, index) =>
      createChartBlock(products, index, charts.length, scale, escapeHTML),
    )
    .join("");
}

//create the product returns section
function createProductReturnsChartHTML(productsReturns, escapeHTML) {
  if (!productsReturns.length) return emptyReturnsHTML;

  const charts = splitProducts(productsReturns);
  const scale = getChartScale(productsReturns);

  return fillTemplate(returnsSectionHTML, {
    legend: chartLegendHTML,
    charts: createAllCharts(charts, scale, escapeHTML),
  });
}

module.exports = createProductReturnsChartHTML;

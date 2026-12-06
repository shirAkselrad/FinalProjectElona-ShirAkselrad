//createOrdersCancellationsChartHTML.js
//responsible for creating the orders and cancellations section.
//splits periods into charts and calculates cancellation statistics.

const {
  getChartScale,
  createCancellationsChart,
} = require("./createCancellationsChart");

const {
  chartLegendHTML,
  cancellationSummaryHTML,
  emptyOrdersHTML,
  chartTitleHTML,
  chartBlockHTML,
  ordersAnalysisHTML,
  fillTemplate,
} = require("./ordersCancellationsChartTemplates");

//calculate the sum of a selected field
function sumField(periods, field) {
  return periods.reduce((total, period) => total + period[field], 0);
}

//create the cancellation statistics
function createCancellationSummary(ordersCancellations) {
  const totalOrders = sumField(ordersCancellations, "totalOrders");
  const canceledOrders = sumField(ordersCancellations, "canceledOrders");

  const cancellationRate =
    totalOrders > 0
      ? ((canceledOrders / totalOrders) * 100).toFixed(2)
      : "0.00";

  return fillTemplate(cancellationSummaryHTML, {
    totalOrders,
    canceledOrders,
    cancellationRate,
  });
}

//split periods into groups of ten
function splitPeriods(ordersCancellations) {
  const charts = [];
  const periodsPerChart = 10;

  for (let i = 0; i < ordersCancellations.length; i += periodsPerChart) {
    charts.push(ordersCancellations.slice(i, i + periodsPerChart));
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
function createChartBlock(periods, index, totalCharts, scale, escapeHTML) {
  return fillTemplate(chartBlockHTML, {
    title: createChartTitle(index, totalCharts),
    chart: createCancellationsChart(periods, scale, escapeHTML),
  });
}

//create all charts using the same scale
function createAllCharts(charts, scale, escapeHTML) {
  return charts
    .map((periods, index) =>
      createChartBlock(periods, index, charts.length, scale, escapeHTML),
    )
    .join("");
}

//create the orders and cancellations section
function createOrdersCancellationsChartHTML(ordersCancellations, escapeHTML) {
  if (!ordersCancellations.length) return emptyOrdersHTML;

  const charts = splitPeriods(ordersCancellations);
  const scale = getChartScale(ordersCancellations);

  return fillTemplate(ordersAnalysisHTML, {
    legend: chartLegendHTML,
    charts: createAllCharts(charts, scale, escapeHTML),
    summary: createCancellationSummary(ordersCancellations),
  });
}

module.exports = createOrdersCancellationsChartHTML;

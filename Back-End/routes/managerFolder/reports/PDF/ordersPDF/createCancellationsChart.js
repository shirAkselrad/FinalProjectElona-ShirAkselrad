//createCancellationsChart.js
//responsible for calculating and creating the orders and cancellations chart.
//calculates the chart dimensions, scale, bars and period labels.

const {
  gridLineHTML,
  barHTML,
  periodHTML,
  chartHTML,
  fillTemplate,
} = require("./ordersCancellationsChartTemplates");

//format the period label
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

//calculate the chart scale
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

  return { step, upperLimit };
}

//calculate the chart dimensions
function getChartDimensions() {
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

  return { width, height, padding, chartWidth, chartHeight };
}

//prepare the chart settings
function getChartSettings(periods, scale) {
  const dimensions = getChartDimensions();
  const { padding, chartWidth, chartHeight } = dimensions;
  const groupWidth = chartWidth / periods.length;

  const getY = (value) =>
    padding.top + chartHeight - (value / scale.upperLimit) * chartHeight;

  return {
    ...dimensions,
    ...scale,
    getY,
    zeroY: getY(0),
    groupWidth,
    barWidth: Math.min(45, groupWidth / 3),
    barGap: 6,
  };
}

//create a horizontal grid line
function createGridLine(value, chart) {
  const y = chart.getY(value);

  return fillTemplate(gridLineHTML, {
    left: chart.padding.left,
    right: chart.width - chart.padding.right,
    y,
    color: value === 0 ? "#765563" : "#e8d7d2",
    labelX: chart.padding.left - 10,
    labelY: y + 3,
    value,
  });
}

//create all horizontal grid lines
function createGridLines(chart) {
  let gridLines = "";

  for (let value = 0; value <= chart.upperLimit; value += chart.step) {
    gridLines += createGridLine(value, chart);
  }

  return gridLines;
}

//create a single chart bar
function createBar(value, x, color, chart) {
  const y = chart.getY(value);
  const barHeight = chart.zeroY - y;

  return fillTemplate(barHTML, {
    x,
    y,
    barWidth: chart.barWidth,
    barHeight,
    color,
    labelX: x + chart.barWidth / 2,
    labelY: y - 5,
    value,
  });
}

//create the orders and cancellations bars for a period
function createPeriodBars(period, index, chart, escapeHTML) {
  const { padding, groupWidth, barWidth, barGap, zeroY } = chart;
  const centerX = padding.left + index * groupWidth + groupWidth / 2;

  const ordersX = centerX - barWidth - barGap / 2;
  const cancellationsX = centerX + barGap / 2;

  return fillTemplate(periodHTML, {
    ordersBar: createBar(period.totalOrders, ordersX, "#4b1426", chart),
    cancellationsBar: createBar(
      period.canceledOrders,
      cancellationsX,
      "#a12f39",
      chart,
    ),
    centerX,
    labelY: zeroY + 17,
    period: escapeHTML(formatPeriod(period.period)),
  });
}

//create the orders and cancellations chart
function createCancellationsChart(ordersCancellations, scale, escapeHTML) {
  if (!ordersCancellations.length) return "";

  const chart = getChartSettings(ordersCancellations, scale);

  return fillTemplate(chartHTML, {
    width: chart.width,
    height: chart.height,
    left: chart.padding.left,
    gridLines: createGridLines(chart),
    bars: ordersCancellations
      .map((period, index) =>
        createPeriodBars(period, index, chart, escapeHTML),
      )
      .join(""),
    titleX: chart.padding.left + chart.chartWidth / 2,
    titleY: chart.height - 5,
  });
}

module.exports = {
  getChartScale,
  createCancellationsChart,
};

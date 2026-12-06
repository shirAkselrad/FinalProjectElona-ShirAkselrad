//createReturnsChart.js
//Responsible for calculating and creating the product returns chart.
//Calculates the chart dimensions, bars and product names.

const {
  gridLineHTML,
  productNameHTML,
  barHTML,
  productGroupHTML,
  chartHTML,
  fillTemplate,
} = require("./productReturnsChartTemplates");

//split long product names into lines
function splitProductName(name) {
  const words = String(name ?? "").split(/\s+/);
  const lines = [];
  let currentLine = "";

  words.forEach((word) => {
    if (currentLine && `${currentLine} ${word}`.length > 32) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = currentLine ? `${currentLine} ${word}` : word;
    }
  });

  if (currentLine) lines.push(currentLine);

  return lines.length ? lines : [""];
}

//calculate the chart scale
function getChartScale(products) {
  const maxValue = Math.max(
    1,
    ...products.flatMap((product) => [
      product.orderedUnits,
      product.returnedUnits,
    ]),
  );

  const step = Math.max(1, Math.ceil(maxValue / 5));
  const upperLimit = Math.ceil(maxValue / step) * step;

  return { step, upperLimit };
}

//calculate the chart dimensions
function getChartDimensions(products) {
  const width = 1000;
  const padding = {
    top: 20,
    bottom: 35,
    left: 260,
    right: 55,
  };
  const maxNameLines = Math.max(
    ...products.map((product) => splitProductName(product.name).length),
  );
  const rowHeight = Math.max(46, maxNameLines * 12 + 14);
  const chartHeight = products.length * rowHeight;
  const height = padding.top + chartHeight + padding.bottom;
  const chartWidth = width - padding.left - padding.right;

  return { width, height, padding, rowHeight, chartHeight, chartWidth };
}

//prepare the chart settings
function getChartSettings(products, scale) {
  const dimensions = getChartDimensions(products);
  const { padding, chartWidth } = dimensions;

  const getX = (value) =>
    padding.left + (value / scale.upperLimit) * chartWidth;

  return {
    ...dimensions,
    ...scale,
    getX,
    barHeight: 15,
    barGap: 4,
  };
}

//create a vertical grid line
function createGridLine(value, chart) {
  const x = chart.getX(value);
  const { padding, chartHeight } = chart;

  return fillTemplate(gridLineHTML, {
    x,
    top: padding.top,
    bottom: padding.top + chartHeight,
    color: value === 0 ? "#765563" : "#e8d7d2",
    labelY: padding.top + chartHeight + 15,
    value,
  });
}

//create all vertical grid lines
function createGridLines(chart) {
  let gridLines = "";

  for (let value = 0; value <= chart.upperLimit; value += chart.step) {
    gridLines += createGridLine(value, chart);
  }

  return gridLines;
}

//create the product name lines
function createProductName(product, centerY, chart, escapeHTML) {
  const nameLines = splitProductName(product.name);
  const nameY = centerY - ((nameLines.length - 1) * 12) / 2 + 4;

  return nameLines
    .map((line, lineIndex) =>
      fillTemplate(productNameHTML, {
        x: chart.padding.left - 12,
        y: nameY + lineIndex * 12,
        name: escapeHTML(line),
      }),
    )
    .join("");
}

//create a single horizontal bar
function createBar(value, y, color, chart) {
  const x = chart.padding.left;
  const barWidth = chart.getX(value) - x;

  return fillTemplate(barHTML, {
    x,
    y,
    barWidth,
    barHeight: chart.barHeight,
    color,
    labelX: chart.getX(value) + 6,
    labelY: y + 11,
    value,
  });
}

//create the ordered and returned units bars for a product
function createProductGroup(product, index, chart, escapeHTML) {
  const { padding, rowHeight, barHeight, barGap } = chart;
  const rowY = padding.top + index * rowHeight;
  const centerY = rowY + rowHeight / 2;

  const orderedY = centerY - barHeight - barGap / 2;
  const returnedY = centerY + barGap / 2;

  return fillTemplate(productGroupHTML, {
    productName: createProductName(product, centerY, chart, escapeHTML),
    orderedBar: createBar(product.orderedUnits, orderedY, "#4b1426", chart),
    returnedBar: createBar(product.returnedUnits, returnedY, "#a12f39", chart),
  });
}

//create the product returns chart
function createReturnsChart(products, scale, escapeHTML) {
  if (!products.length) return "";

  const chart = getChartSettings(products, scale);

  return fillTemplate(chartHTML, {
    width: chart.width,
    height: chart.height,
    gridLines: createGridLines(chart),
    bars: products
      .map((product, index) =>
        createProductGroup(product, index, chart, escapeHTML),
      )
      .join(""),
    titleX: chart.padding.left + chart.chartWidth / 2,
    titleY: chart.height - 3,
  });
}

module.exports = {
  getChartScale,
  createReturnsChart,
};

//createProductProfitChart.js
//responsible for creating the product profitability charts.
//calculates the chart scale, bars, labels and product values.

const {
  gridLineHTML,
  barHTML,
  productNameHTML,
  productGroupHTML,
  chartHTML,
  fillTemplate,
} = require("./productProfitChartTemplates");

//format financial values
function formatMoney(value) {
  return Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

//get the color according to the product profit
function getProfitColor(profit) {
  if (profit > 0) return "#26734d";
  if (profit < 0) return "#a12f39";

  return "#999999";
}

//split long product names into lines
function splitProductName(name) {
  const words = String(name).split(" ");
  const lines = [];
  let line = "";

  words.forEach((word) => {
    if (line && `${line} ${word}`.length > 24) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  });

  if (line) lines.push(line);
  return lines;
}

//get the chart dimensions
function getChartDimensions() {
  return {
    width: 1000,
    height: 300,
    left: 90,
    right: 970,
    top: 35,
    bottom: 220,
    barWidth: 42,
  };
}

//get the product financial values
function getProductValues(product) {
  return {
    cost: Number(product.totalCost ?? product.total_cost),
    sales: Number(product.totalSales ?? product.total_sales),
    profit: Number(
      product.profit ??
        product.totalProfit ??
        product.total_profit ??
        product.estimated_profit,
    ),
  };
}

//calculate the chart scale
function getChartScale(products) {
  const values = products.flatMap((product) => {
    const { cost, sales, profit } = getProductValues(product);
    return [cost, sales, profit];
  });

  const maxValue = Math.max(0, ...values);
  const minValue = Math.min(0, ...values);
  const step = Math.max(1, Math.ceil((maxValue - minValue) / 5));

  return {
    max: Math.max(step, Math.ceil(maxValue / step) * step),
    min: Math.floor(minValue / step) * step,
    step,
  };
}

//prepare the chart settings
function getChartSettings(products) {
  const dimensions = getChartDimensions();
  const scale = getChartScale(products);
  const chartHeight = dimensions.bottom - dimensions.top;

  const getY = (value) =>
    dimensions.top +
    ((scale.max - value) / (scale.max - scale.min)) * chartHeight;

  return {
    ...dimensions,
    ...scale,
    getY,
    zeroY: getY(0),
    groupWidth: (dimensions.right - dimensions.left) / products.length,
  };
}

//create a horizontal grid line
function createGridLine(value, settings) {
  const y = settings.getY(value);

  return fillTemplate(gridLineHTML, {
    left: settings.left,
    right: settings.right,
    y,
    labelX: settings.left - 10,
    labelY: y + 4,
    value: formatMoney(value),
  });
}

//create all the chart grid lines
function createGridLines(settings) {
  const lines = [];

  for (
    let value = settings.min;
    value <= settings.max;
    value += settings.step
  ) {
    lines.push(createGridLine(value, settings));
  }

  return lines.join("");
}

//create a financial value bar
function createBar(value, x, color, settings) {
  const valueY = settings.getY(value);
  const y = Math.min(valueY, settings.zeroY);
  const barHeight = Math.abs(settings.zeroY - valueY);

  return fillTemplate(barHTML, {
    x,
    y,
    barWidth: settings.barWidth,
    barHeight,
    color,
    labelX: x + settings.barWidth / 2,
    labelY: value >= 0 ? y - 5 : valueY + 13,
    value: formatMoney(value),
  });
}

//create the cost, sales and profit bars
function createProductBars(product, centerX, settings) {
  const { cost, sales, profit } = getProductValues(product);
  const width = settings.barWidth;
  const startX = centerX - width * 1.5 - 8;

  const bars = [
    createBar(cost, startX, "#ad7949", settings),
    createBar(sales, startX + width + 8, "#4b1426", settings),
    createBar(
      profit,
      startX + (width + 8) * 2,
      getProfitColor(profit),
      settings,
    ),
  ];

  return bars.join("");
}

//create the product name
function createProductName(product, centerX, settings, escapeHTML) {
  const name = product.product_name ?? product.name ?? product.productName;
  const lines = splitProductName(name);

  return lines
    .map((line, index) =>
      fillTemplate(productNameHTML, {
        centerX,
        y: settings.bottom + 22 + index * 13,
        name: escapeHTML(line),
      }),
    )
    .join("");
}

//create the product bars and details
function createProductGroup(product, index, settings, escapeHTML) {
  const centerX = settings.left + settings.groupWidth * (index + 0.5);

  return fillTemplate(productGroupHTML, {
    centerX,
    productBars: createProductBars(product, centerX, settings),
    productName: createProductName(product, centerX, settings, escapeHTML),
    unitsY: settings.height - 12,
    unitsSold: product.unitsSold ?? product.units_sold,
  });
}

//create the complete product profitability chart
function createProductChart(products, escapeHTML) {
  if (!products.length) return "";

  const settings = getChartSettings(products);
  const bars = products.map((product, index) =>
    createProductGroup(product, index, settings, escapeHTML),
  );

  return fillTemplate(chartHTML, {
    width: settings.width,
    height: settings.height,
    left: settings.left,
    right: settings.right,
    zeroY: settings.zeroY,
    gridLines: createGridLines(settings),
    bars: bars.join(""),
  });
}

module.exports = {
  createProductChart,
  formatMoney,
  getProfitColor,
};

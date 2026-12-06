//createProductProfitChartsHTML.js
//responsible for creating the product profitability section.
//groups the charts by categories and category types.

const {
  createProductChart,
  formatMoney,
  getProfitColor,
} = require("./createProductProfitChart");

const {
  chartLegend,
  typeSummaryHTML,
  emptyChartsHTML,
  chartBlockHTML,
  categoryHTML,
  profitabilityHTML,
  fillTemplate,
} = require("./productProfitChartTemplates");

//create the financial summary
function createTypeSummaryHTML(summary) {
  return fillTemplate(typeSummaryHTML, {
    totalUnitsSold: summary.totalUnitsSold,
    totalCost: formatMoney(summary.totalCost),
    totalSales: formatMoney(summary.totalSales),
    totalProfit: formatMoney(summary.totalProfit),
    profitColor: getProfitColor(summary.totalProfit),
  });
}

//split the products into groups of three
function splitProducts(products) {
  const groups = [];

  for (let i = 0; i < products.length; i += 3) {
    groups.push(products.slice(i, i + 3));
  }

  return groups;
}

//create a single chart block
function createChartBlock(type, products, index, totalCharts, escapeHTML) {
  return fillTemplate(chartBlockHTML, {
    type: escapeHTML(type.type ?? type.name),
    chartNumber: totalCharts > 1 ? `(${index + 1}/${totalCharts})` : "",
    summary: index === 0 ? createTypeSummaryHTML(type.summary) : "",
    chart: createProductChart(products, escapeHTML),
  });
}

//create the charts for a category type
function createTypeCharts(type, escapeHTML) {
  const groups = splitProducts(type.products);

  return groups
    .map((products, index) =>
      createChartBlock(type, products, index, groups.length, escapeHTML),
    )
    .join("");
}

//create the charts for a category
function createCategoryCharts(category, escapeHTML) {
  return fillTemplate(categoryHTML, {
    category: escapeHTML(category.category ?? category.name),
    summary: createTypeSummaryHTML(category.summary),
    charts: category.types
      .map((type) => createTypeCharts(type, escapeHTML))
      .join(""),
  });
}

//create the product profitability section
function createProductProfitChartsHTML(categories, escapeHTML) {
  if (!categories?.length) return emptyChartsHTML;

  return fillTemplate(profitabilityHTML, {
    legend: chartLegend,
    categories: categories
      .map((category) => createCategoryCharts(category, escapeHTML))
      .join(""),
  });
}

module.exports = createProductProfitChartsHTML;

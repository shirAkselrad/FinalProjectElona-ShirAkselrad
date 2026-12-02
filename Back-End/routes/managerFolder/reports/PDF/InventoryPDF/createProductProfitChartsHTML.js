//formatting financial values
function formatMoney(value) {
  return Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

//getting the profit color
function getProfitColor(profit) {
  if (profit > 0) return "#26734d";
  if (profit < 0) return "#a12f39";

  return "#999999";
}

//creating the chart legend
function createChartLegend() {
  return `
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
}

//splitting long product names into lines
function splitProductName(name) {
  const words = String(name ?? "").split(/\s+/);
  const lines = [];
  let currentLine = "";

  words.forEach((word) => {
    if (currentLine && `${currentLine} ${word}`.length > 30) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = currentLine ? `${currentLine} ${word}` : word;
    }
  });

  if (currentLine) lines.push(currentLine);

  return lines.length ? lines : [""];
}

//creating the profitability chart
function createProductChart(products, escapeHTML) {
  if (!products.length) return "";

  const width = 1000;

  const maxNameLines = Math.max(
    ...products.map((product) => splitProductName(product.name).length),
  );

  const extraHeight = Math.max(0, maxNameLines - 2) * 12;

  const height = 180 + extraHeight;

  const padding = {
    top: 22,
    bottom: 48 + extraHeight,
    left: 85,
    right: 20,
  };

  const chartWidth = width - padding.left - padding.right;

  const chartHeight = height - padding.top - padding.bottom;

  //getting all financial values
  const values = products.flatMap((product) => [
    product.totalCost,
    product.totalSales,
    product.profit,
  ]);

  //calculating the chart range
  const maxValue = Math.max(0, ...values);
  const minValue = Math.min(0, ...values);

  const range = maxValue - minValue || 1;

  const upperLimit = maxValue + range * 0.15;

  const lowerLimit = minValue < 0 ? minValue - range * 0.15 : 0;

  const chartRange = upperLimit - lowerLimit;

  //converting financial values to chart coordinates
  function getY(value) {
    return padding.top + ((upperLimit - value) / chartRange) * chartHeight;
  }

  const zeroY = getY(0);

  const groupWidth = chartWidth / products.length;

  const barWidth = Math.min(65, groupWidth / 4);
  const barGap = 8;

  //creating horizontal grid lines
  let gridLines = "";

  const ticks = 4;

  for (let i = 0; i <= ticks; i++) {
    const value = lowerLimit + (chartRange / ticks) * i;

    const y = getY(value);

    gridLines += `
      <line
        x1="${padding.left}"
        y1="${y}"
        x2="${width - padding.right}"
        y2="${y}"
        stroke="#e8d7d2"
        stroke-width="0.8"
      />

      <text
        x="${padding.left - 10}"
        y="${y + 3}"
        text-anchor="end"
        font-size="10"
        fill="#765563"
      >
        ${formatMoney(value)}
      </text>
    `;
  }

  //creating products bars
  const bars = products
    .map((product, index) => {
      const centerX = padding.left + index * groupWidth + groupWidth / 2;

      const startX = centerX - (barWidth * 3 + barGap * 2) / 2;

      const productValues = [
        {
          value: product.totalCost,
          color: "#ad7949",
        },
        {
          value: product.totalSales,
          color: "#4b1426",
        },
        {
          value: product.profit,
          color: getProfitColor(product.profit),
        },
      ];

      const productBars = productValues
        .map((item, barIndex) => {
          const x = startX + barIndex * (barWidth + barGap);

          const valueY = getY(item.value);

          const y = Math.min(zeroY, valueY);

          const barHeight = Math.max(1, Math.abs(zeroY - valueY));

          const labelY = item.value < 0 ? valueY + 11 : valueY - 5;

          return `
            <rect
              x="${x}"
              y="${y}"
              width="${barWidth}"
              height="${barHeight}"
              fill="${item.color}"
              rx="1"
            />

            <text
              x="${x + barWidth / 2}"
              y="${labelY}"
              text-anchor="middle"
              font-size="10"
              font-weight="600"
              fill="${item.color}"
            >
              ${formatMoney(item.value)}
            </text>
          `;
        })
        .join("");

      const nameLines = splitProductName(product.name);

      const nameY = padding.top + chartHeight + 17;

      const productName = nameLines
        .map(
          (line, lineIndex) => `
            <text
              x="${centerX}"
              y="${nameY + lineIndex * 12}"
              text-anchor="middle"
              font-size="11"
              font-weight="600"
              fill="#382116"
            >
              ${escapeHTML(line)}
            </text>
          `,
        )
        .join("");

      return `
        ${productBars}

        ${productName}

        <text
          x="${centerX}"
          y="${nameY + maxNameLines * 12}"
          text-anchor="middle"
          font-size="10"
          fill="#997783"
        >
          Units Sold: ${product.unitsSold}
        </text>
      `;
    })
    .join("");

  return `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 ${width} ${height}"
      class="profitChart"
    >

      <text
        x="${padding.left}"
        y="12"
        font-size="11"
        fill="#765563"
      >
        Amount (₪)
      </text>

      ${gridLines}

      <line
        x1="${padding.left}"
        y1="${zeroY}"
        x2="${width - padding.right}"
        y2="${zeroY}"
        stroke="#765563"
        stroke-width="1.2"
      />

      ${bars}

    </svg>
  `;
}

//creating financial summary for category or subcategory
function createTypeSummaryHTML(summary) {
  return `
    <div class="typeFinancialSummary">

      <div>
        Units Sold:
        <strong>${summary.totalUnitsSold}</strong>
      </div>

      <div>
        Cost:
        <strong>₪${formatMoney(summary.totalCost)}</strong>
      </div>

      <div>
        Sales:
        <strong>₪${formatMoney(summary.totalSales)}</strong>
      </div>

      <div>
        Estimated Profit:
        <strong style="color: ${getProfitColor(summary.totalProfit)}">
          ₪${formatMoney(summary.totalProfit)}
        </strong>
      </div>

    </div>
  `;
}

//creating charts for each category and subcategory
function createProductProfitChartsHTML(categories, escapeHTML) {
  if (!categories.length) {
    return `
      <h3 class="sectionTitle">
        PRODUCT PROFITABILITY
      </h3>

      <div class="emptyMessage">
        No product sales found during this period.
      </div>
    `;
  }

  const productsPerChart = 3;

  return `
    <section class="profitabilitySection">

      <h3 class="sectionTitle">
        PRODUCT PROFITABILITY BY CATEGORY
      </h3>

      ${createChartLegend()}

      ${categories
        .map(
          (category) => `
            <div class="profitCategory">

              <div class="profitCategoryTitle">
                ${escapeHTML(category.category)}
              </div>

              ${createTypeSummaryHTML(category.summary)}

              <div class="profitChartsGrid">

                ${category.types
                  .map((type) => {
                    const charts = [];

                    //splitting large subcategories
                    for (
                      let i = 0;
                      i < type.products.length;
                      i += productsPerChart
                    ) {
                      charts.push(type.products.slice(i, i + productsPerChart));
                    }

                    return charts
                      .map(
                        (products, index) => `
                          <div class="profitChartBlock">

                            <h4 class="profitTypeTitle">
                              ${escapeHTML(type.type)}

                              ${
                                charts.length > 1
                                  ? `(${index + 1}/${charts.length})`
                                  : ""
                              }
                            </h4>

                            ${
                              index === 0
                                ? createTypeSummaryHTML(type.summary)
                                : ""
                            }

                            ${createProductChart(products, escapeHTML)}

                          </div>
                        `,
                      )
                      .join("");
                  })
                  .join("")}

              </div>

            </div>
          `,
        )
        .join("")}

    </section>
  `;
}

module.exports = createProductProfitChartsHTML;

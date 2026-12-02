//creating the chart legend
function createReturnsChartLegend() {
  return `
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
}

//splitting long product names into lines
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

//getting the chart scale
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

  return {
    step,
    upperLimit,
  };
}

//creating the products returns chart
function createReturnsChart(products, scale, escapeHTML) {
  if (!products.length) return "";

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

  const barHeight = 15;
  const barGap = 4;

  const chartHeight = products.length * rowHeight;

  const height = padding.top + chartHeight + padding.bottom;

  const chartWidth = width - padding.left - padding.right;

  const { step, upperLimit } = scale;

  //converting quantity to chart coordinates
  function getX(value) {
    return padding.left + (value / upperLimit) * chartWidth;
  }

  //creating vertical grid lines
  let gridLines = "";

  for (let value = 0; value <= upperLimit; value += step) {
    const x = getX(value);

    gridLines += `
      <line
        x1="${x}"
        y1="${padding.top}"
        x2="${x}"
        y2="${padding.top + chartHeight}"
        stroke="${value === 0 ? "#765563" : "#e8d7d2"}"
        stroke-width="0.8"
      />

      <text
        x="${x}"
        y="${padding.top + chartHeight + 15}"
        text-anchor="middle"
        font-size="10"
        fill="#765563"
      >
        ${value}
      </text>
    `;
  }

  //creating bars for each product
  const bars = products
    .map((product, index) => {
      const rowY = padding.top + index * rowHeight;

      const centerY = rowY + rowHeight / 2;

      const orderedY = centerY - barHeight - barGap / 2;

      const returnedY = centerY + barGap / 2;

      const orderedWidth = getX(product.orderedUnits) - padding.left;

      const returnedWidth = getX(product.returnedUnits) - padding.left;

      const nameLines = splitProductName(product.name);

      const nameY = centerY - ((nameLines.length - 1) * 12) / 2 + 4;

      //creating the product name
      const productName = nameLines
        .map(
          (line, lineIndex) => `
            <text
              x="${padding.left - 12}"
              y="${nameY + lineIndex * 12}"
              text-anchor="end"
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
        ${productName}

        <rect
          x="${padding.left}"
          y="${orderedY}"
          width="${orderedWidth}"
          height="${barHeight}"
          fill="#4b1426"
          rx="1"
        />

        <text
          x="${getX(product.orderedUnits) + 6}"
          y="${orderedY + 11}"
          font-size="10"
          font-weight="600"
          fill="#4b1426"
        >
          ${product.orderedUnits}
        </text>

        <rect
          x="${padding.left}"
          y="${returnedY}"
          width="${returnedWidth}"
          height="${barHeight}"
          fill="#a12f39"
          rx="1"
        />

        <text
          x="${getX(product.returnedUnits) + 6}"
          y="${returnedY + 11}"
          font-size="10"
          font-weight="600"
          fill="#a12f39"
        >
          ${product.returnedUnits}
        </text>
      `;
    })
    .join("");

  return `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 ${width} ${height}"
      class="ordersChart"
    >

      ${gridLines}

      ${bars}

      <text
        x="${padding.left + chartWidth / 2}"
        y="${height - 3}"
        text-anchor="middle"
        font-size="10"
        fill="#765563"
      >
        Quantity (Units)
      </text>

    </svg>
  `;
}

//creating the products returns section
function createProductReturnsChartHTML(productsReturns, escapeHTML) {
  if (!productsReturns.length) {
    return `
      <section class="ordersAnalysisSection">

        <h3 class="sectionTitle">
          ORDERED VS RETURNED PRODUCTS
        </h3>

        <div class="emptyMessage">
          No ordered products found during this period.
        </div>

      </section>
    `;
  }

  const productsPerChart = 6;

  const charts = [];

  //splitting products into smaller charts
  for (let i = 0; i < productsReturns.length; i += productsPerChart) {
    charts.push(productsReturns.slice(i, i + productsPerChart));
  }

  //using the same scale for all charts
  const scale = getChartScale(productsReturns);

  return `
    <section class="ordersAnalysisSection">

      <h3 class="sectionTitle">
        ORDERED VS RETURNED PRODUCTS
      </h3>

      <p class="summaryDescription">
        Comparison between the original ordered quantities
        and refunded quantities for orders created within
        the selected date range.
      </p>

      ${createReturnsChartLegend()}

      ${charts
        .map(
          (products, index) => `
            <div class="ordersChartBlock">

              ${
                charts.length > 1
                  ? `
                    <h4 class="ordersChartTitle">
                      Products (${index + 1}/${charts.length})
                    </h4>
                  `
                  : ""
              }

              ${createReturnsChart(products, scale, escapeHTML)}

            </div>
          `,
        )
        .join("")}

    </section>
  `;
}

module.exports = createProductReturnsChartHTML;

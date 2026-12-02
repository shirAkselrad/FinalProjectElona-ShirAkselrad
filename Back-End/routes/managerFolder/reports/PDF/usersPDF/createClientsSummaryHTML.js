function createClientsSummaryHTML(summary, escapeHTML) {
  if (!summary) return "";

  const { totalClients, activeClients, inactiveClients, clientsByCity } =
    summary;

  return `
    <section class="reportSummary clientsSection">

      <h3 class="sectionTitle">CLIENTS OVERVIEW</h3>

      <div class="summaryCards">

        <div class="summaryCard">
          <div class="summaryValue">${totalClients}</div>
          <div class="summaryLabel">Total Clients</div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">${activeClients}</div>
          <div class="summaryLabel">Active Clients</div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">${inactiveClients}</div>
          <div class="summaryLabel">Inactive Clients</div>
        </div>

      </div>

      <div class="summaryDescription">
        Clients registered within the selected date range,
        grouped by their current account status.
      </div>

      <h3 class="sectionTitle">CLIENTS BY CITY</h3>

      <div class="citiesContainer">
        ${
          clientsByCity.length
            ? clientsByCity
                .map(
                  (item) => `
                    <div class="cityRow">

                      <div class="cityName">
                        ${escapeHTML(item.city)}
                      </div>

                      <div class="cityBar">
                        <div
                          class="cityBarFill"
                          style="width: ${Number(item.percentage)}%"
                        ></div>
                      </div>

                      <div class="cityCount">
                        ${item.count}
                      </div>

                      <div class="cityPercentage">
                        ${escapeHTML(item.percentage)}%
                      </div>

                    </div>
                  `,
                )
                .join("")
            : `
                <div class="emptyMessage">
                  No clients registered during this period.
                </div>
              `
        }
      </div>

    </section>
  `;
}

module.exports = createClientsSummaryHTML;

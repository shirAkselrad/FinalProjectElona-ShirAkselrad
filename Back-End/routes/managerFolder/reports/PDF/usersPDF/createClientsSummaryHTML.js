//createClientsSummaryHTML.js
//responsible for creating the clients summary in the users report.
//displays client statistics and the distribution of clients by city.

//HTML template for the clients summary
const clientsSummaryHTML = `
    <section class="reportSummary clientsSection">

      <h3 class="sectionTitle">CLIENTS OVERVIEW</h3>

      <div class="summaryCards">

        <div class="summaryCard">
          <div class="summaryValue">{{totalClients}}</div>
          <div class="summaryLabel">Total Clients</div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">{{activeClients}}</div>
          <div class="summaryLabel">Active Clients</div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">{{inactiveClients}}</div>
          <div class="summaryLabel">Inactive Clients</div>
        </div>

      </div>

      <div class="summaryDescription">
        Clients registered within the selected date range,
        grouped by their current account status.
      </div>

      <h3 class="sectionTitle">CLIENTS BY CITY</h3>

      <div class="citiesContainer">
        {{cities}}
      </div>

    </section>
  `;

//HTML template for a city row
const cityRowHTML = `
    <div class="cityRow">

      <div class="cityName">
        {{city}}
      </div>

      <div class="cityBar">
        <div
          class="cityBarFill"
          style="width: {{barWidth}}%"
        ></div>
      </div>

      <div class="cityCount">
        {{count}}
      </div>

      <div class="cityPercentage">
        {{percentage}}%
      </div>

    </div>
  `;

//message when there are no registered clients
const emptyClientsHTML = `
    <div class="emptyMessage">
      No clients registered during this period.
    </div>
  `;

//add the values to the HTML template
function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key]);
}

//create a city row
function createCityRow(item, escapeHTML) {
  return fillTemplate(cityRowHTML, {
    city: escapeHTML(item.city),
    barWidth: Number(item.percentage),
    count: item.count,
    percentage: escapeHTML(item.percentage),
  });
}

//create all city rows
function createCityRows(clientsByCity, escapeHTML) {
  if (!clientsByCity.length) return emptyClientsHTML;

  return clientsByCity.map((item) => createCityRow(item, escapeHTML)).join("");
}

//create the clients report summary
function createClientsSummaryHTML(summary, escapeHTML) {
  if (!summary) return "";

  const { totalClients, activeClients, inactiveClients, clientsByCity } =
    summary;

  return fillTemplate(clientsSummaryHTML, {
    totalClients,
    activeClients,
    inactiveClients,
    cities: createCityRows(clientsByCity, escapeHTML),
  });
}

module.exports = createClientsSummaryHTML;

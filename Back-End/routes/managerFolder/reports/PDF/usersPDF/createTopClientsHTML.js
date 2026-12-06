//createTopClientsHTML.js
//responsible for creating the top 10 clients table in the users report.
//displays client details, number of orders and total purchase amount.

//HTML template for the top clients table
const topClientsHTML = `
    <section class="topClientsSection">

      <h3 class="sectionTitle">
        TOP 10 CLIENTS BY PURCHASES
      </h3>

      <div class="summaryDescription">
        Clients ranked by the number of successful orders
        created within the selected date range.
      </div>

      <table class="topClientsTable">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Client Name</th>
            <th>Email</th>
            <th>Total Orders</th>
            <th>Total Spent</th>
          </tr>
        </thead>

        <tbody>
          {{rows}}
        </tbody>
      </table>

    </section>
  `;

//HTML template for a client row
const clientRowHTML = `
    <tr>
      <td>{{rank}}</td>

      <td>
        {{firstName}}
        {{lastName}}
      </td>

      <td>{{email}}</td>

      <td>{{totalOrders}}</td>

      <td>
        ₪{{totalSpent}}
      </td>
    </tr>
  `;

//message when there are no successful orders
const emptyClientsHTML = `
    <tr>
      <td colspan="5" class="emptyMessage">
        No successful orders found during this period.
      </td>
    </tr>
  `;

//format financial values
function formatMoney(value) {
  return Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

//add the values to the HTML template
function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key]);
}

//create a client row
function createClientRow(client, index, escapeHTML) {
  return fillTemplate(clientRowHTML, {
    rank: index + 1,
    firstName: escapeHTML(client.first_name),
    lastName: escapeHTML(client.last_name),
    email: escapeHTML(client.email),
    totalOrders: client.total_orders,
    totalSpent: formatMoney(client.total_spent),
  });
}

//create all client rows
function createClientRows(topClients, escapeHTML) {
  if (!topClients.length) return emptyClientsHTML;

  return topClients
    .map((client, index) => createClientRow(client, index, escapeHTML))
    .join("");
}

//create the top clients table
function createTopClientsHTML(topClients, escapeHTML) {
  return fillTemplate(topClientsHTML, {
    rows: createClientRows(topClients, escapeHTML),
  });
}

module.exports = createTopClientsHTML;

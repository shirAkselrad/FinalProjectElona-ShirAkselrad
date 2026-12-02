function createTopClientsHTML(topClients, escapeHTML) {
  return `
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
          ${
            topClients.length
              ? topClients
                  .map(
                    (client, index) => `
                      <tr>
                        <td>${index + 1}</td>

                        <td>
                          ${escapeHTML(client.first_name)}
                          ${escapeHTML(client.last_name)}
                        </td>

                        <td>${escapeHTML(client.email)}</td>

                        <td>${client.total_orders}</td>

                        <td>
                          ₪${Number(client.total_spent).toLocaleString(
                            "en-US",
                            {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            },
                          )}
                        </td>
                      </tr>
                    `,
                  )
                  .join("")
              : `
                  <tr>
                    <td colspan="5" class="emptyMessage">
                      No successful orders found during this period.
                    </td>
                  </tr>
                `
          }
        </tbody>
      </table>

    </section>
  `;
}

module.exports = createTopClientsHTML;

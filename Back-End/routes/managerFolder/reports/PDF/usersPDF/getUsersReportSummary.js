//getUsersReportSummary.js
//responsible for calculating users and clients statistics for the report.
//includes clients by city and the top 10 clients within the selected period.

const dbSingleton = require("../../../../../dbSingleton");
const db = dbSingleton.getConnection();

//calculate the general users summary
function calculatingUsersSummary(rows) {
  const totalUsers = rows.length;
  const activeUsers = rows.filter((user) => user.status === "Active").length;
  const inactiveUsers = totalUsers - activeUsers;
  const clientsCount = rows.filter((user) => user.role === "Client").length;
  const employeesCount = rows.filter((user) => user.role === "Employee").length;
  const managersCount = rows.filter((user) => user.role === "Manager").length;

  return {
    totalUsers,
    activeUsers,
    inactiveUsers,
    clientsCount,
    employeesCount,
    managersCount,
  };
}

//count the clients from each city
function countClientsByCity(clients) {
  const cities = {};

  clients.forEach((client) => {
    const city = client.city?.trim() || "Unknown";
    cities[city] = (cities[city] || 0) + 1;
  });

  return cities;
}

//calculate the percentage of clients from each city
function calculateCityPercentages(cities, totalClients) {
  return Object.entries(cities)
    .map(([city, count]) => ({
      city,
      count,
      percentage: ((count / totalClients) * 100).toFixed(1),
    }))
    .sort((a, b) => b.count - a.count);
}

//calculate the clients summary
function calculateClientsSummary(rows) {
  const clients = rows.filter((user) => user.role === "Client");
  const totalClients = clients.length;
  const activeClients = clients.filter(
    (client) => client.status === "Active",
  ).length;
  const inactiveClients = totalClients - activeClients;

  const cities = countClientsByCity(clients);
  const clientsByCity = calculateCityPercentages(cities, totalClients);

  return { totalClients, activeClients, inactiveClients, clientsByCity };
}

//get the top 10 purchasing clients
function getTopClients(from, to, callback) {
  const query = `
    select u.first_name, u.last_name, u.email,
      count(o.order_id) as total_orders,
      sum(o.final_price) as total_spent
    from users u
    inner join orders o on u.email = o.client_email
    where u.role = 'Client'
      and o.status in ('PAID', 'SHIPPED', 'COMPLETED')
      and o.created_at >= ?
      and o.created_at < date_add(?, interval 1 day)
    group by u.email, u.first_name, u.last_name
    order by total_orders desc, total_spent desc, u.email
    limit 10
  `;

  db.query(query, [from, to], callback);
}

//get the full users report summary
function getUsersReportSummary(rows, from, to, callback) {
  const userSummary = calculatingUsersSummary(rows);
  const clientsSummary = calculateClientsSummary(rows);

  getTopClients(from, to, (err, topClients) => {
    if (err) return callback(err);

    callback(null, {
      ...userSummary,
      ...clientsSummary,
      topClients,
    });
  });
}

module.exports = getUsersReportSummary;

//getReportData.js
//responsible for getting the report data from the DB.
//returns users, inventory or orders within the selected date range.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//execute the report query
function executeQuery(query, params) {
  return new Promise((resolve, reject) => {
    db.query(query, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

//get users report data
function getUsersData(from, to) {
  const query = `
    select
      first_name, last_name, email, username,
      phone_num, city, role, status, points, creation_date
    from users
    where creation_date >= ?
      and creation_date < date_add(?, interval 1 day)
    order by last_name, first_name
  `;

  return executeQuery(query, [from, to]);
}

//get inventory report data
function getInventoryData(from, to) {
  const query = `
    select
      product_id, name, category, type,
      colors, price, discount,
      quantity, min_stock, status, creation_date
    from inventory
    where creation_date >= ?
      and creation_date < date_add(?, interval 1 day)
    order by creation_date desc
  `;

  return executeQuery(query, [from, to]);
}

//get orders report data
function getOrdersData(from, to) {
  const query = `
    select
      order_id, client_email, total_items,
      total_price, shipping, points_used,
      final_price, status, created_at
    from orders
    where created_at >= ?
      and created_at < date_add(?, interval 1 day)
    order by created_at desc
  `;

  return executeQuery(query, [from, to]);
}

//get data according to the report type
function getReportData(type, from, to) {
  switch (type) {
    case "users":
      return getUsersData(from, to);

    case "inventory":
      return getInventoryData(from, to);

    case "orders":
      return getOrdersData(from, to);

    default:
      return Promise.reject(new Error("Invalid report type"));
  }
}

module.exports = getReportData;

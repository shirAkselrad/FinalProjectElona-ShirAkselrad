//getOrdersReportSummary.js
//רesponsible for getting the orders report statistics from the DB.
//ןncludes orders by status, cancellations and returned products.

const dbSingleton = require("../../../../../dbSingleton");
const db = dbSingleton.getConnection();

//calculate the cancellation rate
function calculateCancellationRate(totalOrders, canceledOrders) {
  return totalOrders > 0
    ? Number(((canceledOrders / totalOrders) * 100).toFixed(2))
    : 0;
}

//format the general orders statistics
function formatOrdersStatistics(row) {
  const totalOrders = Number(row.total_orders || 0);
  const canceledOrders = Number(row.canceled_orders || 0);

  return {
    totalOrders,
    processingOrders: Number(row.processing_orders || 0),
    paidOrders: Number(row.paid_orders || 0),
    shippedOrders: Number(row.shipped_orders || 0),
    completedOrders: Number(row.completed_orders || 0),
    canceledOrders,
    cancellationRate: calculateCancellationRate(totalOrders, canceledOrders),
  };
}

//get the general orders statistics
function getOrdersStatistics(from, to, callback) {
  const query = `select count(*) as total_orders,
    sum(case when status='PROCESSING' then 1 else 0 end) as processing_orders,
    sum(case when status='PAID' then 1 else 0 end) as paid_orders,
    sum(case when status='SHIPPED' then 1 else 0 end) as shipped_orders,
    sum(case when status='COMPLETED' then 1 else 0 end) as completed_orders,
    sum(case when status='CANCELED' then 1 else 0 end) as canceled_orders
    from orders
    where created_at>=?
      and created_at<date_add(?, interval 1 day)`;

  db.query(query, [from, to], (err, results) => {
    if (err) return callback(err);

    callback(null, formatOrdersStatistics(results[0]));
  });
}

//choose the date format according to the selected period
function getDateFormat(from, to) {
  const differenceInDays =
    (new Date(to) - new Date(from)) / (1000 * 60 * 60 * 24) + 1;

  return differenceInDays <= 31 ? "%Y-%m-%d" : "%Y-%m";
}

//format orders and cancellations data
function formatOrderCancellations(results) {
  return results.map((row) => ({
    period: row.period,
    totalOrders: Number(row.total_orders),
    canceledOrders: Number(row.canceled_orders),
  }));
}

//get orders and cancellations by period
function getOrderCancellation(from, to, callback) {
  const dateFormat = getDateFormat(from, to);

  const query = `select date_format(created_at,?) as period,
    count(*) as total_orders,
    sum(case when status='CANCELED' then 1 else 0 end) as canceled_orders
    from orders
    where created_at>=?
      and created_at<date_add(?, interval 1 day)
    group by period
    order by period`;

  db.query(query, [dateFormat, from, to], (err, results) => {
    if (err) return callback(err);

    callback(null, formatOrderCancellations(results));
  });
}

//get the original ordered quantities
function getOrderedProducts(from, to, callback) {
  const query = `
    select oi.product_id, max(oi.product_name) as product_name,
      sum(case when oi.replaces_order_item_id is null
        then oi.quantity else 0 end) as ordered_units
    from order_items oi
    inner join orders o on oi.order_id=o.order_id
    where o.created_at>=?
      and o.created_at<date_add(?, interval 1 day)
      and o.status in ('PAID','SHIPPED','COMPLETED','CANCELED')
    group by oi.product_id
  `;

  db.query(query, [from, to], callback);
}

//get the refunded quantities
function getReturnedProducts(from, to, callback) {
  const query = `
    select oi.product_id,
      sum(greatest(oi.quantity-coalesce(r.quantity,0),0)) as returned_units
    from order_items oi
    inner join orders o on oi.order_id=o.order_id
    left join order_items r on r.replaces_order_item_id=oi.order_item_id
      and r.order_id=oi.order_id and r.product_id=oi.product_id
    where oi.status='Refunded'
      and o.created_at>=?
      and o.created_at<date_add(?, interval 1 day)
      and o.status in ('PAID','SHIPPED','COMPLETED','CANCELED')
    group by oi.product_id
  `;

  db.query(query, [from, to], callback);
}

//merge ordered and returned product quantities
function mergeProductReturns(ordered, returned) {
  return ordered.map((product) => {
    const returnedProduct = returned.find(
      (item) => item.product_id === product.product_id,
    );

    return {
      product_id: product.product_id,
      name: product.product_name,
      orderedUnits: Number(product.ordered_units || 0),
      returnedUnits: Number(returnedProduct?.returned_units || 0),
    };
  });
}

//sort products by returned and ordered quantities
function sortProductReturns(products) {
  return products.sort(
    (a, b) =>
      b.returnedUnits - a.returnedUnits || b.orderedUnits - a.orderedUnits,
  );
}

//get ordered and returned products
function getProductReturns(from, to, callback) {
  getOrderedProducts(from, to, (err, ordered) => {
    if (err) return callback(err);

    getReturnedProducts(from, to, (err, returned) => {
      if (err) return callback(err);

      const products = mergeProductReturns(ordered, returned);
      callback(null, sortProductReturns(products));
    });
  });
}

//get all orders report statistics
function getOrdersReportSummary(from, to, callback) {
  getOrdersStatistics(from, to, (err, statistics) => {
    if (err) return callback(err);

    getOrderCancellation(from, to, (err, ordersCancellations) => {
      if (err) return callback(err);

      getProductReturns(from, to, (err, productsReturns) => {
        if (err) return callback(err);

        callback(null, {
          ...statistics,
          ordersCancellations,
          productsReturns,
        });
      });
    });
  });
}

module.exports = getOrdersReportSummary;

const dbSingleton = require("../../../../../dbSingleton");
const db = dbSingleton.getConnection();

//getting general orders statistics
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

    const row = results[0];

    const totalOrders = Number(row.total_orders || 0);
    const canceledOrders = Number(row.canceled_orders || 0);

    const cancellationRate =
      totalOrders > 0
        ? Number(((canceledOrders / totalOrders) * 100).toFixed(2))
        : 0;

    callback(null, {
      totalOrders,
      processingOrders: Number(row.processing_orders || 0),
      paidOrders: Number(row.paid_orders || 0),
      shippedOrders: Number(row.shipped_orders || 0),
      completedOrders: Number(row.completed_orders || 0),
      canceledOrders,
      cancellationRate,
    });
  });
}

//getting orders and cancellation by period
function getOrderCancellation(from, to, callback) {
  const differenceInDays =
    (new Date(to) - new Date(from)) / (1000 * 60 * 60 * 24) + 1;

  const dateFormat = differenceInDays <= 31 ? "%Y-%m-%d" : "%Y-%m";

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

    const ordersCancellations = results.map((row) => ({
      period: row.period,
      totalOrders: Number(row.total_orders),
      canceledOrders: Number(row.canceled_orders),
    }));

    callback(null, ordersCancellations);
  });
}

//getting ordered and returned products
function getProductReturns(from, to, callback) {
  const query = `select oi.product_id,
                        max(oi.product_name) as product_name,
                        sum(case
                              when oi.replaces_order_item_id is null
                              then oi.quantity
                              else 0
                            end) as ordered_units,
                        sum(case
                              when oi.status='Refunded'
                              then greatest(
                                oi.quantity-coalesce(replacement.quantity,0),
                                0
                              )
                              else 0
                            end) as returned_units
                        from order_items oi
                        inner join orders o
                        on oi.order_id=o.order_id
                        left join order_items replacement
                        on replacement.replaces_order_item_id=oi.order_item_id
                        and replacement.order_id=oi.order_id
                        and replacement.product_id=oi.product_id
                        where o.created_at>=?
                        and o.created_at<date_add(?, interval 1 day)
                        and o.status in('PAID', 'SHIPPED', 'COMPLETED', 'CANCELED')
                        group by oi.product_id
                        order by returned_units desc, ordered_units desc`;

  db.query(query, [from, to], (err, results) => {
    if (err) return callback(err);

    const productsReturns = results.map((row) => ({
      product_id: row.product_id,
      name: row.product_name,
      orderedUnits: Number(row.ordered_units || 0),
      returnedUnits: Number(row.returned_units || 0),
    }));

    callback(null, productsReturns);
  });
}

//getting all orders report statistics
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

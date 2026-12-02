const express = require("express");
const router = express.Router();
const getReportData = require("./getReportData");
const createReportHTML = require("./createReportHTML");
const generatePDF = require("./generatePDF");
const getUsersReportSummary = require("./usersPDF/getUsersReportSummary");
const getInventoryReportSummary = require("./InventoryPDF/getInventoryReportSummary");
const getOrdersReportSummary = require("./ordersPDF/getOrdersReportSummary");

//report settings
const reportSettings = {
  users: {
    title: "Users Report",
    columns: [
      { key: "first_name", label: "First Name" },
      { key: "last_name", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "username", label: "Username" },
      { key: "phone_num", label: "Phone" },
      { key: "city", label: "City" },
      { key: "role", label: "Role" },
      { key: "status", label: "Status" },
      { key: "points", label: "Points" },
      { key: "creation_date", label: "Created At" },
    ],
  },

  inventory: {
    title: "Inventory Report",
    columns: [
      { key: "product_id", label: "Product ID" },
      { key: "name", label: "Name" },
      { key: "category", label: "Category" },
      { key: "type", label: "Type" },
      { key: "colors", label: "Colors" },
      { key: "price", label: "Price" },
      { key: "discount", label: "Discount" },
      { key: "quantity", label: "Quantity" },
      { key: "min_stock", label: "Min Stock" },
      { key: "status", label: "Status" },
      { key: "creation_date", label: "Created At" },
    ],
  },

  orders: {
    title: "Orders Report",
    columns: [
      { key: "order_id", label: "Order ID" },
      { key: "client_email", label: "Client" },
      { key: "total_items", label: "Items" },
      { key: "total_price", label: "Total Price" },
      { key: "shipping", label: "Shipping" },
      { key: "points_used", label: "Points Used" },
      { key: "final_price", label: "Final Price" },
      { key: "status", label: "Status" },
      { key: "created_at", label: "Created At" },
    ],
  },
};

//check valid date format
function isValidDate(value) {
  if (typeof value !== "string") return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00Z`);

  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

//creating and sending the PDF report
async function sendReport(
  res,
  type,
  settings,
  rows,
  from,
  to,
  download,
  summary = null,
) {
  const html = createReportHTML(
    settings.title,
    settings.columns,
    rows,
    from,
    to,
    summary,
    type,
  );

  const pdf = await generatePDF(html);

  const disposition = download === "true" ? "attachment" : "inline";

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Cache-Control", "no-store");

  res.setHeader(
    "Content-Disposition",
    `${disposition}; filename="${type}-report.pdf"`,
  );

  return res.send(pdf);
}

//generate report for preview or download
router.get("/reports/:type", async (req, res) => {
  const { type } = req.params;
  const { from, to, download, checkOnly } = req.query;

  //checking the requested report type
  if (!Object.hasOwn(reportSettings, type))
    return res.status(400).json({
      success: false,
      message: "Invalid report type",
    });

  const settings = reportSettings[type];

  //checking the date range
  if (!isValidDate(from) || !isValidDate(to) || from > to)
    return res.status(400).json({
      success: false,
      message: "Invalid date range",
    });

  //handling report errors
  function handleError(error) {
    console.error("PDF Report Error: ", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate report",
    });
  }

  try {
    //getting the rows according to the report type
    const rows = await getReportData(type, from, to);

    //checking report availability and generating the report
    async function processReport(summary = null) {
      const hasRecords = rows.length > 0;
      const hasTopClients = summary?.topClients?.length > 0;
      const hasProductSales = summary?.categories?.length > 0;
      const hasOrders = summary?.totalOrders > 0;

      if (!hasRecords && !hasTopClients && !hasProductSales && !hasOrders)
        return res.status(404).json({
          success: false,
          code: "NO_REPORT_DATA",
          message: "No records found for the selected report.",
        });

      //checking report availability without generating PDF
      if (checkOnly === "true")
        return res.status(200).json({
          success: true,
        });

      return await sendReport(
        res,
        type,
        settings,
        rows,
        from,
        to,
        download,
        summary,
      );
    }

    //getting additional summary for the users report
    if (type === "users")
      return getUsersReportSummary(rows, from, to, (err, summary) => {
        if (err) return handleError(err);

        processReport(summary).catch(handleError);
      });

    //getting additional summary for the inventory report
    if (type === "inventory")
      return getInventoryReportSummary(from, to, (err, summary) => {
        if (err) return handleError(err);

        processReport(summary).catch(handleError);
      });

    //getting additional summary for the orders report
    if (type === "orders")
      return getOrdersReportSummary(from, to, (err, summary) => {
        if (err) return handleError(err);

        processReport(summary).catch(handleError);
      });

    //generating other report types without a summary
    return await processReport();
  } catch (error) {
    return handleError(error);
  }
});

module.exports = router;

//processPDFReport.js
//responsible for getting report summaries and checking report availability.
//creates and sends the PDF report for preview or download.

const createReportHTML = require("./createReportHTML");
const generatePDF = require("./generatePDF");

const getUsersReportSummary = require("./usersPDF/getUsersReportSummary");
const getInventoryReportSummary = require("./InventoryPDF/getInventoryReportSummary");
const getOrdersReportSummary = require("./ordersPDF/getOrdersReportSummary");

//get the summary according to the report type
function getReportSummary(type, rows, from, to) {
  return new Promise((resolve, reject) => {
    const callback = (err, summary) => {
      if (err) return reject(err);
      resolve(summary);
    };

    if (type === "users")
      return getUsersReportSummary(rows, from, to, callback);
    if (type === "inventory")
      return getInventoryReportSummary(from, to, callback);
    if (type === "orders") return getOrdersReportSummary(from, to, callback);

    resolve(null);
  });
}

//check if the report contains data
function hasReportData(rows, summary) {
  const hasRecords = rows.length > 0;
  const hasTopClients = summary?.topClients?.length > 0;
  const hasProductSales = summary?.categories?.length > 0;
  const hasOrders = summary?.totalOrders > 0;

  return hasRecords || hasTopClients || hasProductSales || hasOrders;
}

//set the PDF response headers
function setPDFHeaders(res, type, download) {
  const disposition = download === "true" ? "attachment" : "inline";

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Cache-Control", "no-store");

  res.setHeader(
    "Content-Disposition",
    `${disposition}; filename="${type}-report.pdf"`,
  );
}

//create and send the PDF report
async function sendReport(req, res, settings, rows, summary) {
  const { type } = req.params;
  const { from, to, download } = req.query;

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
  setPDFHeaders(res, type, download);
  return res.send(pdf);
}

//check report availability and generate the report
async function processReport(req, res, rows, summary, settings) {
  if (!hasReportData(rows, summary))
    return res.status(404).json({
      success: false,
      code: "NO_REPORT_DATA",
      message: "No records found for the selected report.",
    });

  if (req.query.checkOnly === "true")
    return res.status(200).json({
      success: true,
    });

  return sendReport(req, res, settings, rows, summary);
}

module.exports = {
  getReportSummary,
  processReport,
};

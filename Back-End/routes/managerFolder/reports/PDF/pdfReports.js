//pdfReports.js
//responsible for handling PDF report requests.
//validates the report type and dates before generating the report.

const express = require("express");
const router = express.Router();

const getReportData = require("./getReportData");
const reportSettings = require("./reportSettings");

const { getReportSummary, processReport } = require("./processPDFReport");





//check valid date format
function isValidDate(value) {
  if (typeof value !== "string") return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00Z`);

  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

//validate the report type and date range
function validateReport(req, res, next) {
    console.log("Validating report:", req.params, req.query);
  const { type } = req.params;
  const { from, to } = req.query;

  if (!Object.hasOwn(reportSettings, type))
    return res.status(400).json({
      success: false,
      message: "Invalid report type",
    });

  if (!isValidDate(from) || !isValidDate(to) || from > to)
    return res.status(400).json({
      success: false,
      message: "Invalid date range",
    });

  next();
}

//handle report errors
function handleError(res, error) {
  console.error("PDF Report Error: ", error);

  return res.status(500).json({
    success: false,
    message: "Failed to generate report",
  });
}

//generate a report for preview or download
router.get("/reports/:type", validateReport, async (req, res) => {
  const { type } = req.params;
  const { from, to } = req.query;

  try {
    const rows = await getReportData(type, from, to);
    const summary = await getReportSummary(type, rows, from, to);
    const settings = reportSettings[type];

    return await processReport(req, res, rows, summary, settings);
  } catch (error) {
    return handleError(res, error);
  }
});

module.exports = router;

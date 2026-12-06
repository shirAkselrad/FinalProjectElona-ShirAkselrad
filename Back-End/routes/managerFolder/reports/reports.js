//reports.js
//responsible for connecting the reports and charts routes.
//includes sales charts, sales performance and PDF reports.

const express = require("express");
const router = express.Router();

const salesChartRoutes = require("./charts/getSalesChart");
const salesByCategoryRoutes = require("./charts/getSalesByCategory");
const bestSellingProductsRoutes = require("./charts/getBestSellingProducts");
const orderByStatusRoutes = require("./charts/getOrderByStatus");
const salesPerformanceRoutes = require("./charts/getSalesPerformance");

const pdfReportsRoutes = require("./PDF/pdfReports");

//PDF reports route
router.use("/", pdfReportsRoutes);

//charts routes
router.use("/", salesChartRoutes);
router.use("/", salesByCategoryRoutes);
router.use("/", bestSellingProductsRoutes);
router.use("/", orderByStatusRoutes);
router.use("/", salesPerformanceRoutes);

module.exports = router;

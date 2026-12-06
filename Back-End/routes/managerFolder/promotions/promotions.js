const express = require("express");
const router = express.Router();

const getPromotions = require("./getPromotions");
const createPromotion = require("./createPromotion");
const editPromotion = require("./editPromotion");
const deactivatePromotion = require("./deactivatePromotion");

router.use("/", getPromotions);
router.use("/", createPromotion);
router.use("/", editPromotion);
router.use("/", deactivatePromotion);

module.exports = router;

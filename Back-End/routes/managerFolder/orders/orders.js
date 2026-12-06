//orderEdits.js
//responsible for connecting the order edit management routes.
//includes getting, approving and rejecting pending order changes.

const express = require("express");
const router = express.Router();

const getPendingOrderEdits = require("./getPendingOrderEdits");
const approveEdit = require("./approveEdit/approveEdit");
const rejectEdit = require("./rejectEdit/rejectEdit");

router.use("/", getPendingOrderEdits);
router.use("/", approveEdit);
router.use("/", rejectEdit);

module.exports = router;

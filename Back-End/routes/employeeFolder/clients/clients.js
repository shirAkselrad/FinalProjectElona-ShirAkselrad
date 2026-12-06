//clients.js
//responsible for connecting the client management routes.
//includes getting clients, updating details and changing client status.

const express = require("express");
const router = express.Router();

const getClients = require("./getClients");
const updateClient = require("./updateClient");
const changeClientStatus = require("./changeClientStatus");

router.use("/", getClients);
router.use("/", updateClient);
router.use("/", changeClientStatus);

module.exports = router;

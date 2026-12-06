//userDetails.js
//responsible for managing the user details routes.
//includes getting and updating user details.

const express = require("express");
const router = express.Router();

const { router: getUserDetails } = require("./getUserDetails");
const updateUserDetails = require("./updateUserDetails");

router.use("/", getUserDetails);
router.use("/", updateUserDetails);

module.exports = router;

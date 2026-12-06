//updateClient.js
//responsible for updating client details in the DB.
//checks the client status before updating the details.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//check if the client status is valid
const checkClientStatus = (req, res, next) => {
  const allowedStatuses = ["Active", "Inactive"];

  if (!allowedStatuses.includes(req.body.status))
    return sendError(res, 400, "Invalid status");

  next();
};

//get the client details for the update
const getClientValues = (body) => {
  return [
    body.first_name,
    body.last_name,
    body.city,
    body.street,
    body.house_num,
    body.phone_num,
    body.status,
    body.email,
  ];
};

//check the update query results
const checkUpdateResults = (res, err, results) => {
  if (err) return sendError(res, 500, "Couldn't update client details");

  if (results.affectedRows === 0)
    return sendError(res, 404, "Client not found or cannot be updated");

  return res.status(200).json({
    success: true,
    message: "Client updated successfully",
  });
};

//update the client details in the DB
const updateClient = (req, res) => {
  const query = `
    update users
    set first_name=?, last_name=?, city=?, street=?,
        house_num=?, phone_num=?, status=?
    where email=? and role='Client'
  `;

  const values = getClientValues(req.body);

  db.query(query, values, (err, results) => {
    return checkUpdateResults(res, err, results);
  });
};

//update client route
router.put("/updateClient", checkClientStatus, updateClient);

module.exports = router;

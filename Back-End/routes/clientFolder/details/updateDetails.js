//updateDetails.js
//responsible for updating the client's personal details in the DB.
//uses the email from the session to identify the client.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

const { checkingRole } = require("../cart/middlewares/cartRole");

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//send a success response
const sendSuccess = (res, message) => {
  return res.status(200).json({
    success: true,
    message,
  });
};

//prepare the client details for the update query
const getClientValues = (req) => {
  const { first_name, last_name, phone_num, city, street, house_num } =
    req.body;

  return [
    first_name,
    last_name,
    phone_num,
    city,
    street,
    house_num,
    req.session.user.email,
  ];
};

//save the updated client details in the DB
const saveClientDetails = (req, res, query, errorMessage, onSuccess) => {
  db.query(query, getClientValues(req), (err, results) => {
    if (err) return sendError(res, 500, errorMessage);

    if (results.affectedRows === 0)
      return sendError(res, 404, "Client not found");

    onSuccess();
  });
};

//update the logged-in client details
const updateDetails = (req, res) => {
  if (!req.session?.user?.email)
    return sendError(res, 401, "User is not logged in");

  const query = `
    update users
    set first_name=?, last_name=?, phone_num=?,
        city=?, street=?, house_num=?
    where email=? and role='Client'
  `;

  saveClientDetails(req, res, query, "Couldn't update client details", () =>
    sendSuccess(res, "Client details updated successfully"),
  );
};

//update the client details after changes in the FE
const updateClientDetails = (req, res, next) => {
  const query = `
    update users
    set first_name=?, last_name=?, phone_num=?,
        city=?, street=?, house_num=?
    where email=?
  `;

  saveClientDetails(req, res, query, "Couldn't update client's details", next);
};

//update the logged-in client details
router.put("/updateDetails", updateDetails);

//update the client details after checking the user's role
router.put(
  "/updateClientDetails",
  checkingRole,
  updateClientDetails,
  (req, res) => {
    return sendSuccess(res, "Clients details updated successfully");
  },
);

module.exports = router;

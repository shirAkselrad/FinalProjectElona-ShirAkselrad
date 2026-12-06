//getDetails.js
//responsible for getting the logged-in client's details from the DB.
//returns the client's personal details, address and contact information.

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

//send the client details to the FE
const sendClientDetails = (res, client) => {
  return res.status(200).json({
    success: true,
    client,
  });
};

//get the logged-in client details
const getDetails = (req, res) => {
  if (!req.session?.user?.email)
    return sendError(res, 401, "User is not logged in");

  const email = req.session.user.email;
  const query = `
    select first_name, last_name, phone_num, city, street, house_num
    from users where email=? and role='Client'
  `;

  db.query(query, [email], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get client details");
    if (results.length === 0) return sendError(res, 404, "Client not found");

    return sendClientDetails(res, results[0]);
  });
};

//get the client details including email
const getClientDetails = (req, res, next) => {
  const query = `
    select first_name, last_name, city, street,
           house_num, phone_num, email
    from users where email=?
  `;

  db.query(query, [req.session.user.email], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get client's details");

    if (results.length === 0) return sendError(res, 404, "Client not found");

    req.clientDetails = results[0];
    next();
  });
};

router.get("/getDetails", getDetails);

router.get("/getClientDetails", checkingRole, getClientDetails, (req, res) => {
  return sendClientDetails(res, req.clientDetails);
});

module.exports = router;

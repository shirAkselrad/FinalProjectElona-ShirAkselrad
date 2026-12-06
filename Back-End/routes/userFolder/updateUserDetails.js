//updateUserDetails.js
//responsible for updating the logged-in user details in the DB.
//uses the email from the session to identify the user.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../dbSingleton");
const db = dbSingleton.getConnection();

const { checkUserLoggedIn } = require("./getUserDetails");

//prepare the values for the update query
function getUserValues(req) {
  const { first_name, last_name, city, street, house_num, phone_num } =
    req.body;

  return [
    first_name,
    last_name,
    city,
    street,
    house_num,
    phone_num,
    req.session.user.email,
  ];
}

//check the update results
function checkUpdateResults(res, next, err, results) {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't update user's details",
    });

  if (results.affectedRows === 0)
    return res.status(404).json({
      success: false,
      message: "User not found",
    });

  next();
}

//update the logged-in user details
const updateUserDetails = (req, res, next) => {
  const query = `
    update users
    set first_name=?, last_name=?, city=?,
        street=?, house_num=?, phone_num=?
    where email=?
  `;

  const values = getUserValues(req);

  db.query(query, values, (err, results) => {
    return checkUpdateResults(res, next, err, results);
  });
};

//send a success response
function sendUpdateSuccess(req, res) {
  return res.status(200).json({
    success: true,
    message: "User details updated successfully",
  });
}

router.put("/me", checkUserLoggedIn, updateUserDetails, sendUpdateSuccess);

module.exports = router;

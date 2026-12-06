//getUserDetails.js
//responsible for getting the logged-in user details from the DB.
//checks if the user is logged in before getting the details.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../dbSingleton");
const db = dbSingleton.getConnection();

//check if the user is logged in
const checkUserLoggedIn = (req, res, next) => {
  if (!req.session.user)
    return res.status(401).json({
      success: false,
      message: "Please log in",
    });

  next();
};

//check the user details query results
function checkUserResults(req, res, next, err, results) {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't get user details",
    });

  if (results.length === 0)
    return res.status(404).json({
      success: false,
      message: "User not found",
    });

  req.userDetails = results[0];
  next();
}

//get the logged-in user details
const getUserDetails = (req, res, next) => {
  const query = `
    select first_name, last_name, city, street,
           house_num, phone_num, email
    from users
    where email=?
  `;

  db.query(query, [req.session.user.email], (err, results) => {
    return checkUserResults(req, res, next, err, results);
  });
};

//send the user details to the FE
function sendUserDetails(req, res) {
  return res.status(200).json({
    success: true,
    user: req.userDetails,
  });
}

router.get("/me", checkUserLoggedIn, getUserDetails, sendUserDetails);

module.exports = {
  router,
  checkUserLoggedIn,
};

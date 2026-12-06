//updateUser.js
//responsible for updating user details and role in the DB.
//checks the selected role before updating the user.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//check if the selected role is valid
function checkUserRole(req, res, next) {
  const allowedRoles = ["Client", "Employee", "Manager"];

  if (!allowedRoles.includes(req.body.role))
    return res.status(400).json({
      success: false,
      message: "Invalid role",
    });

  next();
}

//prepare the values for the update query
function getUserValues(user) {
  return [
    user.first_name,
    user.last_name,
    user.phone_num,
    user.city,
    user.street,
    user.house_num,
    user.role,
    user.email,
  ];
}

//check and return the update results
function checkUpdateResults(res, err, results) {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't update user",
    });

  if (results.affectedRows === 0)
    return res.status(404).json({
      success: false,
      message: "User not found",
    });

  return res.status(200).json({
    success: true,
    message: "User updated successfully",
  });
}

//update user details and role
const updateUser = (req, res) => {
  const query = `
    update users
    set first_name=?, last_name=?, phone_num=?,
        city=?, street=?, house_num=?, role=?
    where email=? and role in('Client', 'Employee')
  `;

  const values = getUserValues(req.body);

  db.query(query, values, (err, results) => {
    return checkUpdateResults(res, err, results);
  });
};

router.post("/updateUser", checkUserRole, updateUser);

module.exports = router;

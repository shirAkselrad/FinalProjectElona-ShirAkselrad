//changeUserStatus.js
//responsible for changing the status of clients and employees in the DB.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//check the update results
function checkUpdateResults(res, err, results) {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't update user status",
    });

  if (results.affectedRows === 0)
    return res.status(404).json({
      success: false,
      message: "User not found",
    });

  return res.status(200).json({
    success: true,
    message: "User status updated successfully",
  });
}

//change user status
const changeUserStatus = (req, res) => {
  const { email, status } = req.body;

  const query =
    "update users set status=? where email=? and role in('Client', 'Employee')";

  db.query(query, [status, email], (err, results) => {
    return checkUpdateResults(res, err, results);
  });
};

router.post("/changeUserStatus", changeUserStatus);

module.exports = router;

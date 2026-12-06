//changeCategoryTypeStatus.js
//responsible for changing the status of a selected category type in the DB.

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

//check the update query results
const checkUpdateResults = (res, err, results) => {
  if (err) return sendError(res, 500, "Couldn't update category type status");

  if (results.affectedRows === 0)
    return sendError(res, 404, "Category type not found");

  return res.status(200).json({
    success: true,
    message: "Category type status updated successfully",
  });
};

//change the category type status
const changeCategoryTypeStatus = (req, res) => {
  const { type_id, status } = req.body;

  if (!["Active", "Not Active"].includes(status))
    return sendError(res, 400, "Invalid status");

  const query = "update category_types set status=? where type_id=?";

  db.query(query, [status, type_id], (err, results) => {
    return checkUpdateResults(res, err, results);
  });
};

//change category type status route
router.put("/changeCategoryTypeStatus", changeCategoryTypeStatus);

module.exports = router;

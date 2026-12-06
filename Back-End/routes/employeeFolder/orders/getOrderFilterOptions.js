//getOrderFilterOptions.js
//responsible for getting all order statuses without repeats.
//returns the status filter options to the FE.

const dbSingleton = require("../../../dbSingleton");

//get available order statuses
const getOrderFilterOptions = (req, res) => {
  const db = dbSingleton.getConnection();

  const query = `select distinct status from orders where status is not null order by status`;

  db.query(query, (err, results) => {
    if (err)
      return res.status(500).json({
        success: false,
        message: "Error gettings order statuses",
      });

    return res.status(200).json({
      success: true,
      statuses: results.map((row) => row.status),
    });
  });
};

module.exports = getOrderFilterOptions;

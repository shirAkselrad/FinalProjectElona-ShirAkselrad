//getUsers.js
//responsible for getting users from the DB according to selected filters.
//also returns the list of cities without duplicates.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//add status and city filters
function addUserFilters(query, params, status, city) {
  if (status && status !== "All Statuses") {
    query += " and status=?";
    params.push(status);
  }

  if (city && city !== "All Cities") {
    query += " and city=?";
    params.push(city);
  }

  return query;
}

//add the search filter
function addSearchFilter(query, params, search) {
  if (!search?.trim()) return query;

  const searchValue = `%${search.trim()}%`;

  query += ` and (
    first_name like ? or last_name like ?
    or city like ? or street like ?
    or email like ? or phone_num like ?
    or role like ?
  )`;

  for (let i = 0; i < 7; i++) {
    params.push(searchValue);
  }

  return query;
}

//check and return the users query results
function checkUsersResults(res, err, results) {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't get users",
    });

  return res.status(200).json({
    success: true,
    users: results,
  });
}

//get users according to the selected filters
const getUsers = (req, res) => {
  const { status, city, search } = req.query;
  const params = [];

  let query = `
    select first_name, last_name, city, street, house_num,
           email, phone_num, status, points, role, creation_date
    from users
    where role in ('Client', 'Employee')
  `;

  query = addUserFilters(query, params, status, city);
  query = addSearchFilter(query, params, search);

  db.query(query, params, (err, results) => {
    return checkUsersResults(res, err, results);
  });
};

//get all the cities without duplicates
const getCities = (req, res) => {
  const query =
    "select distinct city from users where role in('Client','Employee') order by city";

  db.query(query, (err, results) => {
    if (err)
      return res.status(500).json({
        success: false,
        message: "Couldn't get cities",
      });

    return res.status(200).json({
      success: true,
      cities: results.map((row) => row.city),
    });
  });
};

router.get("/users", getUsers);
router.get("/citiesNoRepeat", getCities);

module.exports = router;

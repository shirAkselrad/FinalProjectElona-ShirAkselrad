//getClients.js
//responsible for getting clients from the DB by filters and search.
//also returns a list of cities without repeats.
const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//add status and city filters
const addClientsFilters = (query, params, status, city) => {
  if (status && status !== "All Statuses") {
    query += " and status=?";
    params.push(status);
  }

  if (city && city !== "All Cities") {
    query += " and city=?";
    params.push(city);
  }

  return query;
};

//add the search condition
const addSearchFilter = (query, params, search) => {
  if (search?.trim()) {
    const searchValue = `%${search.trim()}%`;

    query += ` and (first_name like ? or last_name like ?
      or city like ? or street like ? or email like ?
      or phone_num like ?)`;

    params.push(
      searchValue,
      searchValue,
      searchValue,
      searchValue,
      searchValue,
      searchValue,
    );
  }
  return query;
};

//build the clients query
const buildClientsQuery = (filters) => {
  const { status, city, search } = filters;

  let query = `
    select first_name, last_name, city, street, house_num,
           email, phone_num, status, points, creation_date
    from users
    where role=?
  `;

  const params = ["Client"];

  query = addClientsFilters(query, params, status, city);
  query = addSearchFilter(query, params, search);

  return { query, params };
};

//send the clients query results
const sendClientsResults = (res, err, results) => {
  if (err) {
    console.error("Could not get clients, error: ", err);

    return res.status(500).json({
      success: false,
      message: "Could not get clients",
    });
  }

  return res.status(200).json({
    success: true,
    clients: results,
  });
};

//get clients by filters and search
const getClients = (req, res) => {
  const { query, params } = buildClientsQuery(req.query);

  db.query(query, params, (err, results) => {
    return sendClientsResults(res, err, results);
  });
};

//send the cities query results
const sendCitiesResults = (res, err, results) => {
  if (err) {
    console.error("Couldn't get cities, the error is: ", err);

    return res.status(500).json({
      success: false,
      message: "Failed getting cities from data base",
    });
  }

  const cities = results.map((c) => c.city);

  return res.status(200).json({
    success: true,
    cities: cities,
  });
};

//get cities without repeats
const getCities = (req, res) => {
  const query =
    "select distinct city from users where role='Client' order by city";

  db.query(query, (err, results) => {
    return sendCitiesResults(res, err, results);
  });
};

//clients routes
router.get("/clients", getClients);
router.get("/citiesNoRepeat", getCities);

module.exports = router;

//register.js
//responsible for checking registration details and creating a new client.
//also hashes the password and sends a registration email.

const express = require("express");
const bcrypt = require("bcrypt");
const router = express.Router();

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

const { sendRegisterationMail } = require("./registrationEmail");

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//get the required registration fields
const getRequiredFields = (body) => {
  return [
    body.firstName,
    body.lastName,
    body.city,
    body.street,
    body.houseNum,
    body.email,
    body.phoneNum,
    body.userName,
    body.password,
  ];
};

//check if the fields are empty
const checkEmptyFields = (body) => {
  return getRequiredFields(body).some(
    (value) => value == null || String(value).trim() === "",
  );
};

//check the fields types
const checkFieldsTypes = (body) => {
  return (
    typeof body.email === "string" &&
    typeof body.userName === "string" &&
    typeof body.password === "string"
  );
};

//check required registration details
const checkDetails = (req, res, next) => {
  const body = req.body || {};

  if (checkEmptyFields(body) || !checkFieldsTypes(body))
    return sendError(res, 400, "Invalid registration details");

  next();
};

//check if email or username already exists
const checkExistingUser = (req, res, next) => {
  const { email, userName } = req.body;

  const query = "select email, username from users where email=? or username=?";

  db.query(query, [email, userName], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't check existing users");

    if (results.length > 0)
      return sendError(res, 409, "Email or username already exists");

    next();
  });
};

//hash password
const hashPassword = async (req, res, next) => {
  try {
    req.hashedPassword = await bcrypt.hash(req.body.password, 10);
    next();
  } catch (error) {
    return sendError(res, 500, "Couldn't hash password");
  }
};

//get the new user details
const getUserValues = (req) => {
  const body = req.body;

  return [
    body.firstName,
    body.lastName,
    body.city,
    body.street,
    body.houseNum,
    body.email,
    body.phoneNum,
    body.userName,
    req.hashedPassword,
    "Client",
    "Active",
    0,
  ];
};

//send registration email
const sendRegistrationEmail = (body) => {
  const { email, firstName, lastName } = body;

  sendRegisterationMail(email, firstName + " " + lastName)
    .then(() => {
      console.log("Registration email sent successfully");
    })
    .catch((error) => {
      console.error("Error sending registration email:", error);
    });
};

//send registration success response
const sendSuccessResponse = (res, results) => {
  return res.status(201).json({
    success: true,
    message: "User registered successfully",
    id: results.insertId,
  });
};

//create a new client
const createUser = (req, res) => {
  const query = `
    insert into users
    (first_name, last_name, city, street, house_num,
     email, phone_num, username, password, role, status, points)
    values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(query, getUserValues(req), (err, results) => {
    if (err) return sendError(res, 500, "Error creating user");

    sendRegistrationEmail(req.body);

    return sendSuccessResponse(res, results);
  });
};

//registration route
router.post("/", checkDetails, checkExistingUser, hashPassword, createUser);

module.exports = router;

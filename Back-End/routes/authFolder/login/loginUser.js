//loginUser.js
//Responsible for checking login details and creating a user session.
//Also handles failed login attempts and temporary login locks.

const express = require("express");
const bcrypt = require("bcrypt");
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

//send a login lock response
const sendLockResponse = (req, res, message) => {
  return res.status(429).json({
    success: false,
    message,
    lockUntil: req.session.lockUntil,
  });
};

//reset login attempts and lock time
const resetLoginAttempts = (req) => {
  req.session.loginAttempts = 0;
  req.session.lockUntil = null;
};

//handles failed login attempts
const failedLogin = (req, res) => {
  req.session.loginAttempts = (req.session.loginAttempts || 0) + 1;

  //block the user for 10 minutes after 5 failed attempts
  if (req.session.loginAttempts >= 5) {
    req.session.lockUntil = Date.now() + 10 * 60 * 1000;

    return sendLockResponse(
      req,
      res,
      "Too many login attempts. Please try again in 10 minutes.",
    );
  }

  return sendError(res, 401, "Invalid username or password");
};

//check username and password values
const checkLoginDetails = (body) => {
  const { userName, password } = body || {};

  return (
    typeof userName === "string" &&
    typeof password === "string" &&
    userName.trim() !== "" &&
    password !== ""
  );
};

//check login details and lock time
const checkLoginLock = (req, res, next) => {
  if (!checkLoginDetails(req.body))
    return sendError(res, 400, "Invalid login details");

  if (req.session.lockUntil) {
    if (Date.now() < req.session.lockUntil)
      return sendLockResponse(
        req,
        res,
        "Too many login attempts. Please try again in 10 minutes",
      );

    //the lock time has expired
    resetLoginAttempts(req);
  }

  next();
};

//check if the user account is active
const checkUserStatus = (req, res, next, user) => {
  if (user.status === "Not Active")
    return sendError(
      res,
      403,
      "This account is not active. Please contact ELONA.",
    );

  req.loginUser = user;
  next();
};

//compare the given password with the saved password
const comparePassword = (req, res, next, user) => {
  bcrypt.compare(req.body.password, user.password, (err, isMatch) => {
    if (err) return sendError(res, 500, "Couldn't complete login");

    if (!isMatch) return failedLogin(req, res);

    checkUserStatus(req, res, next, user);
  });
};

//check if the user exists
const checkUserCredentials = (req, res, next) => {
  const query = `select username, password, first_name,
    email, role, status from users where username=?`;

  db.query(query, [req.body.userName], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't complete login");

    if (results.length === 0) return failedLogin(req, res);

    comparePassword(req, res, next, results[0]);
  });
};

//create the session after a successful login
const createLoginSession = (req, res) => {
  const user = req.loginUser;
  resetLoginAttempts(req);

  req.session.user = {
    userName: user.username,
    firstName: user.first_name,
    email: user.email,
    role: user.role,
  };

  return res.status(200).json({
    success: true,
    message: "Login successful",
    user: req.session.user,
  });
};

//login route
router.post("/", checkLoginLock, checkUserCredentials, createLoginSession);

module.exports = router;

//forgotPassword.js
//responsible for checking the user email and sending a recovery code.
//also handles the recovery code expiry time and resending a new code.

const express = require("express");
const router = express.Router();
const { randomInt } = require("crypto");

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

const { sendRecoveryCode } = require("./recoveryEmail");

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//check the email query results
const checkEmailResults = (req, res, next, err, results, email) => {
  if (err) return sendError(res, 500, "Server error");

  if (results.length === 0) return sendError(res, 404, "Email is not found");

  req.user = results[0];
  req.recoveryEmail = email.trim();

  next();
};

//check if the email exists in the DB
const checkEmail = (req, res, next) => {
  const { email } = req.body || {};

  if (typeof email !== "string" || !email.trim())
    return sendError(res, 400, "Invalid email");

  const query = "select first_name, last_name from users where email=?";

  db.query(query, [email], (err, results) => {
    checkEmailResults(req, res, next, err, results, email);
  });
};

//generate a six digits recovery code
const recoveryCodeGenerate = (req, res, next) => {
  req.recoveryCode = Array.from({ length: 6 }, () => randomInt(0, 10));
  next();
};

//save the recovery details in the session
const saveRecoveryDetails = (req) => {
  req.session.recoveryCode = req.recoveryCode;
  req.session.recoveryCodeExpires = Date.now() + 5 * 60 * 1000;
  req.session.recoveryVerified = false;
  req.session.email = req.recoveryEmail;

  delete req.session.resetPasswordExpires;
};

//send a success response after sending the code
const sendSuccessResponse = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "A recovery code was sent to your email",
    expiresAt: req.session.recoveryCodeExpires,
  });
};

//send the recovery code to the user email
const sendCode = async (req, res) => {
  try {
    const fullName = req.user.first_name + " " + req.user.last_name;

    await sendRecoveryCode(req.recoveryEmail, fullName, req.recoveryCode);

    saveRecoveryDetails(req);

    return sendSuccessResponse(req, res);
  } catch (error) {
    console.error("Error sending recovery code:", error);

    return sendError(res, 500, "Failed to send a recovery code to your email");
  }
};

//send a response if the code has not expired
const sendExpiryResponse = (req, res) => {
  return res.status(429).json({
    success: false,
    message: "Please wait until the code expires",
    expiresAt: req.session.recoveryCodeExpires,
  });
};

//check if a new recovery code can be requested
const checkResendPermission = (req, res, next) => {
  if (!req.session.email || !req.session.recoveryCodeExpires)
    return sendError(res, 400, "There is no active recovery process");

  if (Date.now() < req.session.recoveryCodeExpires)
    return sendExpiryResponse(req, res);

  req.body = {
    ...req.body,
    email: req.session.email,
  };

  next();
};

//reset the previous recovery process
const resetRecoveryProcess = (req, res, next) => {
  req.session.recoveryVerified = false;

  delete req.session.recoveryCode;
  delete req.session.recoveryCodeExpires;
  delete req.session.email;
  delete req.session.resetPasswordExpires;

  next();
};

//forgot password route
router.post(
  "/",
  checkEmail,
  recoveryCodeGenerate,
  resetRecoveryProcess,
  sendCode,
);

//resend the recovery code after five minutes
router.post(
  "/resend",
  checkResendPermission,
  checkEmail,
  recoveryCodeGenerate,
  sendCode,
);

module.exports = router;

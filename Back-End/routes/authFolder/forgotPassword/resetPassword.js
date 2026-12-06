//resetPassword.js
//responsible for checking the permission to reset the password.
//hashes the new password and updates it in the DB.

const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

const { sendMailNewPassword } = require("./passwordResetEmail");

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//check if the user can reset the password
const checkResetPermission = (req, res, next) => {
  if (
    !req.session.email ||
    req.session.recoveryVerified !== true ||
    !req.session.resetPasswordExpires ||
    Date.now() >= req.session.resetPasswordExpires
  )
    return sendError(
      res,
      403,
      "Password recovery verification required or expired",
    );

  next();
};

//prevent reuse of the recovery verification
const resetRecoveryDetails = (req) => {
  req.session.recoveryVerified = false;

  delete req.session.recoveryCode;
  delete req.session.recoveryCodeExpires;
  delete req.session.resetPasswordExpires;
};

//update the password in the DB
const updatePassword = (req, res, next, hashedPassword) => {
  const query = "update users set password=? where email=?";

  db.query(query, [hashedPassword, req.session.email], (err, results) => {
    if (err) return sendError(res, 500, "Error replacing password");

    if (results.affectedRows !== 1)
      return sendError(res, 400, "User not found");

    resetRecoveryDetails(req);
    next();
  });
};

//check and hash the new password
const encryptPasswordUpdating = (req, res, next) => {
  const { password } = req.body || {};

  if (typeof password !== "string" || !password)
    return sendError(res, 400, "Invalid password");

  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) return sendError(res, 500, "Encrypting error");

    updatePassword(req, res, next, hashedPassword);
  });
};

//send a success response
const sendSuccessResponse = (req, res) => {
  delete req.session.email;

  return res.status(200).json({
    success: true,
    message: "Password was updated successfully!",
  });
};

//reset password route
router.post(
  "/",
  checkResetPermission,
  encryptPasswordUpdating,
  sendMailNewPassword,
  sendSuccessResponse,
);

module.exports = router;

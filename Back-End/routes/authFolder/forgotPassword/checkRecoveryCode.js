//checkRecoveryCode.js
//responsible for checking the recovery code and its expiry time.
//allows the user to reset the password after entering the correct code.

const express = require("express");
const router = express.Router();

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//check if there is an active recovery process
const checkRecoveryProcess = (req, res, next) => {
  if (!req.session.email || !req.session.recoveryCodeExpires)
    return sendError(res, 400, "There is no active recovery process");

  next();
};

//check if the recovery code has expired
const checkCodeExpiry = (req, res, next) => {
  if (Date.now() >= req.session.recoveryCodeExpires) {
    delete req.session.recoveryCode;

    return sendError(
      res,
      400,
      "Recovery code expired. Please request a new code.",
    );
  }

  next();
};

//compare the entered code with the saved code
const compareCodes = (code, codeToCompare) => {
  return (
    typeof code === "string" &&
    /^\d{6}$/.test(code) &&
    codeToCompare.length === 6 &&
    codeToCompare.every((digit, index) => digit === Number(code[index]))
  );
};

//check if the recovery code is correct
const checkCode = (req, res, next) => {
  const { code } = req.body || {};
  const codeToCompare = req.session.recoveryCode;

  if (!Array.isArray(codeToCompare))
    return sendError(res, 400, "There is no active recovery code");

  if (!compareCodes(code, codeToCompare))
    return sendError(res, 400, "Incorrect recovery code, please try again.");

  next();
};

//return the expiry time for the FE timer
const getRecoveryStatus = (req, res) => {
  if (!req.session.email || !req.session.recoveryCodeExpires)
    return sendError(res, 404, "there is no actie recovery process");

  return res.status(200).json({
    success: true,
    expiresAt: req.session.recoveryCodeExpires,
  });
};

//allow the user to reset the password
const approveRecovery = (req, res) => {
  if (!req.session.recoveryVerified) {
    req.session.recoveryVerified = true;
    req.session.resetPasswordExpires = Date.now() + 5 * 60 * 1000;
  }

  return res.status(200).json({
    success: true,
    message: "Correct code, continue for generating a new password",
  });
};

//get recovery status
router.get("/status", getRecoveryStatus);

//check the recovery code
router.post(
  "/",
  checkRecoveryProcess,
  checkCodeExpiry,
  checkCode,
  approveRecovery,
);

module.exports = router;

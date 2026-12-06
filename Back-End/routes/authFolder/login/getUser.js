//getUser.js
//responsible for getting the logged-in user details from the session.

const express = require("express");
const router = express.Router();

//get the logged-in user details
router.get("/user", (req, res) => {
  //check if the user is logged in
  if (!req.session.user) {
    return res.status(200).json({ success: false, user: null });
  }

  //return the user details from the session
  return res.json({
    success: true,
    user: req.session.user,
  });
});

module.exports = router;

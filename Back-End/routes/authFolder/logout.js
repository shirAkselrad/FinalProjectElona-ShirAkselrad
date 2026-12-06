//logout.js
//responsible for logging out the user by destroying the session.

const express = require("express");
const router = express.Router();

//logout the user
router.get("/logout", (req, res) => {
  //destroy the current session
  req.session.destroy((err) => {
    if (err)
      return res.status(500).json({
        success: false,
      });

    return res.status(200).json({
      success: true,
    });
  });
});

module.exports = router;

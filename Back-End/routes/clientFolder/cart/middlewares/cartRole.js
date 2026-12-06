//cartRole.js
//responsible for checking the user's role before accessing the cart.
//allows only logged-in clients to use the shopping cart.

//check if the user is a client
const checkingRole = (req, res, next) => {
  const user = req.session.user;

  //no user is logged in
  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Please log in to add products to your cart",
    });
  }

  //the user is not a client
  if (user.role !== "Client") {
    return res.status(403).json({
      success: false,
      message: "Only clients can add products to the cart",
    });
  }

  next();
};

module.exports = { checkingRole };

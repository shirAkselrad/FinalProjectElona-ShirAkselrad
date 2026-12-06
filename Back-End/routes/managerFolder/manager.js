//manager.js
//responsible for managing all the manager routes.
//checks if the logged-in user has manager permissions.

const express = require("express");
const router = express.Router();

const usersRoutes = require("./users/users");
const categoriesRoutes = require("./categories/categories");
const ordersRoutes = require("../employeeFolder/orders/orders");
const inventoryRoutes = require("../employeeFolder/inventory/inventory");
const addProductRoutes = require("../employeeFolder/products/addProduct/addProduct");
const editProductRoutes = require("../employeeFolder/products/editProduct/editProduct");
const reviewsRouter = require("./reviews/reviews");
const shippingSettingsRoutes = require("./shipping/shipping");
const pointsSettingsRoutes = require("./points/points");
const generalPromotionsRoutes = require("./promotions/promotions");
const managerOrdersRoutes = require("./orders/orders");
const vatSettings = require("./vat/vatSettings");
const reportsRoutes = require("./reports/reports");

//check if the user is a manager
const checkIfManager = (req, res, next) => {
  if (!req.session.user)
    return res.status(401).json({
      success: false,
      message: "User is not logged in",
    });

  if (req.session.user.role?.toLowerCase() !== "manager")
    return res.status(403).json({
      success: false,
      message: "Access denied. Managers only!",
    });

  next();
};

//check manager permissions before accessing the routes
router.use("/", checkIfManager);

//manager routes
router.use("/", usersRoutes);
router.use("/", categoriesRoutes);
router.use("/", ordersRoutes);
router.use("/", inventoryRoutes);
router.use("/", addProductRoutes);
router.use("/", editProductRoutes);
router.use("/", reviewsRouter);
router.use("/", shippingSettingsRoutes);
router.use("/", pointsSettingsRoutes);
router.use("/", generalPromotionsRoutes);
router.use("/", managerOrdersRoutes);
router.use("/", reportsRoutes);
router.use("/", vatSettings);

module.exports = router;

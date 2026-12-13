const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Register and Login
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected profile
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    message: "Authenticated successfully!",
    user: req.user,
  });
});

// Customer dashboard
router.get(
  "/customer-dashboard",
  protect,
  authorizeRoles("customer"),
  (req, res) => {
    res.json({
      message: "Welcome to Customer Dashboard",
      user: req.user,
    });
  }
);

// Cook dashboard
router.get(
  "/cook-dashboard",
  protect,
  authorizeRoles("cook"),
  (req, res) => {
    res.json({
      message: "Welcome to Cook Dashboard",
      user: req.user,
    });
  }
);

// Admin dashboard
router.get(
  "/admin-dashboard",
  protect,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({
      message: "Welcome to Admin Dashboard",
      user: req.user,
    });
  }
);

module.exports = router;
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Food = require("../models/Food");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// GET all food items - Public access
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });

    return res.status(200).json(foods);
  } catch (error) {
    console.error("Fetch foods error:", error);

    return res.status(500).json({
      message: "Failed to fetch food items",
    });
  }
});

// POST add food item - Cook/Admin only
router.post(
  "/",
  protect,
  authorizeRoles("cook", "admin"),
  async (req, res) => {
    try {
      const {
        name,
        description,
        price,
        category,
        image,
        available,
      } = req.body;

      if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof category !== "string" ||
        !category.trim() ||
        price === undefined ||
        price === ""
      ) {
        return res.status(400).json({
          message: "Food name, category, and price are required",
        });
      }

      const numericPrice = Number(price);

      if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
        return res.status(400).json({
          message: "Price must be a valid number greater than zero",
        });
      }

      const food = await Food.create({
        name: name.trim(),
        description: description || "",
        price: numericPrice,
        category: category.trim(),
        image: image || "",
        available: available ?? true,
      });

      return res.status(201).json({
        message: "Food item added successfully",
        food,
      });
    } catch (error) {
      console.error("Create food error:", error);

      return res.status(500).json({
        message: error.message || "Failed to add food item",
      });
    }
  }
);

// PATCH update food item - Cook/Admin only
router.patch(
  "/:id",
  protect,
  authorizeRoles("cook", "admin"),
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          message: "Invalid food item ID",
        });
      }

      const {
        name,
        description,
        price,
        category,
        image,
        available,
      } = req.body;

      const updates = {};

      if (name !== undefined) {
        if (typeof name !== "string" || !name.trim()) {
          return res.status(400).json({
            message: "Food name cannot be empty",
          });
        }

        updates.name = name.trim();
      }

      if (description !== undefined) {
        updates.description = description;
      }

      if (category !== undefined) {
        if (typeof category !== "string" || !category.trim()) {
          return res.status(400).json({
            message: "Category cannot be empty",
          });
        }

        updates.category = category.trim();
      }

      if (image !== undefined) {
        updates.image = image;
      }

      if (price !== undefined) {
        const numericPrice = Number(price);

        if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
          return res.status(400).json({
            message: "Price must be greater than zero",
          });
        }

        updates.price = numericPrice;
      }

      if (available !== undefined) {
        if (typeof available !== "boolean") {
          return res.status(400).json({
            message: "Availability must be true or false",
          });
        }

        updates.available = available;
      }

      if (Object.keys(updates).length === 0) {
        return res.status(400).json({
          message: "No valid fields provided for update",
        });
      }

      const food = await Food.findByIdAndUpdate(
        req.params.id,
        { $set: updates },
        { new: true, runValidators: true }
      );

      if (!food) {
        return res.status(404).json({
          message: "Food item not found",
        });
      }

      return res.status(200).json({
        message: "Food item updated successfully",
        food,
      });
    } catch (error) {
      console.error("Update food error:", error);

      return res.status(500).json({
        message: error.message || "Failed to update food item",
      });
    }
  }
);

// DELETE food item - Admin only
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          message: "Invalid food item ID",
        });
      }

      const food = await Food.findByIdAndDelete(req.params.id);

      if (!food) {
        return res.status(404).json({
          message: "Food item not found",
        });
      }

      return res.status(200).json({
        message: "Food item deleted successfully",
      });
    } catch (error) {
      console.error("Delete food error:", error);

      return res.status(500).json({
        message: error.message || "Failed to delete food item",
      });
    }
  }
);

// PATCH toggle availability - Cook/Admin only
router.patch(
  "/:id/availability",
  protect,
  authorizeRoles("cook", "admin"),
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          message: "Invalid food item ID",
        });
      }

      const food = await Food.findById(req.params.id);

      if (!food) {
        return res.status(404).json({
          message: "Food item not found",
        });
      }

      food.available = !food.available;

      await food.save();

      return res.status(200).json({
        message: "Availability updated successfully",
        food,
      });
    } catch (error) {
      console.error("Availability update error:", error);

      return res.status(500).json({
        message: error.message || "Failed to update availability",
      });
    }
  }
);

module.exports = router;
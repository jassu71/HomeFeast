const express = require("express");
const router = express.Router();

const Order = require("../models/Order");

// POST: Create a new order
router.post("/", async (req, res) => {
  try {
    const {
      orderId,
      customerName,
      phone,
      address,
      items,
      total,
    } = req.body;

    if (
      !customerName ||
      !phone ||
      !address ||
      !items ||
      items.length === 0 ||
      total === undefined
    ) {
      return res.status(400).json({
        message: "Please provide all required order details.",
      });
    }

    const newOrder = new Order({
      orderId: orderId || `HF${Date.now()}`,
      customerName,
      phone,
      address,
      items,
      total,
      status: "Placed",
    });

    const savedOrder = await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully!",
      order: savedOrder,
    });
  } catch (error) {
    console.error("Create Order Error:", error);

    res.status(500).json({
      message: "Failed to place order.",
    });
  }
});

// GET: Retrieve all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    console.error("Fetch Orders Error:", error);

    res.status(500).json({
      message: "Failed to retrieve orders.",
    });
  }
});

// PATCH: Update order status
router.patch("/:orderId/status", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Placed",
      "Accepted",
      "Rejected",
      "Delivered",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status.",
      });
    }

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    res.status(200).json({
      message: "Order status updated successfully!",
      order,
    });
  } catch (error) {
    console.error("Update Order Error:", error);

    res.status(500).json({
      message: "Failed to update order status.",
    });
  }
});

module.exports = router;
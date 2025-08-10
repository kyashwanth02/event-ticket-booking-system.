const express = require("express");
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getBooking,
  cancelBooking,
  updatePaymentStatus
} = require("../controllers/bookingController");
const auth = require("../middleware/auth");

// All booking routes require authentication
router.use(auth);

// @route   POST /book
// @desc    Create booking
// @access  Private
router.post("/", createBooking);

// @route   GET /book/mybookings
// @desc    Get user bookings
// @access  Private
router.get("/mybookings", getMyBookings);

// @route   GET /book/:id
// @desc    Get single booking
// @access  Private
router.get("/:id", getBooking);

// @route   PUT /book/:id/cancel
// @desc    Cancel booking
// @access  Private
router.put("/:id/cancel", cancelBooking);

// @route   PUT /book/:id/payment
// @desc    Update payment status
// @access  Private
router.put("/:id/payment", updatePaymentStatus);

module.exports = router; 
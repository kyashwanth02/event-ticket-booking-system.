const Booking = require("../models/Booking");
const Event = require("../models/Event");
const User = require("../models/User");

// @desc    Create booking
// @route   POST /book
// @access  Private
const createBooking = async (req, res) => {
  try {
    const { eventId, numberOfSeats, seatNumbers, paymentMethod } = req.body;
    const userId = req.user.id;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Check if event is active
    if (event.status !== "active") {
      return res.status(400).json({ message: "Event is not available for booking" });
    }

    // Check seat availability
    if (event.availableSeats < numberOfSeats) {
      return res.status(400).json({ 
        message: `Only ${event.availableSeats} seats available` 
      });
    }

    // Calculate total amount
    const totalAmount = event.price * numberOfSeats;

    // Create booking
    const booking = new Booking({
      user: userId,
      event: eventId,
      numberOfSeats,
      totalAmount,
      seatNumbers,
      paymentMethod
    });

    await booking.save();

    // Update event available seats
    await event.updateSeats(numberOfSeats);

    // Populate event details
    await booking.populate("event");

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get user bookings
// @route   GET /book/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("event")
      .sort({ bookingDate: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get single booking
// @route   GET /book/:id
// @access  Private
const getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("event")
      .populate("user", "name email");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Check if user owns this booking
    if (booking.user._id.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Cancel booking
// @route   PUT /book/:id/cancel
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // Check if booking can be cancelled
    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking is already cancelled" });
    }

    // Update booking status
    booking.status = "cancelled";
    booking.paymentStatus = "refunded";
    await booking.save();

    // Update event available seats
    const event = await Event.findById(booking.event);
    if (event) {
      event.availableSeats += booking.numberOfSeats;
      await event.save();
    }

    res.json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Update payment status
// @route   PUT /book/:id/payment
// @access  Private
const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.paymentStatus = paymentStatus;
    await booking.save();

    res.json({
      success: true,
      message: "Payment status updated successfully",
      data: booking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBooking,
  cancelBooking,
  updatePaymentStatus
}; 
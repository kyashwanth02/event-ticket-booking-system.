const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true
  },
  numberOfSeats: {
    type: Number,
    required: true,
    min: 1
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  paymentStatus: {
    type: String,
    enum: ["pending", "completed", "failed", "refunded"],
    default: "pending"
  },
  bookingReference: {
    type: String,
    required: true,
    unique: true
  },
  seatNumbers: [{
    type: String
  }],
  status: {
    type: String,
    enum: ["confirmed", "cancelled", "completed"],
    default: "confirmed"
  },
  bookingDate: {
    type: Date,
    default: Date.now
  },
  paymentMethod: {
    type: String,
    default: "card"
  },
  notes: {
    type: String
  }
});

// Generate booking reference before saving
bookingSchema.pre("save", function(next) {
  if (!this.bookingReference) {
    this.bookingReference = "BK" + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
  }
  next();
});

// Virtual for formatted booking date
bookingSchema.virtual("formattedBookingDate").get(function() {
  return this.bookingDate.toLocaleDateString();
});

module.exports = mongoose.model("Booking", bookingSchema); 
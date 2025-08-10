const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  venue: {
    type: String,
    required: true,
    trim: true
  },
  totalSeats: {
    type: Number,
    required: true,
    min: 1
  },
  availableSeats: {
    type: Number,
    required: true,
    min: 0
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    enum: ["Music", "Sports", "Theater", "Comedy", "Business", "Other"]
  },
  image: {
    type: String,
    default: ""
  },
  organizer: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ["active", "cancelled", "completed"],
    default: "active"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Virtual for checking if event is sold out
eventSchema.virtual("isSoldOut").get(function() {
  return this.availableSeats === 0;
});

// Method to update available seats
eventSchema.methods.updateSeats = function(bookedSeats) {
  this.availableSeats = Math.max(0, this.availableSeats - bookedSeats);
  return this.save();
};

module.exports = mongoose.model("Event", eventSchema); 
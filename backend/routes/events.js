const express = require("express");
const router = express.Router();
const {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent
} = require("../controllers/eventController");
const auth = require("../middleware/auth");

// @route   GET /events
// @desc    Get all events
// @access  Public
router.get("/", getEvents);

// @route   GET /events/:id
// @desc    Get single event
// @access  Public
router.get("/:id", getEvent);

// @route   POST /events
// @desc    Create event
// @access  Private (Admin)
router.post("/", auth, createEvent);

// @route   PUT /events/:id
// @desc    Update event
// @access  Private (Admin)
router.put("/:id", auth, updateEvent);

// @route   DELETE /events/:id
// @desc    Delete event
// @access  Private (Admin)
router.delete("/:id", auth, deleteEvent);

module.exports = router; 
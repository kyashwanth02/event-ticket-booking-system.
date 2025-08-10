const Event = require("../models/Event");

// @desc    Get all events
// @route   GET /events
// @access  Public
const getEvents = async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let query = { status: "active" };

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Search by title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    let eventsQuery = Event.find(query);

    // Sort events
    if (sort === "date") {
      eventsQuery = eventsQuery.sort({ date: 1 });
    } else if (sort === "price") {
      eventsQuery = eventsQuery.sort({ price: 1 });
    } else {
      eventsQuery = eventsQuery.sort({ createdAt: -1 });
    }

    const events = await eventsQuery.exec();

    res.json({
      success: true,
      count: events.length,
      data: events
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get single event
// @route   GET /events/:id
// @access  Public
const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json({
      success: true,
      data: event
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Create event
// @route   POST /events
// @access  Private (Admin)
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      venue,
      totalSeats,
      price,
      category,
      organizer,
      image
    } = req.body;

    const event = new Event({
      title,
      description,
      date,
      venue,
      totalSeats,
      availableSeats: totalSeats,
      price,
      category,
      organizer,
      image
    });

    await event.save();

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: event
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Update event
// @route   PUT /events/:id
// @access  Private (Admin)
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: "Event updated successfully",
      data: updatedEvent
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Delete event
// @route   DELETE /events/:id
// @access  Private (Admin)
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    await Event.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Event deleted successfully"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent
}; 
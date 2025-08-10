const mongoose = require("mongoose");
const Event = require("./models/Event");
const User = require("./models/User");

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/eventra", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const sampleEvents = [
  {
    title: "Rock Concert 2024",
    description: "An amazing rock concert featuring top artists from around the world. Experience the best of rock music with incredible performances and stunning visuals.",
    date: new Date("2024-02-15T19:00:00.000Z"),
    venue: "Central Stadium",
    totalSeats: 1000,
    availableSeats: 850,
    price: 75,
    category: "Music",
    organizer: "Music Events Inc",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400"
  },
  {
    title: "Basketball Championship Finals",
    description: "Final match of the season with the top two teams competing for the championship title. Don't miss this epic showdown!",
    date: new Date("2024-02-20T20:00:00.000Z"),
    venue: "Sports Arena",
    totalSeats: 500,
    availableSeats: 320,
    price: 45,
    category: "Sports",
    organizer: "Sports League",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400"
  },
  {
    title: "Comedy Night Extravaganza",
    description: "A night full of laughter with the best comedians in town. Get ready for an evening of hilarious jokes and entertainment.",
    date: new Date("2024-02-25T21:00:00.000Z"),
    venue: "Comedy Club",
    totalSeats: 200,
    availableSeats: 150,
    price: 30,
    category: "Comedy",
    organizer: "Laugh Factory",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
  },
  {
    title: "Shakespeare in the Park",
    description: "Experience the magic of Shakespeare's plays under the stars. A perfect evening of culture and entertainment.",
    date: new Date("2024-03-01T20:30:00.000Z"),
    venue: "City Park Amphitheater",
    totalSeats: 300,
    availableSeats: 250,
    price: 40,
    category: "Theater",
    organizer: "Theater Company",
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400"
  },
  {
    title: "Tech Conference 2024",
    description: "Join industry leaders and innovators for a day of cutting-edge technology discussions, workshops, and networking.",
    date: new Date("2024-03-10T09:00:00.000Z"),
    venue: "Convention Center",
    totalSeats: 800,
    availableSeats: 600,
    price: 120,
    category: "Business",
    organizer: "Tech Events Corp",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400"
  },
  {
    title: "Jazz Festival",
    description: "A weekend celebration of jazz music featuring local and international artists. Food, drinks, and great music!",
    date: new Date("2024-03-15T18:00:00.000Z"),
    venue: "Riverside Gardens",
    totalSeats: 400,
    availableSeats: 350,
    price: 55,
    category: "Music",
    organizer: "Jazz Society",
    image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400"
  }
];

const seedDatabase = async () => {
  try {
    // Clear existing events
    await Event.deleteMany({});
    console.log("Cleared existing events");

    // Insert sample events
    const insertedEvents = await Event.insertMany(sampleEvents);
    console.log(`Inserted ${insertedEvents.length} sample events`);

    // Create a sample admin user
    const adminUser = new User({
      name: "Admin User",
      email: "admin@eventra.com",
      password: "admin123",
      phone: "1234567890"
    });

    await adminUser.save();
    console.log("Created admin user: admin@eventra.com / admin123");

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase(); 
# Eventra - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Modern web browser

### Step 1: Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows (if installed as service)
# MongoDB should start automatically

# Mac (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Step 2: Start the Backend
```bash
cd eventra/backend
npm install
npm start
```

The backend will start on `http://localhost:5000`

### Step 3: Seed Sample Data (Optional)
In a new terminal:
```bash
cd eventra/backend
npm run seed
```

This will create:
- 6 sample events
- Admin user: `admin@eventra.com` / `admin123`

### Step 4: Access the Application
The frontend is now served directly from the backend server!

Open your browser and go to: **`http://localhost:5000`**

## 🎯 Test the Application

### 1. Register a New User
- Click "Register" button
- Fill in your details
- Create account

### 2. Browse Events
- View all available events
- Use search and filter options
- Click on events for details

### 3. Book Tickets
- Click "Book Now" on any event
- Select number of seats
- Choose payment method
- Confirm booking

### 4. Manage Bookings
- Click "My Bookings" to view your tickets
- Cancel bookings if needed
- Check booking status

## 🔧 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `backend/config/db.js`
- For MongoDB Atlas, update the connection string

### Port Already in Use
- Change PORT in `backend/config/config.js`
- Or kill the process using the port

### CORS Errors
- Backend CORS is configured for development
- Frontend should connect to `http://localhost:5000`

## 📱 Features to Test

- ✅ User registration and login
- ✅ Event browsing and search
- ✅ Event filtering by category
- ✅ Ticket booking system
- ✅ Booking management
- ✅ Real-time seat availability
- ✅ Responsive design

## 🎨 Customization

### Add New Events
Use the API endpoint:
```bash
POST http://localhost:5000/events
Content-Type: application/json
Authorization: Bearer YOUR_TOKEN

{
  "title": "New Event",
  "description": "Event description",
  "date": "2024-03-20T19:00:00.000Z",
  "venue": "Event Venue",
  "totalSeats": 100,
  "price": 50,
  "category": "Music",
  "organizer": "Event Organizer"
}
```

### Modify Styling
Edit `frontend/style.css` to change:
- Colors and themes
- Layout and spacing
- Animations and effects

### Add Features
- Payment integration (Stripe/PayPal)
- Email notifications
- QR code generation
- Admin dashboard

## 🆘 Need Help?

1. Check the main README.md for detailed documentation
2. Verify MongoDB is running
3. Check browser console for errors
4. Ensure backend is running on port 5000
5. Clear browser cache and localStorage

---

**Happy Event Booking! 🎉** 
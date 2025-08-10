# Eventra - Event Ticket Booking System

A modern, full-stack event ticket booking system built with Node.js, Express, MongoDB (backend) and HTML, CSS, JavaScript (frontend).

## 🚀 Features

### Backend Features
- **User Authentication**: JWT-based authentication with bcrypt password hashing
- **Event Management**: CRUD operations for events with categories and seat management
- **Booking System**: Complete booking workflow with seat availability tracking
- **RESTful API**: Clean, well-structured API endpoints
- **MongoDB Integration**: Mongoose ODM with proper data modeling
- **Error Handling**: Comprehensive error handling and validation

### Frontend Features
- **Modern UI**: Responsive design with beautiful gradients and animations
- **User Authentication**: Login/Register modals with form validation
- **Event Display**: Grid layout with search and filter functionality
- **Booking System**: Interactive booking modal with real-time calculations
- **User Dashboard**: View and manage personal bookings
- **Real-time Updates**: Live seat availability and booking status

## 📁 Project Structure

```
eventra/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── config.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── eventController.js
│   │   └── bookingController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── events.js
│   │   └── book.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Quick Start

1. **Install dependencies:**
   ```bash
   npm run install-deps
   ```

2. **Start the application:**
   ```bash
   npm start
   # or for development with auto-restart
   npm run dev
   ```

3. **Access the application:**
   Open your browser and go to `http://localhost:5000`

4. **Seed sample data (optional):**
   ```bash
   npm run seed
   ```

### Frontend Setup

The frontend is now served directly from the backend server! No separate frontend server needed.

**Access the application:**
Open your browser and go to `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user (protected)

### Events
- `GET /events` - Get all events (with search/filter)
- `GET /events/:id` - Get single event
- `POST /events` - Create event (protected)
- `PUT /events/:id` - Update event (protected)
- `DELETE /events/:id` - Delete event (protected)

### Bookings
- `POST /book` - Create booking (protected)
- `GET /book/mybookings` - Get user bookings (protected)
- `GET /book/:id` - Get single booking (protected)
- `PUT /book/:id/cancel` - Cancel booking (protected)
- `PUT /book/:id/payment` - Update payment status (protected)

## 🎯 Usage Guide

### For Users
1. **Register/Login**: Click the Register or Login button to create an account
2. **Browse Events**: View all available events on the homepage
3. **Search & Filter**: Use the search bar and category filter to find specific events
4. **Book Tickets**: Click "Book Now" on any event to make a booking
5. **Manage Bookings**: View and cancel your bookings from the "My Bookings" section

### For Administrators
1. **Add Events**: Use the API endpoints to create new events
2. **Manage Events**: Update event details or delete events as needed
3. **Monitor Bookings**: Track booking status and manage cancellations

## 🔧 Customization

### Adding New Features
- **Payment Integration**: Integrate Stripe or PayPal for real payments
- **Email Notifications**: Add Nodemailer for booking confirmations
- **QR Code Generation**: Generate QR codes for tickets
- **Admin Dashboard**: Create a separate admin interface
- **Seat Selection**: Add interactive seat selection grid

### Styling
- Modify `frontend/style.css` to change the appearance
- Update color schemes, fonts, and layouts
- Add new animations and transitions

### Database
- Add new fields to models in `backend/models/`
- Create new collections as needed
- Implement data validation and relationships

## 🚨 Security Considerations

- Change the JWT secret in production
- Use HTTPS in production
- Implement rate limiting
- Add input validation and sanitization
- Use environment variables for sensitive data
- Implement proper CORS policies

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the connection string in `.env`
   - Verify network connectivity

2. **CORS Errors**
   - Backend CORS is configured for development
   - Update CORS settings for production

3. **JWT Token Issues**
   - Clear browser localStorage
   - Check token expiration
   - Verify JWT secret configuration

4. **Port Already in Use**
   - Change the PORT in `.env`
   - Kill processes using the port

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

---

**Happy Event Booking! 🎉** 
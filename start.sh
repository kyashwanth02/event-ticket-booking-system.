#!/bin/bash

echo "Starting Eventra - Event Ticket Booking System"
echo "=============================================="

echo ""
echo "1. Installing dependencies..."
npm run install-deps

echo ""
echo "2. Starting the application..."
echo "   The application will be available at: http://localhost:5000"
echo ""
echo "3. To seed sample data, run: npm run seed"
echo ""
echo "4. For development with auto-restart, run: npm run dev"
echo ""

cd backend
npm start 
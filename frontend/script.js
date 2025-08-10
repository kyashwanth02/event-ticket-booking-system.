// API Configuration
const API_BASE_URL = '/api';

// Global variables
let currentUser = null;
let selectedEvent = null;
let events = [];

// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const logoutBtn = document.getElementById('logoutBtn');
const profileBtn = document.getElementById('profileBtn');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const bookingModal = document.getElementById('bookingModal');
const profileModal = document.getElementById('profileModal');
const eventsContainer = document.getElementById('eventsContainer');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const searchBtn = document.getElementById('searchBtn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    loadEvents();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Modal triggers
    loginBtn.addEventListener('click', () => showModal(loginModal));
    registerBtn.addEventListener('click', () => showModal(registerModal));
    logoutBtn.addEventListener('click', logout);
    profileBtn.addEventListener('click', () => showModal(profileModal));

    // Form submissions
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('bookingForm').addEventListener('submit', handleBooking);

    // Search and filter
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    categoryFilter.addEventListener('change', handleSearch);

    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            e.target.closest('.modal').style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Booking form seat calculation
    document.getElementById('numberOfSeats').addEventListener('input', updateBookingSummary);
}

// Authentication functions
function checkAuthStatus() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
        currentUser = JSON.parse(user);
        updateAuthUI(true);
    } else {
        updateAuthUI(false);
    }
}

function updateAuthUI(isLoggedIn) {
    if (isLoggedIn) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        logoutBtn.style.display = 'inline-block';
        profileBtn.style.display = 'inline-block';
    } else {
        loginBtn.style.display = 'inline-block';
        registerBtn.style.display = 'inline-block';
        logoutBtn.style.display = 'none';
        profileBtn.style.display = 'none';
    }
}

async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            currentUser = data.user;
            updateAuthUI(true);
            showModal(loginModal, false);
            showNotification('Login successful!', 'success');
            document.getElementById('loginForm').reset();
        } else {
            showNotification(data.message || 'Login failed', 'error');
        }
    } catch (error) {
        showNotification('Network error. Please try again.', 'error');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, phone, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            currentUser = data.user;
            updateAuthUI(true);
            showModal(registerModal, false);
            showNotification('Registration successful!', 'success');
            document.getElementById('registerForm').reset();
        } else {
            showNotification(data.message || 'Registration failed', 'error');
        }
    } catch (error) {
        showNotification('Network error. Please try again.', 'error');
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    currentUser = null;
    updateAuthUI(false);
    showNotification('Logged out successfully', 'info');
}

// Event functions
async function loadEvents() {
    try {
        const response = await fetch(`${API_BASE_URL}/events`);
        const data = await response.json();

        if (response.ok) {
            events = data.data;
            displayEvents(events);
        } else {
            showNotification('Failed to load events', 'error');
        }
    } catch (error) {
        showNotification('Network error. Please try again.', 'error');
    }
}

function displayEvents(eventsToShow) {
    if (eventsToShow.length === 0) {
        eventsContainer.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: #666;">No events found.</p>';
        return;
    }

    eventsContainer.innerHTML = eventsToShow.map(event => `
        <div class="event-card">
            <div class="event-image">
                <i class="fas fa-calendar-alt"></i>
            </div>
            <div class="event-content">
                <h3 class="event-title">${event.title}</h3>
                <p class="event-description">${event.description}</p>
                <div class="event-details">
                    <span><i class="fas fa-map-marker-alt"></i> ${event.venue}</span>
                    <span><i class="fas fa-calendar"></i> ${new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div class="event-details">
                    <span class="event-price">$${event.price}</span>
                    <span class="event-seats">${event.availableSeats} seats left</span>
                </div>
                <button 
                    class="book-btn" 
                    onclick="bookEvent('${event._id}')"
                    ${event.availableSeats === 0 ? 'disabled' : ''}
                >
                    ${event.availableSeats === 0 ? 'Sold Out' : 'Book Now'}
                </button>
            </div>
        </div>
    `).join('');
}

function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    let filteredEvents = events.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(searchTerm) || 
                            event.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || event.category === category;
        
        return matchesSearch && matchesCategory;
    });

    displayEvents(filteredEvents);
}

// Booking functions
function bookEvent(eventId) {
    if (!currentUser) {
        showModal(loginModal);
        showNotification('Please login to book events', 'info');
        return;
    }

    selectedEvent = events.find(event => event._id === eventId);
    if (!selectedEvent) return;

    // Display event details in booking modal
    document.getElementById('bookingEventDetails').innerHTML = `
        <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
            <h4>${selectedEvent.title}</h4>
            <p><strong>Venue:</strong> ${selectedEvent.venue}</p>
            <p><strong>Date:</strong> ${new Date(selectedEvent.date).toLocaleDateString()}</p>
            <p><strong>Price per seat:</strong> $${selectedEvent.price}</p>
            <p><strong>Available seats:</strong> ${selectedEvent.availableSeats}</p>
        </div>
    `;

    // Reset form
    document.getElementById('numberOfSeats').value = '1';
    document.getElementById('paymentMethod').value = 'card';
    updateBookingSummary();

    showModal(bookingModal);
}

function updateBookingSummary() {
    if (!selectedEvent) return;

    const numberOfSeats = parseInt(document.getElementById('numberOfSeats').value) || 0;
    const totalAmount = numberOfSeats * selectedEvent.price;

    document.getElementById('bookingSummary').innerHTML = `
        <p><strong>Number of seats:</strong> ${numberOfSeats}</p>
        <p><strong>Price per seat:</strong> $${selectedEvent.price}</p>
        <p><strong>Total amount:</strong> $${totalAmount}</p>
    `;
}

async function handleBooking(e) {
    e.preventDefault();

    if (!currentUser) {
        showNotification('Please login to book events', 'error');
        return;
    }

    const numberOfSeats = parseInt(document.getElementById('numberOfSeats').value);
    const paymentMethod = document.getElementById('paymentMethod').value;

    if (numberOfSeats > selectedEvent.availableSeats) {
        showNotification(`Only ${selectedEvent.availableSeats} seats available`, 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/book`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({
                eventId: selectedEvent._id,
                numberOfSeats,
                paymentMethod
            })
        });

        const data = await response.json();

        if (response.ok) {
            showModal(bookingModal, false);
            showNotification('Booking successful! Check your email for confirmation.', 'success');
            document.getElementById('bookingForm').reset();
            
            // Refresh events to update seat availability
            loadEvents();
        } else {
            showNotification(data.message || 'Booking failed', 'error');
        }
    } catch (error) {
        showNotification('Network error. Please try again.', 'error');
    }
}

// User bookings
async function loadUserBookings() {
    try {
        const response = await fetch(`${API_BASE_URL}/book/mybookings`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            displayUserBookings(data.data);
        } else {
            showNotification('Failed to load bookings', 'error');
        }
    } catch (error) {
        showNotification('Network error. Please try again.', 'error');
    }
}

function displayUserBookings(bookings) {
    const userBookingsContainer = document.getElementById('userBookings');
    
    if (bookings.length === 0) {
        userBookingsContainer.innerHTML = '<p style="text-align: center; color: #666;">No bookings found.</p>';
        return;
    }

    userBookingsContainer.innerHTML = bookings.map(booking => `
        <div class="booking-item">
            <h4>${booking.event.title}</h4>
            <div class="booking-details">
                <span><strong>Booking Ref:</strong> ${booking.bookingReference}</span>
                <span class="booking-status status-${booking.status}">${booking.status}</span>
            </div>
            <div class="booking-details">
                <span><strong>Seats:</strong> ${booking.numberOfSeats}</span>
                <span><strong>Total:</strong> $${booking.totalAmount}</span>
            </div>
            <div class="booking-details">
                <span><strong>Date:</strong> ${new Date(booking.event.date).toLocaleDateString()}</span>
                <span><strong>Venue:</strong> ${booking.event.venue}</span>
            </div>
            ${booking.status === 'confirmed' ? `
                <button onclick="cancelBooking('${booking._id}')" class="btn btn-outline" style="margin-top: 0.5rem;">
                    Cancel Booking
                </button>
            ` : ''}
        </div>
    `).join('');
}

async function cancelBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this booking?')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/book/${bookingId}/cancel`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            showNotification('Booking cancelled successfully', 'success');
            loadUserBookings();
            loadEvents(); // Refresh events to update seat availability
        } else {
            showNotification(data.message || 'Failed to cancel booking', 'error');
        }
    } catch (error) {
        showNotification('Network error. Please try again.', 'error');
    }
}

// Utility functions
function showModal(modal, show = true) {
    modal.style.display = show ? 'block' : 'none';
    
    if (show && modal === profileModal) {
        loadUserBookings();
    }
}

function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Add some sample events for testing (remove in production)
function addSampleEvents() {
    const sampleEvents = [
        {
            title: "Rock Concert 2024",
            description: "An amazing rock concert featuring top artists from around the world.",
            date: "2024-02-15T19:00:00.000Z",
            venue: "Central Stadium",
            totalSeats: 1000,
            availableSeats: 850,
            price: 75,
            category: "Music",
            organizer: "Music Events Inc"
        },
        {
            title: "Basketball Championship",
            description: "Final match of the season with the top two teams competing.",
            date: "2024-02-20T20:00:00.000Z",
            venue: "Sports Arena",
            totalSeats: 500,
            availableSeats: 320,
            price: 45,
            category: "Sports",
            organizer: "Sports League"
        },
        {
            title: "Comedy Night",
            description: "A night full of laughter with the best comedians in town.",
            date: "2024-02-25T21:00:00.000Z",
            venue: "Comedy Club",
            totalSeats: 200,
            availableSeats: 150,
            price: 30,
            category: "Comedy",
            organizer: "Laugh Factory"
        }
    ];

    // This would be replaced with actual API calls in production
    console.log('Sample events available:', sampleEvents);
} 
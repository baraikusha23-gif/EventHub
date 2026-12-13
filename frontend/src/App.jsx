
import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './App.css';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);

  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDate, setSelectedDate] = useState('');

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [activePage, setActivePage] = useState('home');

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(
    () => localStorage.getItem('token') || ''
  );

  const [authMode, setAuthMode] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    email: '',
    password: ''
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (token) {
      fetchMyBookings();
    } else {
      setBookings([]);
      setDashboardStats(null);
    }
  }, [token]);

  async function fetchEvents() {
    try {
      const response = await fetch(`${API_URL}/events`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load events');
      }

      setEvents(data.events || []);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function fetchMyBookings() {
    try {
      const response = await fetch(`${API_URL}/bookings/me`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load bookings');
      }

      setBookings(data.bookings || []);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function fetchDashboardStats() {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/admin/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load dashboard');
      }

      setDashboardStats(data);
      setMessage('');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleInputChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleAuth(e) {
    e.preventDefault();
    setMessage('');

    try {
      setLoading(true);

      const endpoint =
        authMode === 'register' ? 'register' : 'login';

      const payload =
        authMode === 'register'
          ? formData
          : {
              email: formData.email,
              password: formData.password
            };

      const response = await fetch(
        `${API_URL}/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      if (authMode === 'register') {
        setMessage('Registration successful! Please login.');
        setAuthMode('login');

        setFormData({
          firstName: '',
          surname: '',
          email: formData.email,
          password: ''
        });

        return;
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);
      setAuthMode('');
      setActivePage('home');

      setFormData({
        firstName: '',
        surname: '',
        email: '',
        password: ''
      });

      setMessage('Login successful!');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    setToken('');
    setUser(null);
    setBookings([]);
    setDashboardStats(null);
    setSelectedEvent(null);
    setActivePage('home');

    setMessage('You have logged out successfully.');
  }

  function openBooking(event) {
    if (!token) {
      setMessage('Please login before booking tickets.');
      setAuthMode('login');
      return;
    }

    setSelectedEvent(event);
    setTicketCount(1);
    setMessage('');
  }

  async function confirmBooking() {
    if (!token || !selectedEvent) {
      setMessage('Please login first.');
      return;
    }

    if (
      !Number.isInteger(ticketCount) ||
      ticketCount < 1 ||
      ticketCount > selectedEvent.availableSeats
    ) {
      setMessage('Please enter a valid number of tickets.');
      return;
    }

    try {
      setLoading(true);
      setMessage('');

      const response = await fetch(
        `${API_URL}/events/${selectedEvent._id}/book`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ ticketCount })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Booking failed');
      }

      setMessage('Tickets booked successfully!');
      setSelectedEvent(null);

      await fetchEvents();
      await fetchMyBookings();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function cancelBooking(bookingId) {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setMessage('');

      const response = await fetch(
        `${API_URL}/bookings/${bookingId}/cancel`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Cancellation failed');
      }

      setMessage('Booking cancelled successfully!');

      await fetchMyBookings();
      await fetchEvents();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  // Event categories for the category filter
  const categories = [
    'All',
    ...new Set(events.map((event) => event.category))
  ];

  // Search and filter events
  const filteredEvents = events.filter((event) => {
    const matchesSearch = (event.name || '')
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      event.category === selectedCategory;

    const eventDate = new Date(event.dateTime)
      .toISOString()
      .split('T')[0];

    const matchesDate =
      !selectedDate || eventDate === selectedDate;

    return matchesSearch && matchesCategory && matchesDate;
  });

  function formatDate(date) {
    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>
          Event<span>Hub</span>
        </h2>

        <div className="nav-links">
          <a href="#home" onClick={() => setActivePage('home')}>
            Home
          </a>

          <a href="#events" onClick={() => setActivePage('home')}>
            Events
          </a>

          {user && (
            <a
              href="#my-bookings"
              onClick={() => setActivePage('bookings')}
            >
              My Bookings
            </a>
          )}

          {user?.role === 'admin' && (
            <a
              href="#admin-dashboard"
              onClick={() => {
                setActivePage('admin');
                fetchDashboardStats();
              }}
            >
              Admin Dashboard
            </a>
          )}

          <a href="#about" onClick={() => setActivePage('home')}>
            About
          </a>
        </div>

        <div className="nav-buttons">
          {user ? (
            <>
              <span className="welcome-user">
                Hi, {user.firstName}
              </span>

              <button className="login-btn" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="login-btn"
                onClick={() => {
                  setMessage('');
                  setAuthMode('login');
                }}
              >
                Login
              </button>

              <button
                className="register-btn"
                onClick={() => {
                  setMessage('');
                  setAuthMode('register');
                }}
              >
                Register
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="tagline">
            YOUR EVENTS, YOUR EXPERIENCES
          </p>

          <h1>
            Discover Events.
            <br />
            <span>Create Memories.</span>
          </h1>

          <p>
            Find amazing events around you and book your tickets
            easily with EventHub.
          </p>

          <a href="#events" className="explore-btn">
            Explore Events →
          </a>
        </div>
      </section>

      {/* Status Message */}
      {message && (
        <div className="status-message">
          {message}
        </div>
      )}

      {/* Home and Events Page */}
      {activePage === 'home' && (
        <>
          <section className="events-section" id="events">

            <div className="section-heading">
              <p>DON'T MISS OUT</p>

              <h2>Upcoming Events</h2>

              {/* Search and Filter */}
              <div className="search-filter-container">
                <input
                  type="text"
                  placeholder="Search events by name..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />

                <select
                  value={selectedCategory}
                  onChange={(e) =>
                    setSelectedCategory(e.target.value)
                  }
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />

                <button
                  type="button"
                  onClick={() => {
                    setSearchText('');
                    setSelectedCategory('All');
                    setSelectedDate('');
                  }}
                >
                  Clear Filters
                </button>
              </div>

              <span>
                Find your next unforgettable experience.
              </span>
            </div>

            {filteredEvents.length === 0 && (
              <p className="empty-events">
                No matching events found. Try changing your filters.
              </p>
            )}

            {/* Filtered Event Cards */}
            <div className="event-grid">
              {filteredEvents.map((event) => (
                <div className="event-card" key={event._id}>
                  <div className="event-image">
                    <span>{event.category}</span>
                    <div className="event-symbol">🎟️</div>
                  </div>

                  <div className="event-info">
                    <h3>{event.name}</h3>

                    <p>📍 {event.venue}</p>

                    <p>📅 {formatDate(event.dateTime)}</p>

                    <p>
                      Available Seats: {event.availableSeats}
                    </p>

                    <div className="event-footer">
                      <h3>₹{event.price}</h3>

                      <button
                        disabled={event.availableSeats < 1}
                        onClick={() => openBooking(event)}
                      >
                        {event.availableSeats < 1
                          ? 'Sold Out'
                          : 'Book Now'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* About Section */}
          <section className="about-section" id="about">
            <h2>About EventHub</h2>

            <p>
              EventHub is an event ticket booking platform where
              users can discover events and book tickets easily.
            </p>
          </section>
        </>
      )}

      {/* My Bookings Page */}
      {activePage === 'bookings' && (
        <section className="events-section" id="my-bookings">

          <div className="section-heading">
            <p>YOUR TICKETS</p>
            <h2>My Bookings</h2>
            <span>View and manage your event bookings.</span>
          </div>

          {bookings.length === 0 && (
            <p className="empty-events">
              You have no bookings yet.
            </p>
          )}

          <div className="event-grid">
            {bookings.map((booking) => (
              <div className="event-card" key={booking._id}>

                <div className="event-image">
                  <span>
                    {booking.event?.category || 'Event'}
                  </span>
                  <div className="event-symbol">🎟️</div>
                </div>

                <div className="event-info">
                  <h3>
                    {booking.event?.name || 'Event'}
                  </h3>

                  <p>
                    📍 {booking.event?.venue || 'Venue unavailable'}
                  </p>

                  <p>
                    📅 {booking.event?.dateTime
                      ? formatDate(booking.event.dateTime)
                      : 'Date unavailable'}
                  </p>

                  <p>Tickets: {booking.ticketCount}</p>

                  <p>Total Price: ₹{booking.totalPrice}</p>

                  <p>
                    Status: <strong>{booking.status}</strong>
                  </p>

                  {/* Digital Ticket QR Code */}
                  {booking.status === 'confirmed' && booking.ticketCode && (
                    <div className="ticket-qr">
                      <h4>Your Digital Ticket</h4>

                      <QRCodeSVG
                        value={`EVENTHUB:${booking.ticketCode}`}
                        size={160}
                        level="H"
                      />

                      <p>Ticket Code: {booking.ticketCode}</p>
                    </div>
                  )}

                  {booking.status === 'confirmed' && (
                    <button
                      className="confirm-btn"
                      disabled={loading}
                      onClick={() => cancelBooking(booking._id)}
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Admin Dashboard */}
      {activePage === 'admin' && user?.role === 'admin' && (
        <section className="events-section" id="admin-dashboard">

          <div className="section-heading">
            <p>ADMIN PANEL</p>
            <h2>Admin Dashboard</h2>
            <span>
              Overview of your event booking platform.
            </span>
          </div>

          {loading && (
            <p>Loading dashboard statistics...</p>
          )}

          {!loading && dashboardStats && (
            <div className="event-grid">

              <div className="event-card">
                <div className="event-info">
                  <h3>Total Events</h3>
                  <h2>{dashboardStats.totalEvents}</h2>
                </div>
              </div>

              <div className="event-card">
                <div className="event-info">
                  <h3>Confirmed Bookings</h3>
                  <h2>{dashboardStats.totalBookings}</h2>
                </div>
              </div>

              <div className="event-card">
                <div className="event-info">
                  <h3>Available Seats</h3>
                  <h2>{dashboardStats.availableSeats}</h2>
                </div>
              </div>

              <div className="event-card">
                <div className="event-info">
                  <h3>Booking Revenue</h3>
                  <h2>₹{dashboardStats.bookingRevenue}</h2>
                </div>
              </div>

            </div>
          )}

          {!loading && !dashboardStats && (
            <p className="empty-events">
              Dashboard statistics are not available.
            </p>
          )}

          <button
            className="confirm-btn"
            onClick={fetchDashboardStats}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh Dashboard'}
          </button>

        </section>
      )}

      {/* Login and Register Modal */}
      {authMode && (
        <div className="modal-overlay">
          <div className="booking-modal auth-modal">

            <button
              className="close-btn"
              onClick={() => setAuthMode('')}
            >
              ×
            </button>

            <h2>
              {authMode === 'register'
                ? 'Create Account'
                : 'Welcome Back'}
            </h2>

            <p>
              {authMode === 'register'
                ? 'Register to book your favourite events.'
                : 'Login to continue booking tickets.'}
            </p>

            <form onSubmit={handleAuth}>

              {authMode === 'register' && (
                <>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />

                  <input
                    type="text"
                    name="surname"
                    placeholder="Surname"
                    value={formData.surname}
                    onChange={handleInputChange}
                    required
                  />
                </>
              )}

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password (minimum 6 characters)"
                value={formData.password}
                onChange={handleInputChange}
                minLength={6}
                required
              />

              <button
                className="confirm-btn"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? 'Please wait...'
                  : authMode === 'register'
                    ? 'Create Account'
                    : 'Login'}
              </button>

            </form>

            <p className="switch-auth">
              {authMode === 'register'
                ? 'Already have an account?'
                : "Don't have an account?"}

              <button
                onClick={() => {
                  setMessage('');
                  setAuthMode(
                    authMode === 'register' ? 'login' : 'register'
                  );
                }}
              >
                {authMode === 'register' ? ' Login' : ' Register'}
              </button>
            </p>

          </div>
        </div>
      )}

      {/* Ticket Booking Modal */}
      {selectedEvent && (
        <div className="modal-overlay">
          <div className="booking-modal">

            <button
              className="close-btn"
              onClick={() => setSelectedEvent(null)}
            >
              ×
            </button>

            <h2>Book Tickets</h2>

            <h3>{selectedEvent.name}</h3>

            <p>Price per ticket: ₹{selectedEvent.price}</p>

            <p>
              Available Seats: {selectedEvent.availableSeats}
            </p>

            <label>Number of Tickets</label>

            <input
              type="number"
              min="1"
              max={selectedEvent.availableSeats}
              value={ticketCount}
              onChange={(e) => {
                setTicketCount(Number(e.target.value));
              }}
            />

            <h3>
              Total Amount: ₹
              {selectedEvent.price * ticketCount}
            </h3>

            <button
              className="confirm-btn"
              onClick={confirmBooking}
              disabled={loading}
            >
              {loading ? 'Booking...' : 'Confirm Booking'}
            </button>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer>
        <h2>EventHub</h2>
        <p>© 2026 EventHub. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;

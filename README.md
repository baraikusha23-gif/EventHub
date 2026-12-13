# Event Ticket Booking System (EventHub)

## 1. Project Overview

EventHub is a full-stack web application that allows users to explore upcoming events, search and filter events, book tickets, view their bookings, and cancel bookings.

The application provides secure authentication and manages event seat availability through REST APIs. It also includes admin-protected event management, an admin dashboard, and digital tickets with QR codes.

## 2. Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- qrcode.react

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

**Testing**
- Jest
- Supertest

**Tools**
- VS Code
- MongoDB Compass
- Postman
- Git and GitHub

## 3. Features

### User Features
- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Browse available events.
- Search events by name.
- Filter events by category and date.
- Book event tickets.
- Validate ticket quantity and seat availability.
- Prevent booking for past events.
- View personal booking history.
- Cancel eligible bookings.
- Restore available seats after cancellation.
- Digital tickets with unique ticket codes and QR codes.

### Admin Features
- Admin-protected event creation.
- Update and delete events.
- Add seats to existing events.
- Admin dashboard displaying:
  - Total Events
  - Confirmed Bookings
  - Available Seats
  - Booking Revenue

## 4. Project Structure

```text
event-ticket-booking-system/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middlewares/
│   │   └── app.js
│   ├── tests/
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── prompts/
├── screenshots/
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd event-ticket-booking-system
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure the environment variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/eventTicketBooking
JWT_SECRET=your_secret_key_here
```

Start the backend server:

```bash
node server.js
```

Backend URL: `http://localhost:5000`

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

Make sure MongoDB and the backend server are running before using the frontend.

## 6. API Endpoints

### Authentication

| Method | Endpoint |
|---|---|
| POST | /api/auth/register |
| POST | /api/auth/login |

### Events

| Method | Endpoint |
|---|---|
| POST | /api/events |
| GET | /api/events |
| GET | /api/events/search |
| GET | /api/events/:id |
| PUT | /api/events/:id |
| DELETE | /api/events/:id |
| POST | /api/events/:id/book |
| POST | /api/events/:id/add-seats |

### Bookings

| Method | Endpoint |
|---|---|
| GET | /api/bookings/me |
| POST | /api/bookings/:id/cancel |

### Admin

| Method | Endpoint |
|---|---|
| GET | /api/admin/dashboard |

Protected routes require a valid JWT token. Event management, adding seats, and dashboard access require admin authorization.

## 7. Testing

The backend test suite uses Jest and Supertest.

Run the tests:

```bash
cd backend
npm test -- --runInBand
```

### Latest Test Report

- Test Suites Passed: 16
- Total Tests Passed: 58
- Failed Tests: 0
- Snapshots: 0

All 58 backend tests passed successfully.

## 8. Application Screenshots

The application screenshots will be available in the `screenshots/` folder.

Recommended screenshots:

- `home-page.png` – Application home page.
- `my-bookings.png` – My Bookings page.
- `digital-ticket.png` – Digital ticket with QR code.
- `admin-dashboard.png` – Admin dashboard.
- `event-search-filter.png` – Event search and filter functionality.

## 9. My AI Usage

**AI Tool Used:** ChatGPT

AI was used as a learning and development assistant during this project.

- Understanding project requirements and breaking them into smaller tasks.
- Learning Test-Driven Development (TDD) concepts.
- Understanding backend APIs, authentication, and MongoDB.
- Debugging errors and understanding test failures.
- Getting guidance on React components and frontend integration.
- Improving project documentation.

### My Reflection

Using AI helped me understand concepts and resolve development issues. I reviewed the suggestions, worked on the implementation, tested the application, and learned how the frontend and backend work together.

The complete AI conversation history used during development is included in the `prompts/` folder.

## 10. Future Improvements

- Online payment integration.
- Email booking confirmations.
- QR code scanning and ticket verification.
- Improved event recommendations.

---

**Project Name:** EventHub – Event Ticket Booking System  
**Project Type:** Full-Stack Web Application  
**Status:** Core features implemented and backend tests passed.
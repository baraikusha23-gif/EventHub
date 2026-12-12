# Event Ticket Booking System

## 1. Project Overview

The Event Ticket Booking System is a full-stack web application that allows users to explore upcoming events, book tickets, view their bookings, and cancel bookings.

The application provides secure authentication and manages event seat availability through a REST API.

## 2. Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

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

- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- View all available events.
- Book event tickets.
- Validate ticket quantity and seat availability.
- Prevent booking for past events.
- View personal booking history.
- Cancel eligible bookings.
- Restore available seats after cancellation.
- Admin-protected event management APIs.

## 4. Project Structure

```text
event-ticket-booking-system/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── app.js
│   │   └── ...
│   ├── tests/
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

### Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd event-ticket-booking-system
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/eventTicketBooking
JWT_SECRET=your_secret_key_here
```

Start the backend:

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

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

### Bookings

| Method | Endpoint |
|---|---|
| GET | /api/bookings/me |
| POST | /api/bookings/:id/cancel |

Protected routes require a valid JWT token. Event creation, updating, and deletion require admin access.

## 7. Testing

The backend test suite uses Jest and Supertest.

Run tests:

```bash
cd backend
npm test -- --runInBand
```

**Latest Test Report**

- Test Suites Passed: 15
- Total Tests Passed: 57
- Failed Tests: 0

## 8. Screenshots

Application screenshots will be available in the `screenshots/` folder.

## 9. My AI Usage

**AI Tool Used:** ChatGPT

AI was used as a learning and development assistant during this project.

- Understanding project requirements and breaking them into smaller tasks.
- Learning Test-Driven Development (TDD) concepts.
- Understanding backend APIs, authentication, and MongoDB.
- Debugging errors and understanding test failures.
- Getting guidance on React components and frontend integration.
- Improving project documentation.

**My Reflection:**

Using AI helped me understand concepts and resolve development issues. I reviewed the suggestions, worked on the implementation, tested the application, and learned how the frontend and backend work together.

## 10. Future Improvements

- Admin dashboard for event management.
- Online payment integration.
- Email booking confirmations.
- Improved event search and filtering.

---

**Project:** Event Ticket Booking System  
**Status:** Development completed; further improvements can be added.
# EventHub – Frontend

## 1. Overview

EventHub is the frontend of the Event Ticket Booking System. It is developed using React.js and provides a user-friendly interface for browsing events, booking tickets, viewing bookings, and cancelling bookings.

## 2. Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite

## 3. Features

- User Registration
- User Login and Logout
- Browse Upcoming Events
- View Event Details
- Book Event Tickets
- View My Bookings
- Cancel Bookings
- Display Booking Status
- Responsive User Interface

## 4. Project Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 5. Installation

Open the terminal inside the frontend folder and run:

```bash
npm install
```

## 6. Run the Application

```bash
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

## 7. Backend Connection

The frontend communicates with the backend REST API running at:

`http://localhost:5000/api`

Make sure the backend server and MongoDB are running before using the application.

## 8. Application Screenshots

Refer to the main project's `screenshots/` folder for application screenshots.

## 9. Future Improvements

- Admin Dashboard
- Online Payment Integration
- Event Search and Filtering
- Email Booking Confirmation

**Project:** Event Ticket Booking System  
**Frontend:** React.js + Vite

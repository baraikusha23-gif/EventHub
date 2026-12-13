EventHub – Technical Development History
A curated technical work log of the Event Ticket Booking System project
Purpose and source note
This document summarizes the technical development work, implementation decisions, testing, debugging,
and submission preparation discussed for EventHub. It is a curated work log, not a word-for-word transcript of
every chat message. Personal conversations are intentionally excluded.

1. Project overview
EventHub is a full-stack Event Ticket Booking System built with a React frontend and an Express/Node.js
backend, using MongoDB and Mongoose for data storage.
The frontend runs locally at http://localhost:5173 and the backend API uses http://localhost:5000/api.

2. Development environment and setup
The project root folder is event-ticket-booking-system, with separate frontend and backend folders.
The backend is started from the backend directory using: node server.js. The frontend is started from frontend
using: npm run dev.
The backend connects to MongoDB at mongodb://127.0.0.1:27017/eventTicketBooking. Local secrets belong
in .env; the example template .env.example should be included in the submission, while .env should remain
excluded.

3. Authentication and authorization
The backend uses Express, password hashing, and JSON Web Tokens (JWT) for authentication. Protected
routes use authentication middleware, and administrative routes additionally check admin authorization.
User registration and login are part of the application flow. The frontend stores and sends the authentication
token when calling protected APIs.

4. Events and REST API
The application supports event data and event management through REST endpoints. Event records include
event details such as name, category, date/time, price, and seat availability
Administrative functionality includes creating, updating, and deleting events. Input validation is used to prevent
invalid event or seat data.

5. Ticket booking and seat availability
Users can book tickets for available events. Booking logic checks requested ticket quantity and available seats
before confirming a booking.
On successful booking, the system records the booking and updates the event's available seat count. Booking
totals are calculated from ticket quantity and event price.

6. Booking history and cancellation
Users can view their bookings and booking status. Confirmed bookings can be cancelled according to the
implemented flow.
When a booking is cancelled, the corresponding seats are restored to event availability so they can be booked
again.

7. Admin dashboard and seat management
The admin dashboard provides summary values including total events, confirmed bookings, available seats,
and booking revenue.
An admin-only endpoint was added to increase the available seats for an event: POST
/api/events/:id/add-seats. The route is protected by authentication and admin authorization.

8. Event search and filters
The frontend includes event search by name and filters for category and date. A Clear Filters control resets the
selected search and filter values.
The displayed event list is derived from the events that match the search text, selected category, and selected
date.

9. Digital ticket and QR code
Bookings have a ticketCode generated with Node's crypto randomUUID function. The frontend uses the
qrcode.react package to render a QR code for a confirmed booking when a ticketCode is present.
The QR value is formatted with the EVENTHUB: prefix followed by the ticket code. The QR represents the
ticket identifier; a separate server-side scan-validation endpoint was not part of the described implementation.

10. Automated testing and test-driven development
The backend test suite was reported as passing 16 test suites and 58 tests using npm test -- --runInBand.
Tests cover backend behavior including booking, event, authentication, admin seat management, and related
validation. Some non-fatal deprecation warnings were observed during testing.

11. Screenshots and documentation
The README documentation describes the project overview, technology stack, user and admin features,
setup instructions, API endpoints, tests, screenshots, AI usage, reflection, and future improvements.
Five screenshot targets were prepared: home-page.png, my-bookings.png, digital-ticket.png,
admin-dashboard.png, and event-search-filter.png. Confirm that all five are present in the screenshots folder
before creating the final ZIP.

12. Submission checklist
Keep .env out of the ZIP and Git repository. Keep .env.example in the project so another developer can create
their own local environment file.
Exclude node_modules and generated build folders from the ZIP. Include the latest frontend and backend
source, tests, README, prompts documentation, and all required screenshots.
Before submission, run the backend tests again and confirm both frontend and backend start successfully.
Replace the README's YOUR_GITHUB_REPOSITORY_URL placeholder only after the GitHub repository is
created.

13. Key learning outcomes
The project provided practical experience with React state and UI filtering, REST API design, Express
middleware, MongoDB/Mongoose models, JWT authentication, booking and seat-count consistency, QR-code
rendering, automated testing, debugging, and project documentation.
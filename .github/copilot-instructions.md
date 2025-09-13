# Movie Ticket Booking System Project Instructions

This project is a full-stack Movie Ticket Booking System with the following requirements:
- Users can select a seat for a show.
- System checks if the seat is already booked.
- If available, book and confirm.
- If not, throw SeatUnavailableException.

## Backend
- Java Spring Boot
- MongoDB integration
- Package structure:
  - com.wipro.movie.bean (TicketBean)
  - com.wipro.movie.util (SeatUnavailableException)
  - com.wipro.movie.dao (MovieDAO)
  - com.wipro.movie.service (TicketService)

## Frontend
- React.js
- Material UI
- Features: Movie listing, seat selection, booking confirmation

## API
- REST endpoints for frontend-backend communication

## Instructions
- Scaffold backend and frontend as described
- Connect backend to MongoDB
- Implement booking logic and exception handling
- Ensure frontend is modern and user-friendly
- Provide clear code structure and starter files

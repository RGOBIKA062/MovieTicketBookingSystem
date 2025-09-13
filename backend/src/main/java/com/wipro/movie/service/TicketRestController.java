package com.wipro.movie.service;

import com.wipro.movie.bean.TicketBean;
import com.wipro.movie.util.SeatUnavailableException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api")
public class TicketRestController {
    @Autowired
    private TicketController ticketController;

    @PostMapping("/book")
    public ResponseEntity<?> bookTicket(@RequestBody TicketBean bean) {
        try {
            String result = ticketController.bookTicket(bean);
            return ResponseEntity.ok(result);
        } catch (SeatUnavailableException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("Seat is already booked");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Booking failed");
        }
    }
}


package com.wipro.movie.service;
import org.springframework.stereotype.Service;

import com.wipro.movie.bean.TicketBean;
import com.wipro.movie.dao.MovieDAO;
import com.wipro.movie.util.SeatUnavailableException;

@Service
public class TicketController {
    private MovieDAO movieDAO = new MovieDAO();

    // Simulate a REST endpoint for booking
    public String bookTicket(TicketBean bean) throws SeatUnavailableException {
        if (movieDAO.isSeatAvailable(bean.getMovieId(), bean.getSeatNo())) {
            bean.setStatus("Booked");
            return movieDAO.bookSeat(bean);
        } else {
            throw new SeatUnavailableException();
        }
    }

    // Example usage
    public static void main(String[] args) {
        TicketController controller = new TicketController();
        TicketBean bean1 = new TicketBean("M101", "U001", "A2", "18:00", "Pending");
        TicketBean bean2 = new TicketBean("M101", "U002", "A2", "18:00", "Pending");
        try {
            System.out.println(controller.bookTicket(bean1)); // Should book
            System.out.println(controller.bookTicket(bean2)); // Should throw exception
        } catch (SeatUnavailableException e) {
            System.out.println(e);
        }
    }
}

package com.wipro.movie.service;

import com.wipro.movie.bean.TicketBean;
import com.wipro.movie.dao.MovieDAO;
import com.wipro.movie.util.SeatUnavailableException;

public class TicketService {
    private MovieDAO movieDAO = new MovieDAO();

    public String bookTicket(TicketBean bean) throws SeatUnavailableException {
        if (movieDAO.isSeatAvailable(bean.getMovieId(), bean.getSeatNo())) {
            return movieDAO.bookSeat(bean);
        } else {
            throw new SeatUnavailableException();
        }
    }

    public static void main(String[] args) {
        TicketService service = new TicketService();
        TicketBean bean1 = new TicketBean("M101", "U001", "A2", "18:00", "Pending");
        TicketBean bean2 = new TicketBean("M101", "U002", "A2", "18:00", "Pending");
        try {
            System.out.println(service.bookTicket(bean1)); // Should book
            System.out.println(service.bookTicket(bean2)); // Should throw exception
        } catch (SeatUnavailableException e) {
            System.out.println(e);
        }
    }
}

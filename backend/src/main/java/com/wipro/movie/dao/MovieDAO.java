package com.wipro.movie.dao;

import com.wipro.movie.bean.TicketBean;
import java.util.HashMap;
import java.util.Map;

public class MovieDAO {
    private Map<String, Map<String, Boolean>> movieSeats = new HashMap<>();

    public boolean isSeatAvailable(String movieId, String seatNo) {
        Map<String, Boolean> seats = movieSeats.getOrDefault(movieId, new HashMap<>());
        return !seats.getOrDefault(seatNo, false);
    }

    public String bookSeat(TicketBean bean) {
        movieSeats.putIfAbsent(bean.getMovieId(), new HashMap<>());
        Map<String, Boolean> seats = movieSeats.get(bean.getMovieId());
        if (seats.getOrDefault(bean.getSeatNo(), false)) {
            return "Seat already booked";
        }
        seats.put(bean.getSeatNo(), true);
        return "Ticket Booked: " + bean.getSeatNo();
    }
}

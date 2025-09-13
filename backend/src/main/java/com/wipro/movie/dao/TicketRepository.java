package com.wipro.movie.dao;

import com.wipro.movie.bean.TicketBean;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface TicketRepository extends MongoRepository<TicketBean, String> {
    boolean existsByMovieIdAndSeatNo(String movieId, String seatNo);
}

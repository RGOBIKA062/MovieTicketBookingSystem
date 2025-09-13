package com.wipro.movie.bean;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "tickets")
public class TicketBean {
    @Id
    private String id;
    private String movieId;
    private String userId;
    private String seatNo;
    private String showTime;
    private String status;

    public TicketBean() {}

    public TicketBean(String movieId, String userId, String seatNo, String showTime, String status) {
        this.movieId = movieId;
        this.userId = userId;
        this.seatNo = seatNo;
        this.showTime = showTime;
        this.status = status;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getMovieId() { return movieId; }
    public void setMovieId(String movieId) { this.movieId = movieId; }
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    public String getSeatNo() { return seatNo; }
    public void setSeatNo(String seatNo) { this.seatNo = seatNo; }
    public String getShowTime() { return showTime; }
    public void setShowTime(String showTime) { this.showTime = showTime; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}

package com.wipro.movie.util;

public class SeatUnavailableException extends Exception {
    @Override
    public String toString() {
        return "SeatUnavailableException: The selected seat is already booked.";
    }
}

package com.carrental.dto;

import com.carrental.enums.BookingStatus;
import lombok.Data;
import java.time.LocalDate;

@Data
public class BookACarDto {
    private Long id;
    private LocalDate fromDate;
    private LocalDate toDate;
    private Long days;
    private Double price;
    private BookingStatus bookingStatus;
    private Long carId;
    private Long userId;
    private String username;
    private String email;
}

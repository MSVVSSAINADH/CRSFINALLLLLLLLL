package com.carrental.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class CarDto {
    private Long id;
    private String brand;
    private String model;
    private String color;
    private String transmission;
    private String fuelType;
    private int year;
    private BigDecimal pricePerDay;
    private String description;
    private String imageUrl;
    private Boolean available;
}

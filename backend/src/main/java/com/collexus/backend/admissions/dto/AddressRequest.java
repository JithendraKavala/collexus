package com.collexus.backend.admissions.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AddressRequest {
    
    @NotBlank(message = "Street address is required")
    @Size(max = 255, message = "Street address cannot exceed 255 characters")
    private String streetAddress;
    
    @NotBlank(message = "City is required")
    @Size(max = 100, message = "City cannot exceed 100 characters")
    private String city;
    
    @NotBlank(message = "State is required")
    @Size(max = 100, message = "State cannot exceed 100 characters")
    private String state;
    
    @NotBlank(message = "PIN code is required")
    @Size(min = 6, max = 6, message = "PIN code must be 6 digits")
    private String pinCode;
    
    @Size(max = 100, message = "District cannot exceed 100 characters")
    private String district;
    
    @Size(max = 100, message = "Country cannot exceed 100 characters")
    private String country = "India";
    
    @Size(max = 255, message = "Landmark cannot exceed 255 characters")
    private String landmark;
}


package com.msmp.school.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SchoolDTO implements Serializable {
    private static final long serialVersionUID = 1L;
    private UUID id;
    private String name;
    private String code;
    private String address;
    private String contactEmail;
    private String contactPhone;

    @JsonProperty("isActive")
    private boolean isActive;
}

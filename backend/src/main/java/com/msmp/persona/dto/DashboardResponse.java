package com.msmp.persona.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.util.Map;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DashboardResponse implements Serializable {
    private String welcomeMessage;
    private Map<String, Long> stats;
    private Object recentData;
}


package com.orca.backend.dto;

public record HealthResponse(
        String project,
        String status,
        String message
) {
}

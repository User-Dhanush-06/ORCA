
package com.orca.backend.controller;

import com.orca.backend.dto.HealthResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    @GetMapping("/api/v1/health")
    public HealthResponse healthCheck() {

        return new HealthResponse(
                "ORCA",
                "UP",
                "ORCA backend is running"
        );
    }
}

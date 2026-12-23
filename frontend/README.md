# ORCA Frontend (Prototype 1)

React + TypeScript + Vite + Tailwind CSS frontend for ORCA, an AI-powered Data Engineering and Workflow Orchestration Platform.

## Setup

```bash
cd frontend
npm install
```

Create `.env` from `.env.example` if it does not already exist:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

## Development

```bash
npm run dev
```

Runs at `http://localhost:5173`.

## Production Build & Type Check

```bash
npm run typecheck
npm run build
npm run preview
```

## Backend API Integration

Consumes the existing Spring Boot endpoints at `VITE_API_BASE_URL`:

- `GET /api/v1/health`
- `POST /api/v1/datasets` (`multipart/form-data`, field name `file`)
- `GET /api/v1/datasets`
- `GET /api/v1/datasets/{id}`
- `GET /api/v1/datasets/{id}/download`
- `DELETE /api/v1/datasets/{id}`

## Required Backend CORS Configuration

The Spring Boot backend currently has no CORS mapping configured. To allow requests from `http://localhost:5173`, add a `WebMvcConfigurer` configuration class in the backend (for example `src/main/java/com/orca/backend/config/CorsConfig.java`):

```java
package com.orca.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .exposedHeaders("Content-Disposition");
    }
}
```

Exposing `Content-Disposition` allows the browser to read the original filename returned by `GET /api/v1/datasets/{id}/download`.

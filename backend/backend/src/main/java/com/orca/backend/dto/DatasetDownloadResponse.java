
package com.orca.backend.dto;

import org.springframework.core.io.Resource;

public record DatasetDownloadResponse(
        Resource resource,
        String originalFileName,
        String contentType
) {
}


package com.orca.backend.dto;

import java.util.UUID;

public record DatasetUploadResponse(
        UUID id,
        String fileName,
        long fileSize,
        String status
) {
}

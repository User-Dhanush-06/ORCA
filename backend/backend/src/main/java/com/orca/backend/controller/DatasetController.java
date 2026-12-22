
package com.orca.backend.controller;

import com.orca.backend.dto.DatasetDownloadResponse;
import com.orca.backend.dto.DatasetUploadResponse;
import com.orca.backend.service.DatasetService;

import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/datasets")
public class DatasetController {

    private final DatasetService datasetService;

    public DatasetController(DatasetService datasetService) {
        this.datasetService = datasetService;
    }

    // Upload CSV
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<DatasetUploadResponse> uploadDataset(
            @RequestParam("file") MultipartFile file)
            throws IOException {

        DatasetUploadResponse response =
                datasetService.uploadDataset(file);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get all datasets
    @GetMapping
    public ResponseEntity<List<DatasetUploadResponse>> getAllDatasets() {

        return ResponseEntity.ok(
                datasetService.getAllDatasets()
        );
    }

    // Get one dataset
    @GetMapping("/{id}")
    public ResponseEntity<DatasetUploadResponse> getDataset(
            @PathVariable UUID id) {

        return ResponseEntity.ok(
                datasetService.getDataset(id)
        );
    }

    // Download original CSV
    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> downloadDataset(
            @PathVariable UUID id) throws IOException {

        DatasetDownloadResponse download =
                datasetService.downloadDataset(id);

        String filename = download.originalFileName();

        ContentDisposition disposition =
                ContentDisposition.attachment()
                        .filename(filename, StandardCharsets.UTF_8)
                        .build();

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        disposition.toString()
                )
                .body(download.resource());
    }

    // Delete dataset
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteDataset(
            @PathVariable UUID id) throws IOException {

        datasetService.deleteDataset(id);

        return ResponseEntity.ok(
                Map.of("message", "Dataset deleted successfully")
        );
    }
}

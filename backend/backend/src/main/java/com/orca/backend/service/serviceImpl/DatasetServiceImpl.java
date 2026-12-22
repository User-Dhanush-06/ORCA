
package com.orca.backend.service.serviceImpl;

import com.orca.backend.dto.DatasetDownloadResponse;
import com.orca.backend.dto.DatasetUploadResponse;
import com.orca.backend.model.Dataset;
import com.orca.backend.repository.DatasetRepository;
import com.orca.backend.service.DatasetService;
import com.orca.backend.service.FileStorageService;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
public class DatasetServiceImpl implements DatasetService {

    private static final long MAX_FILE_SIZE =
            50 * 1024 * 1024L;

    private final DatasetRepository datasetRepository;
    private final FileStorageService fileStorageService;

    public DatasetServiceImpl(
            DatasetRepository datasetRepository,
            FileStorageService fileStorageService) {

        this.datasetRepository = datasetRepository;
        this.fileStorageService = fileStorageService;
    }

    @Override
    public DatasetUploadResponse uploadDataset(MultipartFile file)
            throws IOException {

        // 1. Validate the uploaded file
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please upload a non-empty CSV file"
            );
        }

        String originalFileName = file.getOriginalFilename();

        if (originalFileName == null ||
                !originalFileName.toLowerCase(Locale.ROOT)
                        .endsWith(".csv")) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only CSV files are allowed"
            );
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new ResponseStatusException(
                    HttpStatus.PAYLOAD_TOO_LARGE,
                    "Maximum file size is 50 MB"
            );
        }

        // 2. Store the actual file on disk
        String storedFileName = fileStorageService.store(file);

        try {
            // 3. Create dataset metadata
            Dataset dataset = new Dataset();

            dataset.setOriginalFileName(originalFileName);
            dataset.setStoredFileName(storedFileName);
            dataset.setContentType(file.getContentType());
            dataset.setFileSize(file.getSize());
            dataset.setStoragePath(storedFileName);
            dataset.setStatus("UPLOADED");
            dataset.setUploadedAt(LocalDateTime.now());

            // 4. Save metadata in PostgreSQL
            Dataset savedDataset = datasetRepository.save(dataset);

            // 5. Return upload response
            return toResponse(savedDataset);

        } catch (RuntimeException exception) {

            // Remove the file if database saving fails
            try {
                fileStorageService.delete(storedFileName);
            } catch (IOException cleanupException) {
                exception.addSuppressed(cleanupException);
            }

            throw exception;
        }
    }

    @Override
    public List<DatasetUploadResponse> getAllDatasets() {

        return datasetRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public DatasetUploadResponse getDataset(UUID id) {

        Dataset dataset = findDataset(id);

        return toResponse(dataset);
    }

    @Override
    public DatasetDownloadResponse downloadDataset(UUID id)
            throws IOException {

        Dataset dataset = findDataset(id);

        var resource = fileStorageService.loadAsResource(
                dataset.getStoredFileName()
        );

        return new DatasetDownloadResponse(
                resource,
                dataset.getOriginalFileName(),
                dataset.getContentType()
        );
    }

    @Override
    public void deleteDataset(UUID id) throws IOException {

        Dataset dataset = findDataset(id);

        // Delete the stored file first
        fileStorageService.delete(dataset.getStoredFileName());

        // Then delete its database record
        datasetRepository.delete(dataset);
    }

    private Dataset findDataset(UUID id) {

        return datasetRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Dataset not found: " + id
                ));
    }

    private DatasetUploadResponse toResponse(Dataset dataset) {

        return new DatasetUploadResponse(
                dataset.getId(),
                dataset.getOriginalFileName(),
                dataset.getFileSize(),
                dataset.getStatus()
        );
    }
}

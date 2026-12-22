
package com.orca.backend.service.serviceImpl;

import com.orca.backend.service.FileStorageService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.FileNotFoundException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageServiceImpl implements FileStorageService {

    private final Path storageLocation;

    public FileStorageServiceImpl(
            @Value("${orca.storage.location:uploads}")
            String storageLocation) {

        this.storageLocation = Paths.get(storageLocation)
                .toAbsolutePath()
                .normalize();
    }

    @Override
    public String store(MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }

        Files.createDirectories(storageLocation);

        // Generate a unique filename instead of trusting
        // the filename supplied by the user.
        String storedFileName = UUID.randomUUID() + ".csv";

        Path destination = storageLocation
                .resolve(storedFileName)
                .normalize();

        if (!destination.startsWith(storageLocation)) {
            throw new IOException("Invalid file path");
        }

        Files.copy(
                file.getInputStream(),
                destination,
                StandardCopyOption.REPLACE_EXISTING
        );

        return storedFileName;
    }

    @Override
    public Resource loadAsResource(String storedFileName)
            throws IOException {

        Path filePath = storageLocation
                .resolve(storedFileName)
                .normalize();

        if (!filePath.startsWith(storageLocation)) {
            throw new IOException("Invalid file path");
        }

        Resource resource = new UrlResource(filePath.toUri());

        if (resource.exists() && resource.isReadable()) {
            return resource;
        }

        throw new FileNotFoundException(
                "File not found: " + storedFileName
        );
    }

    @Override
    public void delete(String storedFileName) throws IOException {

        Path filePath = storageLocation
                .resolve(storedFileName)
                .normalize();

        if (!filePath.startsWith(storageLocation)) {
            throw new IOException("Invalid file path");
        }

        Files.deleteIfExists(filePath);
    }
}

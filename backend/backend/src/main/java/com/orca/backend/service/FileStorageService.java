package com.orca.backend.service;

import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface FileStorageService {

    String store(MultipartFile file) throws IOException;

    Resource loadAsResource(String storedFileName) throws IOException;

    void delete(String storedFileName) throws IOException;
}

package com.orca.backend.service;

import com.orca.backend.dto.DatasetUploadResponse;
import com.orca.backend.dto.DatasetDownloadResponse;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.UUID;

public interface DatasetService {

    DatasetUploadResponse uploadDataset(MultipartFile file)
            throws IOException;

    List<DatasetUploadResponse> getAllDatasets();

    DatasetUploadResponse getDataset(UUID id);

    DatasetDownloadResponse downloadDataset(UUID id)
            throws IOException;

    void deleteDataset(UUID id) throws IOException;
}

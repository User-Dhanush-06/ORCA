
package com.orca.backend.repository;

import com.orca.backend.model.Dataset;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface DatasetRepository
        extends JpaRepository<Dataset, UUID> {
}

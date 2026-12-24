package tz.zanzibar.atlas.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tz.zanzibar.atlas.model.ArchiveItemEntity;

public interface ArchiveItemRepository extends JpaRepository<ArchiveItemEntity, Long> {
    List<ArchiveItemEntity> findByPublishedTrueOrderByUploadedAtDesc();
}

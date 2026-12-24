package tz.zanzibar.atlas.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import tz.zanzibar.atlas.model.HistoricalEventEntity;

public interface HistoricalEventRepository extends JpaRepository<HistoricalEventEntity, Long> {
    List<HistoricalEventEntity> findByPublishedTrueOrderByIdAsc();
    Optional<HistoricalEventEntity> findBySlugAndPublishedTrue(String slug);
}

package tz.zanzibar.atlas.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import tz.zanzibar.atlas.model.HistoricalSiteEntity;

public interface HistoricalSiteRepository extends JpaRepository<HistoricalSiteEntity, Long> {
    List<HistoricalSiteEntity> findByPublishedTrueOrderByNameAsc();
    Optional<HistoricalSiteEntity> findBySlugAndPublishedTrue(String slug);
    List<HistoricalSiteEntity> findByPublishedTrueAndIslandId(String islandId);
    List<HistoricalSiteEntity> findByPublishedTrueAndRegionId(String regionId);
}

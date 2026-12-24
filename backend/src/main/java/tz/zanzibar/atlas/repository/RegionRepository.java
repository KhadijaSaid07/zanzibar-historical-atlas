package tz.zanzibar.atlas.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tz.zanzibar.atlas.model.RegionEntity;

public interface RegionRepository extends JpaRepository<RegionEntity, String> {
    List<RegionEntity> findByIslandId(String islandId);
}

package tz.zanzibar.atlas.repository;

import java.time.Instant;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tz.zanzibar.atlas.model.ActivityLogEntity;

public interface ActivityLogRepository extends JpaRepository<ActivityLogEntity, Long> {
    List<ActivityLogEntity> findTop100ByOrderByTimestampDesc();

    List<ActivityLogEntity> findAllByOrderByTimestampDesc();

    List<ActivityLogEntity> findByTimestampBetweenOrderByTimestampDesc(Instant start, Instant end);
}

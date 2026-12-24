package tz.zanzibar.atlas.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tz.zanzibar.atlas.model.VisitorFeedbackEntity;

public interface VisitorFeedbackRepository extends JpaRepository<VisitorFeedbackEntity, Long> {
    List<VisitorFeedbackEntity> findAllByOrderBySubmittedAtDesc();
}

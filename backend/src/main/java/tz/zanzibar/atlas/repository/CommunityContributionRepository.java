package tz.zanzibar.atlas.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tz.zanzibar.atlas.model.CommunityContributionEntity;

public interface CommunityContributionRepository extends JpaRepository<CommunityContributionEntity, Long> {
    List<CommunityContributionEntity> findAllByOrderBySubmittedAtDesc();
    List<CommunityContributionEntity> findByContributorEmailOrderBySubmittedAtDesc(String contributorEmail);
}

package tz.zanzibar.atlas.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import tz.zanzibar.atlas.model.PersonalityEntity;

public interface PersonalityRepository extends JpaRepository<PersonalityEntity, Long> {
    List<PersonalityEntity> findByPublishedTrueOrderByFullNameAsc();
    Optional<PersonalityEntity> findBySlugAndPublishedTrue(String slug);
}

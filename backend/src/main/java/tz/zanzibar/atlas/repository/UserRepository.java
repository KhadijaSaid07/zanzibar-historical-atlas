package tz.zanzibar.atlas.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import tz.zanzibar.atlas.model.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Long> {
    Optional<UserEntity> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
}

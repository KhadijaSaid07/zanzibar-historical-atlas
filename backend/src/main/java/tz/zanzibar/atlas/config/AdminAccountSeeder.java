package tz.zanzibar.atlas.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import tz.zanzibar.atlas.model.UserEntity;
import tz.zanzibar.atlas.repository.UserRepository;

/**
 * Seeds an initial Administrator account in PostgreSQL if none exists yet.
 * Credentials can be overridden via ADMIN_EMAIL and ADMIN_PASSWORD environment variables.
 */
@Configuration
public class AdminAccountSeeder {

    @Value("${app.admin.email:admin@zanzibar-atlas.local}")
    private String adminEmail;

    @Value("${app.admin.password:Admin@1234}")
    private String adminPassword;

    @Value("${app.admin.name:Atlas Administrator}")
    private String adminName;

    @Bean
    CommandLineRunner seedDefaultAdmin(UserRepository userRepository) {
        return args -> {
            if (userRepository.existsByEmailIgnoreCase(adminEmail)) {
                return;
            }
            BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
            UserEntity admin = new UserEntity();
            admin.setName(adminName);
            admin.setEmail(adminEmail.toLowerCase());
            admin.setPasswordHash(encoder.encode(adminPassword));
            admin.setRole("ADMIN");
            admin.setStatus("Active");
            userRepository.save(admin);
        };
    }
}

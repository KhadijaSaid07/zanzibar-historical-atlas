package tz.zanzibar.atlas.config;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.context.ApplicationContext;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import tz.zanzibar.atlas.model.ActivityLogEntity;
import tz.zanzibar.atlas.model.UserEntity;
import tz.zanzibar.atlas.repository.ActivityLogRepository;
import tz.zanzibar.atlas.repository.UserRepository;

/**
 * CLI command to create or upgrade a Superuser (Administrator) directly in PostgreSQL.
 *
 * Usage:
 *   ./create-superuser.sh "Full Name" "admin@example.com" "StrongPassword"
 */
@Component
public class CreateSuperuserRunner implements ApplicationRunner {

    private final UserRepository userRepository;
    private final ActivityLogRepository logRepository;
    private final ApplicationContext context;

    public CreateSuperuserRunner(
            UserRepository userRepository,
            ActivityLogRepository logRepository,
            ApplicationContext context) {
        this.userRepository = userRepository;
        this.logRepository = logRepository;
        this.context = context;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (!args.containsOption("create-superuser")) {
            return;
        }

        String name = getSingleValue(args, "su-name", System.getenv("SU_NAME") != null ? System.getenv("SU_NAME") : "Superuser Administrator");
        String email = getSingleValue(args, "su-email", System.getenv("SU_EMAIL") != null ? System.getenv("SU_EMAIL") : "").toLowerCase();
        String password = getSingleValue(args, "su-password", System.getenv("SU_PASSWORD") != null ? System.getenv("SU_PASSWORD") : "");

        if (email.isBlank() || password.length() < 6) {
            System.err.println("Error: --su-email and --su-password (min 6 chars) are required.");
            int code = SpringApplication.exit(context, () -> 1);
            System.exit(code);
        }

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        UserEntity user = userRepository.findByEmailIgnoreCase(email).orElseGet(UserEntity::new);
        user.setName(name);
        user.setEmail(email);
        user.setPasswordHash(encoder.encode(password));
        user.setRole("SUPERUSER");
        user.setStatus("Active");
        userRepository.save(user);

        logRepository.save(new ActivityLogEntity(
                email,
                "Created Superuser",
                "Superuser account ready for " + name + " (" + email + ")"
        ));

        System.out.println("SUCCESS: Superuser ready -> " + name + " (" + email + ")");
        int code = SpringApplication.exit(context, () -> 0);
        System.exit(code);
    }

    private String getSingleValue(ApplicationArguments args, String option, String fallback) {
        if (!args.containsOption(option) || args.getOptionValues(option).isEmpty()) {
            return fallback;
        }
        return args.getOptionValues(option).get(0).trim();
    }
}

package tz.zanzibar.atlas.controller;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import tz.zanzibar.atlas.model.ActivityLogEntity;
import tz.zanzibar.atlas.model.UserEntity;
import tz.zanzibar.atlas.repository.ActivityLogRepository;
import tz.zanzibar.atlas.repository.UserRepository;

@RestController
@RequestMapping("/api/v1")
public class AuthAndUsersController {

    private final UserRepository userRepository;
    private final ActivityLogRepository logRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthAndUsersController(
            UserRepository userRepository,
            ActivityLogRepository logRepository) {
        this.userRepository = userRepository;
        this.logRepository = logRepository;
    }

    @PostMapping("/auth/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserEntity registerContributor(@RequestBody Map<String, String> body) {
        String name = body.getOrDefault("name", "").trim();
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String password = body.getOrDefault("password", "");

        if (name.isBlank() || name.matches(".*\\d.*")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Full name is required and cannot contain numbers");
        }
        if (email.isBlank() || password.length() < 6) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Valid email and password (min 6 chars) are required");
        }
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email is already registered");
        }

        UserEntity user = new UserEntity();
        user.setName(name);
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setRole("CONTRIBUTOR");
        user.setStatus("Pending Approval");
        UserEntity saved = userRepository.save(user);

        logRepository.save(new ActivityLogEntity(
                saved.getEmail(),
                "Contributor Registered (Pending Approval)",
                saved.getName() + " (" + saved.getEmail() + ") is waiting for admin approval"
        ));
        return saved;
    }

    @PostMapping("/auth/login")
    public UserEntity login(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String password = body.getOrDefault("password", "");

        UserEntity user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if ("Pending Approval".equalsIgnoreCase(user.getStatus())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "Your contributor account is waiting for administrator approval.");
        }
        if (!"Active".equalsIgnoreCase(user.getStatus())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Account is suspended");
        }

        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }
        if ("ADMIN".equalsIgnoreCase(user.getRole()) || "SUPERUSER".equalsIgnoreCase(user.getRole())) {
            logRepository.save(new ActivityLogEntity(user.getEmail(), "Admin Login", "Signed in to dashboard"));
        }
        return user;
    }

    @PostMapping("/auth/admin/login")
    public UserEntity adminLogin(@RequestBody Map<String, String> body) {
        UserEntity user = login(body);
        boolean isAdminRole =
                "ADMIN".equalsIgnoreCase(user.getRole()) ||
                "SUPERUSER".equalsIgnoreCase(user.getRole());
        if (!isAdminRole) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Administrator access required");
        }
        logRepository.save(new ActivityLogEntity(user.getEmail(), "Admin Login", "Signed in to dashboard"));
        return user;
    }

    @GetMapping("/auth/me")
    public UserEntity getSessionProfile(@RequestParam String email) {
        return userRepository.findByEmailIgnoreCase(email.trim())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
    }

    @PatchMapping("/auth/profile")
    public UserEntity updateOwnProfile(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String name = body.getOrDefault("name", "").trim();
        String currentPassword = body.getOrDefault("currentPassword", "");
        String newPassword = body.getOrDefault("newPassword", "");

        if (email.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email is required");
        }
        UserEntity user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (!name.isBlank()) {
            if (name.matches(".*\\d.*")) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Full name cannot contain numbers");
            }
            user.setName(name);
        }

        if (!newPassword.isBlank()) {
            if (newPassword.length() < 6) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "New password must be at least 6 characters");
            }
            if (!passwordEncoder.matches(currentPassword, user.getPasswordHash())) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Current password is incorrect");
            }
            user.setPasswordHash(passwordEncoder.encode(newPassword));
        }

        UserEntity saved = userRepository.save(user);
        logRepository.save(new ActivityLogEntity(
                saved.getEmail(),
                "Updated Profile",
                saved.getName() + " updated account profile"
        ));
        return saved;
    }

    @GetMapping("/admin/users")
    public List<UserEntity> listUsers() {
        return userRepository.findAll();
    }

    @PostMapping("/admin/users")
    @ResponseStatus(HttpStatus.CREATED)
    public UserEntity addUserOrAdmin(@RequestBody Map<String, String> body) {
        String name = body.getOrDefault("name", "").trim();
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String password = body.getOrDefault("password", "");
        String role = body.getOrDefault("role", "ADMIN").toUpperCase();

        if (name.isBlank() || name.matches(".*\\d.*")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Full name is required and cannot contain numbers");
        }
        if (email.isBlank() || password.length() < 6) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Email and initial password (min 6 chars) are required");
        }
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already exists");
        }

        UserEntity user = new UserEntity();
        user.setName(name);
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setRole("ADMIN".equals(role) ? "ADMIN" : "CONTRIBUTOR");
        UserEntity saved = userRepository.save(user);

        logRepository.save(new ActivityLogEntity(
                body.getOrDefault("actorEmail", "Administrator"),
                "Added " + saved.getRole(),
                saved.getName() + " (" + saved.getEmail() + ")"
        ));
        return saved;
    }

    @PatchMapping("/admin/users/{id}")
    public UserEntity updateUser(@PathVariable Long id, @RequestBody Map<String, String> body) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (body.containsKey("role") && !body.get("role").isBlank()) {
            user.setRole(body.get("role").toUpperCase());
        }
        if (body.containsKey("status") && !body.get("status").isBlank()) {
            user.setStatus(body.get("status"));
        }
        if (body.containsKey("editPermission") && !body.get("editPermission").isBlank()) {
            applyEditPermission(user, body.get("editPermission"));
        }
        UserEntity saved = userRepository.save(user);

        logRepository.save(new ActivityLogEntity(
                body.getOrDefault("actorEmail", "Administrator"),
                "Updated User Account",
                saved.getName() + " -> role: " + saved.getRole() + ", status: " + saved.getStatus()
                        + ", permission: " + saved.getEditPermission()
        ));
        return saved;
    }

    @PatchMapping("/admin/users/{id}/permission")
    public UserEntity updateContributorPermission(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        String permission = body.getOrDefault("permission", "ALWAYS_APPROVE").toUpperCase();
        applyEditPermission(user, permission);
        UserEntity saved = userRepository.save(user);

        logRepository.save(new ActivityLogEntity(
                body.getOrDefault("actorEmail", "Administrator"),
                "Updated Contributor Edit Permission",
                saved.getName() + " -> " + saved.getEditPermission()
        ));
        return saved;
    }

    private void applyEditPermission(UserEntity user, String rawPermission) {
        String perm = rawPermission == null ? "ALWAYS_APPROVE" : rawPermission.toUpperCase();
        switch (perm) {
            case "ONE_DAY" -> {
                user.setEditPermission("ONE_DAY");
                user.setEditPermissionExpiresAt(Instant.now().plus(1, ChronoUnit.DAYS));
            }
            case "ONE_WEEK" -> {
                user.setEditPermission("ONE_WEEK");
                user.setEditPermissionExpiresAt(Instant.now().plus(7, ChronoUnit.DAYS));
            }
            case "EVERYDAY" -> {
                user.setEditPermission("EVERYDAY");
                user.setEditPermissionExpiresAt(null);
            }
            default -> {
                user.setEditPermission("ALWAYS_APPROVE");
                user.setEditPermissionExpiresAt(null);
            }
        }
    }

    @DeleteMapping("/admin/users/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteUser(@PathVariable Long id) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        userRepository.deleteById(id);
        logRepository.save(new ActivityLogEntity(
                "Administrator",
                "Deleted User Account",
                user.getName() + " (" + user.getEmail() + ")"
        ));
    }
}

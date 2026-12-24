package tz.zanzibar.atlas.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;

@Entity
@Table(name = "users")
public class UserEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 140)
    private String name;

    @NotBlank
    @Email
    @Column(nullable = false, unique = true, length = 160)
    private String email;

    @JsonIgnore
    @Column(name = "password_hash", nullable = false, length = 120)
    private String passwordHash;

    @Column(nullable = false, length = 32)
    private String role = "CONTRIBUTOR";

    @Column(nullable = false, length = 32)
    private String status = "Active";

    /**
     * Controls whether a contributor can modify/delete their own submissions
     * without waiting for admin approval: ALWAYS_APPROVE, ONE_DAY, ONE_WEEK, EVERYDAY.
     */
    @Column(name = "edit_permission", length = 32)
    private String editPermission = "ALWAYS_APPROVE";

    @Column(name = "edit_permission_expires_at")
    private Instant editPermissionExpiresAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = Instant.now();
        if (this.editPermission == null || this.editPermission.isBlank()) {
            this.editPermission = "ALWAYS_APPROVE";
        }
    }

    public boolean hasDirectModifyPermission() {
        if ("ADMIN".equalsIgnoreCase(this.role) || "SUPERUSER".equalsIgnoreCase(this.role)) {
            return true;
        }
        if ("EVERYDAY".equalsIgnoreCase(this.editPermission)) {
            return true;
        }
        if ("ONE_DAY".equalsIgnoreCase(this.editPermission) || "ONE_WEEK".equalsIgnoreCase(this.editPermission)) {
            return this.editPermissionExpiresAt != null && Instant.now().isBefore(this.editPermissionExpiresAt);
        }
        return false;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getEditPermission() {
        return editPermission == null ? "ALWAYS_APPROVE" : editPermission;
    }
    public void setEditPermission(String editPermission) { this.editPermission = editPermission; }
    public Instant getEditPermissionExpiresAt() { return editPermissionExpiresAt; }
    public void setEditPermissionExpiresAt(Instant editPermissionExpiresAt) {
        this.editPermissionExpiresAt = editPermissionExpiresAt;
    }
    public Instant getCreatedAt() { return createdAt; }
}

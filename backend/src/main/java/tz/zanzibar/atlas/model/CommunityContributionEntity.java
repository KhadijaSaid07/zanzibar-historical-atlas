package tz.zanzibar.atlas.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;

@Entity
@Table(name = "community_contributions")
public class CommunityContributionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(name = "contributor_name", nullable = false, length = 140)
    private String contributorName;

    @NotBlank
    @Email
    @Column(name = "contributor_email", nullable = false, length = 160)
    private String contributorEmail;

    @NotBlank
    @Column(nullable = false, length = 100)
    private String type;

    @NotBlank
    @Column(nullable = false, length = 220)
    private String title;

    @NotBlank
    @Column(nullable = false, length = 64)
    private String island;

    @NotBlank
    @Column(nullable = false, length = 100)
    private String region;

    @NotBlank
    @Column(nullable = false, columnDefinition = "TEXT")
    private String details;

    @Column(name = "reference_source", length = 500)
    private String referenceSource;

    @Column(name = "attachment_name", length = 260)
    private String attachmentName;

    @Column(name = "attachment_type", length = 120)
    private String attachmentType;

    @Column(name = "attachment_data_url", columnDefinition = "TEXT")
    private String attachmentDataUrl;

    @Column(name = "oral_speaker", length = 160)
    private String oralSpeaker;

    @Column(name = "oral_consent", nullable = false)
    private boolean oralConsent = false;

    @Column(nullable = false, length = 40)
    private String status = "Submitted";

    @Column(name = "admin_feedback", columnDefinition = "TEXT")
    private String adminFeedback;

    @Column(name = "submitted_at", nullable = false, updatable = false)
    private Instant submittedAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    protected void onCreate() {
        Instant now = Instant.now();
        this.submittedAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public String getContributorName() { return contributorName; }
    public void setContributorName(String contributorName) { this.contributorName = contributorName; }
    public String getContributorEmail() { return contributorEmail; }
    public void setContributorEmail(String contributorEmail) { this.contributorEmail = contributorEmail; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getIsland() { return island; }
    public void setIsland(String island) { this.island = island; }
    public String getRegion() { return region; }
    public void setRegion(String region) { this.region = region; }
    public String getDetails() { return details; }
    public void setDetails(String details) { this.details = details; }
    public String getReferenceSource() { return referenceSource; }
    public void setReferenceSource(String referenceSource) { this.referenceSource = referenceSource; }
    public String getAttachmentName() { return attachmentName; }
    public void setAttachmentName(String attachmentName) { this.attachmentName = attachmentName; }
    public String getAttachmentType() { return attachmentType; }
    public void setAttachmentType(String attachmentType) { this.attachmentType = attachmentType; }
    public String getAttachmentDataUrl() { return attachmentDataUrl; }
    public void setAttachmentDataUrl(String attachmentDataUrl) { this.attachmentDataUrl = attachmentDataUrl; }
    public String getOralSpeaker() { return oralSpeaker; }
    public void setOralSpeaker(String oralSpeaker) { this.oralSpeaker = oralSpeaker; }
    public boolean isOralConsent() { return oralConsent; }
    public void setOralConsent(boolean oralConsent) { this.oralConsent = oralConsent; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getAdminFeedback() { return adminFeedback; }
    public void setAdminFeedback(String adminFeedback) { this.adminFeedback = adminFeedback; }
    public Instant getSubmittedAt() { return submittedAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}

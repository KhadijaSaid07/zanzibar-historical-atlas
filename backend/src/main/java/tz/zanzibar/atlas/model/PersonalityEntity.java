package tz.zanzibar.atlas.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;

@Entity
@Table(name = "personalities")
public class PersonalityEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, unique = true, length = 140)
    private String slug;

    @NotBlank
    @Column(name = "full_name", nullable = false, length = 180)
    private String fullName;

    @Column(length = 220)
    private String alternativeNames;

    @Column(length = 100)
    private String category;

    @Column(length = 180)
    private String historicalRole;

    @Column(length = 140)
    private String historicalPeriod;

    @Column(length = 200)
    private String birthInfo;

    @Column(length = 200)
    private String deathInfo;

    @Column(nullable = false, length = 32)
    private String dateUncertainty = "unknown";

    @Column(columnDefinition = "TEXT")
    private String biography;

    @Column(nullable = false)
    private boolean published = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getAlternativeNames() { return alternativeNames; }
    public void setAlternativeNames(String alternativeNames) { this.alternativeNames = alternativeNames; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getHistoricalRole() { return historicalRole; }
    public void setHistoricalRole(String historicalRole) { this.historicalRole = historicalRole; }
    public String getHistoricalPeriod() { return historicalPeriod; }
    public void setHistoricalPeriod(String historicalPeriod) { this.historicalPeriod = historicalPeriod; }
    public String getBirthInfo() { return birthInfo; }
    public void setBirthInfo(String birthInfo) { this.birthInfo = birthInfo; }
    public String getDeathInfo() { return deathInfo; }
    public void setDeathInfo(String deathInfo) { this.deathInfo = deathInfo; }
    public String getDateUncertainty() { return dateUncertainty; }
    public void setDateUncertainty(String dateUncertainty) { this.dateUncertainty = dateUncertainty; }
    public String getBiography() { return biography; }
    public void setBiography(String biography) { this.biography = biography; }
    public boolean isPublished() { return published; }
    public void setPublished(boolean published) { this.published = published; }
    public Instant getCreatedAt() { return createdAt; }
}

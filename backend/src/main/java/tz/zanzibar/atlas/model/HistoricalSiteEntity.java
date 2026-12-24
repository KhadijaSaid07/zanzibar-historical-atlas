package tz.zanzibar.atlas.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;

@Entity
@Table(name = "historical_sites")
public class HistoricalSiteEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, unique = true, length = 140)
    private String slug;

    @NotBlank
    @Column(nullable = false, length = 200)
    private String name;

    @Column(length = 250)
    private String alternativeNames;

    @NotBlank
    @Column(name = "island_id", nullable = false, length = 32)
    private String islandId;

    @NotBlank
    @Column(nullable = false, length = 64)
    private String island;

    @NotBlank
    @Column(name = "region_id", nullable = false, length = 64)
    private String regionId;

    @NotBlank
    @Column(nullable = false, length = 100)
    private String region;

    @Column(length = 120)
    private String district;

    @Column(length = 160)
    private String locality;

    @NotBlank
    @Column(nullable = false, length = 100)
    private String category;

    @Column(length = 120)
    private String period;

    @Column(name = "date_display", length = 140)
    private String dateDisplay;

    @Column(name = "date_uncertainty", nullable = false, length = 32)
    private String dateUncertainty = "unknown";

    @Column(length = 600)
    private String shortDescription;

    @Column(columnDefinition = "TEXT")
    private String historicalBackground;

    @Column(columnDefinition = "TEXT")
    private String historicalSignificance;

    @Column(length = 500)
    private String currentCondition;

    @Column(nullable = false)
    private boolean published = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    protected void onCreate() {
        Instant now = Instant.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getAlternativeNames() { return alternativeNames; }
    public void setAlternativeNames(String alternativeNames) { this.alternativeNames = alternativeNames; }
    public String getIslandId() { return islandId; }
    public void setIslandId(String islandId) { this.islandId = islandId; }
    public String getIsland() { return island; }
    public void setIsland(String island) { this.island = island; }
    public String getRegionId() { return regionId; }
    public void setRegionId(String regionId) { this.regionId = regionId; }
    public String getRegion() { return region; }
    public void setRegion(String region) { this.region = region; }
    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }
    public String getLocality() { return locality; }
    public void setLocality(String locality) { this.locality = locality; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getPeriod() { return period; }
    public void setPeriod(String period) { this.period = period; }
    public String getDateDisplay() { return dateDisplay; }
    public void setDateDisplay(String dateDisplay) { this.dateDisplay = dateDisplay; }
    public String getDateUncertainty() { return dateUncertainty; }
    public void setDateUncertainty(String dateUncertainty) { this.dateUncertainty = dateUncertainty; }
    public String getShortDescription() { return shortDescription; }
    public void setShortDescription(String shortDescription) { this.shortDescription = shortDescription; }
    public String getHistoricalBackground() { return historicalBackground; }
    public void setHistoricalBackground(String historicalBackground) { this.historicalBackground = historicalBackground; }
    public String getHistoricalSignificance() { return historicalSignificance; }
    public void setHistoricalSignificance(String historicalSignificance) { this.historicalSignificance = historicalSignificance; }
    public String getCurrentCondition() { return currentCondition; }
    public void setCurrentCondition(String currentCondition) { this.currentCondition = currentCondition; }
    public boolean isPublished() { return published; }
    public void setPublished(boolean published) { this.published = published; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}

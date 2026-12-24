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
@Table(name = "historical_events")
public class HistoricalEventEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, unique = true, length = 140)
    private String slug;

    @NotBlank
    @Column(nullable = false, length = 220)
    private String title;

    @Column(length = 140)
    private String dateDisplay;

    @Column(nullable = false, length = 32)
    private String uncertaintyStatus = "unknown";

    @Column(length = 140)
    private String period;

    @Column(name = "island_id", length = 32)
    private String islandId;

    @Column(length = 64)
    private String island;

    @Column(name = "region_id", length = 64)
    private String regionId;

    @Column(length = 100)
    private String region;

    @Column(length = 180)
    private String location;

    @Column(columnDefinition = "TEXT")
    private String detailedDescription;

    @Column(columnDefinition = "TEXT")
    private String historicalSignificance;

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
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDateDisplay() { return dateDisplay; }
    public void setDateDisplay(String dateDisplay) { this.dateDisplay = dateDisplay; }
    public String getUncertaintyStatus() { return uncertaintyStatus; }
    public void setUncertaintyStatus(String uncertaintyStatus) { this.uncertaintyStatus = uncertaintyStatus; }
    public String getPeriod() { return period; }
    public void setPeriod(String period) { this.period = period; }
    public String getIslandId() { return islandId; }
    public void setIslandId(String islandId) { this.islandId = islandId; }
    public String getIsland() { return island; }
    public void setIsland(String island) { this.island = island; }
    public String getRegionId() { return regionId; }
    public void setRegionId(String regionId) { this.regionId = regionId; }
    public String getRegion() { return region; }
    public void setRegion(String region) { this.region = region; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getDetailedDescription() { return detailedDescription; }
    public void setDetailedDescription(String detailedDescription) { this.detailedDescription = detailedDescription; }
    public String getHistoricalSignificance() { return historicalSignificance; }
    public void setHistoricalSignificance(String historicalSignificance) { this.historicalSignificance = historicalSignificance; }
    public boolean isPublished() { return published; }
    public void setPublished(boolean published) { this.published = published; }
    public Instant getCreatedAt() { return createdAt; }
}

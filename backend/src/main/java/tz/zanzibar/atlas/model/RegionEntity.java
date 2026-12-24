package tz.zanzibar.atlas.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "regions")
public class RegionEntity {

    @Id
    @Column(length = 64)
    private String id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(name = "island_id", nullable = false, length = 32)
    private String islandId;

    @Column(name = "island_name", nullable = false, length = 64)
    private String islandName;

    @Column(length = 500)
    private String introduction;

    public RegionEntity() {}

    public RegionEntity(String id, String name, String islandId, String islandName, String introduction) {
        this.id = id;
        this.name = name;
        this.islandId = islandId;
        this.islandName = islandName;
        this.introduction = introduction;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getIslandId() { return islandId; }
    public void setIslandId(String islandId) { this.islandId = islandId; }
    public String getIslandName() { return islandName; }
    public void setIslandName(String islandName) { this.islandName = islandName; }
    public String getIntroduction() { return introduction; }
    public void setIntroduction(String introduction) { this.introduction = introduction; }
}

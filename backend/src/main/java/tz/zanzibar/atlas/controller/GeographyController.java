package tz.zanzibar.atlas.controller;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import tz.zanzibar.atlas.model.RegionEntity;
import tz.zanzibar.atlas.repository.RegionRepository;

@RestController
@RequestMapping("/api/v1/geography")
public class GeographyController {

    private final RegionRepository regionRepository;

    public GeographyController(RegionRepository regionRepository) {
        this.regionRepository = regionRepository;
    }

    @GetMapping("/regions")
    public List<RegionEntity> listRegions(@RequestParam(required = false) String islandId) {
        if (islandId != null && !islandId.isBlank() && !"all".equalsIgnoreCase(islandId)) {
            return regionRepository.findByIslandId(islandId.toLowerCase());
        }
        return regionRepository.findAll();
    }
}

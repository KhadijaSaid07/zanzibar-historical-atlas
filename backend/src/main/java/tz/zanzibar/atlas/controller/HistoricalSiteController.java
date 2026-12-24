package tz.zanzibar.atlas.controller;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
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
import tz.zanzibar.atlas.model.HistoricalSiteEntity;
import tz.zanzibar.atlas.repository.HistoricalSiteRepository;

@RestController
@RequestMapping("/api/v1")
public class HistoricalSiteController {

    private final HistoricalSiteRepository siteRepository;

    public HistoricalSiteController(HistoricalSiteRepository siteRepository) {
        this.siteRepository = siteRepository;
    }

    @GetMapping("/historical-sites")
    public List<HistoricalSiteEntity> listPublishedSites(
            @RequestParam(required = false) String islandId,
            @RequestParam(required = false) String regionId) {
        if (regionId != null && !regionId.isBlank() && !"all".equalsIgnoreCase(regionId)) {
            return siteRepository.findByPublishedTrueAndRegionId(regionId);
        }
        if (islandId != null && !islandId.isBlank() && !"all".equalsIgnoreCase(islandId)) {
            return siteRepository.findByPublishedTrueAndIslandId(islandId);
        }
        return siteRepository.findByPublishedTrueOrderByNameAsc();
    }

    @GetMapping("/historical-sites/{slug}")
    public HistoricalSiteEntity getPublishedSite(@PathVariable String slug) {
        return siteRepository.findBySlugAndPublishedTrue(slug)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Historical site not found"));
    }

    @GetMapping("/admin/historical-sites")
    public List<HistoricalSiteEntity> listAllSitesForAdmin() {
        return siteRepository.findAll();
    }

    @PostMapping("/admin/historical-sites")
    @ResponseStatus(HttpStatus.CREATED)
    public HistoricalSiteEntity createSite(@Valid @RequestBody HistoricalSiteEntity site) {
        site.setPublished(false);
        return siteRepository.save(site);
    }

    @PatchMapping("/admin/historical-sites/{id}/publish")
    public HistoricalSiteEntity publishSite(@PathVariable Long id) {
        HistoricalSiteEntity site = siteRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Historical site not found"));
        site.setPublished(true);
        return siteRepository.save(site);
    }
}

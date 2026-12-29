package tz.zanzibar.atlas.controller;

import jakarta.validation.Valid;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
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
import tz.zanzibar.atlas.model.ArchiveItemEntity;
import tz.zanzibar.atlas.model.HistoricalEventEntity;
import tz.zanzibar.atlas.model.PersonalityEntity;
import tz.zanzibar.atlas.repository.ActivityLogRepository;
import tz.zanzibar.atlas.repository.ArchiveItemRepository;
import tz.zanzibar.atlas.repository.HistoricalEventRepository;
import tz.zanzibar.atlas.repository.PersonalityRepository;

@RestController
@RequestMapping("/api/v1")
public class HistoryCollectionsController {

    private final PersonalityRepository personalityRepository;
    private final HistoricalEventRepository eventRepository;
    private final ArchiveItemRepository archiveRepository;
    private final ActivityLogRepository logRepository;

    public HistoryCollectionsController(
            PersonalityRepository personalityRepository,
            HistoricalEventRepository eventRepository,
            ArchiveItemRepository archiveRepository,
            ActivityLogRepository logRepository) {
        this.personalityRepository = personalityRepository;
        this.eventRepository = eventRepository;
        this.archiveRepository = archiveRepository;
        this.logRepository = logRepository;
    }

    // --- Public Read Endpoints ---

    @GetMapping("/personalities")
    public List<PersonalityEntity> listPersonalities() {
        return personalityRepository.findByPublishedTrueOrderByFullNameAsc();
    }

    @GetMapping("/personalities/{slug}")
    public PersonalityEntity getPersonality(@PathVariable String slug) {
        return personalityRepository.findBySlugAndPublishedTrue(slug)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Personality not found"));
    }

    @GetMapping("/events")
    public List<HistoricalEventEntity> listEvents() {
        return eventRepository.findByPublishedTrueOrderByIdAsc();
    }

    @GetMapping("/events/{slug}")
    public HistoricalEventEntity getEvent(@PathVariable String slug) {
        return eventRepository.findBySlugAndPublishedTrue(slug)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found"));
    }

    @GetMapping("/archives")
    public List<ArchiveItemEntity> listArchives() {
        return archiveRepository.findByPublishedTrueOrderByUploadedAtDesc();
    }

    // --- Admin Create, List & Publish Endpoints ---

    @GetMapping("/admin/personalities")
    public List<PersonalityEntity> listAdminPersonalities() {
        return personalityRepository.findAll();
    }

    @PostMapping("/admin/personalities")
    @ResponseStatus(HttpStatus.CREATED)
    public PersonalityEntity createPersonality(@Valid @RequestBody PersonalityEntity payload) {
        payload.setPublished(false);
        PersonalityEntity saved = personalityRepository.save(payload);
        logRepository.save(new ActivityLogEntity("Administrator", "Created Personality (Draft)", saved.getFullName()));
        return saved;
    }

    @PatchMapping("/admin/personalities/{id}/publish")
    public PersonalityEntity publishPersonality(@PathVariable Long id) {
        PersonalityEntity entity = personalityRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Personality not found"));
        entity.setPublished(true);
        PersonalityEntity saved = personalityRepository.save(entity);
        logRepository.save(new ActivityLogEntity("Administrator", "Published Personality", saved.getFullName()));
        return saved;
    }

    @GetMapping("/admin/events")
    public List<HistoricalEventEntity> listAdminEvents() {
        return eventRepository.findAll();
    }

    @PostMapping("/admin/events")
    @ResponseStatus(HttpStatus.CREATED)
    public HistoricalEventEntity createEvent(@Valid @RequestBody HistoricalEventEntity payload) {
        payload.setPublished(false);
        HistoricalEventEntity saved = eventRepository.save(payload);
        logRepository.save(new ActivityLogEntity("Administrator", "Created Historical Event (Draft)", saved.getTitle()));
        return saved;
    }

    @PatchMapping("/admin/events/{id}/publish")
    public HistoricalEventEntity publishEvent(@PathVariable Long id) {
        HistoricalEventEntity entity = eventRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found"));
        entity.setPublished(true);
        HistoricalEventEntity saved = eventRepository.save(entity);
        logRepository.save(new ActivityLogEntity("Administrator", "Published Historical Event", saved.getTitle()));
        return saved;
    }

    @GetMapping("/admin/archives")
    public List<ArchiveItemEntity> listAdminArchives() {
        return archiveRepository.findAll();
    }

    @PostMapping("/admin/archives")
    @ResponseStatus(HttpStatus.CREATED)
    public ArchiveItemEntity createArchive(@Valid @RequestBody ArchiveItemEntity payload) {
        payload.setPublished(false);
        ArchiveItemEntity saved = archiveRepository.save(payload);
        logRepository.save(new ActivityLogEntity("Administrator", "Created Archive Item (Draft)", saved.getTitle()));
        return saved;
    }

    @PatchMapping("/admin/archives/{id}/publish")
    public ArchiveItemEntity publishArchive(@PathVariable Long id) {
        ArchiveItemEntity entity = archiveRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Archive item not found"));
        entity.setPublished(true);
        ArchiveItemEntity saved = archiveRepository.save(entity);
        logRepository.save(new ActivityLogEntity("Administrator", "Published Archive Item", saved.getTitle()));
        return saved;
    }

    @GetMapping("/admin/activity-logs")
    public List<ActivityLogEntity> listActivityLogs(
            @RequestParam(required = false) String start,
            @RequestParam(required = false) String end) {
        if (start != null && !start.isBlank() && end != null && !end.isBlank()) {
            try {
                Instant startInstant = Instant.parse(start.trim());
                Instant endInstant = Instant.parse(end.trim());
                return logRepository.findByTimestampBetweenOrderByTimestampDesc(startInstant, endInstant);
            } catch (Exception ex) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid date range format");
            }
        }
        return logRepository.findAllByOrderByTimestampDesc();
    }

    @PostMapping("/admin/activity-logs")
    @ResponseStatus(HttpStatus.CREATED)
    public ActivityLogEntity createActivityLog(@RequestBody Map<String, String> body) {
        String actor = body.getOrDefault("actor", "Administrator").trim();
        String action = body.getOrDefault("action", "").trim();
        String details = body.getOrDefault("details", "").trim();
        if (action.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Activity title is required");
        }
        return logRepository.save(new ActivityLogEntity(actor.isEmpty() ? "Administrator" : actor, action, details));
    }

    @DeleteMapping("/admin/activity-logs/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteActivityLog(@PathVariable Long id) {
        if (!logRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Activity log not found");
        }
        logRepository.deleteById(id);
    }
}

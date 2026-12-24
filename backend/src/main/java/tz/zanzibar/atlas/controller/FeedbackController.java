package tz.zanzibar.atlas.controller;

import jakarta.validation.Valid;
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
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import tz.zanzibar.atlas.model.ActivityLogEntity;
import tz.zanzibar.atlas.model.VisitorFeedbackEntity;
import tz.zanzibar.atlas.repository.ActivityLogRepository;
import tz.zanzibar.atlas.repository.VisitorFeedbackRepository;

@RestController
@RequestMapping("/api/v1")
public class FeedbackController {

    private final VisitorFeedbackRepository feedbackRepository;
    private final ActivityLogRepository logRepository;

    public FeedbackController(
            VisitorFeedbackRepository feedbackRepository,
            ActivityLogRepository logRepository) {
        this.feedbackRepository = feedbackRepository;
        this.logRepository = logRepository;
    }

    /** Public visitor submission - never exposed publicly via GET. */
    @PostMapping("/feedback")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> submitFeedback(@Valid @RequestBody VisitorFeedbackEntity payload) {
        payload.setStatus("New");
        VisitorFeedbackEntity saved = feedbackRepository.save(payload);
        return Map.of(
                "id", saved.getId(),
                "status", saved.getStatus(),
                "submittedAt", saved.getSubmittedAt().toString(),
                "message", "Thank you. Your feedback has been recorded."
        );
    }

    @GetMapping("/admin/feedback")
    public List<VisitorFeedbackEntity> listAdminFeedback() {
        return feedbackRepository.findAllByOrderBySubmittedAtDesc();
    }

    @PatchMapping("/admin/feedback/{id}")
    public VisitorFeedbackEntity updateAdminFeedback(
            @PathVariable Long id,
            @RequestBody Map<String, String> updates) {
        VisitorFeedbackEntity record = feedbackRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Feedback record not found"));

        if (updates.containsKey("status")) {
            record.setStatus(updates.get("status"));
        }
        if (updates.containsKey("internalNotes")) {
            record.setInternalNotes(updates.get("internalNotes"));
        }
        if (updates.containsKey("adminResponse")) {
            record.setAdminResponse(updates.get("adminResponse"));
        }
        VisitorFeedbackEntity saved = feedbackRepository.save(record);
        logRepository.save(new ActivityLogEntity(
                "Administrator",
                "Updated Feedback #" + saved.getId(),
                "Status: " + saved.getStatus()
        ));
        return saved;
    }

    @DeleteMapping("/admin/feedback/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAdminFeedback(@PathVariable Long id) {
        if (!feedbackRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Feedback record not found");
        }
        feedbackRepository.deleteById(id);
        logRepository.save(new ActivityLogEntity(
                "Administrator",
                "Deleted Feedback #" + id,
                "Removed visitor feedback record"
        ));
    }
}

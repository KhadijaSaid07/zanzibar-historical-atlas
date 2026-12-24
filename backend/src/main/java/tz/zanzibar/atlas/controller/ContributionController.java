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
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import tz.zanzibar.atlas.model.ActivityLogEntity;
import tz.zanzibar.atlas.model.CommunityContributionEntity;
import tz.zanzibar.atlas.model.UserEntity;
import tz.zanzibar.atlas.repository.ActivityLogRepository;
import tz.zanzibar.atlas.repository.CommunityContributionRepository;
import tz.zanzibar.atlas.repository.UserRepository;

@RestController
@RequestMapping("/api/v1")
public class ContributionController {

    private final CommunityContributionRepository contributionRepository;
    private final ActivityLogRepository logRepository;
    private final UserRepository userRepository;

    public ContributionController(
            CommunityContributionRepository contributionRepository,
            ActivityLogRepository logRepository,
            UserRepository userRepository) {
        this.contributionRepository = contributionRepository;
        this.logRepository = logRepository;
        this.userRepository = userRepository;
    }

    /** Only Active (admin-approved) contributors may submit; every submission awaits admin approval. */
    @PostMapping("/contributions")
    @ResponseStatus(HttpStatus.CREATED)
    public CommunityContributionEntity submitContribution(
            @Valid @RequestBody CommunityContributionEntity payload) {
        UserEntity user = userRepository.findByEmailIgnoreCase(payload.getContributorEmail())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.FORBIDDEN,
                        "Registered and approved contributor account required."));
        if (!"Active".equalsIgnoreCase(user.getStatus())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "Your contributor account must be approved by an administrator before submitting.");
        }
        payload.setStatus("Submitted");
        CommunityContributionEntity saved = contributionRepository.save(payload);
        logRepository.save(new ActivityLogEntity(
                saved.getContributorEmail(),
                "New Contribution Submitted (Pending Admin Approval)",
                saved.getTitle()
        ));
        return saved;
    }

    @GetMapping("/contributions/mine")
    public List<CommunityContributionEntity> listMyContributions(@RequestParam String email) {
        return contributionRepository.findByContributorEmailOrderBySubmittedAtDesc(email);
    }

    /** Contributor updates their own submission (direct if permitted, else awaits admin approval). */
    @PutMapping("/contributions/{id}")
    public CommunityContributionEntity updateMyContribution(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        CommunityContributionEntity item = contributionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Contribution not found"));

        String email = body.getOrDefault("contributorEmail", "").trim();
        if (email.isBlank() || !item.getContributorEmail().equalsIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only edit your own submissions.");
        }

        UserEntity user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.FORBIDDEN, "Account not found"));

        if (body.containsKey("title") && !body.get("title").isBlank()) {
            item.setTitle(body.get("title").trim());
        }
        if (body.containsKey("details") && !body.get("details").isBlank()) {
            item.setDetails(body.get("details").trim());
        }
        if (body.containsKey("referenceSource")) {
            item.setReferenceSource(body.get("referenceSource").trim());
        }
        if (body.containsKey("attachmentName")) {
            item.setAttachmentName(body.get("attachmentName"));
        }
        if (body.containsKey("attachmentType")) {
            item.setAttachmentType(body.get("attachmentType"));
        }
        if (body.containsKey("attachmentDataUrl")) {
            item.setAttachmentDataUrl(body.get("attachmentDataUrl"));
        }

        boolean directAllowed = user.hasDirectModifyPermission();
        if (!directAllowed) {
            item.setStatus("Update Pending Approval");
        }
        CommunityContributionEntity saved = contributionRepository.save(item);
        logRepository.save(new ActivityLogEntity(
                email,
                directAllowed ? "Contributor Updated Submission (Permitted)" : "Contributor Update Pending Approval",
                saved.getTitle()
        ));
        return saved;
    }

    /** Contributor deletes their own submission (direct if permitted, else awaits admin approval). */
    @DeleteMapping("/contributions/{id}")
    public Map<String, Object> deleteMyContribution(
            @PathVariable Long id,
            @RequestParam String email) {
        CommunityContributionEntity item = contributionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Contribution not found"));

        if (!item.getContributorEmail().equalsIgnoreCase(email.trim())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only delete your own submissions.");
        }

        UserEntity user = userRepository.findByEmailIgnoreCase(email.trim())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.FORBIDDEN, "Account not found"));

        if (user.hasDirectModifyPermission()) {
            contributionRepository.deleteById(id);
            logRepository.save(new ActivityLogEntity(
                    email,
                    "Contributor Deleted Submission (Permitted)",
                    item.getTitle()
            ));
            return Map.of("deleted", true, "status", "Deleted");
        }

        item.setStatus("Delete Pending Approval");
        CommunityContributionEntity saved = contributionRepository.save(item);
        logRepository.save(new ActivityLogEntity(
                email,
                "Contributor Delete Request Pending Approval",
                saved.getTitle()
        ));
        return Map.of("deleted", false, "status", "Delete Pending Approval", "item", saved);
    }

    @DeleteMapping("/admin/contributions/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void adminDeleteContribution(@PathVariable Long id) {
        CommunityContributionEntity item = contributionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Contribution not found"));
        contributionRepository.deleteById(id);
        logRepository.save(new ActivityLogEntity(
                "Administrator",
                "Deleted Contribution #" + id,
                item.getTitle()
        ));
    }

    @GetMapping("/admin/contributions")
    public List<CommunityContributionEntity> listAdminContributions() {
        return contributionRepository.findAllByOrderBySubmittedAtDesc();
    }

    @PatchMapping("/admin/contributions/{id}/review")
    public CommunityContributionEntity reviewContribution(
            @PathVariable Long id,
            @RequestBody Map<String, String> review) {
        CommunityContributionEntity item = contributionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Contribution not found"));

        if (review.containsKey("status")) {
            item.setStatus(review.get("status"));
        }
        if (review.containsKey("adminFeedback")) {
            item.setAdminFeedback(review.get("adminFeedback"));
        }
        CommunityContributionEntity saved = contributionRepository.save(item);
        logRepository.save(new ActivityLogEntity(
                "Administrator",
                "Reviewed Contribution #" + saved.getId(),
                saved.getTitle() + " -> " + saved.getStatus()
        ));
        return saved;
    }
}

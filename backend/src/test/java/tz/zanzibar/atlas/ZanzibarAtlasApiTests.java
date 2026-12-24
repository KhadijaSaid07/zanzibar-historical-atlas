package tz.zanzibar.atlas;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ZanzibarAtlasApiTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void healthEndpointReturnsUp() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));
    }

    @Test
    void seedsExactlyFiveOfficialZanzibarRegions() throws Exception {
        mockMvc.perform(get("/api/v1/geography/regions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(5)));

        mockMvc.perform(get("/api/v1/geography/regions").param("islandId", "unguja"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)));

        mockMvc.perform(get("/api/v1/geography/regions").param("islandId", "pemba"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)));
    }

    @Test
    void visitorFeedbackIsStoredPrivatelyAndAccessibleToAdmin() throws Exception {
        String payload = """
                {
                  "category": "Suggestion",
                  "name": "Amina",
                  "email": "amina@example.com",
                  "message": "Please add more Pemba historical photographs."
                }
                """;

        mockMvc.perform(post("/api/v1/feedback")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("New"));

        mockMvc.perform(get("/api/v1/admin/feedback"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].email").value("amina@example.com"));
    }

    @Test
    void contributorRequiresAdminApprovalBeforeLoginAndSubmitting() throws Exception {
        String regPayload = """
                {
                  "name": "Hassan Juma",
                  "email": "hassan@example.com",
                  "password": "securePassword123"
                }
                """;

        String regJson = mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(regPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.role").value("CONTRIBUTOR"))
                .andExpect(jsonPath("$.status").value("Pending Approval"))
                .andReturn()
                .getResponse()
                .getContentAsString();

        JsonNode node = new ObjectMapper().readTree(regJson);
        long userId = node.get("id").asLong();

        // Login blocked while pending admin approval
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"hassan@example.com\",\"password\":\"securePassword123\"}"))
                .andExpect(status().isForbidden());

        // Admin approves contributor
        mockMvc.perform(patch("/api/v1/admin/users/" + userId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"Active\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("Active"));

        // Login succeeds after admin approval
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"hassan@example.com\",\"password\":\"securePassword123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Hassan Juma"));

        String contribPayload = """
                {
                  "contributorName": "Hassan Juma",
                  "contributorEmail": "hassan@example.com",
                  "type": "Missing Historical Site",
                  "title": "Chwaka Historical Ruins",
                  "island": "Pemba",
                  "region": "Kaskazini Pemba",
                  "details": "Historic stone ruins located in northern Pemba."
                }
                """;

        mockMvc.perform(post("/api/v1/contributions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(contribPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("Submitted"));
    }
}

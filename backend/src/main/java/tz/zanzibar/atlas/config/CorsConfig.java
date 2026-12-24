package tz.zanzibar.atlas.config;

import java.util.Arrays;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Value("${app.cors.allowed-origins:http://localhost:5173,http://127.0.0.1:5173,https://zanzibar-historical-atlas.vercel.app}")
    private String allowedOrigins;

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        String[] originPatterns = java.util.stream.Stream.concat(
                        Arrays.stream(allowedOrigins.split(","))
                                .map(String::trim)
                                .map(origin -> origin.replaceAll("/+$", ""))
                                .filter(origin -> !origin.isEmpty()),
                        java.util.stream.Stream.of("https://*.vercel.app"))
                .distinct()
                .toArray(String[]::new);

        registry.addMapping("/api/**")
                .allowedOriginPatterns(originPatterns)
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}

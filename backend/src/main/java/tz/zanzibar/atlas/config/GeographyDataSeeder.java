package tz.zanzibar.atlas.config;

import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import tz.zanzibar.atlas.model.RegionEntity;
import tz.zanzibar.atlas.repository.RegionRepository;

/**
 * Ensures Zanzibar's exact five official administrative regions exist in PostgreSQL.
 */
@Configuration
public class GeographyDataSeeder {

    @Bean
    CommandLineRunner seedFiveZanzibarRegions(RegionRepository regionRepository) {
        return args -> {
            if (regionRepository.count() > 0) {
                return;
            }
            regionRepository.saveAll(List.of(
                    new RegionEntity("kaskazini-unguja", "Kaskazini Unguja", "unguja", "Unguja",
                            "Northern Unguja coastal settlements and historic ruins."),
                    new RegionEntity("kusini-unguja", "Kusini Unguja", "unguja", "Unguja",
                            "Southern and central Unguja heritage including Kizimkazi Dimbani Mosque."),
                    new RegionEntity("mjini-magharibi", "Mjini Magharibi", "unguja", "Unguja",
                            "Western urban Unguja including Stone Town, Old Fort, and House of Wonders."),
                    new RegionEntity("kaskazini-pemba", "Kaskazini Pemba", "pemba", "Pemba",
                            "Northern Pemba heritage including Msuka Mjini and Chwaka ruins."),
                    new RegionEntity("kusini-pemba", "Kusini Pemba", "pemba", "Pemba",
                            "Southern Pemba archaeological heritage including Pujini and Ras Mkumbuu ruins.")
            ));
        };
    }
}

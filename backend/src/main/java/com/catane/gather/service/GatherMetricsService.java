package com.catane.gather.service;

import com.catane.gather.repository.GatherRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Asynchronous metrics recorder so public page views do not block responses
 * or hold row locks during read requests.
 */
@Service
public class GatherMetricsService {

    private static final Logger log = LoggerFactory.getLogger(GatherMetricsService.class);
    private final GatherRepository gatherRepository;

    public GatherMetricsService(GatherRepository gatherRepository) {
        this.gatherRepository = gatherRepository;
    }

    @Async
    @Transactional
    public void incrementPageViews(Long gatherId) {
        try {
            gatherRepository.incrementPageViews(gatherId);
        } catch (Exception ex) {
            log.debug("Failed to increment page views for gather {}: {}", gatherId, ex.getMessage());
        }
    }
}

package com.catane.gather.repository;

import com.catane.gather.entity.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Collection;
import java.util.List;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    List<Announcement> findByGatherIdOrderByPublishedAtDesc(Long gatherId);
    List<Announcement> findByGatherIdInOrderByPublishedAtDesc(Collection<Long> gatherIds);
    void deleteByGatherId(Long gatherId);
}

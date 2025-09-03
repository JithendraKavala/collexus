package com.collexus.backend.projects.repository;

import com.collexus.backend.projects.entity.GithubRepoSnapshot;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface GithubRepoSnapshotRepository extends JpaRepository<GithubRepoSnapshot, UUID> {
    
    // Find by user and repo name
    Optional<GithubRepoSnapshot> findByUserIdAndRepoFullName(Long userId, String repoFullName);
    
    // Find all repos for a user
    List<GithubRepoSnapshot> findByUserIdOrderByFetchedAtDesc(Long userId);
    
    // Find repos by language
    List<GithubRepoSnapshot> findByUserIdAndPrimaryLanguageOrderByStarsDesc(
        Long userId, 
        String primaryLanguage
    );
    
    // Find most starred repos for a user
    List<GithubRepoSnapshot> findByUserIdOrderByStarsDesc(Long userId);
    
    // Find recently updated repos
    List<GithubRepoSnapshot> findByUserIdOrderByLastPushedAtDesc(Long userId);
    
    // Find repos by topics
    @Query("SELECT grs FROM GithubRepoSnapshot grs WHERE " +
           "grs.userId = :userId AND " +
           ":topic = ANY(grs.topics)")
    List<GithubRepoSnapshot> findByUserIdAndTopicsContaining(
        @Param("userId") Long userId, 
        @Param("topic") String topic
    );
    
    // Find repos by multiple topics
    @Query("SELECT grs FROM GithubRepoSnapshot grs WHERE " +
           "grs.userId = :userId AND " +
           "grs.topics && :topics")
    List<GithubRepoSnapshot> findByUserIdAndTopicsOverlap(
        @Param("userId") Long userId, 
        @Param("topics") List<String> topics
    );
    
    // Search repos by name
    @Query("SELECT grs FROM GithubRepoSnapshot grs WHERE " +
           "grs.userId = :userId AND " +
           "LOWER(grs.repoFullName) LIKE LOWER(CONCAT('%', :search, '%'))")
    List<GithubRepoSnapshot> findByUserIdAndRepoFullNameContaining(
        @Param("userId") Long userId, 
        @Param("search") String search
    );
    
    // Delete old snapshots (cleanup)
    void deleteByUserIdAndFetchedAtBefore(Long userId, java.time.LocalDateTime cutoffTime);
}

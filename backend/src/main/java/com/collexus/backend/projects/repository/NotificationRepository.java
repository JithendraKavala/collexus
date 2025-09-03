package com.collexus.backend.projects.repository;

import com.collexus.backend.projects.entity.Notification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface NotificationRepository extends JpaRepository<Notification, UUID> {
    
    // Find notifications for a user
    Page<Notification> findByUserIdOrderByCreatedAtDesc(Long userId, Pageable pageable);
    
    // Find unread notifications
    Page<Notification> findByUserIdAndReadFalseOrderByCreatedAtDesc(Long userId, Pageable pageable);
    
    // Count unread notifications
    long countByUserIdAndReadFalse(Long userId);
    
    // Find notifications by type
    List<Notification> findByUserIdAndTypeOrderByCreatedAtDesc(Long userId, String type);
    
    // Mark notifications as read
    @Query("UPDATE Notification n SET n.read = true WHERE n.userId = :userId AND n.read = false")
    void markAllAsReadByUserId(@Param("userId") Long userId);
    
    // Mark specific notification as read
    @Query("UPDATE Notification n SET n.read = true WHERE n.id = :notificationId AND n.userId = :userId")
    void markAsReadByIdAndUserId(@Param("notificationId") UUID notificationId, @Param("userId") Long userId);
    
    // Delete old notifications
    void deleteByUserIdAndCreatedAtBefore(Long userId, java.time.LocalDateTime cutoffTime);
}

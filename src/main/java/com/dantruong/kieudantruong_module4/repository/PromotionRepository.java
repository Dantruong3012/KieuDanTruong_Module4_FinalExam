package com.dantruong.kieudantruong_module4.repository;

import com.dantruong.kieudantruong_module4.entity.Promotion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

@Repository
public interface PromotionRepository extends JpaRepository<Promotion, Integer> {

    @Query("SELECT p FROM Promotion p WHERE " +
            "(:discountAmount IS NULL OR p.discountAmount = :discountAmount) AND " +
            "(:startTime IS NULL OR p.startTime = :startTime) AND " +
            "(:endTime IS NULL OR p.endTime = :endTime)")
    List<Promotion> searchPromotions(
            @Param("discountAmount") Integer discountAmount,
            @Param("startTime") Date startTime,
            @Param("endTime") Date endTime
    );

    List<Promotion> findByTitleContainingIgnoreCase(String keyword);
}

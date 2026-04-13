package com.dantruong.kieudantruong_module4.contoller;

import com.dantruong.kieudantruong_module4.dto.PromotionDto;
import com.dantruong.kieudantruong_module4.entity.Promotion;
import com.dantruong.kieudantruong_module4.service.PromotionService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/promotions")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class PromotionController {
    private final PromotionService promotionService;

    @GetMapping
    public ResponseEntity<List<Promotion>> getPromotions(
            @RequestParam(value = "keyword", required = false) String keyword) {

        List<Promotion> results;
        if (keyword == null || keyword.isEmpty()) {
            results = promotionService.getPromotions();
        } else {
            results = promotionService.searchPromotionsByTitle(keyword);
        }

        return ResponseEntity.ok(results);
    }


    @PostMapping
    public ResponseEntity<String> createPromotion(@RequestBody PromotionDto promotionDto) {
        promotionService.createPromotion(promotionDto);
        return ResponseEntity.status(HttpStatus.CREATED).body("Promotion created successfully");
    }


    @PutMapping
    public ResponseEntity<String> updatePromotion(@RequestBody PromotionDto promotionDto) {
        try {
            promotionService.updatePromotion(promotionDto);
            return ResponseEntity.ok("Promotion updated successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePromotion(@PathVariable("id") Integer id) {
        try {
            promotionService.deletePromotion(id);
            return ResponseEntity.ok("Promotion deleted successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @GetMapping("/search")
    public ResponseEntity<List<Promotion>> searchPromotions(
            @RequestParam(value = "discountAmount", required = false) Integer discountAmount,
            @RequestParam(value = "startTime", required = false) @DateTimeFormat(pattern = "yyyy-MM-dd") java.sql.Date startTime,
            @RequestParam(value = "endTime", required = false) @DateTimeFormat(pattern = "yyyy-MM-dd") java.sql.Date endTime) {

        List<Promotion> results = promotionService.searchPromotions(discountAmount, startTime, endTime);
        return ResponseEntity.ok(results);
    }
}

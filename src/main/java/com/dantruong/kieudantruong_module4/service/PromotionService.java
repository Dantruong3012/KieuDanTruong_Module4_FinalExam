package com.dantruong.kieudantruong_module4.service;

import com.dantruong.kieudantruong_module4.dto.PromotionDto;
import com.dantruong.kieudantruong_module4.entity.Promotion;
import com.dantruong.kieudantruong_module4.repository.PromotionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PromotionService {
    private final PromotionRepository promotionRepository;
    public List<Promotion> getPromotions(){
        return promotionRepository.findAll();
    }

    @Transactional
    public void updatePromotion(PromotionDto dto){
        Promotion promotion = promotionRepository.findById(dto.getId()).orElseThrow(() -> new RuntimeException("can not find promotion with the id " + dto.getId()));
        if (dto.getTitle() != null) promotion.setTitle(dto.getTitle());
        if (dto.getStartTime() != null) promotion.setStartTime(dto.getStartTime());
        if (dto.getEndTime() != null) promotion.setEndTime(dto.getEndTime());
        if (dto.getDetails() != null)promotion.setDetails(dto.getDetails());
        if (dto.getDiscountAmount() != null) promotion.setDiscountAmount(dto.getDiscountAmount());

    }


    @Transactional
    public void deletePromotion(Integer promotionId){
        Promotion promotionDelete = promotionRepository.findById(promotionId).orElseThrow(() -> new RuntimeException("can not find promotion with the id " + promotionId));
        promotionRepository.delete(promotionDelete);
    }

    @Transactional
    public  void createPromotion(PromotionDto dto) {
        Promotion newPromotion = Promotion.builder()
                .title(dto.getTitle())
                .startTime(dto.getStartTime())
                .endTime(dto.getEndTime())
                .discountAmount(dto.getDiscountAmount())
                .details(dto.getDetails()).build();
        promotionRepository.save(newPromotion);
    }

    public List<Promotion> searchPromotionsByTitle(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return promotionRepository.findAll();
        }
        return promotionRepository.findByTitleContainingIgnoreCase(keyword.trim());
    }

    public List<Promotion> searchPromotions(Integer discountAmount, Date startTime, Date endTime) {
        return promotionRepository.searchPromotions(discountAmount, startTime, endTime);
    }
}

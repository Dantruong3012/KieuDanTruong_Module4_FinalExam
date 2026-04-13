package com.dantruong.kieudantruong_module4.custom_validation;

import com.dantruong.kieudantruong_module4.entity.Promotion;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public class PromotionDateRangeValidator implements ConstraintValidator<ValidPromotionDateRange, Promotion> {
    @Override
    public boolean isValid(Promotion promotion, ConstraintValidatorContext context) {
        if (promotion.getStartTime() == null || promotion.getEndTime() == null) {
            return true;
        }
        LocalDate start = promotion.getStartTime().toLocalDate();
        LocalDate end = promotion.getEndTime().toLocalDate();
        long daysBetween = ChronoUnit.DAYS.between(start, end);
        if (daysBetween < 1) {
            context.disableDefaultConstraintViolation();
            context.buildConstraintViolationWithTemplate(context.getDefaultConstraintMessageTemplate())
                    .addPropertyNode("endTime")
                    .addConstraintViolation();
            return false;
        }

        return true;
    }
}

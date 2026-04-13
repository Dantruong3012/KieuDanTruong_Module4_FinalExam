package com.dantruong.kieudantruong_module4.dto;
import lombok.Data;

import java.sql.Date;

@Data
public class PromotionDto {
    private Integer id;
    private String title;
    private Date startTime;
    private Date endTime;
    private Integer discountAmount;
    private String details;
}

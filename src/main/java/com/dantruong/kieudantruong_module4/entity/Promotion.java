package com.dantruong.kieudantruong_module4.entity;

import com.dantruong.kieudantruong_module4.custom_validation.ValidPromotionDateRange;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.sql.Date;

@Entity
@Table(name = "promotions",
indexes = {
        @Index(name = "idx_discount_amount", columnList = "discount_amount"),
        @Index(name = "idx_start_time", columnList = "start_time"),
        @Index(name = "idx_end_time", columnList = "end_time")
})
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@ValidPromotionDateRange
public class Promotion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @NotBlank(message = "Tiêu đề là trường bắt buộc")
    private String title;
    @NotNull(message = "Thời gian bắt đầu là trường bắt buộc")
    @Future(message = "Thời gian bắt đầu phải lớn hơn thời gian hiện tại")
    @Column(name = "start_time")
    private Date startTime;
    @NotNull(message = "Thời gian kết thúc là trường bắt buộc")
    @Column(name = "end_time")
    private Date endTime;
    @NotNull(message = "Mức giảm giá là trường bắt buộc")
    @Min(value = 10001, message = "Mức giảm giá phải lớn hơn 10.000 VNĐ")
    @Column(name = "discount_amount")
    private Integer discountAmount;
    @Column(name = "details", columnDefinition = "TEXT")
    private String details;
}
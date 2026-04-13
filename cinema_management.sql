drop database if exists cinema_management;
CREATE DATABASE cinema_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
use cinema_management;

CREATE TABLE promotions (
                            id INT AUTO_INCREMENT PRIMARY KEY,
                            title varchar(255) NOT NULL,
                            start_time DATE NOT NULL,
                            end_time DATE NOT NULL,
                            discount_amount INT NOT NULL,
                            details varchar(500),
                            INDEX idx_discount_amount (discount_amount),
                            INDEX idx_start_time (start_time),
                            INDEX idx_end_time (end_time)
);
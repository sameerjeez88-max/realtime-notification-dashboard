-- Jewellery Store Automation — MySQL schema + dummy data
CREATE DATABASE IF NOT EXISTS jewellery_store; USE jewellery_store;
CREATE TABLE users (id VARCHAR(20) PRIMARY KEY, name VARCHAR(100), email VARCHAR(150) UNIQUE, phone VARCHAR(30), city VARCHAR(80), role ENUM('customer','staff') DEFAULT 'customer', budget_min INT DEFAULT 0, budget_max INT DEFAULT 500000, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE products (id VARCHAR(20) PRIMARY KEY, name VARCHAR(150), category VARCHAR(60), metal VARCHAR(40), purity VARCHAR(10), weight VARCHAR(20), price INT, rating DECIMAL(2,1), stock INT, tag VARCHAR(40));
CREATE TABLE appointments (reference VARCHAR(30) PRIMARY KEY, user_id VARCHAR(20), product_id VARCHAR(20), showroom VARCHAR(100), appt_date DATE, appt_time TIME, status ENUM('confirmed','completed','cancelled') DEFAULT 'confirmed', UNIQUE KEY slot (appt_date, appt_time));
CREATE TABLE wishlist (user_id VARCHAR(20), product_id VARCHAR(20), PRIMARY KEY (user_id, product_id));
CREATE TABLE follow_ups (id INT AUTO_INCREMENT PRIMARY KEY, user_id VARCHAR(20), type VARCHAR(60), message TEXT, status ENUM('pending','sent') DEFAULT 'pending', due_date DATE);
INSERT INTO users VALUES ('CUS-1001','Demo Customer','demo@example.com','+92 300 0000000','Faisalabad','customer',100000,500000,NOW()),('STF-2001','Demo Showroom Staff','staff@example.com',NULL,NULL,'staff',0,0,NOW());
INSERT INTO products VALUES ('JW-001','Classic Gold Ring','Rings','Gold','22K','4.2g',185000,4.8,12,'Bestseller'),('JW-002','Diamond Solitaire Ring','Rings','Gold','18K','3.1g',425000,4.9,5,'Premium'),('JW-003','Bridal Gold Necklace Set','Necklaces','Gold','22K','28.5g',1250000,5.0,3,'Bridal'),('JW-006','Diamond Stud Earrings','Earrings','Gold','18K','2.4g',340000,4.9,10,'Premium');

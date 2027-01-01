-- Turf Booking Automation — MySQL schema + dummy data
CREATE DATABASE IF NOT EXISTS turf_booking; USE turf_booking;
CREATE TABLE users(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),email VARCHAR(150) UNIQUE,password VARCHAR(255),role ENUM('Admin','Manager','Player'));
CREATE TABLE turfs(id VARCHAR(10) PRIMARY KEY,name VARCHAR(100),sport VARCHAR(50),size VARCHAR(30),price_per_hour INT,peak_price INT,surface VARCHAR(100),floodlights BOOLEAN);
CREATE TABLE bookings(id VARCHAR(20) PRIMARY KEY,customer VARCHAR(100),phone VARCHAR(30),team VARCHAR(100),turf_id VARCHAR(10),booking_date DATE,slot_time TIME,hours INT,total INT,advance INT,status VARCHAR(30),FOREIGN KEY(turf_id) REFERENCES turfs(id),UNIQUE KEY unique_slot(turf_id,booking_date,slot_time));
INSERT INTO users(name,email,password,role) VALUES('Arena Admin','admin@demo.turf','demo1234','Admin'),('Demo Player','player@demo.turf','demo1234','Player');
INSERT INTO turfs VALUES('T1','Arena A — 7-a-side','Football','7-a-side',3500,4500,'FIFA-grade artificial grass',1),('T2','Arena B — 5-a-side','Football','5-a-side',2500,3200,'Artificial grass',1),('T3','Cricket Box — Indoor','Box Cricket','Box',3000,3800,'Indoor mat pitch',1);
INSERT INTO bookings VALUES('TRF-1001','Ali Raza','+92 300 1111111','Falcons FC','T1','2027-01-03','19:00',1,4500,2250,'Confirmed');

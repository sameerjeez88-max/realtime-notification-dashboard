-- Salon Automation App — MySQL schema + dummy data
CREATE DATABASE IF NOT EXISTS salon_automation CHARACTER SET utf8mb4;
USE salon_automation;
CREATE TABLE users(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),email VARCHAR(150) UNIQUE,password_hash VARCHAR(255),role ENUM('Admin','Manager','Customer') DEFAULT 'Customer');
CREATE TABLE services(id VARCHAR(50) PRIMARY KEY,name VARCHAR(150),category VARCHAR(50),price INT,duration_min INT,skill VARCHAR(50));
CREATE TABLE stylists(id VARCHAR(50) PRIMARY KEY,name VARCHAR(100),title VARCHAR(100),skills JSON,rating DECIMAL(2,1),reviews INT);
CREATE TABLE bookings(id VARCHAR(30) PRIMARY KEY,customer VARCHAR(100),phone VARCHAR(30),service_id VARCHAR(50),stylist_id VARCHAR(50),booking_date DATE,booking_time TIME,status ENUM('confirmed','checked-in','completed','cancelled') DEFAULT 'confirmed',price INT,
 UNIQUE KEY uniq_slot(stylist_id,booking_date,booking_time),
 FOREIGN KEY(service_id) REFERENCES services(id),FOREIGN KEY(stylist_id) REFERENCES stylists(id));
CREATE TABLE feedback(id INT AUTO_INCREMENT PRIMARY KEY,booking_id VARCHAR(30) UNIQUE,rating TINYINT,comment TEXT,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE reminders(id INT AUTO_INCREMENT PRIMARY KEY,booking_id VARCHAR(30),channel ENUM('WhatsApp','SMS') DEFAULT 'WhatsApp',message TEXT,sent_at TIMESTAMP NULL);
INSERT INTO services VALUES
('haircut','Signature Haircut','Hair',2500,45,'hair'),('balayage','Balayage Colour','Hair',12000,150,'colour'),
('facial','HydraGlow Facial','Skin',6000,60,'skin'),('manicure','Luxury Manicure','Nails',3000,50,'nails'),
('pedicure','Spa Pedicure','Nails',3500,60,'nails'),('bridal','Bridal Makeup Trial','Makeup',15000,120,'makeup'),
('threading','Brow Threading & Shape','Skin',800,20,'skin'),('keratin','Keratin Treatment','Hair',18000,180,'hair');
INSERT INTO stylists VALUES
('ayesha','Ayesha Khan','Senior Hair Stylist','["hair","colour"]',4.9,214),
('mariam','Mariam Noor','Skin Specialist','["skin"]',4.8,167),
('sana','Sana Tariq','Nail Artist','["nails"]',4.9,142),
('zainab','Zainab Ali','Makeup Artist','["makeup","skin"]',5.0,98);
INSERT INTO bookings VALUES
('SAL-2027-1001','Fatima Raza','0300-1112233','haircut','ayesha','2027-01-03','11:00','confirmed',2500),
('SAL-2027-1002','Hira Shah','0321-4445566','facial','mariam','2027-01-03','12:30','checked-in',6000),
('SAL-2027-1003','Noor Fatima','0333-7778899','manicure','sana','2027-01-03','14:00','confirmed',3000);

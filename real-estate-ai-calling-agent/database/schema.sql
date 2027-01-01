-- Real Estate AI Calling Agent — MySQL schema + dummy data
CREATE DATABASE IF NOT EXISTS real_estate_ai_agent CHARACTER SET utf8mb4;
USE real_estate_ai_agent;
CREATE TABLE users(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),email VARCHAR(150) UNIQUE,password_hash VARCHAR(255),role ENUM('Admin','Agent','Manager') DEFAULT 'Agent');
CREATE TABLE properties(id VARCHAR(60) PRIMARY KEY,name VARCHAR(150),type VARCHAR(40),location VARCHAR(100),price BIGINT,beds INT,area VARCHAR(40));
CREATE TABLE agents(id VARCHAR(40) PRIMARY KEY,name VARCHAR(100),area VARCHAR(100),rating DECIMAL(2,1));
CREATE TABLE leads(id VARCHAR(20) PRIMARY KEY,name VARCHAR(100),phone VARCHAR(30),source VARCHAR(50),property_type VARCHAR(40),budget BIGINT,location VARCHAR(100),timeline ENUM('immediate','1-month','3-months'),status ENUM('new','qualified','nurture','cold','visit-booked','lost') DEFAULT 'new',score INT NULL,
 UNIQUE KEY uniq_active_phone(phone,status));
CREATE TABLE ai_calls(id VARCHAR(20) PRIMARY KEY,lead_id VARCHAR(20),direction ENUM('outbound-ai','inbound','callback') DEFAULT 'outbound-ai',outcome VARCHAR(40),duration_sec INT,summary TEXT,transcript JSON,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(lead_id) REFERENCES leads(id));
CREATE TABLE site_visits(id VARCHAR(25) PRIMARY KEY,lead_id VARCHAR(20),property_id VARCHAR(60),agent_id VARCHAR(40),visit_date DATE,visit_time TIME,status ENUM('confirmed','completed','cancelled') DEFAULT 'confirmed',
 UNIQUE KEY uniq_agent_slot(agent_id,visit_date,visit_time),
 FOREIGN KEY(lead_id) REFERENCES leads(id),FOREIGN KEY(property_id) REFERENCES properties(id),FOREIGN KEY(agent_id) REFERENCES agents(id));
CREATE TABLE missed_calls(id VARCHAR(20) PRIMARY KEY,phone VARCHAR(30),caller_name VARCHAR(100),called_at DATETIME,status ENUM('pending','callback-done','converted') DEFAULT 'pending',attempts INT DEFAULT 0);
CREATE TABLE whatsapp_messages(id INT AUTO_INCREMENT PRIMARY KEY,lead_id VARCHAR(20),message TEXT,sent_at TIMESTAMP NULL);
INSERT INTO properties VALUES
('skyline-residences','Skyline Residences 3BHK','Apartment','DHA Phase 6',28500000,3,'1,850 sq ft'),
('palm-villas','Palm Villas 5 Marla','House','Bahria Town',34000000,4,'5 Marla'),
('canal-view-plots','Canal View Residential Plots','Plot','Canal Road',12500000,0,'10 Marla'),
('metro-heights','Metro Heights 2BHK','Apartment','Gulberg',17500000,2,'1,200 sq ft'),
('orchard-farmhouses','Orchard Farmhouses','Farmhouse','Bedian Road',65000000,5,'2 Kanal'),
('city-centre-shops','City Centre Commercial Shops','Commercial','Main Boulevard',22000000,0,'450 sq ft');
INSERT INTO agents VALUES
('usman','Usman Tariq','DHA / Gulberg',4.9),('mahnoor','Mahnoor Fatima','Bahria Town',4.8),('bilal','Bilal Ahmed','Canal Road / Bedian',4.7);
INSERT INTO leads VALUES
('LEAD-1001','Ahmed Raza','0300-1234567','Facebook Ad','Apartment',30000000,'DHA Phase 6','immediate','new',NULL),
('LEAD-1002','Sara Khan','0321-7654321','Website','House',35000000,'Bahria Town','1-month','new',NULL),
('LEAD-1003','Imran Sheikh','0333-5556677','Missed Call','Plot',10000000,'Canal Road','3-months','new',NULL),
('LEAD-1004','Ayesha Malik','0345-9998877','Instagram','Apartment',18000000,'Gulberg','immediate','qualified',88);
INSERT INTO site_visits VALUES ('VISIT-2027-1001','LEAD-1004','metro-heights','usman','2027-01-04','11:00','confirmed');
INSERT INTO missed_calls VALUES
('MC-301','0301-2223344','Unknown Caller','2027-01-02 09:14:00','pending',0),
('MC-302','0322-8889900','Hassan Ali','2027-01-02 10:02:00','pending',1);

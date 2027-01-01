-- Makeup Artist Automation — MySQL schema + dummy data
CREATE DATABASE IF NOT EXISTS makeup_artist_automation;
USE makeup_artist_automation;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('Artist','Manager','Client') NOT NULL DEFAULT 'Client',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE packages (
  id VARCHAR(60) PRIMARY KEY,
  name VARCHAR(140) NOT NULL,
  category ENUM('Bridal','Party','Shoot') NOT NULL,
  price INT NOT NULL,
  duration_minutes INT NOT NULL,
  includes TEXT
);

CREATE TABLE add_ons (
  id VARCHAR(60) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  price INT NOT NULL,
  per_person TINYINT(1) DEFAULT 0
);

CREATE TABLE enquiries (
  id VARCHAR(20) PRIMARY KEY,
  client VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  event_type VARCHAR(40) NOT NULL,
  event_date DATE NOT NULL,
  venue VARCHAR(255) NOT NULL,
  package_id VARCHAR(60) NOT NULL,
  extra_faces INT DEFAULT 0,
  total INT NOT NULL,
  advance_due INT NOT NULL,
  advance_paid INT DEFAULT 0,
  status ENUM('quotation-sent','date-blocked','completed','cancelled') DEFAULT 'quotation-sent',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (package_id) REFERENCES packages(id),
  UNIQUE KEY uniq_phone_date (phone, event_date)
);

-- One blocked date per day: only one enquiry can hold a date-blocked slot.
CREATE TABLE blocked_dates (
  event_date DATE PRIMARY KEY,
  enquiry_id VARCHAR(20) NOT NULL,
  FOREIGN KEY (enquiry_id) REFERENCES enquiries(id)
);

CREATE TABLE reminders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  enquiry_id VARCHAR(20) NOT NULL,
  send_on DATE NOT NULL,
  channel ENUM('WhatsApp','SMS') DEFAULT 'WhatsApp',
  message TEXT NOT NULL,
  sent_at TIMESTAMP NULL,
  FOREIGN KEY (enquiry_id) REFERENCES enquiries(id)
);

CREATE TABLE settings (
  setting_key VARCHAR(80) PRIMARY KEY,
  setting_value TEXT
);

INSERT INTO users (name,email,password_hash,role) VALUES
('Lead Makeup Artist','artist@example.com','demo-hash','Artist'),
('Booking Manager','manager@example.com','demo-hash','Manager'),
('Demo Client','client@example.com','demo-hash','Client');

INSERT INTO packages (id,name,category,price,duration_minutes,includes) VALUES
('signature-bridal','Signature Bridal','Bridal',85000,180,'HD / airbrush makeup, Hairstyling, Lashes, Draping & setting, Touch-up kit'),
('royal-bridal','Royal Bridal','Bridal',125000,240,'Airbrush makeup, Luxury hairstyling, Premium lashes, Draping & jewellery setting, Trial session, Touch-up kit'),
('walima-glow','Walima Glow','Bridal',65000,150,'Soft-glam makeup, Hairstyling, Lashes, Draping'),
('mehndi-party','Mehndi Party Glam','Party',25000,90,'Party makeup, Hairstyling, Lashes'),
('engagement','Engagement Look','Party',35000,120,'Soft-glam makeup, Hairstyling, Lashes, Draping'),
('shoot-editorial','Shoot / Editorial','Shoot',45000,120,'Camera-ready makeup, Hairstyling, On-set touch-ups');

INSERT INTO add_ons (id,name,price,per_person) VALUES
('extra-face','Extra Party Makeup (per person)',12000,1),
('hair-only','Hairstyling Only (per person)',6000,1),
('trial','Bridal Trial Session',15000,0),
('travel','Outstation Travel',20000,0);

INSERT INTO enquiries (id,client,phone,event_type,event_date,venue,package_id,extra_faces,total,advance_due,advance_paid,status) VALUES
('MUA-2027-1001','Areeba Shah','0300-1234567','Barat','2027-02-14','DHA Phase 6, Lahore','royal-bridal',2,149000,44700,44700,'date-blocked'),
('MUA-2027-1002','Mahnoor Ali','0321-7654321','Walima','2027-02-20','Gulberg, Lahore','walima-glow',0,65000,19500,0,'quotation-sent'),
('MUA-2027-1003','Zainab Tariq','0333-9876543','Mehndi','2027-03-05','Bahria Town, Lahore','mehndi-party',1,31000,9300,9300,'date-blocked');

INSERT INTO blocked_dates (event_date,enquiry_id) VALUES
('2027-02-14','MUA-2027-1001'),
('2027-03-05','MUA-2027-1003');

INSERT INTO settings (setting_key,setting_value) VALUES
('studioName','Rosewood Makeup Studio'),
('advanceRate','0.30'),
('currency','PKR');

-- Jan Seva Kendra Automation — MySQL schema with dummy data
CREATE DATABASE IF NOT EXISTS jan_seva_kendra; USE jan_seva_kendra;
CREATE TABLE users (id VARCHAR(20) PRIMARY KEY, name VARCHAR(100), email VARCHAR(120) UNIQUE, role ENUM('operator','citizen'));
CREATE TABLE citizens (id VARCHAR(20) PRIMARY KEY, name VARCHAR(100), phone VARCHAR(20), village VARCHAR(100), age INT, annual_income INT, occupation VARCHAR(60));
CREATE TABLE services (id VARCHAR(20) PRIMARY KEY, name VARCHAR(120), category VARCHAR(60), fee INT, processing_days INT);
CREATE TABLE service_documents (id INT AUTO_INCREMENT PRIMARY KEY, service_id VARCHAR(20), document_name VARCHAR(160), FOREIGN KEY (service_id) REFERENCES services(id));
CREATE TABLE schemes (id VARCHAR(20) PRIMARY KEY, name VARCHAR(120), benefit VARCHAR(200), max_income INT, min_age INT, max_age INT, occupation VARCHAR(60));
CREATE TABLE applications (reference VARCHAR(30) PRIMARY KEY, citizen_id VARCHAR(20), service_id VARCHAR(20), status VARCHAR(40), fee INT, submitted_on DATE, expected_on DATE,
  FOREIGN KEY (citizen_id) REFERENCES citizens(id), FOREIGN KEY (service_id) REFERENCES services(id));
CREATE TABLE reminders (id INT AUTO_INCREMENT PRIMARY KEY, reference VARCHAR(30), type VARCHAR(60), status VARCHAR(20), message TEXT);
INSERT INTO users VALUES ('OP-3001','Demo Kendra Operator','operator@example.com','operator'),('CT-3002','Demo Citizen','citizen@example.com','citizen');
INSERT INTO citizens VALUES ('CIT-4001','Ramesh Kumar','+91 98765 11111','Rampur',42,180000,'Farmer'),
('CIT-4002','Sunita Devi','+91 98765 22222','Rampur',35,120000,'Homemaker'),
('CIT-4003','Amit Singh','+91 98765 33333','Shivpur',28,420000,'Shopkeeper'),
('CIT-4004','Priya Sharma','+91 98765 44444','Shivpur',24,300000,'Teacher');
INSERT INTO services VALUES ('SVC-101','Birth Certificate','Certificates',50,7),('SVC-102','Income Certificate','Certificates',60,10),
('SVC-103','Caste Certificate','Certificates',60,15),('SVC-104','Domicile Certificate','Certificates',80,15),
('SVC-105','PAN Card - New','PAN & ID',107,12),('SVC-106','PAN Card - Correction','PAN & ID',107,12),
('SVC-107','Voter ID Registration','PAN & ID',0,20),('SVC-108','Ayushman Card','Health & Ration',30,3),
('SVC-109','Ration Card - New','Health & Ration',40,21),('SVC-110','Driving Licence - Learner','Licence & Travel',350,5),
('SVC-111','Passport Appointment','Licence & Travel',1500,7),('SVC-112','PM-KISAN Registration','Schemes',50,10);
INSERT INTO service_documents (service_id,document_name) VALUES ('SVC-105','Aadhaar card'),('SVC-105','Passport photo'),('SVC-105','Signature'),
('SVC-102','Aadhaar card'),('SVC-102','Ration card'),('SVC-102','Salary slip / self-declaration'),('SVC-102','Address proof');
INSERT INTO schemes VALUES ('SCH-201','PM-KISAN Samman Nidhi','Rs 6,000 / year in 3 instalments',600000,18,100,'Farmer'),
('SCH-202','Ayushman Bharat (PM-JAY)','Rs 5 lakh health cover / family / year',250000,0,100,'Any'),
('SCH-203','PM Awas Yojana','Housing assistance for eligible families',300000,21,70,'Any'),
('SCH-204','Sukanya Samriddhi Yojana','Savings account for a girl child',9999999,0,10,'Any'),
('SCH-205','Atal Pension Yojana','Guaranteed pension from age 60',9999999,18,40,'Any'),
('SCH-206','PM Ujjwala Yojana','Free LPG connection for eligible households',200000,18,100,'Any');
INSERT INTO applications VALUES ('JSK-2027-7001','CIT-4001','SVC-112','Under Review',50,'2027-01-01','2027-01-11'),
('JSK-2027-7002','CIT-4002','SVC-108','Ready for Collection',30,'2026-12-29','2027-01-01'),
('JSK-2027-7003','CIT-4003','SVC-105','Submitted',107,'2027-01-01','2027-01-13');

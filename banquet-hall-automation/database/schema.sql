-- Banquet Hall Automation — MySQL schema + dummy data
CREATE DATABASE IF NOT EXISTS banquet_hall; USE banquet_hall;
CREATE TABLE users(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),email VARCHAR(150) UNIQUE,password_hash VARCHAR(255),role ENUM('Admin','Sales','Customer'));
CREATE TABLE halls(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(120),capacity INT,area VARCHAR(80));
CREATE TABLE packages(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(80),per_guest INT,min_guests INT,includes TEXT);
CREATE TABLE extras(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(120),price INT);
CREATE TABLE enquiries(id INT AUTO_INCREMENT PRIMARY KEY,customer VARCHAR(100),phone VARCHAR(30),event_type VARCHAR(60),event_date DATE,guests INT,budget INT,status VARCHAR(40) DEFAULT 'New',created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE bookings(id INT AUTO_INCREMENT PRIMARY KEY,reference VARCHAR(20) UNIQUE,customer VARCHAR(100),hall_id INT,package_id INT,event_type VARCHAR(60),event_date DATE,guests INT,total INT,advance INT,status VARCHAR(40) DEFAULT 'Booked',FOREIGN KEY(hall_id) REFERENCES halls(id),FOREIGN KEY(package_id) REFERENCES packages(id),UNIQUE KEY no_double_booking(hall_id,event_date));
INSERT INTO halls(name,capacity,area) VALUES('Crystal Ballroom',800,'Main Hall'),('Royal Garden Marquee',1200,'Outdoor Lawn'),('Pearl Banquet Hall',350,'First Floor');
INSERT INTO packages(name,per_guest,min_guests,includes) VALUES('Silver',1800,100,'Hall, standard menu, basic decor'),('Gold',2600,150,'Premium menu, stage decor, bridal room'),('Platinum',3600,200,'Royal menu, theme decor, live counters, valet'),('Royal Signature',5200,300,'Full venue, luxury theme, photography, valet');
INSERT INTO extras(name,price) VALUES('Stage & floral decor',85000),('Photography + video',120000),('Live BBQ counter',95000),('Valet parking',45000);
INSERT INTO enquiries(customer,phone,event_type,event_date,guests,budget,status) VALUES('Ayesha Khan','+92 300 1111111','Wedding','2027-02-14',400,1200000,'Quotation Sent'),('Bilal Ahmed','+92 300 2222222','Walima','2027-03-06',600,1800000,'New');
INSERT INTO bookings(reference,customer,hall_id,package_id,event_type,event_date,guests,total,advance,status) VALUES('BKG-1001','Hira Shah',1,2,'Wedding','2027-02-14',450,1255000,376500,'Advance Paid');

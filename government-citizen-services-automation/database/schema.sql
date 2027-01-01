-- Government Citizen Services Automation (demo schema + dummy data)
CREATE DATABASE IF NOT EXISTS citizen_services; USE citizen_services;
CREATE TABLE citizens(id VARCHAR(20) PRIMARY KEY,name VARCHAR(100),cnic VARCHAR(20),phone VARCHAR(30),city VARCHAR(80),income INT,age INT);
CREATE TABLE schemes(id VARCHAR(20) PRIMARY KEY,name VARCHAR(150),category VARCHAR(80),benefit VARCHAR(200),max_income INT,min_age INT,documents TEXT,deadline DATE);
CREATE TABLE applications(reference VARCHAR(30) PRIMARY KEY,citizen_id VARCHAR(20),scheme_id VARCHAR(20),status VARCHAR(30),submitted_at DATETIME);
CREATE TABLE complaints(reference VARCHAR(30) PRIMARY KEY,citizen_id VARCHAR(20),category VARCHAR(80),description TEXT,status VARCHAR(30),created_at DATETIME);
CREATE TABLE alerts(id VARCHAR(20) PRIMARY KEY,type VARCHAR(30),title VARCHAR(150),area VARCHAR(80),message TEXT,active TINYINT);
INSERT INTO citizens VALUES('CIT-1001','Demo Citizen','35202-0000000-1','+92 300 0000000','Faisalabad',45000,28);
INSERT INTO schemes VALUES('SCH-001','Ehsaas Kafalat Support','Social Welfare','Rs 13,500 quarterly (demo)',60000,18,'CNIC, Income certificate, Bank account','2027-03-31');
INSERT INTO alerts VALUES('ALR-1','emergency','Flood alert','Faisalabad','Avoid underpasses, helpline 1122 (demo)',1);

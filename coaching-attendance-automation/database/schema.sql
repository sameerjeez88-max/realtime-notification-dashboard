-- Coaching Attendance Automation — MySQL schema + dummy data
CREATE DATABASE IF NOT EXISTS coaching_attendance CHARACTER SET utf8mb4;
USE coaching_attendance;

CREATE TABLE batches (
  id VARCHAR(10) PRIMARY KEY, name VARCHAR(120), subject VARCHAR(80),
  teacher VARCHAR(80), class_time TIME, days VARCHAR(60), room VARCHAR(40)
);
CREATE TABLE students (
  id VARCHAR(10) PRIMARY KEY, name VARCHAR(120), batch_id VARCHAR(10),
  roll VARCHAR(20), parent_name VARCHAR(120), parent_phone VARCHAR(30),
  FOREIGN KEY (batch_id) REFERENCES batches(id)
);
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(160) UNIQUE,
  password_hash VARCHAR(255), role ENUM('Admin','Teacher','Parent'), name VARCHAR(120)
);
CREATE TABLE attendance (
  id VARCHAR(20) PRIMARY KEY, student_id VARCHAR(10), batch_id VARCHAR(10),
  att_date DATE, status ENUM('Present','Late','Absent','Leave'),
  method ENUM('QR','Biometric','Manual','Auto-detected'),
  check_in TIME NULL, alert_sent TINYINT(1) DEFAULT 0,
  UNIQUE KEY uniq_student_date (student_id, att_date),
  FOREIGN KEY (student_id) REFERENCES students(id)
);
CREATE TABLE leaves (
  id VARCHAR(20) PRIMARY KEY, student_id VARCHAR(10),
  from_date DATE, to_date DATE, reason VARCHAR(255),
  status ENUM('Pending','Approved','Rejected') DEFAULT 'Pending',
  FOREIGN KEY (student_id) REFERENCES students(id)
);
CREATE TABLE settings (
  id INT PRIMARY KEY, academy_name VARCHAR(160), logo_url VARCHAR(255),
  address VARCHAR(255), primary_colour VARCHAR(20),
  late_grace_min INT DEFAULT 10, absent_after_min INT DEFAULT 20,
  late_warning_at INT DEFAULT 3
);

INSERT INTO batches VALUES
('B1','Class 10 — Maths','Mathematics','Sir Ahmed','16:00','Mon,Wed,Fri','Room 1'),
('B2','Class 12 — Physics','Physics','Miss Sara','17:30','Tue,Thu,Sat','Room 2'),
('B3','MDCAT — Biology','Biology','Dr. Khan','18:00','Mon,Tue,Wed,Thu','Hall A');
INSERT INTO students VALUES
('S1','Ali Raza','B1','10-01','Mr. Raza','+92 300 1111111'),
('S2','Fatima Noor','B1','10-02','Mrs. Noor','+92 300 2222222'),
('S3','Bilal Ahmed','B1','10-03','Mr. Ahmed','+92 300 3333333'),
('S4','Ayesha Khan','B2','12-01','Mr. Khan','+92 300 4444444'),
('S5','Usman Tariq','B2','12-02','Mr. Tariq','+92 300 5555555'),
('S6','Zainab Ali','B3','MD-01','Mrs. Ali','+92 300 6666666'),
('S7','Hamza Sheikh','B3','MD-02','Mr. Sheikh','+92 300 7777777'),
('S8','Maryam Aslam','B3','MD-03','Mr. Aslam','+92 300 8888888');
INSERT INTO attendance VALUES
('ATT-1001','S1','B1','2027-01-02','Present','QR','15:58',0),
('ATT-1002','S2','B1','2027-01-02','Late','QR','16:14',1),
('ATT-1003','S3','B1','2027-01-02','Absent','Auto-detected',NULL,1),
('ATT-1004','S4','B2','2027-01-02','Present','Biometric','17:27',0),
('ATT-1005','S5','B2','2027-01-02','Leave','Manual',NULL,1),
('ATT-1006','S6','B3','2027-01-02','Present','QR','17:55',0),
('ATT-1007','S7','B3','2027-01-02','Late','Manual','18:19',1),
('ATT-1008','S8','B3','2027-01-02','Present','QR','17:59',0);
INSERT INTO leaves VALUES
('LV-501','S5','2027-01-02','2027-01-03','Family function','Approved'),
('LV-502','S6','2027-01-05','2027-01-05','Doctor appointment','Pending');
INSERT INTO settings VALUES (1,'Your Academy Name','','Your address','#7c3aed',10,20,3);

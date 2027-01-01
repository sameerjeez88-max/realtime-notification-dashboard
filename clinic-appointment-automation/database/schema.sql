-- Clinic Appointment Automation — MySQL schema + dummy data
CREATE DATABASE IF NOT EXISTS clinic_appointments CHARACTER SET utf8mb4;
USE clinic_appointments;

CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin','doctor','patient') NOT NULL DEFAULT 'patient',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE doctors (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  specialty VARCHAR(120) NOT NULL,
  fee DECIMAL(10,2) NOT NULL DEFAULT 0,
  rating DECIMAL(2,1) DEFAULT 5.0,
  working_days VARCHAR(20) NOT NULL DEFAULT '1,2,3,4,5,6', -- 0=Sun..6=Sat
  slot_times VARCHAR(255) NOT NULL DEFAULT '09:00,09:30,10:00,10:30,11:00',
  active TINYINT(1) NOT NULL DEFAULT 1
);
CREATE TABLE appointments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reference VARCHAR(30) NOT NULL UNIQUE,
  patient_name VARCHAR(120) NOT NULL,
  patient_phone VARCHAR(30) NOT NULL,
  doctor_id BIGINT UNSIGNED NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status ENUM('confirmed','completed','cancelled','no-show') NOT NULL DEFAULT 'confirmed',
  fee DECIMAL(10,2) NOT NULL DEFAULT 0,
  source ENUM('whatsapp','walk-in','phone','web') NOT NULL DEFAULT 'whatsapp',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id),
  -- Double-booking protection at database level (cancelled rows use a
  -- generated key trick in the app layer; unique slot for active bookings):
  UNIQUE KEY uniq_doctor_slot (doctor_id, appointment_date, appointment_time, status)
);
CREATE TABLE reminders (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  appointment_id BIGINT UNSIGNED NOT NULL,
  hours_before INT NOT NULL,
  send_at DATETIME NOT NULL,
  channel ENUM('whatsapp','sms') NOT NULL DEFAULT 'whatsapp',
  sent_at DATETIME NULL,
  FOREIGN KEY (appointment_id) REFERENCES appointments(id)
);
CREATE TABLE whatsapp_sessions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  phone VARCHAR(30) NOT NULL UNIQUE,
  step VARCHAR(30) NOT NULL DEFAULT 'doctor',
  context JSON NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE TABLE settings (
  setting_key VARCHAR(80) PRIMARY KEY,
  setting_value TEXT NULL
);

INSERT INTO doctors (name, specialty, fee, rating, working_days, slot_times) VALUES
('Dr. Ayesha Khan','General Physician',2000,4.9,'1,2,3,4,5,6','09:00,09:30,10:00,10:30,11:00,11:30'),
('Dr. Bilal Ahmed','Cardiologist',3500,4.8,'1,3,5','10:00,10:30,11:00,12:00,12:30'),
('Dr. Sara Malik','Dermatologist',3000,4.9,'2,4,6','14:00,14:30,15:00,15:30,16:00'),
('Dr. Omar Farooq','Pediatrician',2500,4.7,'1,2,3,4,5','09:00,09:30,10:00,11:00,11:30');

INSERT INTO appointments (reference, patient_name, patient_phone, doctor_id, appointment_date, appointment_time, status, fee, source) VALUES
('APT-2027-1001','Fatima Noor','+92 300 1111111',1,'2027-01-02','09:00','confirmed',2000,'whatsapp'),
('APT-2027-1002','Hassan Raza','+92 300 2222222',1,'2027-01-02','09:30','completed',2000,'walk-in'),
('APT-2027-1003','Maryam Iqbal','+92 300 3333333',2,'2027-01-02','10:00','confirmed',3500,'whatsapp');

INSERT INTO settings (setting_key, setting_value) VALUES
('clinic_name','Your Clinic'),('currency','PKR'),('timezone','Asia/Karachi'),
('primary_color','#0e7c86'),('reminder_hours','24,2');

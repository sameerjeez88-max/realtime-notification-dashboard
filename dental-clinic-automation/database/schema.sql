-- Dental Clinic Automation — MySQL schema + dummy data
CREATE DATABASE IF NOT EXISTS dental_clinic_automation;
USE dental_clinic_automation;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('Dentist','Reception','Manager') NOT NULL DEFAULT 'Reception',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE treatments (
  id VARCHAR(60) PRIMARY KEY,
  name VARCHAR(140) NOT NULL,
  category VARCHAR(60) NOT NULL,
  price INT NOT NULL,
  duration_minutes INT NOT NULL,
  includes TEXT
);

CREATE TABLE dentists (
  id VARCHAR(60) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  speciality VARCHAR(120) NOT NULL,
  chair VARCHAR(40) NOT NULL,
  working_days VARCHAR(80) NOT NULL,
  slots VARCHAR(255) NOT NULL
);

CREATE TABLE staff (
  id VARCHAR(60) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  channel VARCHAR(80) NOT NULL
);

CREATE TABLE enquiries (
  id VARCHAR(20) PRIMARY KEY,
  patient VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  treatment_id VARCHAR(60) NOT NULL,
  concern TEXT,
  source ENUM('WhatsApp','Instagram','Facebook','Phone','Walk-in') DEFAULT 'WhatsApp',
  status ENUM('new','replied','converted','closed') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (treatment_id) REFERENCES treatments(id)
);

CREATE TABLE appointments (
  id VARCHAR(20) PRIMARY KEY,
  patient VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  treatment_id VARCHAR(60) NOT NULL,
  dentist_id VARCHAR(60) NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status ENUM('booked','confirmed','reschedule-requested','completed','cancelled') DEFAULT 'booked',
  patient_acknowledged TINYINT(1) DEFAULT 0,
  staff_acknowledged_by VARCHAR(60) NULL,
  source ENUM('WhatsApp','Instagram','Facebook','Phone','Walk-in') DEFAULT 'WhatsApp',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (treatment_id) REFERENCES treatments(id),
  FOREIGN KEY (dentist_id) REFERENCES dentists(id),
  -- Double-booking protection at database level: one active appointment
  -- per dentist per date/time slot.
  UNIQUE KEY uniq_dentist_slot (dentist_id, appointment_date, appointment_time)
);

-- Staff notifications with acknowledgement tracking.
CREATE TABLE staff_notifications (
  id VARCHAR(20) PRIMARY KEY,
  staff_id VARCHAR(60) NOT NULL,
  type VARCHAR(60) NOT NULL,
  ref_id VARCHAR(20) NOT NULL,
  message TEXT NOT NULL,
  acknowledged_by VARCHAR(60) NULL,
  acknowledged_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (staff_id) REFERENCES staff(id)
);

CREATE TABLE reminders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  appointment_id VARCHAR(20) NOT NULL,
  send_on DATE NOT NULL,
  channel ENUM('WhatsApp','SMS') DEFAULT 'WhatsApp',
  message TEXT NOT NULL,
  sent_at TIMESTAMP NULL,
  FOREIGN KEY (appointment_id) REFERENCES appointments(id)
);

CREATE TABLE settings (
  setting_key VARCHAR(80) PRIMARY KEY,
  setting_value TEXT
);

INSERT INTO users (name,email,password_hash,role) VALUES
('Dr. Ayesha Khan','dentist@example.com','demo-hash','Dentist'),
('Front Desk','reception@example.com','demo-hash','Reception'),
('Clinic Manager','manager@example.com','demo-hash','Manager');

INSERT INTO treatments (id,name,category,price,duration_minutes,includes) VALUES
('checkup-cleaning','Checkup & Cleaning','General',5000,45,'Full oral examination, Scaling & polishing, Treatment plan'),
('root-canal','Root Canal Treatment','Endodontics',25000,60,'Digital X-ray, Painless rotary RCT, Temporary filling'),
('dental-implant','Dental Implant','Implants',120000,90,'3D assessment, Titanium implant, Healing cap, Follow-up visits'),
('braces','Braces / Orthodontics','Orthodontics',90000,60,'Orthodontic assessment, Metal braces, Monthly adjustments'),
('teeth-whitening','Teeth Whitening','Cosmetic',30000,60,'Shade assessment, Laser whitening session, After-care kit'),
('kids-dentistry','Kids Dentistry','General',4000,30,'Child-friendly checkup, Fluoride application, Parent guidance');

INSERT INTO dentists (id,name,speciality,chair,working_days,slots) VALUES
('dr-ayesha','Dr. Ayesha Khan','Implantologist','Chair 1','Mon,Tue,Wed,Thu,Fri,Sat','10:00,11:00,12:00,16:00,17:00,18:00,19:00'),
('dr-bilal','Dr. Bilal Ahmed','Orthodontist','Chair 2','Mon,Wed,Fri,Sat','11:00,12:00,17:00,18:00,19:00,20:00'),
('dr-sana','Dr. Sana Tariq','General & Kids Dentist','Chair 3','Tue,Thu,Sat','10:00,11:00,12:00,16:00,17:00');

INSERT INTO staff (id,name,channel) VALUES
('reception','Front Desk (Reception)','Dashboard + WhatsApp'),
('assistant-1','Dental Assistant — Chair 1','Dashboard'),
('manager','Clinic Manager','Dashboard + Email');

INSERT INTO enquiries (id,patient,phone,treatment_id,concern,source,status) VALUES
('ENQ-2027-2001','Usman Ghani','0300-4445566','root-canal','Severe pain in lower right molar since 2 days','WhatsApp','new'),
('ENQ-2027-2002','Hira Shahid','0321-8889900','teeth-whitening','Whitening before wedding next month','Instagram','replied');

INSERT INTO appointments (id,patient,phone,treatment_id,dentist_id,appointment_date,appointment_time,status,patient_acknowledged,staff_acknowledged_by,source) VALUES
('DNT-2027-3001','Ali Raza','0333-1112233','checkup-cleaning','dr-sana','2027-01-05','11:00','confirmed',1,'reception','WhatsApp'),
('DNT-2027-3002','Fatima Noor','0301-5556677','dental-implant','dr-ayesha','2027-01-05','17:00','booked',0,NULL,'Phone'),
('DNT-2027-3003','Hamza Iqbal','0345-7778899','braces','dr-bilal','2027-01-06','18:00','confirmed',1,'manager','Walk-in');

INSERT INTO staff_notifications (id,staff_id,type,ref_id,message,acknowledged_by,acknowledged_at) VALUES
('NTF-1','reception','new-enquiry','ENQ-2027-2001','New patient enquiry: Usman Ghani — Root Canal Treatment (severe pain). Please reply and offer earliest slot.',NULL,NULL),
('NTF-2','assistant-1','appointment-booked','DNT-2027-3002','New implant appointment: Fatima Noor with Dr. Ayesha Khan on 2027-01-05 at 17:00 (Chair 1). Please prepare implant kit.',NULL,NULL),
('NTF-3','reception','appointment-booked','DNT-2027-3001','Appointment confirmed: Ali Raza with Dr. Sana Tariq on 2027-01-05 at 11:00.','reception','2027-01-02 10:15:00');

INSERT INTO settings (setting_key,setting_value) VALUES
('clinicName','BrightSmile Dental Clinic'),
('currency','PKR'),
('reminderDaysBefore','1'),
('recallMonths','6');

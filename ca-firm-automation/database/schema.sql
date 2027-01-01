-- CA Firm Automation — MySQL schema + dummy data
CREATE DATABASE IF NOT EXISTS ca_firm; USE ca_firm;
CREATE TABLE users(id INT AUTO_INCREMENT PRIMARY KEY,email VARCHAR(120) UNIQUE,password_hash VARCHAR(255),name VARCHAR(120),role ENUM('Partner','Article Assistant','Client'));
CREATE TABLE clients(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(160),type VARCHAR(40),pan VARCHAR(10),gstin VARCHAR(15),phone VARCHAR(20),email VARCHAR(120));
CREATE TABLE compliance(id INT AUTO_INCREMENT PRIMARY KEY,client_id INT,kind ENUM('ITR','GST','TDS'),form VARCHAR(80),period VARCHAR(40),due_date DATE,status VARCHAR(40) DEFAULT 'Not Started',arn VARCHAR(40),FOREIGN KEY(client_id) REFERENCES clients(id));
CREATE TABLE leads(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(160),service VARCHAR(120),value DECIMAL(12,2),stage VARCHAR(40) DEFAULT 'New',source VARCHAR(40));
CREATE TABLE documents(id INT AUTO_INCREMENT PRIMARY KEY,client_id INT,name VARCHAR(200),kind VARCHAR(40),status VARCHAR(40) DEFAULT 'Missing',FOREIGN KEY(client_id) REFERENCES clients(id));
CREATE TABLE invoices(id INT AUTO_INCREMENT PRIMARY KEY,client_id INT,number VARCHAR(40) UNIQUE,amount DECIMAL(12,2),gst DECIMAL(12,2),status VARCHAR(40) DEFAULT 'Sent',FOREIGN KEY(client_id) REFERENCES clients(id));
CREATE TABLE chats(id INT AUTO_INCREMENT PRIMARY KEY,client_id INT,sender ENUM('firm','client'),message TEXT,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(client_id) REFERENCES clients(id));
INSERT INTO clients(name,type,pan,gstin) VALUES('Mehta Textiles Pvt Ltd','Company','AAECM1234F','27AAECM1234F1Z5'),('Rohan Mehta','Individual','BQPME4821K',NULL),('GreenLeaf Foods LLP','LLP','AAKFG7788P','29AAKFG7788P1Z2');
INSERT INTO compliance(client_id,kind,form,period,due_date,status) VALUES(1,'GST','GSTR-3B','Dec 2026',DATE_ADD(CURDATE(),INTERVAL 3 DAY),'Documents Pending'),(1,'TDS','TDS Payment (Challan 281)','Dec 2026',DATE_ADD(CURDATE(),INTERVAL 2 DAY),'Ready to File'),(2,'ITR','ITR-2','AY 2026-27',DATE_ADD(CURDATE(),INTERVAL 21 DAY),'Documents Pending');
INSERT INTO leads(name,service,value,stage,source) VALUES('Kavita Rao — Boutique Owner','GST Registration + Returns',18000,'New','WhatsApp'),('Sunrise Logistics','Monthly Bookkeeping + TDS',60000,'Proposal Sent','Referral');
INSERT INTO documents(client_id,name,kind,status) VALUES(1,'Dec sales register.xlsx','GST','Received'),(1,'Purchase invoices (Dec).pdf','GST','Missing');
INSERT INTO invoices(client_id,number,amount,gst,status) VALUES(1,'INV-2026-041',25000,4500,'Paid'),(3,'INV-2026-042',15000,2700,'Sent');

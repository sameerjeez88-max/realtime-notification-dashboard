-- Ecommerce Automation App — MySQL schema with dummy data
CREATE DATABASE IF NOT EXISTS ecommerce_automation; USE ecommerce_automation;
CREATE TABLE users(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),email VARCHAR(150) UNIQUE,password VARCHAR(255),role ENUM('Admin','Support','Customer'));
CREATE TABLE products(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(150),category VARCHAR(60),price DECIMAL(10,2),compare_at DECIMAL(10,2),rating DECIMAL(2,1));
CREATE TABLE product_sizes(id INT AUTO_INCREMENT PRIMARY KEY,product_id INT,size VARCHAR(20),stock INT DEFAULT 0,FOREIGN KEY(product_id) REFERENCES products(id));
CREATE TABLE orders(id VARCHAR(20) PRIMARY KEY,customer VARCHAR(100),items INT,total DECIMAL(10,2),status VARCHAR(30),city VARCHAR(60),eta VARCHAR(40));
CREATE TABLE abandoned_carts(id VARCHAR(20) PRIMARY KEY,customer VARCHAR(100),phone VARCHAR(30),items INT,value DECIMAL(10,2),hours_ago INT,recovered TINYINT DEFAULT 0);
CREATE TABLE conversations(id VARCHAR(20) PRIMARY KEY,channel VARCHAR(30),customer VARCHAR(100),message TEXT,assignee VARCHAR(100) NULL,status VARCHAR(20) DEFAULT 'Open');
INSERT INTO users(name,email,password,role) VALUES('Store Admin','admin@demo.store','demo1234','Admin'),('Support Agent','support@demo.store','demo1234','Support'),('Demo Customer','customer@demo.store','demo1234','Customer');
INSERT INTO products(name,category,price,compare_at,rating) VALUES('Premium Cotton Kurta','Fashion',3499,4999,4.8),('Running Shoes AirFlex','Footwear',7999,10999,4.7),('Wireless Earbuds Pro','Electronics',5499,7499,4.6);
INSERT INTO product_sizes(product_id,size,stock) VALUES(1,'S',12),(1,'M',20),(1,'L',8),(1,'XL',0),(2,'42',14),(2,'44',0),(3,'Standard',45);
INSERT INTO orders VALUES('ORD-1001','Ayesha Khan',2,8998,'Shipped','Lahore','Tomorrow'),('ORD-1002','Bilal Ahmed',1,7999,'Packed','Karachi','2 days');
INSERT INTO abandoned_carts VALUES('CART-21','Hira Shah','+92 300 1111111',2,12498,5,0),('CART-22','Ali Raza','+92 300 2222222',1,7999,26,0);
INSERT INTO conversations VALUES('MSG-1','WhatsApp','Ayesha Khan','Mera order kab deliver hoga?',NULL,'Open'),('MSG-2','Instagram','Bilal Ahmed','Size 42 available hai?','Support Agent','Open');

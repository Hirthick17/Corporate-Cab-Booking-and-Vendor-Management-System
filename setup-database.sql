-- Setup Database with Sample Data
-- Run this script to create the database and populate it with sample data

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS cab_dash;
USE cab_dash;

-- Drop existing tables if they exist
DROP TABLE IF EXISTS invoices;
DROP TABLE IF EXISTS company_vendors;
DROP TABLE IF EXISTS employee_bookings;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS drivers;
DROP TABLE IF EXISTS vehicles;
DROP TABLE IF EXISTS cab_data;

-- Create cab_data table for authentication
CREATE TABLE cab_data (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id VARCHAR(50) UNIQUE,
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('company', 'vendor', 'admin') NOT NULL,
    company_name VARCHAR(100),
    mobile_number VARCHAR(15),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create vehicles table
CREATE TABLE vehicles (
    vehicle_id INT AUTO_INCREMENT PRIMARY KEY,
    vehicle_type VARCHAR(50) NOT NULL,
    no_of_vehicles INT DEFAULT 1,
    availability BOOLEAN DEFAULT TRUE,
    vendor_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create drivers table
CREATE TABLE drivers (
    driver_id INT AUTO_INCREMENT PRIMARY KEY,
    driver_name VARCHAR(100) NOT NULL,
    mobile_number VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    address TEXT,
    employee_id VARCHAR(50),
    vendor_id INT,
    availability BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create bookings table with all required fields
CREATE TABLE bookings (
    booking_id VARCHAR(10) PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    pickup_location TEXT NOT NULL,
    drop_location TEXT NOT NULL,
    date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    status ENUM('Pending', 'Accepted', 'Declined', 'Completed', 'OpenMarket', 'Cancelled') DEFAULT 'Pending',
    email VARCHAR(100),
    mobile_number VARCHAR(15),
    vehicle VARCHAR(50),
    driver_id INT,
    vehicle_id INT,
    company_id VARCHAR(50),
    vendor_id INT,
    kilometers DECIMAL(10,2),
    base_fare DECIMAL(10,2),
    extra_charges DECIMAL(10,2),
    total_fare DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (driver_id) REFERENCES drivers(driver_id) ON DELETE SET NULL,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(vehicle_id) ON DELETE SET NULL
);

-- Create employee_bookings table for company-specific bookings
CREATE TABLE employee_bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id VARCHAR(10) NOT NULL,
    guest_name VARCHAR(100) NOT NULL,
    pickup_location TEXT NOT NULL,
    drop_location TEXT NOT NULL,
    date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    vehicle VARCHAR(50),
    status ENUM('Pending', 'Accepted', 'Declined', 'Completed', 'Cancelled') DEFAULT 'Pending',
    company_id VARCHAR(50),
    kilometers DECIMAL(10,2),
    base_fare DECIMAL(10,2),
    extra_charges DECIMAL(10,2),
    total_fare DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE
);

-- Create company_vendors table to connect companies with vendors
CREATE TABLE company_vendors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id VARCHAR(50) NOT NULL,
    vendor_id VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_company_vendor (company_id, vendor_id)
);

-- Create invoices table
CREATE TABLE invoices (
    invoice_id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id VARCHAR(10) NOT NULL,
    company_id VARCHAR(50),
    vendor_id VARCHAR(50),
    customer_name VARCHAR(100),
    pickup_location TEXT,
    drop_location TEXT,
    date DATE,
    start_time TIME,
    end_time TIME,
    kilometers DECIMAL(10,2),
    base_fare DECIMAL(10,2) DEFAULT 0,
    extra_charges DECIMAL(10,2) DEFAULT 0,
    total_fare DECIMAL(10,2),
    status ENUM('Pending', 'Paid', 'Overdue') DEFAULT 'Pending',
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    paid_at TIMESTAMP NULL,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE
);

-- Insert sample data for authentication (password is 'password123' hashed)
INSERT INTO cab_data (company_id, email, password, role, company_name, mobile_number) VALUES
('COMP001', 'company1@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'company', 'ABC Corporation', '+1234567890'),
('VEND001', 'vendor1@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'vendor', 'City Cabs', '+1234567891'),
('VEND002', 'vendor2@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'vendor', 'Metro Taxi', '+1234567892'),
('COMP002', 'techcorp@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'company', 'Tech Solutions Ltd', '+1234567893'),
('VEND003', 'premiumcabs@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'vendor', 'Premium Cabs', '+1234567894');

-- Insert sample vehicles data
INSERT INTO vehicles (vehicle_type, no_of_vehicles, availability, vendor_id) VALUES
('Sedan', 8, TRUE, 1),
('SUV', 5, TRUE, 1),
('Mini Bus', 3, TRUE, 1),
('Luxury Sedan', 4, TRUE, 2),
('SUV', 6, TRUE, 2),
('Mini Bus', 2, TRUE, 2),
('Sedan', 10, TRUE, 3),
('Luxury SUV', 3, TRUE, 3),
('Mini Bus', 4, TRUE, 3);

-- Insert sample drivers data
INSERT INTO drivers (driver_name, mobile_number, email, address, employee_id, vendor_id, availability) VALUES
('John Doe', '+1234567890', 'john.doe@citycabs.com', '123 Main Street, Downtown', 'EMP001', 1, TRUE),
('Jane Smith', '+1234567891', 'jane.smith@citycabs.com', '456 Oak Avenue, Midtown', 'EMP002', 1, TRUE),
('Mike Johnson', '+1234567892', 'mike.johnson@citycabs.com', '789 Pine Road, Uptown', 'EMP003', 1, TRUE),
('Sarah Wilson', '+1234567893', 'sarah.wilson@citycabs.com', '321 Elm Street, Downtown', 'EMP004', 1, TRUE),
('David Brown', '+1234567894', 'david.brown@citycabs.com', '654 Maple Drive, Midtown', 'EMP005', 1, TRUE),
('Lisa Davis', '+1234567895', 'lisa.davis@metrotaxi.com', '987 Cedar Lane, Downtown', 'EMP006', 2, TRUE),
('Robert Miller', '+1234567896', 'robert.miller@metrotaxi.com', '147 Birch Street, Uptown', 'EMP007', 2, TRUE),
('Emily Taylor', '+1234567897', 'emily.taylor@metrotaxi.com', '258 Spruce Avenue, Midtown', 'EMP008', 2, TRUE),
('James Anderson', '+1234567898', 'james.anderson@metrotaxi.com', '369 Willow Road, Downtown', 'EMP009', 2, TRUE),
('Maria Garcia', '+1234567899', 'maria.garcia@premiumcabs.com', '741 Ash Boulevard, Uptown', 'EMP010', 3, TRUE),
('Carlos Rodriguez', '+1234567800', 'carlos.rodriguez@premiumcabs.com', '852 Poplar Street, Midtown', 'EMP011', 3, TRUE),
('Ana Martinez', '+1234567801', 'ana.martinez@premiumcabs.com', '963 Sycamore Lane, Downtown', 'EMP012', 3, TRUE);

-- Insert sample bookings data
INSERT INTO bookings (booking_id, customer_name, pickup_location, drop_location, date, start_time, end_time, status, email, mobile_number, vehicle, driver_id, vehicle_id, company_id, vendor_id, kilometers, base_fare, extra_charges, total_fare) VALUES
('BK001', 'Alice Johnson', 'Airport Terminal 1', 'Downtown Business District', '2024-01-15', '09:00:00', '09:45:00', 'Completed', 'alice.johnson@email.com', '+1234567001', 'Sedan', 1, 1, 'COMP001', 1, 25.5, 255.00, 50.00, 305.00),
('BK002', 'Bob Smith', 'Central Station', 'Tech Park', '2024-01-15', '10:30:00', '11:15:00', 'Completed', 'bob.smith@email.com', '+1234567002', 'SUV', 2, 2, 'COMP001', 1, 18.2, 182.00, 30.00, 212.00),
('BK003', 'Carol Davis', 'Shopping Mall', 'Residential Area', '2024-01-15', '14:00:00', '14:30:00', 'Accepted', 'carol.davis@email.com', '+1234567003', 'Sedan', 3, 1, 'COMP002', 1, 12.8, 128.00, 20.00, 148.00),
('BK004', 'David Wilson', 'University Campus', 'Downtown', '2024-01-15', '16:00:00', '16:45:00', 'Pending', 'david.wilson@email.com', '+1234567004', 'SUV', 4, 2, 'COMP001', 1, 22.1, 221.00, 40.00, 261.00),
('BK005', 'Eva Brown', 'Hospital', 'Airport Terminal 2', '2024-01-15', '08:00:00', '08:50:00', 'Completed', 'eva.brown@email.com', '+1234567005', 'Luxury Sedan', 6, 4, 'COMP002', 2, 35.7, 357.00, 75.00, 432.00),
('BK006', 'Frank Miller', 'Business Center', 'Hotel District', '2024-01-15', '11:00:00', '11:35:00', 'Accepted', 'frank.miller@email.com', '+1234567006', 'Sedan', 7, 4, 'COMP001', 2, 15.3, 153.00, 25.00, 178.00),
('BK007', 'Grace Taylor', 'Residential Area', 'Shopping Center', '2024-01-15', '13:30:00', '14:00:00', 'OpenMarket', 'grace.taylor@email.com', '+1234567007', 'SUV', 8, 5, 'COMP002', 2, 19.8, 198.00, 35.00, 233.00),
('BK008', 'Henry Anderson', 'Tech Park', 'Airport Terminal 1', '2024-01-15', '07:30:00', '08:20:00', 'Completed', 'henry.anderson@email.com', '+1234567008', 'Luxury SUV', 10, 8, 'COMP001', 3, 28.4, 284.00, 60.00, 344.00),
('BK009', 'Ivy Garcia', 'Downtown', 'University Campus', '2024-01-15', '15:00:00', '15:40:00', 'Pending', 'ivy.garcia@email.com', '+1234567009', 'Sedan', 11, 7, 'COMP002', 3, 16.7, 167.00, 30.00, 197.00),
('BK010', 'Jack Martinez', 'Hotel District', 'Business Center', '2024-01-15', '12:00:00', '12:25:00', 'Accepted', 'jack.martinez@email.com', '+1234567010', 'SUV', 12, 8, 'COMP001', 3, 11.2, 112.00, 20.00, 132.00),
('BK011', 'Kate Rodriguez', 'Airport Terminal 2', 'Hospital', '2024-01-16', '09:15:00', '10:00:00', 'Pending', 'kate.rodriguez@email.com', '+1234567011', 'Luxury Sedan', 1, 4, 'COMP002', 2, 32.1, 321.00, 65.00, 386.00),
('BK012', 'Leo Thompson', 'Shopping Center', 'Tech Park', '2024-01-16', '10:45:00', '11:30:00', 'OpenMarket', 'leo.thompson@email.com', '+1234567012', 'Sedan', 2, 1, 'COMP001', 1, 20.5, 205.00, 40.00, 245.00),
('BK013', 'Maya White', 'University Campus', 'Downtown', '2024-01-16', '14:30:00', '15:10:00', 'Completed', 'maya.white@email.com', '+1234567013', 'SUV', 3, 2, 'COMP002', 1, 18.9, 189.00, 35.00, 224.00),
('BK014', 'Noah Clark', 'Business Center', 'Residential Area', '2024-01-16', '16:15:00', '16:50:00', 'Accepted', 'noah.clark@email.com', '+1234567014', 'Luxury SUV', 4, 8, 'COMP001', 3, 24.3, 243.00, 50.00, 293.00),
('BK015', 'Olivia Lewis', 'Hospital', 'Shopping Mall', '2024-01-16', '08:30:00', '09:15:00', 'Completed', 'olivia.lewis@email.com', '+1234567015', 'Sedan', 6, 4, 'COMP002', 2, 21.7, 217.00, 45.00, 262.00);

-- Insert sample employee bookings data
INSERT INTO employee_bookings (booking_id, guest_name, pickup_location, drop_location, date, start_time, end_time, vehicle, status, company_id, kilometers, base_fare, extra_charges, total_fare) VALUES
('BK001', 'Alice Johnson', 'Airport Terminal 1', 'Downtown Business District', '2024-01-15', '09:00:00', '09:45:00', 'Sedan', 'Completed', 'COMP001', 25.5, 255.00, 50.00, 305.00),
('BK002', 'Bob Smith', 'Central Station', 'Tech Park', '2024-01-15', '10:30:00', '11:15:00', 'SUV', 'Completed', 'COMP001', 18.2, 182.00, 30.00, 212.00),
('BK003', 'Carol Davis', 'Shopping Mall', 'Residential Area', '2024-01-15', '14:00:00', '14:30:00', 'Sedan', 'Accepted', 'COMP002', 12.8, 128.00, 20.00, 148.00),
('BK004', 'David Wilson', 'University Campus', 'Downtown', '2024-01-15', '16:00:00', '16:45:00', 'SUV', 'Pending', 'COMP001', 22.1, 221.00, 40.00, 261.00),
('BK005', 'Eva Brown', 'Hospital', 'Airport Terminal 2', '2024-01-15', '08:00:00', '08:50:00', 'Luxury Sedan', 'Completed', 'COMP002', 35.7, 357.00, 75.00, 432.00);

-- Insert sample company_vendors data
INSERT INTO company_vendors (company_id, vendor_id) VALUES
('COMP001', 'VEND001'),
('COMP001', 'VEND002'),
('COMP001', 'VEND003'),
('COMP002', 'VEND001'),
('COMP002', 'VEND003');

-- Insert sample invoices data
INSERT INTO invoices (booking_id, company_id, vendor_id, customer_name, pickup_location, drop_location, date, start_time, end_time, kilometers, base_fare, extra_charges, total_fare, status) VALUES
('BK001', 'COMP001', 'VEND001', 'Alice Johnson', 'Airport Terminal 1', 'Downtown Business District', '2024-01-15', '09:00:00', '09:45:00', 25.5, 255.00, 50.00, 305.00, 'Paid'),
('BK002', 'COMP001', 'VEND001', 'Bob Smith', 'Central Station', 'Tech Park', '2024-01-15', '10:30:00', '11:15:00', 18.2, 182.00, 30.00, 212.00, 'Paid'),
('BK005', 'COMP002', 'VEND002', 'Eva Brown', 'Hospital', 'Airport Terminal 2', '2024-01-15', '08:00:00', '08:50:00', 35.7, 357.00, 75.00, 432.00, 'Paid'),
('BK008', 'COMP001', 'VEND003', 'Henry Anderson', 'Tech Park', 'Airport Terminal 1', '2024-01-15', '07:30:00', '08:20:00', 28.4, 284.00, 60.00, 344.00, 'Pending'),
('BK013', 'COMP002', 'VEND001', 'Maya White', 'University Campus', 'Downtown', '2024-01-16', '14:30:00', '15:10:00', 18.9, 189.00, 35.00, 224.00, 'Pending'),
('BK015', 'COMP002', 'VEND002', 'Olivia Lewis', 'Hospital', 'Shopping Mall', '2024-01-16', '08:30:00', '09:15:00', 21.7, 217.00, 45.00, 262.00, 'Overdue');

-- Show all tables and sample data
SELECT 'Database setup completed successfully!' as status;
SELECT COUNT(*) as total_bookings FROM bookings;
SELECT COUNT(*) as total_drivers FROM drivers;
SELECT COUNT(*) as total_vehicles FROM vehicles;
SELECT COUNT(*) as total_invoices FROM invoices; 
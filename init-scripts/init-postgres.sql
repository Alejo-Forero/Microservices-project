CREATE DATABASE IF NOT EXISTS customerdb;

-- Connect to customerdb
\c customerdb;

-- Create Customer table
CREATE TABLE IF NOT EXISTS customer (
    document VARCHAR(255) PRIMARY KEY,
    firstname VARCHAR(255) NOT NULL,
    lastname VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    phone VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Users table for Login service
CREATE TABLE IF NOT EXISTS users (
    customer_id VARCHAR(255) PRIMARY KEY,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_customer_email ON customer(email);
CREATE INDEX idx_customer_phone ON customer(phone);

-- Insert sample data (optional)
INSERT INTO customer (document, firstname, lastname, address, phone, email) 
VALUES 
    ('1234567890', 'John', 'Doe', '123 Main St', '555-0101', 'john.doe@email.com'),
    ('0987654321', 'Jane', 'Smith', '456 Oak Ave', '555-0102', 'jane.smith@email.com')
ON CONFLICT DO NOTHING;
-- DOrSU CampusMart MySQL Schema (Activity 6)
-- Entities: users (1) ---> (many) listings via listings.owner_id FK

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(191) NOT NULL UNIQUE,
  department VARCHAR(80) NOT NULL DEFAULT 'DOrSU Student',
  role ENUM('student', 'admin') NOT NULL DEFAULT 'student',
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS listings (
  id VARCHAR(32) PRIMARY KEY,
  owner_id INT NOT NULL,
  title VARCHAR(80) NOT NULL,
  category VARCHAR(40) NOT NULL,
  price INT NOT NULL,
  item_condition VARCHAR(30) NOT NULL,
  pickup_location VARCHAR(120) NOT NULL,
  pickup_date DATE NOT NULL,
  posted_date DATE NOT NULL,
  image VARCHAR(255) NOT NULL,
  image_alt VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_listings_owner
    FOREIGN KEY (owner_id) REFERENCES users(id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

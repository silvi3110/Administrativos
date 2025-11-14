-- BRISA Database Schema
-- MySQL 8.0+

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS brisa_db;
USE brisa_db;

-- Tabla de Profesores
CREATE TABLE IF NOT EXISTS profesores (
    id VARCHAR(36) PRIMARY KEY,
    nombre_completo VARCHAR(255) NOT NULL,
    correo VARCHAR(255) NOT NULL UNIQUE,
    telefono VARCHAR(50),
    anos_experiencia INT DEFAULT 0,
    estado ENUM('Activo', 'Inactivo') DEFAULT 'Activo',
    materia_principal VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_correo (correo),
    INDEX idx_estado (estado)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de Carga Horaria (para profesores)
CREATE TABLE IF NOT EXISTS carga_horaria (
    id VARCHAR(36) PRIMARY KEY,
    profesor_id VARCHAR(36) NOT NULL,
    materia VARCHAR(100) NOT NULL,
    dia ENUM('Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado') NOT NULL,
    curso VARCHAR(20) NOT NULL,
    paralelo VARCHAR(5) NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin TIME NOT NULL,
    horas_semana DECIMAL(4,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (profesor_id) REFERENCES profesores(id) ON DELETE CASCADE,
    INDEX idx_profesor (profesor_id),
    INDEX idx_materia (materia)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de Administrativos
CREATE TABLE IF NOT EXISTS administrativos (
    id VARCHAR(36) PRIMARY KEY,
    nombre_completo VARCHAR(255) NOT NULL,
    correo VARCHAR(255) NOT NULL UNIQUE,
    telefono VARCHAR(50),
    anos_experiencia INT DEFAULT 0,
    estado ENUM('Activo', 'Inactivo') DEFAULT 'Activo',
    cargo_principal VARCHAR(255) NOT NULL,
    horas_semana INT DEFAULT 40,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_correo (correo),
    INDEX idx_estado (estado),
    INDEX idx_cargo (cargo_principal)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de Departamentos (relación muchos a muchos con administrativos)
CREATE TABLE IF NOT EXISTS administrativos_departamentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    administrativo_id VARCHAR(36) NOT NULL,
    departamento VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (administrativo_id) REFERENCES administrativos(id) ON DELETE CASCADE,
    UNIQUE KEY unique_admin_depto (administrativo_id, departamento),
    INDEX idx_administrativo (administrativo_id),
    INDEX idx_departamento (departamento)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

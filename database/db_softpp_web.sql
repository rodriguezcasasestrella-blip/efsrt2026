-- SISTEMA DE GESTIÓN DE EFSRT / IESTP "A.A.C.D." - HUANCAYO

DROP DATABASE IF EXISTS `db_softpp_web`;
CREATE DATABASE `db_softpp_web` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `db_softpp_web`;

-- 1. CONTROL DE IDENTIDAD Y ACCESOS
CREATE TABLE `usuarios` (
  `id_usuario` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `rol` ENUM(
    'Administrador', 
    'Coordinador', 
    'Docente Supervisor', 
    'Supervisor de Empresa', 
    'Unidad Academica', 
    'Estudiante'
  ) NOT NULL,
  `correo` VARCHAR(100) NOT NULL UNIQUE,
  `estado` TINYINT(1) DEFAULT 1 COMMENT '1 = Activo, 0 = Inactivo/Pendiente',
  `primer_ingreso` TINYINT(1) NOT NULL DEFAULT 1 COMMENT '1 = Primer ingreso (pide cambio clave), 0 = Ya ingresó',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. CATÁLOGO ACADÉMICO MULTIPROGRAMA (9 CARRERAS)
CREATE TABLE `programas_estudio` (
  `id_programa` INT AUTO_INCREMENT PRIMARY KEY,
  `codigo_programa` VARCHAR(20) NOT NULL UNIQUE,
  `nombre_programa` VARCHAR(150) NOT NULL UNIQUE,
  `estado` TINYINT(1) DEFAULT 1 COMMENT '1 = Activo, 0 = Inactivo'
) ENGINE=InnoDB;

CREATE TABLE `modulos` (
  `id_modulo` INT AUTO_INCREMENT PRIMARY KEY,
  `id_programa` INT NOT NULL,
  `numero_modulo` VARCHAR(10) NOT NULL COMMENT 'Ej: I, II, III',
  `nombre_modulo` VARCHAR(200) NOT NULL,
  `horas_requeridas` INT NOT NULL DEFAULT 128,
  CONSTRAINT `uq_programa_modulo` UNIQUE (`id_programa`, `numero_modulo`),
  FOREIGN KEY (`id_programa`) REFERENCES `programas_estudio` (`id_programa`) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE `unidades_competencia` (
  `id_uc` INT AUTO_INCREMENT PRIMARY KEY,
  `id_modulo` INT NOT NULL,
  `codigo_uc` VARCHAR(20) NOT NULL COMMENT 'Ej: UC1, UC2',
  `descripcion_uc` TEXT NOT NULL,
  FOREIGN KEY (`id_modulo`) REFERENCES `modulos` (`id_modulo`) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE `indicadores_logro` (
  `id_indicador` INT AUTO_INCREMENT PRIMARY KEY,
  `id_uc` INT NOT NULL,
  `codigo_indicador` VARCHAR(20) NOT NULL COMMENT 'Ej: IL1, IL2',
  `descripcion_indicador` TEXT NOT NULL,
  FOREIGN KEY (`id_uc`) REFERENCES `unidades_competencia` (`id_uc`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. ACTORES DEL PROCESO (ALUMNOS, DOCENTES, EMPRESAS, SUPERVISORES)
CREATE TABLE `alumnos` (
  `id_alumno` INT AUTO_INCREMENT PRIMARY KEY,
  `id_usuario` INT NOT NULL UNIQUE,
  `id_programa` INT NOT NULL,
  `codigo_estudiante` VARCHAR(20) NOT NULL UNIQUE,
  `dni` VARCHAR(15) NOT NULL UNIQUE,
  `nombres` VARCHAR(100) NOT NULL,
  `apellidos` VARCHAR(100) NOT NULL,
  `periodo_academico` VARCHAR(10) NOT NULL,
  `turno` ENUM('Diurno', 'Vespertino') DEFAULT 'Diurno',
  FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE,
  FOREIGN KEY (`id_programa`) REFERENCES `programas_estudio` (`id_programa`)
) ENGINE=InnoDB;

CREATE TABLE `docentes` (
  `id_docente` INT AUTO_INCREMENT PRIMARY KEY,
  `id_usuario` INT NOT NULL UNIQUE,
  `id_programa` INT NOT NULL COMMENT 'Programa de estudios al que pertenece el docente',
  `codigo_docente` VARCHAR(20) NOT NULL UNIQUE,
  `dni` VARCHAR(15) NOT NULL UNIQUE,
  `nombres` VARCHAR(100) NOT NULL,
  `apellidos` VARCHAR(100) NOT NULL,
  FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE,
  FOREIGN KEY (`id_programa`) REFERENCES `programas_estudio` (`id_programa`)
) ENGINE=InnoDB;

CREATE TABLE `empresas` (
  `id_empresa` INT AUTO_INCREMENT PRIMARY KEY,
  `ruc` VARCHAR(20) NOT NULL UNIQUE,
  `razon_social` VARCHAR(150) NOT NULL,
  `direccion` VARCHAR(255) DEFAULT NULL,
  `telefono` VARCHAR(20) DEFAULT NULL,
  `correo_empresa` VARCHAR(100) DEFAULT NULL,
  `representante` VARCHAR(100) DEFAULT NULL,
  `estado_convenio` ENUM('Vigente', 'Vencido') DEFAULT 'Vigente'
) ENGINE=InnoDB;

CREATE TABLE `supervisores_empresa` (
  `id_supervisor` INT AUTO_INCREMENT PRIMARY KEY,
  `id_usuario` INT NOT NULL UNIQUE,
  `id_empresa` INT NOT NULL,
  `dni` VARCHAR(15) NOT NULL UNIQUE,
  `nombres` VARCHAR(100) NOT NULL,
  `apellidos` VARCHAR(100) NOT NULL,
  `cargo` VARCHAR(100) NOT NULL,
  FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE,
  FOREIGN KEY (`id_empresa`) REFERENCES `empresas` (`id_empresa`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. EXPEDIENTES DE PRÁCTICAS (FÓLDER DE EFSRT)
CREATE TABLE `practicantes` (
  `id_practicante` INT AUTO_INCREMENT PRIMARY KEY,
  `id_alumno` INT NOT NULL,
  `id_docente` INT NOT NULL,
  `id_empresa` INT NOT NULL,
  `id_supervisor` INT NULL,
  `id_modulo` INT NOT NULL,
  `area_ejecucion` VARCHAR(150) DEFAULT NULL COMMENT 'Ej: Oficina de Tecnologías de la Información',
  `fecha_inicio` DATE NOT NULL,
  `fecha_fin` DATE DEFAULT NULL,
  `horas_certificadas` DECIMAL(5,2) DEFAULT 0.00,
  `estado_folder` ENUM('Pendiente', 'Validado', 'Observado') DEFAULT 'Pendiente',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  CONSTRAINT `uq_alumno_modulo_efsrt` UNIQUE (`id_alumno`, `id_modulo`),
  FOREIGN KEY (`id_alumno`) REFERENCES `alumnos` (`id_alumno`) ON DELETE CASCADE,
  FOREIGN KEY (`id_docente`) REFERENCES `docentes` (`id_docente`),
  FOREIGN KEY (`id_empresa`) REFERENCES `empresas` (`id_empresa`),
  FOREIGN KEY (`id_supervisor`) REFERENCES `supervisores_empresa` (`id_supervisor`) ON DELETE SET NULL,
  FOREIGN KEY (`id_modulo`) REFERENCES `modulos` (`id_modulo`)
) ENGINE=InnoDB;

-- 5. CONTROL DE ASISTENCIA Y ACTIVIDADES DIARIAS (128 HORAS)
CREATE TABLE `asistencias_efsrt` (
  `id_asistencia` INT AUTO_INCREMENT PRIMARY KEY,
  `id_practicante` INT NOT NULL,
  `fecha` DATE NOT NULL,
  `hora_entrada` TIME NOT NULL,
  `hora_salida` TIME NOT NULL,
  `horas_sesion` DECIMAL(4,2) NOT NULL,
  `actividades` TEXT NOT NULL,
  `visto_bueno` TINYINT(1) DEFAULT 0 COMMENT '0 = Pendiente, 1 = Validado',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_practicante`) REFERENCES `practicantes` (`id_practicante`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. CONTROL DE EVALUACIONES UNIFICADO (FICHA DE 100 PUNTOS - 25 INDICADORES)
CREATE TABLE `calificaciones` (
  `id_calificacion` INT AUTO_INCREMENT PRIMARY KEY,
  `id_practicante` INT NOT NULL UNIQUE,
  `puntaje_ficha_100` DECIMAL(5,2) NOT NULL CHECK (`puntaje_ficha_100` >= 0.00 AND `puntaje_ficha_100` <= 100.00),
  `detalle_indicadores` JSON NULL,
  `nota_final_vigesimal` DECIMAL(4,2) NOT NULL DEFAULT 0.00,
  `escala_literal` ENUM('A', 'B', 'C', 'D') NOT NULL DEFAULT 'D',
  `apreciacion_final` VARCHAR(30) NOT NULL DEFAULT 'Deficiente',
  `resultado` ENUM('Aprobado', 'Desaprobado') NOT NULL,
  `observaciones_supervisor` TEXT NULL,
  `fecha_registro` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_practicante`) REFERENCES `practicantes` (`id_practicante`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================================================================
-- DATOS INICIALES (SEED DATA)
-- =========================================================================

-- 1. Insertar los 9 Programas de Estudios del IESTP "A.A.C.D." - Huancayo
INSERT INTO `programas_estudio` (`codigo_programa`, `nombre_programa`) VALUES 
('AA', 'Asistencia Administrativa'),
('DPW', 'Diseño y Programación Web'),
('EI', 'Electricidad Industrial'),
('ELI', 'Electrónica Industrial'),
('MMP', 'Mantenimiento de Maquinaria Pesada'),
('MPI', 'Mecánica de Producción Industrial'),
('MA', 'Mecatrónica Automotriz'),
('MET', 'Metalurgia'),
('TAQ', 'Tecnología de Análisis Químico');

-- 2. Insertar Módulos de ejemplo para Diseño y Programación Web (id_programa = 2)
INSERT INTO `modulos` (`id_programa`, `numero_modulo`, `nombre_modulo`, `horas_requeridas`) VALUES 
(2, 'I', 'Diseño Web y Aplicaciones Multimedia', 128),
(2, 'II', 'Desarrollo de Software y Gestión de Base de Datos', 128),
(2, 'III', 'Gestión de Aplicaciones para Internet y Producción Multimedia', 128);

-- 3. Insertar Usuario Administrador por defecto
-- Usuario: admin | Contraseña: 21133450 (Encriptada automáticamente en SHA-256)
INSERT INTO `usuarios` (`username`, `password_hash`, `rol`, `correo`, `estado`, `primer_ingreso`) VALUES 
(
  'admin', 
  SHA2('21133450', 256), 
  'Administrador', 
  'aula.shepherd@gmail.com', 
  1, 
  0
);


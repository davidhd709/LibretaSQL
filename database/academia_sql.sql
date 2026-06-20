-- =============================================================
--  ACADEMIA SQL — Base de datos de práctica
--  Versión: 1.0  |  Motor: MySQL 8+
--  Descripción: Base de datos diseñada para practicar todos los
--  conceptos de SQL desde básico hasta avanzado.
-- =============================================================

DROP DATABASE IF EXISTS academia_sql;
CREATE DATABASE academia_sql
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE academia_sql;

-- -------------------------------------------------------------
-- TABLA: departamentos
-- -------------------------------------------------------------
CREATE TABLE departamentos (
  departamento_id   INT           AUTO_INCREMENT PRIMARY KEY,
  nombre            VARCHAR(100)  NOT NULL UNIQUE,
  descripcion       VARCHAR(255),
  presupuesto       DECIMAL(12,2) DEFAULT 0.00,
  ciudad            VARCHAR(100)
);

-- -------------------------------------------------------------
-- TABLA: empleados
-- -------------------------------------------------------------
CREATE TABLE empleados (
  empleado_id       INT           AUTO_INCREMENT PRIMARY KEY,
  nombre            VARCHAR(100)  NOT NULL,
  apellido          VARCHAR(100)  NOT NULL,
  email             VARCHAR(150)  NOT NULL UNIQUE,
  departamento_id   INT,
  salario           DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  fecha_contrato    DATE          NOT NULL,
  cargo             VARCHAR(100),
  activo            TINYINT(1)    NOT NULL DEFAULT 1,
  FOREIGN KEY (departamento_id) REFERENCES departamentos(departamento_id)
);

-- -------------------------------------------------------------
-- TABLA: categorias
-- -------------------------------------------------------------
CREATE TABLE categorias (
  categoria_id      INT           AUTO_INCREMENT PRIMARY KEY,
  nombre            VARCHAR(100)  NOT NULL UNIQUE,
  descripcion       VARCHAR(255)
);

-- -------------------------------------------------------------
-- TABLA: profesores
-- -------------------------------------------------------------
CREATE TABLE profesores (
  profesor_id       INT           AUTO_INCREMENT PRIMARY KEY,
  nombre            VARCHAR(100)  NOT NULL,
  apellido          VARCHAR(100)  NOT NULL,
  email             VARCHAR(150)  NOT NULL UNIQUE,
  especialidad      VARCHAR(150),
  salario           DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  fecha_contrato    DATE
);

-- -------------------------------------------------------------
-- TABLA: cursos
-- -------------------------------------------------------------
CREATE TABLE cursos (
  curso_id          INT           AUTO_INCREMENT PRIMARY KEY,
  nombre            VARCHAR(200)  NOT NULL,
  descripcion       TEXT,
  categoria_id      INT,
  profesor_id       INT,
  precio            DECIMAL(8,2)  NOT NULL DEFAULT 0.00,
  nivel             ENUM('Básico','Intermedio','Avanzado') DEFAULT 'Básico',
  duracion_horas    INT           DEFAULT 0,
  activo            TINYINT(1)    NOT NULL DEFAULT 1,
  fecha_creacion    DATE,
  FOREIGN KEY (categoria_id) REFERENCES categorias(categoria_id),
  FOREIGN KEY (profesor_id)  REFERENCES profesores(profesor_id)
);

-- -------------------------------------------------------------
-- TABLA: estudiantes
-- -------------------------------------------------------------
CREATE TABLE estudiantes (
  estudiante_id     INT           AUTO_INCREMENT PRIMARY KEY,
  nombre            VARCHAR(100)  NOT NULL,
  apellido          VARCHAR(100)  NOT NULL,
  email             VARCHAR(150)  NOT NULL UNIQUE,
  fecha_nacimiento  DATE,
  ciudad            VARCHAR(100),
  carrera           VARCHAR(150),
  fecha_registro    DATE          NOT NULL
);

-- -------------------------------------------------------------
-- TABLA: inscripciones
-- -------------------------------------------------------------
CREATE TABLE inscripciones (
  inscripcion_id    INT           AUTO_INCREMENT PRIMARY KEY,
  estudiante_id     INT           NOT NULL,
  curso_id          INT           NOT NULL,
  fecha_inscripcion DATE          NOT NULL,
  calificacion      DECIMAL(4,2),
  estado            ENUM('Activo','Completado','Abandonado') DEFAULT 'Activo',
  FOREIGN KEY (estudiante_id) REFERENCES estudiantes(estudiante_id),
  FOREIGN KEY (curso_id)      REFERENCES cursos(curso_id)
);

-- -------------------------------------------------------------
-- TABLA: clientes
-- -------------------------------------------------------------
CREATE TABLE clientes (
  cliente_id        INT           AUTO_INCREMENT PRIMARY KEY,
  nombre            VARCHAR(100)  NOT NULL,
  apellido          VARCHAR(100)  NOT NULL,
  email             VARCHAR(150)  NOT NULL UNIQUE,
  telefono          VARCHAR(20),
  ciudad            VARCHAR(100),
  fecha_registro    DATE          NOT NULL
);

-- -------------------------------------------------------------
-- TABLA: productos
-- -------------------------------------------------------------
CREATE TABLE productos (
  producto_id       INT           AUTO_INCREMENT PRIMARY KEY,
  nombre            VARCHAR(200)  NOT NULL,
  descripcion       TEXT,
  precio            DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  categoria_id      INT,
  stock             INT           NOT NULL DEFAULT 0,
  activo            TINYINT(1)    NOT NULL DEFAULT 1,
  FOREIGN KEY (categoria_id) REFERENCES categorias(categoria_id)
);

-- -------------------------------------------------------------
-- TABLA: ventas
-- -------------------------------------------------------------
CREATE TABLE ventas (
  venta_id          INT           AUTO_INCREMENT PRIMARY KEY,
  cliente_id        INT           NOT NULL,
  empleado_id       INT,
  fecha_venta       DATE          NOT NULL,
  total             DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  estado            ENUM('Pendiente','Pagada','Cancelada') DEFAULT 'Pendiente',
  FOREIGN KEY (cliente_id)  REFERENCES clientes(cliente_id),
  FOREIGN KEY (empleado_id) REFERENCES empleados(empleado_id)
);

-- -------------------------------------------------------------
-- TABLA: detalle_ventas
-- -------------------------------------------------------------
CREATE TABLE detalle_ventas (
  detalle_id        INT           AUTO_INCREMENT PRIMARY KEY,
  venta_id          INT           NOT NULL,
  producto_id       INT           NOT NULL,
  cantidad          INT           NOT NULL DEFAULT 1,
  precio_unitario   DECIMAL(10,2) NOT NULL,
  subtotal          DECIMAL(12,2) GENERATED ALWAYS AS (cantidad * precio_unitario) STORED,
  FOREIGN KEY (venta_id)    REFERENCES ventas(venta_id),
  FOREIGN KEY (producto_id) REFERENCES productos(producto_id)
);

-- =============================================================
--  DATOS DE PRUEBA
-- =============================================================

-- Departamentos
INSERT INTO departamentos (nombre, descripcion, presupuesto, ciudad) VALUES
('Tecnología',      'Departamento de desarrollo e infraestructura',  850000.00, 'Bogotá'),
('Ventas',          'Departamento comercial y atención al cliente',   600000.00, 'Medellín'),
('Recursos Humanos','Gestión del personal y contrataciones',          400000.00, 'Bogotá'),
('Marketing',       'Estrategias de marca y publicidad',              500000.00, 'Cali'),
('Finanzas',        'Control de presupuesto y contabilidad',          700000.00, 'Bogotá'),
('Operaciones',     'Logística y gestión de procesos',                450000.00, 'Barranquilla');

-- Empleados
INSERT INTO empleados (nombre, apellido, email, departamento_id, salario, fecha_contrato, cargo) VALUES
('Carlos',    'Ramírez',  'c.ramirez@academia.co',   1, 5500000.00, '2020-03-15', 'Desarrollador Senior'),
('Ana',       'Torres',   'a.torres@academia.co',    1, 4800000.00, '2021-06-01', 'Desarrolladora Frontend'),
('Luis',      'Gómez',    'l.gomez@academia.co',     2, 3800000.00, '2019-11-20', 'Ejecutivo de Ventas'),
('María',     'López',    'm.lopez@academia.co',     2, 3600000.00, '2022-01-10', 'Ejecutiva de Ventas'),
('Pedro',     'Martínez', 'p.martinez@academia.co',  3, 4200000.00, '2018-07-05', 'Jefe de RRHH'),
('Sofía',     'Herrera',  's.herrera@academia.co',   4, 4500000.00, '2021-03-22', 'Analista de Marketing'),
('Andrés',    'Vargas',   'a.vargas@academia.co',    5, 5200000.00, '2017-09-14', 'Contador Senior'),
('Valentina', 'Cruz',     'v.cruz@academia.co',      1, 5800000.00, '2016-05-30', 'Arquitecta de Software'),
('Diego',     'Medina',   'd.medina@academia.co',    6, 3500000.00, '2023-02-01', 'Coordinador de Logística'),
('Camila',    'Parra',    'c.parra@academia.co',     4, 4100000.00, '2022-08-15', 'Diseñadora Gráfica'),
('Roberto',   'Silva',    'r.silva@academia.co',     2, 3900000.00, '2020-10-05', 'Gerente de Ventas'),
('Laura',     'Jiménez',  'l.jimenez@academia.co',   3, 3700000.00, '2021-12-01', 'Analista de RRHH'),
('Felipe',    'Morales',  'f.morales@academia.co',   1, 5100000.00, '2019-04-18', 'Desarrollador Backend'),
('Isabel',    'Castillo', 'i.castillo@academia.co',  5, 4900000.00, '2018-11-25', 'Directora Financiera'),
('Sebastián', 'Rojas',    's.rojas@academia.co',     6, 3600000.00, '2023-06-10', 'Analista de Operaciones');

-- Categorías
INSERT INTO categorias (nombre, descripcion) VALUES
('Bases de Datos',    'Cursos sobre SQL, NoSQL y modelado de datos'),
('Programación',      'Cursos de lenguajes de programación y algoritmos'),
('Diseño Web',        'Cursos de HTML, CSS, JavaScript y frameworks'),
('Data Science',      'Cursos de análisis de datos, estadística y machine learning'),
('Redes',             'Cursos de redes y ciberseguridad'),
('Cloud Computing',   'Cursos de servicios en la nube: AWS, Azure, GCP'),
('Electrónica',       'Cursos de electrónica y hardware');

-- Profesores
INSERT INTO profesores (nombre, apellido, email, especialidad, salario, fecha_contrato) VALUES
('Daniela',  'Ríos',     'd.rios@academia.co',     'Bases de Datos y SQL',            6500000.00, '2018-01-15'),
('Mauricio', 'Blanco',   'm.blanco@academia.co',   'Python y Machine Learning',       7000000.00, '2017-03-10'),
('Patricia', 'Vega',     'p.vega@academia.co',     'Desarrollo Web Frontend',         5800000.00, '2019-07-20'),
('Javier',   'Navarro',  'j.navarro@academia.co',  'Redes y Ciberseguridad',          6200000.00, '2020-01-08'),
('Lucía',    'Pedraza',  'l.pedraza@academia.co',  'Cloud Computing y DevOps',        6800000.00, '2018-09-01'),
('Héctor',   'Salinas',  'h.salinas@academia.co',  'Java y Arquitectura de Software', 7200000.00, '2016-05-14'),
('Carolina', 'Fuentes',  'c.fuentes@academia.co',  'Data Science y Big Data',         7500000.00, '2019-02-25');

-- Cursos
INSERT INTO cursos (nombre, descripcion, categoria_id, profesor_id, precio, nivel, duracion_horas, fecha_creacion) VALUES
('SQL desde Cero',               'Aprende SQL desde los fundamentos hasta consultas avanzadas',          1, 1,  89000, 'Básico',      20, '2022-01-10'),
('MySQL Avanzado',               'Optimización, stored procedures y triggers en MySQL',                  1, 1, 149000, 'Avanzado',    35, '2022-03-15'),
('Python para Data Science',     'Análisis de datos con Python, Pandas y Matplotlib',                   4, 2, 129000, 'Intermedio',  40, '2021-09-01'),
('Machine Learning con Python',  'Algoritmos de ML supervisados y no supervisados',                     4, 2, 199000, 'Avanzado',    60, '2022-06-20'),
('Diseño Web Moderno',           'HTML5, CSS3, JavaScript moderno y diseño responsive',                 3, 3,  79000, 'Básico',      25, '2021-11-05'),
('React desde Cero',             'Componentes, hooks, estado y manejo de APIs en React',                3, 3, 119000, 'Intermedio',  45, '2022-08-10'),
('Redes para Principiantes',     'Fundamentos de redes, TCP/IP y protocolos',                           5, 4,  69000, 'Básico',      18, '2022-02-14'),
('AWS Cloud Practitioner',       'Introducción a los servicios de Amazon Web Services',                 6, 5, 159000, 'Básico',      30, '2023-01-20'),
('Bases de Datos NoSQL',         'MongoDB, Redis y modelado de datos no relacionales',                  1, 1, 109000, 'Intermedio',  28, '2023-04-05'),
('Java Backend con Spring',      'APIs REST con Spring Boot, seguridad y base de datos',                2, 6, 169000, 'Avanzado',    55, '2022-11-15'),
('Data Engineering con Spark',   'Pipelines de datos, PySpark y procesamiento distribuido',             4, 7, 219000, 'Avanzado',    70, '2023-07-01'),
('JavaScript ES6+',              'Fundamentos modernos de JavaScript y programación funcional',          3, 3,  89000, 'Básico',      22, '2021-06-12'),
('PostgreSQL Profesional',       'Consultas avanzadas, índices y optimización en PostgreSQL',           1, 1, 139000, 'Intermedio',  32, '2023-03-18'),
('Ciberseguridad Básica',        'Fundamentos de seguridad informática y buenas prácticas',             5, 4,  89000, 'Básico',      20, '2022-07-30'),
('Google Cloud con BigQuery',    'Análisis de datos masivos en Google Cloud con BigQuery',              6, 5, 189000, 'Avanzado',    48, '2023-09-10');

-- Estudiantes
INSERT INTO estudiantes (nombre, apellido, email, fecha_nacimiento, ciudad, carrera, fecha_registro) VALUES
('Juan',      'Pérez',     'j.perez@mail.com',     '2000-05-14', 'Bogotá',       'Ingeniería de Sistemas', '2022-01-15'),
('Luisa',     'Fernández', 'l.fernandez@mail.com', '1999-11-30', 'Medellín',     'Ciencia de Datos',       '2022-02-03'),
('Tomás',     'García',    't.garcia@mail.com',    '2001-03-22', 'Cali',         'Ingeniería de Sistemas', '2022-01-20'),
('Andrea',    'Muñoz',     'a.munoz@mail.com',     '1998-07-08', 'Bogotá',       'Estadística',            '2022-03-10'),
('Ricardo',   'Ospina',    'r.ospina@mail.com',    '2002-01-17', 'Barranquilla', 'Matemáticas',            '2022-04-05'),
('Natalia',   'Giraldo',   'n.giraldo@mail.com',   '1997-09-25', 'Bogotá',       'Administración',         '2022-05-18'),
('Santiago',  'Arias',     's.arias@mail.com',     '2000-12-03', 'Pereira',      'Ingeniería de Sistemas', '2022-06-01'),
('Mariana',   'Cano',      'm.cano@mail.com',      '1999-06-19', 'Manizales',    'Ciencia de Datos',       '2022-07-14'),
('Julián',    'Suárez',    'j.suarez@mail.com',    '2001-08-11', 'Bogotá',       'Economía',               '2022-08-22'),
('Valentina', 'Reyes',     'v.reyes@mail.com',     '1998-04-02', 'Cali',         'Ingeniería de Sistemas', '2022-09-05'),
('Camilo',    'Castro',    'c.castro@mail.com',    '2002-10-28', 'Medellín',     'Ciencia de Datos',       '2023-01-10'),
('Daniela',   'Molina',    'd.molina@mail.com',    '1997-02-14', 'Bogotá',       'Estadística',            '2023-02-20'),
('Esteban',   'Aguilar',   'e.aguilar@mail.com',   '2000-07-07', 'Cartagena',    'Ingeniería Industrial',  '2023-03-15'),
('Paula',     'Ríos',      'p.rios@mail.com',      '1999-03-30', 'Bogotá',       'Diseño Gráfico',         '2023-04-01'),
('Nicolás',   'Vargas',    'n.vargas@mail.com',    '2001-11-15', 'Bucaramanga',  'Ingeniería de Sistemas', '2023-05-20');

-- Inscripciones
INSERT INTO inscripciones (estudiante_id, curso_id, fecha_inscripcion, calificacion, estado) VALUES
( 1,  1, '2022-02-01',  9.5, 'Completado'),
( 1,  3, '2022-05-10',  8.8, 'Completado'),
( 2,  1, '2022-02-15',  7.2, 'Completado'),
( 2,  3, '2022-06-01',  9.1, 'Completado'),
( 2,  4, '2022-09-20',  8.5, 'Completado'),
( 3,  1, '2022-03-01',  6.8, 'Completado'),
( 3,  5, '2022-07-14',  9.0, 'Completado'),
( 4,  3, '2022-04-10',  9.8, 'Completado'),
( 4,  4, '2022-10-05',  9.5, 'Activo'),
( 5,  1, '2022-05-20',  5.5, 'Abandonado'),
( 5,  7, '2022-08-11',  8.0, 'Completado'),
( 6,  5, '2022-06-15',  7.5, 'Completado'),
( 6,  6, '2022-11-20',  8.2, 'Activo'),
( 7,  1, '2022-07-01',  9.2, 'Completado'),
( 7,  2, '2023-01-10',  8.7, 'Activo'),
( 8,  3, '2022-08-05',  9.6, 'Completado'),
( 8,  4, '2023-02-01',  9.3, 'Activo'),
( 9,  8, '2022-09-10',  7.8, 'Completado'),
( 9,  6, '2023-01-25',  8.1, 'Activo'),
(10,  1, '2022-10-01',  9.9, 'Completado'),
(10,  2, '2023-03-05', 10.0, 'Activo'),
(11,  3, '2023-02-10',  8.9, 'Activo'),
(11,  4, '2023-04-15',  NULL,'Activo'),
(12,  1, '2023-03-01',  9.4, 'Completado'),
(12,  3, '2023-05-10',  NULL,'Activo'),
(13,  5, '2023-04-10',  8.6, 'Activo'),
(13,  6, '2023-06-01',  NULL,'Activo'),
(14,  5, '2023-04-20',  7.9, 'Activo'),
(15,  1, '2023-06-01',  NULL,'Activo'),
(15,  7, '2023-07-15',  NULL,'Activo');

-- Clientes
INSERT INTO clientes (nombre, apellido, email, telefono, ciudad, fecha_registro) VALUES
('Carlos',   'Mendoza',  'c.mendoza@gmail.com',   '310-555-0101', 'Bogotá',       '2021-03-10'),
('Elena',    'Soto',     'e.soto@gmail.com',      '320-555-0202', 'Medellín',     '2021-05-22'),
('Rodrigo',  'Peña',     'r.pena@gmail.com',      '315-555-0303', 'Cali',         '2021-07-14'),
('Carmen',   'Lozano',   'c.lozano@gmail.com',    '300-555-0404', 'Barranquilla', '2021-09-01'),
('Javier',   'Moreno',   'j.moreno@gmail.com',    '312-555-0505', 'Bogotá',       '2022-01-15'),
('Adriana',  'Díaz',     'a.diaz@gmail.com',      '318-555-0606', 'Pereira',      '2022-03-20'),
('Fernando', 'Álvarez',  'f.alvarez@gmail.com',   '311-555-0707', 'Bogotá',       '2022-05-18'),
('Mónica',   'Guerrero', 'm.guerrero@gmail.com',  '317-555-0808', 'Manizales',    '2022-08-30'),
('Alejandro','Torres',   'al.torres@gmail.com',   '322-555-0909', 'Bogotá',       '2023-01-05'),
('Beatriz',  'Santos',   'b.santos@gmail.com',    '313-555-1010', 'Cartagena',    '2023-03-22');

-- Productos
INSERT INTO productos (nombre, descripcion, precio, categoria_id, stock) VALUES
('Teclado Mecánico RGB',       'Teclado gaming con switches Cherry MX Blue',    289000, 2, 45),
('Monitor 27" 4K',             'Monitor UHD con panel IPS y 144Hz',            1250000, 2, 12),
('Mouse Inalámbrico',          'Mouse ergonómico con 3200 DPI',                  89000, 2, 80),
('Audífonos Bluetooth',        'Cancelación activa de ruido, 30h de batería',   345000, 2, 30),
('Webcam Full HD',             'Cámara web 1080p con micrófono integrado',      159000, 2, 25),
('Silla Ergonómica',           'Silla de oficina con soporte lumbar',           890000, 6, 8),
('Disco SSD 1TB',              'Unidad de estado sólido NVMe M.2',              310000, 2, 60),
('Laptop Stand',               'Soporte ajustable de aluminio para portátil',    75000, 2, 100),
('Hub USB-C 7 puertos',        'Concentrador multipuerto USB-C para laptop',    120000, 2, 55),
('Taza Programador',           'Taza con diseño "</>  code & coffee"',           35000, 6,200),
('Libro: SQL Avanzado',        'Guía práctica de SQL para profesionales',        85000, 1, 40),
('Libro: Python Data Science', 'Análisis de datos con Python paso a paso',       92000, 1, 35),
('Mousepad XL',                'Mousepad extra grande antideslizante 90x40cm',   55000, 2, 70),
('Cable HDMI 2.1',             'Cable HDMI de alta velocidad 2m para 4K/8K',    45000, 2,150),
('Cámara Web 4K',              'Webcam 4K con autoenfoque y luz integrada',     280000, 2, 18);

-- Ventas
INSERT INTO ventas (cliente_id, empleado_id, fecha_venta, total, estado) VALUES
(1, 3, '2022-03-15',  289000, 'Pagada'),
(2, 4, '2022-04-20', 1250000, 'Pagada'),
(3, 3, '2022-05-10',  178000, 'Pagada'),
(1, 4, '2022-06-05',  345000, 'Pagada'),
(4, 3, '2022-07-22',  469000, 'Pagada'),
(5, 4, '2022-08-14',  890000, 'Pagada'),
(6, 3, '2022-09-30',  310000, 'Pagada'),
(7, 4, '2022-10-12',  159000, 'Pagada'),
(2, 3, '2022-11-25',  195000, 'Pagada'),
(8, 4, '2022-12-20',  120000, 'Pagada'),
(9, 3, '2023-01-18',  289000, 'Pagada'),
(3, 4, '2023-02-08',  955000, 'Pagada'),
(5, 3, '2023-03-15',  430000, 'Pagada'),
(10,4, '2023-04-22',  177000, 'Pagada'),
(1, 3, '2023-05-10',  310000, 'Pagada'),
(6, 4, '2023-06-18',  840000, 'Pagada'),
(7, 3, '2023-07-29',   75000, 'Pagada'),
(4, 4, '2023-08-11',  602000, 'Pagada'),
(8, 3, '2023-09-25',  380000, 'Pendiente'),
(9, 4, '2023-10-14',  689000, 'Pendiente'),
(2, 3, '2023-11-01',  345000, 'Pagada'),
(10,4, '2023-11-30',  120000, 'Pagada'),
(1, 3, '2024-01-10',  445000, 'Pagada'),
(5, 4, '2024-01-25',  178000, 'Pagada'),
(3, 3, '2024-02-15', 1250000, 'Pagada');

-- Detalle de ventas
INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario) VALUES
( 1,  1, 1,  289000),
( 2,  2, 1, 1250000),
( 3,  3, 2,   89000),
( 4,  4, 1,  345000),
( 5,  3, 1,   89000),
( 5,  5, 1,  159000),
( 5, 13, 1,   55000),
( 6,  6, 1,  890000),
( 7,  7, 1,  310000),
( 8,  5, 1,  159000),
( 9,  9, 1,  120000),
( 9, 10, 1,   35000),
( 9, 14, 1,   45000),
(10,  8, 1,   75000),
(10, 14, 1,   45000),
(11,  1, 1,  289000),
(12,  2, 1, 1250000),
(12, 13, 1,   55000),
(12,  8, 1,   75000),
(13,  4, 1,  345000),
(13, 14, 2,   45000),
(14, 10, 2,   35000),
(14, 11, 1,   85000),
(14, 12, 1,   92000),
(15,  7, 1,  310000),
(16,  6, 1,  890000),
(17,  8, 1,   75000),
(18,  9, 1,  120000),
(18,  1, 1,  289000),
(18, 10, 1,   35000),
(18, 14, 2,   45000),
(19,  4, 1,  345000),
(19, 14, 1,   45000),
(20,  2, 1, 1250000),
(20,  9, 1,  120000),
(20,  8, 1,   75000),
(20, 14, 2,   45000),
(21,  4, 1,  345000),
(22,  9, 1,  120000),
(23,  1, 1,  289000),
(23,  3, 1,   89000),
(23, 13, 1,   55000),
(24,  3, 2,   89000),
(25,  2, 1, 1250000);

-- =============================================================
--  CONSULTAS DE VERIFICACIÓN RÁPIDA
-- =============================================================

-- Ver tablas creadas:
-- SHOW TABLES;

-- Contar filas por tabla:
-- SELECT 'departamentos' AS tabla, COUNT(*) AS filas FROM departamentos
-- UNION ALL SELECT 'empleados',    COUNT(*) FROM empleados
-- UNION ALL SELECT 'categorias',   COUNT(*) FROM categorias
-- UNION ALL SELECT 'profesores',   COUNT(*) FROM profesores
-- UNION ALL SELECT 'cursos',       COUNT(*) FROM cursos
-- UNION ALL SELECT 'estudiantes',  COUNT(*) FROM estudiantes
-- UNION ALL SELECT 'inscripciones',COUNT(*) FROM inscripciones
-- UNION ALL SELECT 'clientes',     COUNT(*) FROM clientes
-- UNION ALL SELECT 'productos',    COUNT(*) FROM productos
-- UNION ALL SELECT 'ventas',       COUNT(*) FROM ventas
-- UNION ALL SELECT 'detalle_ventas',COUNT(*) FROM detalle_ventas;

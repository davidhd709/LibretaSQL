/* ============================================================
   SQL LAB — Esquema SQLite compatible con academia_sql
   Adaptado de MySQL: sin ENUM, sin AUTO_INCREMENT, sin GENERATED
   ============================================================ */
const LAB_SCHEMA = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS departamentos (
  departamento_id INTEGER PRIMARY KEY,
  nombre          TEXT NOT NULL,
  descripcion     TEXT,
  presupuesto     REAL DEFAULT 0,
  ciudad          TEXT
);

CREATE TABLE IF NOT EXISTS empleados (
  empleado_id     INTEGER PRIMARY KEY,
  nombre          TEXT NOT NULL,
  apellido        TEXT NOT NULL,
  email           TEXT NOT NULL UNIQUE,
  departamento_id INTEGER,
  salario         REAL NOT NULL DEFAULT 0,
  fecha_contrato  TEXT NOT NULL,
  cargo           TEXT,
  activo          INTEGER NOT NULL DEFAULT 1,
  FOREIGN KEY (departamento_id) REFERENCES departamentos(departamento_id)
);

CREATE TABLE IF NOT EXISTS categorias (
  categoria_id    INTEGER PRIMARY KEY,
  nombre          TEXT NOT NULL,
  descripcion     TEXT
);

CREATE TABLE IF NOT EXISTS profesores (
  profesor_id     INTEGER PRIMARY KEY,
  nombre          TEXT NOT NULL,
  apellido        TEXT NOT NULL,
  email           TEXT NOT NULL UNIQUE,
  especialidad    TEXT,
  salario         REAL NOT NULL DEFAULT 0,
  fecha_contrato  TEXT
);

CREATE TABLE IF NOT EXISTS cursos (
  curso_id        INTEGER PRIMARY KEY,
  nombre          TEXT NOT NULL,
  descripcion     TEXT,
  categoria_id    INTEGER,
  profesor_id     INTEGER,
  precio          REAL NOT NULL DEFAULT 0,
  nivel           TEXT DEFAULT 'Básico',
  duracion_horas  INTEGER DEFAULT 0,
  activo          INTEGER NOT NULL DEFAULT 1,
  fecha_creacion  TEXT,
  FOREIGN KEY (categoria_id) REFERENCES categorias(categoria_id),
  FOREIGN KEY (profesor_id)  REFERENCES profesores(profesor_id)
);

CREATE TABLE IF NOT EXISTS estudiantes (
  estudiante_id   INTEGER PRIMARY KEY,
  nombre          TEXT NOT NULL,
  apellido        TEXT NOT NULL,
  email           TEXT NOT NULL UNIQUE,
  fecha_nacimiento TEXT,
  ciudad          TEXT,
  carrera         TEXT,
  fecha_registro  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS inscripciones (
  inscripcion_id  INTEGER PRIMARY KEY,
  estudiante_id   INTEGER NOT NULL,
  curso_id        INTEGER NOT NULL,
  fecha_inscripcion TEXT NOT NULL,
  calificacion    REAL,
  estado          TEXT DEFAULT 'Activo',
  FOREIGN KEY (estudiante_id) REFERENCES estudiantes(estudiante_id),
  FOREIGN KEY (curso_id)      REFERENCES cursos(curso_id)
);

CREATE TABLE IF NOT EXISTS clientes (
  cliente_id      INTEGER PRIMARY KEY,
  nombre          TEXT NOT NULL,
  apellido        TEXT NOT NULL,
  email           TEXT NOT NULL UNIQUE,
  telefono        TEXT,
  ciudad          TEXT,
  fecha_registro  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS productos (
  producto_id     INTEGER PRIMARY KEY,
  nombre          TEXT NOT NULL,
  descripcion     TEXT,
  precio          REAL NOT NULL DEFAULT 0,
  categoria_id    INTEGER,
  stock           INTEGER NOT NULL DEFAULT 0,
  activo          INTEGER NOT NULL DEFAULT 1,
  FOREIGN KEY (categoria_id) REFERENCES categorias(categoria_id)
);

CREATE TABLE IF NOT EXISTS ventas (
  venta_id        INTEGER PRIMARY KEY,
  cliente_id      INTEGER NOT NULL,
  empleado_id     INTEGER,
  fecha_venta     TEXT NOT NULL,
  total           REAL NOT NULL DEFAULT 0,
  estado          TEXT DEFAULT 'Pendiente',
  FOREIGN KEY (cliente_id)  REFERENCES clientes(cliente_id),
  FOREIGN KEY (empleado_id) REFERENCES empleados(empleado_id)
);

CREATE TABLE IF NOT EXISTS detalle_ventas (
  detalle_id      INTEGER PRIMARY KEY,
  venta_id        INTEGER NOT NULL,
  producto_id     INTEGER NOT NULL,
  cantidad        INTEGER NOT NULL DEFAULT 1,
  precio_unitario REAL NOT NULL,
  subtotal        REAL,
  FOREIGN KEY (venta_id)    REFERENCES ventas(venta_id),
  FOREIGN KEY (producto_id) REFERENCES productos(producto_id)
);

INSERT INTO departamentos VALUES
(1,'Tecnología','Desarrollo e infraestructura',850000,'Bogotá'),
(2,'Ventas','Comercial y atención al cliente',600000,'Medellín'),
(3,'Recursos Humanos','Gestión del personal',400000,'Bogotá'),
(4,'Marketing','Estrategias de marca',500000,'Cali'),
(5,'Finanzas','Control de presupuesto',700000,'Bogotá'),
(6,'Operaciones','Logística y gestión de procesos',450000,'Barranquilla');

INSERT INTO empleados VALUES
(1,'Carlos','Ramírez','c.ramirez@academia.co',1,5500000,'2020-03-15','Desarrollador Senior',1),
(2,'Ana','Torres','a.torres@academia.co',1,4800000,'2021-06-01','Desarrolladora Frontend',1),
(3,'Luis','Gómez','l.gomez@academia.co',2,3800000,'2019-11-20','Ejecutivo de Ventas',1),
(4,'María','López','m.lopez@academia.co',2,3600000,'2022-01-10','Ejecutiva de Ventas',1),
(5,'Pedro','Martínez','p.martinez@academia.co',3,4200000,'2018-07-05','Jefe de RRHH',1),
(6,'Sofía','Herrera','s.herrera@academia.co',4,4500000,'2021-03-22','Analista de Marketing',1),
(7,'Andrés','Vargas','a.vargas@academia.co',5,5200000,'2017-09-14','Contador Senior',1),
(8,'Valentina','Cruz','v.cruz@academia.co',1,5800000,'2016-05-30','Arquitecta de Software',1),
(9,'Diego','Medina','d.medina@academia.co',6,3500000,'2023-02-01','Coordinador de Logística',1),
(10,'Camila','Parra','c.parra@academia.co',4,4100000,'2022-08-15','Diseñadora Gráfica',1),
(11,'Roberto','Silva','r.silva@academia.co',2,3900000,'2020-10-05','Gerente de Ventas',1),
(12,'Laura','Jiménez','l.jimenez@academia.co',3,3700000,'2021-12-01','Analista de RRHH',1),
(13,'Felipe','Morales','f.morales@academia.co',1,5100000,'2019-04-18','Desarrollador Backend',1),
(14,'Isabel','Castillo','i.castillo@academia.co',5,4900000,'2018-11-25','Directora Financiera',1),
(15,'Sebastián','Rojas','s.rojas@academia.co',6,3600000,'2023-06-10','Analista de Operaciones',1);

INSERT INTO categorias VALUES
(1,'Bases de Datos','SQL, NoSQL y modelado de datos'),
(2,'Programación','Lenguajes y algoritmos'),
(3,'Diseño Web','HTML, CSS, JavaScript y frameworks'),
(4,'Data Science','Análisis de datos y machine learning'),
(5,'Redes','Redes y ciberseguridad'),
(6,'Cloud Computing','AWS, Azure, GCP'),
(7,'Electrónica','Electrónica y hardware');

INSERT INTO profesores VALUES
(1,'Daniela','Ríos','d.rios@academia.co','Bases de Datos y SQL',6500000,'2018-01-15'),
(2,'Mauricio','Blanco','m.blanco@academia.co','Python y Machine Learning',7000000,'2017-03-10'),
(3,'Patricia','Vega','p.vega@academia.co','Desarrollo Web Frontend',5800000,'2019-07-20'),
(4,'Javier','Navarro','j.navarro@academia.co','Redes y Ciberseguridad',6200000,'2020-01-08'),
(5,'Lucía','Pedraza','l.pedraza@academia.co','Cloud Computing y DevOps',6800000,'2018-09-01'),
(6,'Héctor','Salinas','h.salinas@academia.co','Java y Arquitectura de Software',7200000,'2016-05-14'),
(7,'Carolina','Fuentes','c.fuentes@academia.co','Data Science y Big Data',7500000,'2019-02-25');

INSERT INTO cursos VALUES
(1,'SQL desde Cero','SQL desde fundamentos hasta consultas avanzadas',1,1,89000,'Básico',20,1,'2022-01-10'),
(2,'MySQL Avanzado','Optimización, stored procedures y triggers',1,1,149000,'Avanzado',35,1,'2022-03-15'),
(3,'Python para Data Science','Análisis de datos con Python y Pandas',4,2,129000,'Intermedio',40,1,'2021-09-01'),
(4,'Machine Learning con Python','Algoritmos de ML supervisados y no supervisados',4,2,199000,'Avanzado',60,1,'2022-06-20'),
(5,'Diseño Web Moderno','HTML5, CSS3 y JavaScript responsive',3,3,79000,'Básico',25,1,'2021-11-05'),
(6,'React desde Cero','Componentes, hooks y APIs en React',3,3,119000,'Intermedio',45,1,'2022-08-10'),
(7,'Redes para Principiantes','Fundamentos de redes, TCP/IP y protocolos',5,4,69000,'Básico',18,1,'2022-02-14'),
(8,'AWS Cloud Practitioner','Introducción a Amazon Web Services',6,5,159000,'Básico',30,1,'2023-01-20'),
(9,'Bases de Datos NoSQL','MongoDB, Redis y datos no relacionales',1,1,109000,'Intermedio',28,1,'2023-04-05'),
(10,'Java Backend con Spring','APIs REST con Spring Boot',2,6,169000,'Avanzado',55,1,'2022-11-15'),
(11,'Data Engineering con Spark','Pipelines de datos y PySpark',4,7,219000,'Avanzado',70,1,'2023-07-01'),
(12,'JavaScript ES6+','JavaScript moderno y programación funcional',3,3,89000,'Básico',22,1,'2021-06-12'),
(13,'PostgreSQL Profesional','Consultas avanzadas e índices en PostgreSQL',1,1,139000,'Intermedio',32,1,'2023-03-18'),
(14,'Ciberseguridad Básica','Fundamentos de seguridad informática',5,4,89000,'Básico',20,1,'2022-07-30'),
(15,'Google Cloud con BigQuery','Análisis masivo de datos en GCP con BigQuery',6,5,189000,'Avanzado',48,1,'2023-09-10');

INSERT INTO estudiantes VALUES
(1,'Juan','Pérez','j.perez@mail.com','2000-05-14','Bogotá','Ingeniería de Sistemas','2022-01-15'),
(2,'Luisa','Fernández','l.fernandez@mail.com','1999-11-30','Medellín','Ciencia de Datos','2022-02-03'),
(3,'Tomás','García','t.garcia@mail.com','2001-03-22','Cali','Ingeniería de Sistemas','2022-01-20'),
(4,'Andrea','Muñoz','a.munoz@mail.com','1998-07-08','Bogotá','Estadística','2022-03-10'),
(5,'Ricardo','Ospina','r.ospina@mail.com','2002-01-17','Barranquilla','Matemáticas','2022-04-05'),
(6,'Natalia','Giraldo','n.giraldo@mail.com','1997-09-25','Bogotá','Administración','2022-05-18'),
(7,'Santiago','Arias','s.arias@mail.com','2000-12-03','Pereira','Ingeniería de Sistemas','2022-06-01'),
(8,'Mariana','Cano','m.cano@mail.com','1999-06-19','Manizales','Ciencia de Datos','2022-07-14'),
(9,'Julián','Suárez','j.suarez@mail.com','2001-08-11','Bogotá','Economía','2022-08-22'),
(10,'Valentina','Reyes','v.reyes@mail.com','1998-04-02','Cali','Ingeniería de Sistemas','2022-09-05'),
(11,'Camilo','Castro','c.castro@mail.com','2002-10-28','Medellín','Ciencia de Datos','2023-01-10'),
(12,'Daniela','Molina','d.molina@mail.com','1997-02-14','Bogotá','Estadística','2023-02-20'),
(13,'Esteban','Aguilar','e.aguilar@mail.com','2000-07-07','Cartagena','Ingeniería Industrial','2023-03-15'),
(14,'Paula','Ríos','p.rios@mail.com','1999-03-30','Bogotá','Diseño Gráfico','2023-04-01'),
(15,'Nicolás','Vargas','n.vargas@mail.com','2001-11-15','Bucaramanga','Ingeniería de Sistemas','2023-05-20');

INSERT INTO inscripciones VALUES
(1,1,1,'2022-02-01',9.5,'Completado'),
(2,1,3,'2022-05-10',8.8,'Completado'),
(3,2,1,'2022-02-15',7.2,'Completado'),
(4,2,3,'2022-06-01',9.1,'Completado'),
(5,2,4,'2022-09-20',8.5,'Completado'),
(6,3,1,'2022-03-01',6.8,'Completado'),
(7,3,5,'2022-07-14',9.0,'Completado'),
(8,4,3,'2022-04-10',9.8,'Completado'),
(9,4,4,'2022-10-05',9.5,'Activo'),
(10,5,1,'2022-05-20',5.5,'Abandonado'),
(11,5,7,'2022-08-11',8.0,'Completado'),
(12,6,5,'2022-06-15',7.5,'Completado'),
(13,6,6,'2022-11-20',8.2,'Activo'),
(14,7,1,'2022-07-01',9.2,'Completado'),
(15,7,2,'2023-01-10',8.7,'Activo'),
(16,8,3,'2022-08-05',9.6,'Completado'),
(17,8,4,'2023-02-01',9.3,'Activo'),
(18,9,8,'2022-09-10',7.8,'Completado'),
(19,9,6,'2023-01-25',8.1,'Activo'),
(20,10,1,'2022-10-01',9.9,'Completado'),
(21,10,2,'2023-03-05',10.0,'Activo'),
(22,11,3,'2023-02-10',8.9,'Activo'),
(23,11,4,'2023-04-15',NULL,'Activo'),
(24,12,1,'2023-03-01',9.4,'Completado'),
(25,12,3,'2023-05-10',NULL,'Activo'),
(26,13,5,'2023-04-10',8.6,'Activo'),
(27,13,6,'2023-06-01',NULL,'Activo'),
(28,14,5,'2023-04-20',7.9,'Activo'),
(29,15,1,'2023-06-01',NULL,'Activo'),
(30,15,7,'2023-07-15',NULL,'Activo');

INSERT INTO clientes VALUES
(1,'Carlos','Mendoza','c.mendoza@gmail.com','310-555-0101','Bogotá','2021-03-10'),
(2,'Elena','Soto','e.soto@gmail.com','320-555-0202','Medellín','2021-05-22'),
(3,'Rodrigo','Peña','r.pena@gmail.com','315-555-0303','Cali','2021-07-14'),
(4,'Carmen','Lozano','c.lozano@gmail.com','300-555-0404','Barranquilla','2021-09-01'),
(5,'Javier','Moreno','j.moreno@gmail.com','312-555-0505','Bogotá','2022-01-15'),
(6,'Adriana','Díaz','a.diaz@gmail.com','318-555-0606','Pereira','2022-03-20'),
(7,'Fernando','Álvarez','f.alvarez@gmail.com','311-555-0707','Bogotá','2022-05-18'),
(8,'Mónica','Guerrero','m.guerrero@gmail.com','317-555-0808','Manizales','2022-08-30'),
(9,'Alejandro','Torres','al.torres@gmail.com','322-555-0909','Bogotá','2023-01-05'),
(10,'Beatriz','Santos','b.santos@gmail.com','313-555-1010','Cartagena','2023-03-22');

INSERT INTO productos VALUES
(1,'Teclado Mecánico RGB','Gaming con switches Cherry MX Blue',289000,2,45,1),
(2,'Monitor 27" 4K','Panel IPS UHD 144Hz',1250000,2,12,1),
(3,'Mouse Inalámbrico','Ergonómico 3200 DPI',89000,2,80,1),
(4,'Audífonos Bluetooth','Cancelación de ruido 30h batería',345000,2,30,1),
(5,'Webcam Full HD','1080p con micrófono integrado',159000,2,25,1),
(6,'Silla Ergonómica','Soporte lumbar y apoyabrazos ajustables',890000,6,8,1),
(7,'Disco SSD 1TB','NVMe M.2',310000,2,60,1),
(8,'Laptop Stand','Soporte ajustable de aluminio',75000,2,100,1),
(9,'Hub USB-C 7 puertos','Multipuerto USB-C para laptop',120000,2,55,1),
(10,'Taza Programador','code and coffee',35000,6,200,1),
(11,'Libro: SQL Avanzado','Guía práctica para profesionales',85000,1,40,1),
(12,'Libro: Python Data Sci.','Análisis con Python paso a paso',92000,1,35,1),
(13,'Mousepad XL','Extra grande antideslizante 90x40cm',55000,2,70,1),
(14,'Cable HDMI 2.1','Alta velocidad 2m para 4K/8K',45000,2,150,1),
(15,'Cámara Web 4K','Autoenfoque y luz integrada',280000,2,18,1);

INSERT INTO ventas VALUES
(1,1,3,'2022-03-15',289000,'Pagada'),
(2,2,4,'2022-04-20',1250000,'Pagada'),
(3,3,3,'2022-05-10',178000,'Pagada'),
(4,1,4,'2022-06-05',345000,'Pagada'),
(5,4,3,'2022-07-22',469000,'Pagada'),
(6,5,4,'2022-08-14',890000,'Pagada'),
(7,6,3,'2022-09-30',310000,'Pagada'),
(8,7,4,'2022-10-12',159000,'Pagada'),
(9,2,3,'2022-11-25',195000,'Pagada'),
(10,8,4,'2022-12-20',120000,'Pagada'),
(11,9,3,'2023-01-18',289000,'Pagada'),
(12,3,4,'2023-02-08',955000,'Pagada'),
(13,5,3,'2023-03-15',430000,'Pagada'),
(14,10,4,'2023-04-22',177000,'Pagada'),
(15,1,3,'2023-05-10',310000,'Pagada'),
(16,6,4,'2023-06-18',840000,'Pagada'),
(17,7,3,'2023-07-29',75000,'Pagada'),
(18,4,4,'2023-08-11',602000,'Pagada'),
(19,8,3,'2023-09-25',380000,'Pendiente'),
(20,9,4,'2023-10-14',689000,'Pendiente'),
(21,2,3,'2023-11-01',345000,'Pagada'),
(22,10,4,'2023-11-30',120000,'Pagada'),
(23,1,3,'2024-01-10',445000,'Pagada'),
(24,5,4,'2024-01-25',178000,'Pagada'),
(25,3,3,'2024-02-15',1250000,'Pagada');

INSERT INTO detalle_ventas VALUES
(1,1,1,1,289000,289000),(2,2,2,1,1250000,1250000),
(3,3,3,2,89000,178000),(4,4,4,1,345000,345000),
(5,5,3,1,89000,89000),(6,5,5,1,159000,159000),(7,5,13,1,55000,55000),
(8,6,6,1,890000,890000),(9,7,7,1,310000,310000),(10,8,5,1,159000,159000),
(11,9,9,1,120000,120000),(12,9,10,1,35000,35000),(13,9,14,1,45000,45000),
(14,10,8,1,75000,75000),(15,10,14,1,45000,45000),(16,11,1,1,289000,289000),
(17,12,2,1,1250000,1250000),(18,12,13,1,55000,55000),(19,12,8,1,75000,75000),
(20,13,4,1,345000,345000),(21,13,14,2,45000,90000),(22,14,10,2,35000,70000),
(23,14,11,1,85000,85000),(24,14,12,1,92000,92000),(25,15,7,1,310000,310000),
(26,16,6,1,890000,890000),(27,17,8,1,75000,75000),(28,18,9,1,120000,120000),
(29,18,1,1,289000,289000),(30,18,10,1,35000,35000),(31,18,14,2,45000,90000),
(32,19,4,1,345000,345000),(33,19,14,1,45000,45000),(34,20,2,1,1250000,1250000),
(35,20,9,1,120000,120000),(36,20,8,1,75000,75000),(37,20,14,2,45000,90000),
(38,21,4,1,345000,345000),(39,22,9,1,120000,120000),(40,23,1,1,289000,289000),
(41,23,3,1,89000,89000),(42,23,13,1,55000,55000),(43,24,3,2,89000,178000),
(44,25,2,1,1250000,1250000);
`;

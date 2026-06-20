// =============================================================
//  LIBRETA SQL — Datos de contenido educativo
// =============================================================

const MODULES = [

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 1: FUNDAMENTOS DE BASES DE DATOS
  // ─────────────────────────────────────────────────────────────
  {
    id: 'fundamentos',
    title: 'Fundamentos de Bases de Datos',
    icon: '🗄️',
    level: 'basico',
    description: 'Conceptos esenciales para entender las bases de datos relacionales y el lenguaje SQL.',
    topics: [
      {
        id: 'que-es-bd',
        title: '¿Qué es una Base de Datos?',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p>Una <strong>base de datos</strong> es como una libreta muy ordenada donde guardas información de forma estructurada para poder encontrarla, modificarla y consultarla fácilmente.</p>
<p>Imagina una agenda de contactos: no guardas los números de teléfono en hojas sueltas — los organizas por nombre, apellido y categoría. Eso es una base de datos.</p>

<div class="info-box">
  <strong>Definición formal:</strong> Una base de datos es una colección organizada de datos, estructurada para ser eficiente, confiable y fácil de acceder.
</div>

<h2>¿Para qué sirve una base de datos?</h2>
<ul class="feature-list">
  <li>📦 <strong>Almacenar información</strong> de forma organizada (clientes, productos, ventas)</li>
  <li>🔍 <strong>Buscar y filtrar datos</strong> de manera rápida</li>
  <li>🔄 <strong>Actualizar registros</strong> sin perder el historial</li>
  <li>🔗 <strong>Relacionar información</strong> entre diferentes grupos de datos</li>
  <li>👥 <strong>Compartir datos</strong> entre múltiples usuarios al mismo tiempo</li>
  <li>🔒 <strong>Proteger la información</strong> con permisos y respaldos</li>
</ul>

<h2>Diferencia entre dato, información y base de datos</h2>
<div class="comparison-grid">
  <div class="comparison-card">
    <h4>Dato</h4>
    <p>Un valor aislado sin contexto.</p>
    <code>3500000</code>
  </div>
  <div class="comparison-card">
    <h4>Información</h4>
    <p>Un dato con contexto y significado.</p>
    <code>Salario: $3.500.000</code>
  </div>
  <div class="comparison-card">
    <h4>Base de datos</h4>
    <p>Colección estructurada de información relacionada.</p>
    <code>Empleado: Carlos / Cargo: Dev / Salario: 3.5M</code>
  </div>
</div>

<h2>Bases de datos relacionales vs no relacionales</h2>
<table class="result-table">
  <thead><tr><th>Característica</th><th>Relacionales (SQL)</th><th>No relacionales (NoSQL)</th></tr></thead>
  <tbody>
    <tr><td>Estructura</td><td>Tablas con filas y columnas</td><td>Documentos, clave-valor, grafos</td></tr>
    <tr><td>Lenguaje</td><td>SQL</td><td>Varía (JSON, APIs propias)</td></tr>
    <tr><td>Ejemplos</td><td>MySQL, PostgreSQL, SQL Server</td><td>MongoDB, Redis, Cassandra</td></tr>
    <tr><td>Ideal para</td><td>Datos estructurados y relacionados</td><td>Datos flexibles y de alta escala</td></tr>
  </tbody>
</table>
        `
      },

      {
        id: 'que-es-sql',
        title: '¿Qué es SQL?',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p><strong>SQL</strong> (Structured Query Language — Lenguaje de Consulta Estructurado) es el idioma que usamos para <em>hablar</em> con las bases de datos relacionales.</p>
<p>Es como darle instrucciones a una biblioteca muy ordenada: "Dame todos los libros de ciencia ficción publicados después de 2010, ordenados por autor". Eso en SQL se escribe de forma clara y precisa.</p>

<div class="info-box">
  <strong>Pronunciación:</strong> Se dice "S-Q-L" (ese-cu-ele) o "sequel". Ambas formas son aceptadas en la industria.
</div>

<h2>¿Para qué sirve SQL?</h2>
<ul class="feature-list">
  <li>📋 <strong>SELECT</strong> — Consultar datos</li>
  <li>➕ <strong>INSERT</strong> — Insertar nuevos registros</li>
  <li>✏️ <strong>UPDATE</strong> — Modificar registros existentes</li>
  <li>🗑️ <strong>DELETE</strong> — Eliminar registros</li>
  <li>🏗️ <strong>CREATE / ALTER / DROP</strong> — Crear y modificar la estructura de la base de datos</li>
</ul>

<h2>¿Por qué aprender SQL?</h2>
<div class="info-box success">
  <ul>
    <li>✅ Es el estándar universal para bases de datos relacionales</li>
    <li>✅ Lo usan desarrolladores, analistas, científicos de datos y administradores</li>
    <li>✅ Está presente en prácticamente todas las empresas del mundo</li>
    <li>✅ Los conceptos que aprendes en MySQL funcionan en PostgreSQL, SQL Server, Oracle...</li>
    <li>✅ Es uno de los lenguajes más demandados en el mercado laboral</li>
  </ul>
</div>

<h2>Tu primer ejemplo SQL</h2>
<pre><code class="language-sql">-- Obtener todos los estudiantes de Bogotá
SELECT nombre, apellido, carrera
FROM estudiantes
WHERE ciudad = 'Bogotá'
ORDER BY apellido;</code></pre>
<p>Esto se lee en español: <em>"SELECCIONA nombre, apellido y carrera DESDE la tabla estudiantes DONDE la ciudad sea Bogotá, ORDENA por apellido"</em>.</p>

<div class="common-errors">
  <h3>💡 Conceptos clave</h3>
  <ul>
    <li>SQL <strong>no distingue</strong> entre mayúsculas y minúsculas para las palabras reservadas (<code>SELECT</code> = <code>select</code>)</li>
    <li>Las cadenas de texto siempre van entre <strong>comillas simples</strong>: <code>'Bogotá'</code></li>
    <li>Las consultas terminan con punto y coma <code>;</code> (recomendado)</li>
    <li>Los comentarios se escriben con <code>--</code> o entre <code>/* */</code></li>
  </ul>
</div>
        `
      },

      {
        id: 'sgbd',
        title: 'Sistemas de Gestión de BD (SGBD)',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p>Un <strong>SGBD</strong> (Sistema de Gestión de Base de Datos) o <strong>DBMS</strong> (Database Management System en inglés) es el software que nos permite crear, administrar y consultar bases de datos.</p>
<p>Si la base de datos es la <em>biblioteca</em>, el SGBD es el <em>bibliotecario</em>: él sabe dónde está cada libro, controla quién puede entrar, evita que dos personas modifiquen el mismo libro al mismo tiempo, y hace copias de seguridad.</p>

<h2>¿Qué hace un SGBD?</h2>
<ul class="feature-list">
  <li>🏗️ Crea y organiza la estructura de la base de datos</li>
  <li>🔐 Controla el acceso (quién puede leer, escribir o modificar)</li>
  <li>🔄 Gestiona transacciones (operaciones atómicas y seguras)</li>
  <li>💾 Hace respaldos y recuperación de datos</li>
  <li>⚡ Optimiza el rendimiento de las consultas</li>
  <li>👥 Permite acceso simultáneo de múltiples usuarios</li>
</ul>

<h2>Los SGBD más populares</h2>
<table class="result-table">
  <thead><tr><th>SGBD</th><th>Empresa</th><th>Tipo</th><th>Uso típico</th></tr></thead>
  <tbody>
    <tr><td><strong>MySQL</strong></td><td>Oracle</td><td>Open Source</td><td>Aplicaciones web, startups</td></tr>
    <tr><td><strong>PostgreSQL</strong></td><td>Comunidad</td><td>Open Source</td><td>Sistemas empresariales, analytics</td></tr>
    <tr><td><strong>SQL Server</strong></td><td>Microsoft</td><td>Comercial</td><td>Empresas corporativas con Windows</td></tr>
    <tr><td><strong>Oracle DB</strong></td><td>Oracle</td><td>Comercial</td><td>Grandes corporaciones, bancos</td></tr>
    <tr><td><strong>SQLite</strong></td><td>Comunidad</td><td>Open Source</td><td>Aplicaciones móviles, embebidas</td></tr>
    <tr><td><strong>MariaDB</strong></td><td>MariaDB Corp</td><td>Open Source</td><td>Fork de MySQL, muy compatible</td></tr>
  </tbody>
</table>

<div class="info-box">
  <strong>En este curso usamos MySQL</strong>: es gratuito, de código abierto, muy popular en desarrollo web y tiene una comunidad enorme. Lo aprendido aquí es 90% transferible a otros SGBD.
</div>
        `
      },

      {
        id: 'mysql-workbench',
        title: 'MySQL y MySQL Workbench',
        level: 'basico',
        content: `
<h2>¿Qué es MySQL?</h2>
<p><strong>MySQL</strong> es uno de los sistemas de gestión de bases de datos relacionales más populares del mundo. Es gratuito, de código abierto, rápido y confiable.</p>
<p>Es usado por gigantes como Facebook, Twitter, YouTube, Airbnb, Uber y miles de empresas más en todo el mundo.</p>

<h2>¿Por qué usar MySQL?</h2>
<div class="comparison-grid">
  <div class="comparison-card">
    <h4>🆓 Gratuito</h4>
    <p>La versión Community es completamente gratuita para uso personal y comercial.</p>
  </div>
  <div class="comparison-card">
    <h4>⚡ Rápido</h4>
    <p>Optimizado para lectura de datos, ideal para aplicaciones web de alta demanda.</p>
  </div>
  <div class="comparison-card">
    <h4>🌍 Popular</h4>
    <p>Enorme comunidad, tutoriales, foros y soporte por todo el mundo.</p>
  </div>
  <div class="comparison-card">
    <h4>🔗 Compatible</h4>
    <p>Funciona con PHP, Python, Java, Node.js, .NET y muchos más.</p>
  </div>
</div>

<h2>¿Qué es MySQL Workbench?</h2>
<p><strong>MySQL Workbench</strong> es la interfaz gráfica oficial de MySQL. Es como el "escritorio" desde donde puedes:</p>
<ul class="feature-list">
  <li>🖱️ Conectarte a servidores MySQL sin escribir comandos</li>
  <li>✍️ Escribir y ejecutar consultas SQL con resaltado de sintaxis</li>
  <li>📊 Ver los resultados de tus consultas en tablas visuales</li>
  <li>🗂️ Explorar bases de datos, tablas y columnas visualmente</li>
  <li>📐 Crear diagramas entidad-relación (ERD) de forma gráfica</li>
  <li>💾 Exportar e importar bases de datos completas</li>
</ul>

<div class="info-box success">
  <strong>Consejo de instalación:</strong> Descarga <em>MySQL Community Server</em> + <em>MySQL Workbench</em> desde el sitio oficial de MySQL. En la instalación puedes instalar ambos en un solo paso con el "MySQL Installer".
</div>

<h2>Pasos para conectar MySQL Workbench</h2>
<ol>
  <li>Abre MySQL Workbench.</li>
  <li>Haz clic en <strong>MySQL Connections</strong> → símbolo <code>+</code>.</li>
  <li>Escribe un nombre de conexión (ej: <em>Local MySQL</em>).</li>
  <li>Host: <code>127.0.0.1</code> | Puerto: <code>3306</code> | Usuario: <code>root</code>.</li>
  <li>Haz clic en <strong>Test Connection</strong> y luego en <strong>OK</strong>.</li>
  <li>Haz doble clic en la conexión para abrirla.</li>
</ol>
        `
      },

      {
        id: 'componentes-bd',
        title: 'Componentes de una Base de Datos',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p>Una base de datos relacional se compone de varias piezas que trabajan juntas. Entender estos componentes es fundamental para diseñar y consultar correctamente.</p>

<h2>Los componentes principales</h2>

<h3>📋 Tablas</h3>
<p>Una tabla es la estructura básica donde se almacena la información, organizada en <strong>filas</strong> y <strong>columnas</strong>, como una hoja de cálculo.</p>
<table class="result-table">
  <thead><tr><th>estudiante_id</th><th>nombre</th><th>apellido</th><th>ciudad</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Juan</td><td>Pérez</td><td>Bogotá</td></tr>
    <tr><td>2</td><td>Luisa</td><td>Fernández</td><td>Medellín</td></tr>
    <tr><td>3</td><td>Tomás</td><td>García</td><td>Cali</td></tr>
  </tbody>
</table>

<h3>📐 Columnas (Campos)</h3>
<p>Las columnas definen qué <strong>tipo de información</strong> se almacena. Cada columna tiene un nombre y un tipo de dato (<code>INT</code>, <code>VARCHAR</code>, <code>DATE</code>, <code>DECIMAL</code>...).</p>

<h3>📄 Filas (Registros)</h3>
<p>Cada fila es un <strong>registro completo</strong>. En la tabla de estudiantes, cada fila es un estudiante diferente con todos sus datos.</p>

<h3>🔑 Llave Primaria (Primary Key)</h3>
<p>Es la columna (o combinación de columnas) que <strong>identifica de forma única</strong> cada registro. No puede haber dos filas con el mismo valor en la llave primaria, y nunca puede ser NULL.</p>
<pre><code class="language-sql">CREATE TABLE estudiantes (
  estudiante_id INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(100) NOT NULL,
  -- ...
);</code></pre>

<h3>🔗 Llave Foránea (Foreign Key)</h3>
<p>Conecta dos tablas entre sí. Es una columna en una tabla que <strong>hace referencia</strong> a la llave primaria de otra tabla.</p>

<h3>🗂️ Índices</h3>
<p>Estructuras que aceleran las búsquedas. Como el índice de un libro: en lugar de leer todo, saltas directamente a la página correcta.</p>

<h3>👁️ Vistas</h3>
<p>Consultas guardadas que se comportan como tablas virtuales. Simplifican consultas complejas y controlan qué información ven distintos usuarios.</p>

<h3>⚙️ Procedimientos Almacenados</h3>
<p>Bloques de código SQL guardados en la base de datos que se pueden ejecutar con un nombre. Son como funciones o métodos en programación.</p>

<h3>⚡ Triggers</h3>
<p>Acciones automáticas que se ejecutan cuando ocurre un evento (INSERT, UPDATE, DELETE). Por ejemplo, registrar automáticamente en un log cada vez que se modifica un precio.</p>

<div class="info-box">
  <strong>Resumen visual:</strong><br>
  Base de datos → contiene Tablas → cada tabla tiene Columnas + Filas → las Columnas tienen tipos de datos → una columna es la Llave Primaria → otras tablas se relacionan mediante Llaves Foráneas.
</div>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 2: MODELO RELACIONAL
  // ─────────────────────────────────────────────────────────────
  {
    id: 'modelo-relacional',
    title: 'Modelo Relacional',
    icon: '🔗',
    level: 'basico',
    description: 'Tablas, llaves, relaciones y restricciones: los cimientos del diseño de bases de datos.',
    topics: [
      {
        id: 'llaves',
        title: 'Llaves: Primaria, Foránea y más',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p>Las <strong>llaves</strong> son columnas especiales que identifican registros y conectan tablas entre sí. Son la base de toda base de datos relacional bien diseñada.</p>

<h2>Tipos de llaves</h2>

<h3>🔑 Llave Primaria (PRIMARY KEY)</h3>
<p>Identifica de forma <strong>única</strong> cada registro. Reglas:</p>
<ul>
  <li>Nunca puede ser <code>NULL</code></li>
  <li>No puede haber dos valores iguales</li>
  <li>Cada tabla debe tener exactamente una</li>
</ul>
<pre><code class="language-sql">CREATE TABLE estudiantes (
  estudiante_id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);</code></pre>

<h3>🔗 Llave Foránea (FOREIGN KEY)</h3>
<p>Columna que <strong>referencia la llave primaria</strong> de otra tabla, creando una relación entre tablas.</p>
<pre><code class="language-sql">CREATE TABLE inscripciones (
  inscripcion_id  INT AUTO_INCREMENT PRIMARY KEY,
  estudiante_id   INT NOT NULL,
  curso_id        INT NOT NULL,
  FOREIGN KEY (estudiante_id) REFERENCES estudiantes(estudiante_id),
  FOREIGN KEY (curso_id)      REFERENCES cursos(curso_id)
);</code></pre>

<h3>🏆 Llave Candidata</h3>
<p>Columna que <em>podría</em> ser llave primaria porque sus valores son únicos. Por ejemplo, tanto <code>estudiante_id</code> como <code>email</code> podrían ser llaves primarias de la tabla estudiantes.</p>

<h3>🔐 Llave Compuesta</h3>
<p>Llave primaria formada por <strong>dos o más columnas</strong> juntas. Útil en tablas de relación muchos-a-muchos.</p>
<pre><code class="language-sql">CREATE TABLE inscripciones (
  estudiante_id INT,
  curso_id      INT,
  PRIMARY KEY (estudiante_id, curso_id)  -- llave compuesta
);</code></pre>

<h2>Restricciones (Constraints)</h2>
<table class="result-table">
  <thead><tr><th>Restricción</th><th>Descripción</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><code>NOT NULL</code></td><td>El campo no puede estar vacío</td><td><code>nombre VARCHAR(100) NOT NULL</code></td></tr>
    <tr><td><code>UNIQUE</code></td><td>No pueden existir dos valores iguales</td><td><code>email VARCHAR(150) UNIQUE</code></td></tr>
    <tr><td><code>CHECK</code></td><td>Valida que el valor cumpla una condición</td><td><code>salario DECIMAL CHECK (salario >= 0)</code></td></tr>
    <tr><td><code>DEFAULT</code></td><td>Valor automático si no se especifica</td><td><code>activo TINYINT DEFAULT 1</code></td></tr>
    <tr><td><code>PRIMARY KEY</code></td><td>Identificador único, no nulo</td><td><code>id INT PRIMARY KEY</code></td></tr>
    <tr><td><code>FOREIGN KEY</code></td><td>Referencia a otra tabla</td><td><code>FOREIGN KEY (dept_id) REFERENCES departamentos(id)</code></td></tr>
  </tbody>
</table>
        `
      },

      {
        id: 'relaciones-cardinalidad',
        title: 'Relaciones y Cardinalidad',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p>Las relaciones describen <strong>cómo se conectan las tablas</strong> entre sí. La cardinalidad indica cuántos registros de una tabla se relacionan con cuántos de la otra.</p>

<h2>Tipos de relaciones</h2>

<h3>1️⃣ Uno a Uno (1:1)</h3>
<p>Un registro de la tabla A se relaciona con <strong>exactamente uno</strong> de la tabla B.</p>
<div class="diagram-box">
  <code>empleado (1) ←→ (1) perfil_empleado</code><br>
  <small>Cada empleado tiene un solo perfil; cada perfil pertenece a un solo empleado.</small>
</div>

<h3>1️⃣➡️∞ Uno a Muchos (1:N)</h3>
<p>Es la relación más común. Un registro de A se relaciona con <strong>varios</strong> de B, pero cada B pertenece a solo un A.</p>
<div class="diagram-box">
  <code>departamento (1) ←→ (N) empleados</code><br>
  <small>Un departamento tiene muchos empleados, pero cada empleado pertenece a un solo departamento.</small>
</div>
<pre><code class="language-sql">-- departamento_id en empleados es una FK que apunta a departamentos
SELECT d.nombre AS departamento, e.nombre AS empleado
FROM departamentos d
JOIN empleados e ON d.departamento_id = e.departamento_id;</code></pre>

<h3>∞➡️∞ Muchos a Muchos (N:M)</h3>
<p>Varios registros de A se relacionan con varios de B. Se implementa con una <strong>tabla intermedia</strong>.</p>
<div class="diagram-box">
  <code>estudiantes (N) ←→ [inscripciones] ←→ (M) cursos</code><br>
  <small>Un estudiante puede inscribirse en muchos cursos; un curso puede tener muchos estudiantes.</small>
</div>

<div class="info-box">
  <strong>La tabla intermedia</strong> (o tabla de unión) contiene las llaves foráneas de ambas tablas y puede tener columnas adicionales como <code>fecha_inscripcion</code> o <code>calificacion</code>.
</div>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 3: NORMALIZACIÓN
  // ─────────────────────────────────────────────────────────────
  {
    id: 'normalizacion',
    title: 'Normalización',
    icon: '📐',
    level: 'intermedio',
    description: 'Aprende a diseñar bases de datos sin redundancias, errores de actualización ni inconsistencias.',
    topics: [
      {
        id: 'intro-normalizacion',
        title: '¿Qué es Normalizar?',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p><strong>Normalizar</strong> una base de datos significa organizarla siguiendo reglas formales para <strong>eliminar la redundancia</strong> (datos duplicados) y <strong>asegurar la integridad</strong> de la información.</p>
<p>Imagina una hoja de Excel donde tienes el nombre del cliente repetido en cada pedido. Si el cliente cambia su nombre, tendrías que actualizarlo en 50 filas. Una base de datos normalizada solo lo guarda en un lugar.</p>

<h2>Problemas que evita la normalización</h2>
<ul class="feature-list">
  <li>🔁 <strong>Duplicidad de datos:</strong> el mismo dato guardado en múltiples lugares</li>
  <li>✏️ <strong>Anomalía de actualización:</strong> actualizar un dato en un lugar y olvidar en otro</li>
  <li>🗑️ <strong>Anomalía de eliminación:</strong> borrar un registro y perder información relacionada</li>
  <li>➕ <strong>Anomalía de inserción:</strong> no poder insertar datos sin información incompleta</li>
</ul>

<h2>Tabla mal diseñada (sin normalizar)</h2>
<table class="result-table">
  <thead><tr><th>pedido_id</th><th>cliente_nombre</th><th>cliente_email</th><th>producto</th><th>categoria</th><th>precio</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Carlos Mendoza</td><td>c.mendoza@gmail.com</td><td>Teclado</td><td>Tecnología</td><td>289000</td></tr>
    <tr><td>2</td><td>Carlos Mendoza</td><td>c.mendoza@gmail.com</td><td>Monitor</td><td>Tecnología</td><td>1250000</td></tr>
    <tr><td>3</td><td>Elena Soto</td><td>e.soto@gmail.com</td><td>Teclado</td><td>Tecnología</td><td>289000</td></tr>
  </tbody>
</table>
<div class="common-errors">
  <strong>Problemas de esta tabla:</strong>
  <ul>
    <li>Carlos aparece dos veces — si cambia su email hay que actualizarlo en 2 filas</li>
    <li>"Teclado" aparece dos veces con el mismo precio — si cambia hay que actualizar en 2 filas</li>
    <li>Si borramos el pedido 3, perdemos el único registro del precio del Teclado</li>
  </ul>
</div>
        `
      },

      {
        id: 'formas-normales',
        title: '1FN, 2FN y 3FN',
        level: 'intermedio',
        content: `
<h2>Primera Forma Normal (1FN)</h2>
<p>Una tabla está en 1FN si:</p>
<ul>
  <li>Cada columna contiene valores <strong>atómicos</strong> (indivisibles, no listas)</li>
  <li>No hay grupos repetidos de columnas</li>
  <li>Cada fila es única (tiene llave primaria)</li>
</ul>

<div class="common-errors">
  <strong>❌ Viola 1FN:</strong> <code>telefonos: "310-555-0101, 320-555-0202"</code> — múltiples valores en una celda
</div>
<div class="info-box success">
  <strong>✅ Cumple 1FN:</strong> Crear una tabla <code>telefonos_cliente</code> con una fila por cada teléfono.
</div>

<h2>Segunda Forma Normal (2FN)</h2>
<p>Una tabla está en 2FN si:</p>
<ul>
  <li>Está en 1FN</li>
  <li>Todos los atributos no clave dependen de <strong>toda la llave primaria</strong> (no solo una parte)</li>
</ul>
<p>Aplica cuando la llave primaria es <strong>compuesta</strong>.</p>

<div class="common-errors">
  <strong>❌ Viola 2FN:</strong> En una tabla con PK compuesta <code>(estudiante_id, curso_id)</code>, si guardaras <code>nombre_estudiante</code> — depende solo de <code>estudiante_id</code>, no de <code>curso_id</code>.
</div>
<div class="info-box success">
  <strong>✅ Solución:</strong> El nombre va en la tabla <code>estudiantes</code>. En <code>inscripciones</code> solo guardas <code>estudiante_id</code> como FK.
</div>

<h2>Tercera Forma Normal (3FN)</h2>
<p>Una tabla está en 3FN si:</p>
<ul>
  <li>Está en 2FN</li>
  <li>No hay dependencias <strong>transitivas</strong> (un atributo no clave no debe depender de otro atributo no clave)</li>
</ul>

<div class="common-errors">
  <strong>❌ Viola 3FN:</strong> Si en la tabla de empleados guardas <code>nombre_departamento</code> además de <code>departamento_id</code>. El nombre depende del departamento_id, no del empleado_id.
</div>
<div class="info-box success">
  <strong>✅ Solución:</strong> El nombre del departamento va en la tabla <code>departamentos</code>. En empleados solo guardas <code>departamento_id</code> como FK.
</div>

<h2>Resultado después de normalizar</h2>
<pre><code class="language-sql">-- Tabla clientes (independiente)
CREATE TABLE clientes (
  cliente_id INT PRIMARY KEY,
  nombre     VARCHAR(100),
  email      VARCHAR(150) UNIQUE
);

-- Tabla productos (independiente)
CREATE TABLE productos (
  producto_id  INT PRIMARY KEY,
  nombre       VARCHAR(200),
  precio       DECIMAL(10,2),
  categoria_id INT,  -- FK a categorias
);

-- Tabla pedidos (relaciona clientes y productos)
CREATE TABLE pedidos (
  pedido_id   INT PRIMARY KEY,
  cliente_id  INT,   -- FK a clientes
  producto_id INT,   -- FK a productos
  fecha       DATE,
  FOREIGN KEY (cliente_id)  REFERENCES clientes(cliente_id),
  FOREIGN KEY (producto_id) REFERENCES productos(producto_id)
);</code></pre>

<div class="info-box">
  <strong>¿Cuándo NO normalizar tanto?</strong> En bases de datos de reportes (Data Warehouses y OLAP), a veces se desnormaliza intencionalmente para acelerar las consultas de análisis masivo.
</div>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 4: BASE DE DATOS DE PRÁCTICA
  // ─────────────────────────────────────────────────────────────
  {
    id: 'base-de-datos',
    title: 'Base de Datos de Práctica',
    icon: '🏗️',
    level: 'basico',
    description: 'Conoce la base de datos academia_sql usada en todos los ejemplos y ejercicios.',
    topics: [
      {
        id: 'academia-sql',
        title: 'La base de datos academia_sql',
        level: 'basico',
        content: `
<h2>¿Qué es academia_sql?</h2>
<p>Es la base de datos de práctica de esta libreta. Simula el sistema de una <strong>empresa de cursos en línea</strong> que también vende productos tecnológicos. Tiene <strong>11 tablas relacionadas entre sí</strong> con datos reales suficientes para practicar todos los temas: desde un SELECT básico hasta CTEs y funciones de ventana.</p>
<p>Vas a crearla tú mismo, paso a paso, copiando y ejecutando los bloques de código SQL a continuación en MySQL Workbench.</p>

<h2>Paso 1 — Instalar MySQL y MySQL Workbench</h2>
<p>Si aún no tienes MySQL instalado, hazlo desde el sitio oficial de MySQL. Busca "MySQL Installer" en tu buscador y descárgalo del sitio oficial <strong>mysql.com</strong>.</p>
<ul class="feature-list">
  <li>Durante la instalación selecciona: <strong>MySQL Server</strong> + <strong>MySQL Workbench</strong></li>
  <li>Cuando te pida una contraseña para <code>root</code>, escoge una que recuerdes bien</li>
</ul>

<h2>Paso 2 — Conectarte en MySQL Workbench</h2>
<ol>
  <li>Abre <strong>MySQL Workbench</strong> desde el menú de inicio.</li>
  <li>En la pantalla de inicio verás una conexión llamada <em>"Local instance MySQL"</em> o similar.</li>
  <li>Haz <strong>doble clic</strong> sobre ella e ingresa tu contraseña.</li>
  <li>Verás el editor de SQL en blanco — ¡ya estás dentro!</li>
</ol>
<div class="info-box">
  Si no aparece ninguna conexión, haz clic en el ícono <strong>+</strong> junto a "MySQL Connections" y configura: Host <code>127.0.0.1</code>, Puerto <code>3306</code>, Usuario <code>root</code>.
</div>

<h2>Paso 3 — Crear la base de datos y las tablas</h2>
<p>Abre una nueva pestaña de SQL (<kbd>Ctrl</kbd> + <kbd>T</kbd>), copia el siguiente bloque completo y ejecútalo con <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Enter</kbd>:</p>
<pre><code class="language-sql">-- Crear (o recrear) la base de datos
DROP DATABASE IF EXISTS academia_sql;
CREATE DATABASE academia_sql
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE academia_sql;

-- ── Tabla: departamentos ─────────────────────────────────────
CREATE TABLE departamentos (
  departamento_id  INT           AUTO_INCREMENT PRIMARY KEY,
  nombre           VARCHAR(100)  NOT NULL UNIQUE,
  descripcion      VARCHAR(255),
  presupuesto      DECIMAL(12,2) DEFAULT 0.00,
  ciudad           VARCHAR(100)
);

-- ── Tabla: empleados ────────────────────────────────────────
CREATE TABLE empleados (
  empleado_id      INT           AUTO_INCREMENT PRIMARY KEY,
  nombre           VARCHAR(100)  NOT NULL,
  apellido         VARCHAR(100)  NOT NULL,
  email            VARCHAR(150)  NOT NULL UNIQUE,
  departamento_id  INT,
  salario          DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  fecha_contrato   DATE          NOT NULL,
  cargo            VARCHAR(100),
  activo           TINYINT(1)    NOT NULL DEFAULT 1,
  FOREIGN KEY (departamento_id) REFERENCES departamentos(departamento_id)
);

-- ── Tabla: categorias ───────────────────────────────────────
CREATE TABLE categorias (
  categoria_id     INT           AUTO_INCREMENT PRIMARY KEY,
  nombre           VARCHAR(100)  NOT NULL UNIQUE,
  descripcion      VARCHAR(255)
);

-- ── Tabla: profesores ───────────────────────────────────────
CREATE TABLE profesores (
  profesor_id      INT           AUTO_INCREMENT PRIMARY KEY,
  nombre           VARCHAR(100)  NOT NULL,
  apellido         VARCHAR(100)  NOT NULL,
  email            VARCHAR(150)  NOT NULL UNIQUE,
  especialidad     VARCHAR(150),
  salario          DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  fecha_contrato   DATE
);

-- ── Tabla: cursos ────────────────────────────────────────────
CREATE TABLE cursos (
  curso_id         INT           AUTO_INCREMENT PRIMARY KEY,
  nombre           VARCHAR(200)  NOT NULL,
  descripcion      TEXT,
  categoria_id     INT,
  profesor_id      INT,
  precio           DECIMAL(8,2)  NOT NULL DEFAULT 0.00,
  nivel            ENUM('Básico','Intermedio','Avanzado') DEFAULT 'Básico',
  duracion_horas   INT           DEFAULT 0,
  activo           TINYINT(1)    NOT NULL DEFAULT 1,
  fecha_creacion   DATE,
  FOREIGN KEY (categoria_id) REFERENCES categorias(categoria_id),
  FOREIGN KEY (profesor_id)  REFERENCES profesores(profesor_id)
);

-- ── Tabla: estudiantes ──────────────────────────────────────
CREATE TABLE estudiantes (
  estudiante_id    INT           AUTO_INCREMENT PRIMARY KEY,
  nombre           VARCHAR(100)  NOT NULL,
  apellido         VARCHAR(100)  NOT NULL,
  email            VARCHAR(150)  NOT NULL UNIQUE,
  fecha_nacimiento DATE,
  ciudad           VARCHAR(100),
  carrera          VARCHAR(150),
  fecha_registro   DATE          NOT NULL
);

-- ── Tabla: inscripciones ────────────────────────────────────
CREATE TABLE inscripciones (
  inscripcion_id   INT           AUTO_INCREMENT PRIMARY KEY,
  estudiante_id    INT           NOT NULL,
  curso_id         INT           NOT NULL,
  fecha_inscripcion DATE         NOT NULL,
  calificacion     DECIMAL(4,2),
  estado           ENUM('Activo','Completado','Abandonado') DEFAULT 'Activo',
  FOREIGN KEY (estudiante_id) REFERENCES estudiantes(estudiante_id),
  FOREIGN KEY (curso_id)      REFERENCES cursos(curso_id)
);

-- ── Tabla: clientes ──────────────────────────────────────────
CREATE TABLE clientes (
  cliente_id       INT           AUTO_INCREMENT PRIMARY KEY,
  nombre           VARCHAR(100)  NOT NULL,
  apellido         VARCHAR(100)  NOT NULL,
  email            VARCHAR(150)  NOT NULL UNIQUE,
  telefono         VARCHAR(20),
  ciudad           VARCHAR(100),
  fecha_registro   DATE          NOT NULL
);

-- ── Tabla: productos ─────────────────────────────────────────
CREATE TABLE productos (
  producto_id      INT           AUTO_INCREMENT PRIMARY KEY,
  nombre           VARCHAR(200)  NOT NULL,
  descripcion      TEXT,
  precio           DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  categoria_id     INT,
  stock            INT           NOT NULL DEFAULT 0,
  activo           TINYINT(1)    NOT NULL DEFAULT 1,
  FOREIGN KEY (categoria_id) REFERENCES categorias(categoria_id)
);

-- ── Tabla: ventas ────────────────────────────────────────────
CREATE TABLE ventas (
  venta_id         INT           AUTO_INCREMENT PRIMARY KEY,
  cliente_id       INT           NOT NULL,
  empleado_id      INT,
  fecha_venta      DATE          NOT NULL,
  total            DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  estado           ENUM('Pendiente','Pagada','Cancelada') DEFAULT 'Pendiente',
  FOREIGN KEY (cliente_id)  REFERENCES clientes(cliente_id),
  FOREIGN KEY (empleado_id) REFERENCES empleados(empleado_id)
);

-- ── Tabla: detalle_ventas ────────────────────────────────────
CREATE TABLE detalle_ventas (
  detalle_id       INT           AUTO_INCREMENT PRIMARY KEY,
  venta_id         INT           NOT NULL,
  producto_id      INT           NOT NULL,
  cantidad         INT           NOT NULL DEFAULT 1,
  precio_unitario  DECIMAL(10,2) NOT NULL,
  subtotal         DECIMAL(12,2) GENERATED ALWAYS AS (cantidad * precio_unitario) STORED,
  FOREIGN KEY (venta_id)    REFERENCES ventas(venta_id),
  FOREIGN KEY (producto_id) REFERENCES productos(producto_id)
);</code></pre>

<h2>Paso 4 — Insertar los datos de práctica</h2>
<p>En la misma pestaña (o una nueva), copia y ejecuta este bloque:</p>
<pre><code class="language-sql">USE academia_sql;

-- Departamentos
INSERT INTO departamentos (nombre, descripcion, presupuesto, ciudad) VALUES
('Tecnología',       'Desarrollo e infraestructura',   850000.00, 'Bogotá'),
('Ventas',           'Comercial y atención al cliente', 600000.00, 'Medellín'),
('Recursos Humanos', 'Gestión del personal',            400000.00, 'Bogotá'),
('Marketing',        'Estrategias de marca',            500000.00, 'Cali'),
('Finanzas',         'Control de presupuesto',          700000.00, 'Bogotá'),
('Operaciones',      'Logística y gestión de procesos', 450000.00, 'Barranquilla');

-- Empleados
INSERT INTO empleados (nombre, apellido, email, departamento_id, salario, fecha_contrato, cargo) VALUES
('Carlos',    'Ramírez',  'c.ramirez@academia.co',   1, 5500000, '2020-03-15', 'Desarrollador Senior'),
('Ana',       'Torres',   'a.torres@academia.co',    1, 4800000, '2021-06-01', 'Desarrolladora Frontend'),
('Luis',      'Gómez',    'l.gomez@academia.co',     2, 3800000, '2019-11-20', 'Ejecutivo de Ventas'),
('María',     'López',    'm.lopez@academia.co',     2, 3600000, '2022-01-10', 'Ejecutiva de Ventas'),
('Pedro',     'Martínez', 'p.martinez@academia.co',  3, 4200000, '2018-07-05', 'Jefe de RRHH'),
('Sofía',     'Herrera',  's.herrera@academia.co',   4, 4500000, '2021-03-22', 'Analista de Marketing'),
('Andrés',    'Vargas',   'a.vargas@academia.co',    5, 5200000, '2017-09-14', 'Contador Senior'),
('Valentina', 'Cruz',     'v.cruz@academia.co',      1, 5800000, '2016-05-30', 'Arquitecta de Software'),
('Diego',     'Medina',   'd.medina@academia.co',    6, 3500000, '2023-02-01', 'Coordinador de Logística'),
('Camila',    'Parra',    'c.parra@academia.co',     4, 4100000, '2022-08-15', 'Diseñadora Gráfica'),
('Roberto',   'Silva',    'r.silva@academia.co',     2, 3900000, '2020-10-05', 'Gerente de Ventas'),
('Laura',     'Jiménez',  'l.jimenez@academia.co',   3, 3700000, '2021-12-01', 'Analista de RRHH'),
('Felipe',    'Morales',  'f.morales@academia.co',   1, 5100000, '2019-04-18', 'Desarrollador Backend'),
('Isabel',    'Castillo', 'i.castillo@academia.co',  5, 4900000, '2018-11-25', 'Directora Financiera'),
('Sebastián', 'Rojas',    's.rojas@academia.co',     6, 3600000, '2023-06-10', 'Analista de Operaciones');

-- Categorías
INSERT INTO categorias (nombre, descripcion) VALUES
('Bases de Datos',  'SQL, NoSQL y modelado de datos'),
('Programación',    'Lenguajes y algoritmos'),
('Diseño Web',      'HTML, CSS, JavaScript y frameworks'),
('Data Science',    'Análisis de datos y machine learning'),
('Redes',           'Redes y ciberseguridad'),
('Cloud Computing', 'AWS, Azure, GCP'),
('Electrónica',     'Electrónica y hardware');

-- Profesores
INSERT INTO profesores (nombre, apellido, email, especialidad, salario, fecha_contrato) VALUES
('Daniela',  'Ríos',    'd.rios@academia.co',    'Bases de Datos y SQL',            6500000, '2018-01-15'),
('Mauricio', 'Blanco',  'm.blanco@academia.co',  'Python y Machine Learning',       7000000, '2017-03-10'),
('Patricia', 'Vega',    'p.vega@academia.co',    'Desarrollo Web Frontend',         5800000, '2019-07-20'),
('Javier',   'Navarro', 'j.navarro@academia.co', 'Redes y Ciberseguridad',          6200000, '2020-01-08'),
('Lucía',    'Pedraza', 'l.pedraza@academia.co', 'Cloud Computing y DevOps',        6800000, '2018-09-01'),
('Héctor',   'Salinas', 'h.salinas@academia.co', 'Java y Arquitectura de Software', 7200000, '2016-05-14'),
('Carolina', 'Fuentes', 'c.fuentes@academia.co', 'Data Science y Big Data',         7500000, '2019-02-25');

-- Cursos
INSERT INTO cursos (nombre, descripcion, categoria_id, profesor_id, precio, nivel, duracion_horas, fecha_creacion) VALUES
('SQL desde Cero',              'SQL desde fundamentos hasta consultas avanzadas',       1, 1,  89000, 'Básico',      20, '2022-01-10'),
('MySQL Avanzado',              'Optimización, stored procedures y triggers',            1, 1, 149000, 'Avanzado',    35, '2022-03-15'),
('Python para Data Science',    'Análisis de datos con Python y Pandas',                4, 2, 129000, 'Intermedio',  40, '2021-09-01'),
('Machine Learning con Python', 'Algoritmos de ML supervisados y no supervisados',      4, 2, 199000, 'Avanzado',    60, '2022-06-20'),
('Diseño Web Moderno',          'HTML5, CSS3 y JavaScript responsive',                  3, 3,  79000, 'Básico',      25, '2021-11-05'),
('React desde Cero',            'Componentes, hooks y APIs en React',                   3, 3, 119000, 'Intermedio',  45, '2022-08-10'),
('Redes para Principiantes',    'Fundamentos de redes, TCP/IP y protocolos',            5, 4,  69000, 'Básico',      18, '2022-02-14'),
('AWS Cloud Practitioner',      'Introducción a Amazon Web Services',                   6, 5, 159000, 'Básico',      30, '2023-01-20'),
('Bases de Datos NoSQL',        'MongoDB, Redis y datos no relacionales',               1, 1, 109000, 'Intermedio',  28, '2023-04-05'),
('Java Backend con Spring',     'APIs REST con Spring Boot',                            2, 6, 169000, 'Avanzado',    55, '2022-11-15'),
('Data Engineering con Spark',  'Pipelines de datos y PySpark',                        4, 7, 219000, 'Avanzado',    70, '2023-07-01'),
('JavaScript ES6+',             'JavaScript moderno y programación funcional',          3, 3,  89000, 'Básico',      22, '2021-06-12'),
('PostgreSQL Profesional',      'Consultas avanzadas e índices en PostgreSQL',          1, 1, 139000, 'Intermedio',  32, '2023-03-18'),
('Ciberseguridad Básica',       'Fundamentos de seguridad informática',                 5, 4,  89000, 'Básico',      20, '2022-07-30'),
('Google Cloud con BigQuery',   'Análisis masivo de datos en GCP con BigQuery',         6, 5, 189000, 'Avanzado',    48, '2023-09-10');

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
( 1,  1, '2022-02-01',  9.5, 'Completado'), ( 1,  3, '2022-05-10',  8.8, 'Completado'),
( 2,  1, '2022-02-15',  7.2, 'Completado'), ( 2,  3, '2022-06-01',  9.1, 'Completado'),
( 2,  4, '2022-09-20',  8.5, 'Completado'), ( 3,  1, '2022-03-01',  6.8, 'Completado'),
( 3,  5, '2022-07-14',  9.0, 'Completado'), ( 4,  3, '2022-04-10',  9.8, 'Completado'),
( 4,  4, '2022-10-05',  9.5, 'Activo'),     ( 5,  1, '2022-05-20',  5.5, 'Abandonado'),
( 5,  7, '2022-08-11',  8.0, 'Completado'), ( 6,  5, '2022-06-15',  7.5, 'Completado'),
( 6,  6, '2022-11-20',  8.2, 'Activo'),     ( 7,  1, '2022-07-01',  9.2, 'Completado'),
( 7,  2, '2023-01-10',  8.7, 'Activo'),     ( 8,  3, '2022-08-05',  9.6, 'Completado'),
( 8,  4, '2023-02-01',  9.3, 'Activo'),     ( 9,  8, '2022-09-10',  7.8, 'Completado'),
( 9,  6, '2023-01-25',  8.1, 'Activo'),     (10,  1, '2022-10-01',  9.9, 'Completado'),
(10,  2, '2023-03-05', 10.0, 'Activo'),     (11,  3, '2023-02-10',  8.9, 'Activo'),
(11,  4, '2023-04-15', NULL, 'Activo'),     (12,  1, '2023-03-01',  9.4, 'Completado'),
(12,  3, '2023-05-10', NULL, 'Activo'),     (13,  5, '2023-04-10',  8.6, 'Activo'),
(13,  6, '2023-06-01', NULL, 'Activo'),     (14,  5, '2023-04-20',  7.9, 'Activo'),
(15,  1, '2023-06-01', NULL, 'Activo'),     (15,  7, '2023-07-15', NULL, 'Activo');

-- Clientes
INSERT INTO clientes (nombre, apellido, email, telefono, ciudad, fecha_registro) VALUES
('Carlos',    'Mendoza',  'c.mendoza@gmail.com',  '310-555-0101', 'Bogotá',       '2021-03-10'),
('Elena',     'Soto',     'e.soto@gmail.com',     '320-555-0202', 'Medellín',     '2021-05-22'),
('Rodrigo',   'Peña',     'r.pena@gmail.com',     '315-555-0303', 'Cali',         '2021-07-14'),
('Carmen',    'Lozano',   'c.lozano@gmail.com',   '300-555-0404', 'Barranquilla', '2021-09-01'),
('Javier',    'Moreno',   'j.moreno@gmail.com',   '312-555-0505', 'Bogotá',       '2022-01-15'),
('Adriana',   'Díaz',     'a.diaz@gmail.com',     '318-555-0606', 'Pereira',      '2022-03-20'),
('Fernando',  'Álvarez',  'f.alvarez@gmail.com',  '311-555-0707', 'Bogotá',       '2022-05-18'),
('Mónica',    'Guerrero', 'm.guerrero@gmail.com', '317-555-0808', 'Manizales',    '2022-08-30'),
('Alejandro', 'Torres',   'al.torres@gmail.com',  '322-555-0909', 'Bogotá',       '2023-01-05'),
('Beatriz',   'Santos',   'b.santos@gmail.com',   '313-555-1010', 'Cartagena',    '2023-03-22');

-- Productos
INSERT INTO productos (nombre, descripcion, precio, categoria_id, stock) VALUES
('Teclado Mecánico RGB',   'Gaming con switches Cherry MX Blue',       289000, 2,  45),
('Monitor 27" 4K',         'Panel IPS UHD 144Hz',                     1250000, 2,  12),
('Mouse Inalámbrico',      'Ergonómico 3200 DPI',                       89000, 2,  80),
('Audífonos Bluetooth',    'Cancelación de ruido, 30h batería',        345000, 2,  30),
('Webcam Full HD',         '1080p con micrófono integrado',            159000, 2,  25),
('Silla Ergonómica',       'Soporte lumbar y apoyabrazos ajustables',  890000, 6,   8),
('Disco SSD 1TB',          'NVMe M.2',                                 310000, 2,  60),
('Laptop Stand',           'Soporte ajustable de aluminio',             75000, 2, 100),
('Hub USB-C 7 puertos',    'Multipuerto USB-C para laptop',            120000, 2,  55),
('Taza Programador',       '"</> code & coffee"',                       35000, 6, 200),
('Libro: SQL Avanzado',    'Guía práctica para profesionales',          85000, 1,  40),
('Libro: Python Data Sci.','Análisis con Python paso a paso',           92000, 1,  35),
('Mousepad XL',            'Extra grande antideslizante 90x40cm',      55000, 2,  70),
('Cable HDMI 2.1',         'Alta velocidad 2m para 4K/8K',             45000, 2, 150),
('Cámara Web 4K',          'Autoenfoque y luz integrada',             280000, 2,  18);

-- Ventas
INSERT INTO ventas (cliente_id, empleado_id, fecha_venta, total, estado) VALUES
(1,3,'2022-03-15', 289000,'Pagada'), (2,4,'2022-04-20',1250000,'Pagada'),
(3,3,'2022-05-10', 178000,'Pagada'), (1,4,'2022-06-05', 345000,'Pagada'),
(4,3,'2022-07-22', 469000,'Pagada'), (5,4,'2022-08-14', 890000,'Pagada'),
(6,3,'2022-09-30', 310000,'Pagada'), (7,4,'2022-10-12', 159000,'Pagada'),
(2,3,'2022-11-25', 195000,'Pagada'), (8,4,'2022-12-20', 120000,'Pagada'),
(9,3,'2023-01-18', 289000,'Pagada'), (3,4,'2023-02-08', 955000,'Pagada'),
(5,3,'2023-03-15', 430000,'Pagada'), (10,4,'2023-04-22',177000,'Pagada'),
(1,3,'2023-05-10', 310000,'Pagada'), (6,4,'2023-06-18', 840000,'Pagada'),
(7,3,'2023-07-29',  75000,'Pagada'), (4,4,'2023-08-11', 602000,'Pagada'),
(8,3,'2023-09-25', 380000,'Pendiente'),(9,4,'2023-10-14',689000,'Pendiente'),
(2,3,'2023-11-01', 345000,'Pagada'), (10,4,'2023-11-30',120000,'Pagada'),
(1,3,'2024-01-10', 445000,'Pagada'), (5,4,'2024-01-25', 178000,'Pagada'),
(3,3,'2024-02-15',1250000,'Pagada');

-- Detalle de ventas
INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario) VALUES
(1,1,1,289000),(2,2,1,1250000),(3,3,2,89000),(4,4,1,345000),
(5,3,1,89000),(5,5,1,159000),(5,13,1,55000),(6,6,1,890000),
(7,7,1,310000),(8,5,1,159000),(9,9,1,120000),(9,10,1,35000),
(9,14,1,45000),(10,8,1,75000),(10,14,1,45000),(11,1,1,289000),
(12,2,1,1250000),(12,13,1,55000),(12,8,1,75000),(13,4,1,345000),
(13,14,2,45000),(14,10,2,35000),(14,11,1,85000),(14,12,1,92000),
(15,7,1,310000),(16,6,1,890000),(17,8,1,75000),(18,9,1,120000),
(18,1,1,289000),(18,10,1,35000),(18,14,2,45000),(19,4,1,345000),
(19,14,1,45000),(20,2,1,1250000),(20,9,1,120000),(20,8,1,75000),
(20,14,2,45000),(21,4,1,345000),(22,9,1,120000),(23,1,1,289000),
(23,3,1,89000),(23,13,1,55000),(24,3,2,89000),(25,2,1,1250000);</code></pre>

<h2>Paso 5 — Verificar que todo quedó bien</h2>
<p>Abre una nueva pestaña de consultas (<kbd>Ctrl</kbd> + <kbd>T</kbd>) y ejecuta esto:</p>
<pre><code class="language-sql">-- Seleccionar la base de datos
USE academia_sql;

-- Ver las tablas creadas
SHOW TABLES;

-- Verificar filas en cada tabla
SELECT 'departamentos'  AS tabla, COUNT(*) AS filas FROM departamentos  UNION ALL
SELECT 'empleados',              COUNT(*)           FROM empleados       UNION ALL
SELECT 'cursos',                 COUNT(*)           FROM cursos          UNION ALL
SELECT 'estudiantes',            COUNT(*)           FROM estudiantes     UNION ALL
SELECT 'inscripciones',          COUNT(*)           FROM inscripciones   UNION ALL
SELECT 'ventas',                 COUNT(*)           FROM ventas;</code></pre>

<p>Deberías ver algo así:</p>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>tabla</th><th>filas</th></tr></thead>
  <tbody>
    <tr><td>departamentos</td><td>6</td></tr>
    <tr><td>empleados</td><td>15</td></tr>
    <tr><td>cursos</td><td>15</td></tr>
    <tr><td>estudiantes</td><td>15</td></tr>
    <tr><td>inscripciones</td><td>30</td></tr>
    <tr><td>ventas</td><td>25</td></tr>
  </tbody>
</table>
</div>

<h2>Tablas incluidas y su relación</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Tabla</th><th>Filas</th><th>Descripción</th><th>Se relaciona con</th></tr></thead>
  <tbody>
    <tr><td><code>departamentos</code></td><td>6</td><td>Áreas de la empresa</td><td>empleados</td></tr>
    <tr><td><code>empleados</code></td><td>15</td><td>Personal de la empresa</td><td>departamentos, ventas</td></tr>
    <tr><td><code>categorias</code></td><td>7</td><td>Categorías de cursos y productos</td><td>cursos, productos</td></tr>
    <tr><td><code>profesores</code></td><td>7</td><td>Instructores</td><td>cursos</td></tr>
    <tr><td><code>cursos</code></td><td>15</td><td>Catálogo de cursos</td><td>categorias, profesores, inscripciones</td></tr>
    <tr><td><code>estudiantes</code></td><td>15</td><td>Alumnos inscritos</td><td>inscripciones</td></tr>
    <tr><td><code>inscripciones</code></td><td>30</td><td>Tabla intermedia N:M</td><td>estudiantes, cursos</td></tr>
    <tr><td><code>clientes</code></td><td>10</td><td>Compradores de la tienda</td><td>ventas</td></tr>
    <tr><td><code>productos</code></td><td>15</td><td>Productos tecnológicos</td><td>categorias, detalle_ventas</td></tr>
    <tr><td><code>ventas</code></td><td>25</td><td>Cabecera de cada venta</td><td>clientes, empleados, detalle_ventas</td></tr>
    <tr><td><code>detalle_ventas</code></td><td>45</td><td>Líneas de producto por venta</td><td>ventas, productos</td></tr>
  </tbody>
</table>
</div>

<h2>Primeras consultas para explorar los datos</h2>
<pre><code class="language-sql">-- ¿Qué estudiantes existen?
SELECT nombre, apellido, ciudad, carrera FROM estudiantes;

-- ¿Qué cursos hay y cuánto cuestan?
SELECT nombre, nivel, precio, duracion_horas FROM cursos ORDER BY precio;

-- ¿Qué empleado pertenece a qué departamento?
SELECT e.nombre, e.cargo, d.nombre AS departamento
FROM empleados e
JOIN departamentos d ON e.departamento_id = d.departamento_id;

-- ¿Cuántos estudiantes se inscribieron en cada curso?
SELECT c.nombre AS curso, COUNT(i.inscripcion_id) AS inscritos
FROM cursos c
LEFT JOIN inscripciones i ON c.curso_id = i.curso_id
GROUP BY c.curso_id, c.nombre
ORDER BY inscritos DESC;</code></pre>

<div class="common-errors">
  <h3>❓ Preguntas frecuentes</h3>
  <ul>
    <li><strong>¿El script borra datos anteriores?</strong> Sí. Comienza con <code>DROP DATABASE IF EXISTS academia_sql</code>, así que si lo ejecutas de nuevo reinicia todo.</li>
    <li><strong>¿Puedo modificar los datos?</strong> Claro. Es tu base de datos local; practica INSERT, UPDATE y DELETE sin miedo.</li>
    <li><strong>¿Y si algo sale mal?</strong> Vuelve a ejecutar el script y todo se recrea desde cero.</li>
  </ul>
</div>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 5: DDL — DEFINICIÓN DE ESTRUCTURAS
  // ─────────────────────────────────────────────────────────────
  {
    id: 'ddl',
    title: 'DDL — Definición de Estructuras',
    icon: '🏗️',
    level: 'intermedio',
    description: 'CREATE, ALTER, DROP, TRUNCATE, INDEX y VIEW para crear y modificar estructuras de base de datos.',
    topics: [
      {
        id: 'tipos-de-datos',
        title: 'Tipos de Datos en MySQL',
        level: 'basico',
        content: `
<h2>Tipos de Datos en MySQL</h2>
<p>Elegir el tipo de dato correcto para cada columna es una de las decisiones más importantes al diseñar una base de datos. Un tipo incorrecto puede desperdiciar espacio, provocar errores inesperados o degradar el rendimiento de las consultas.</p>

<h3>Tipos Numéricos</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Tipo</th><th>Rango</th><th>Bytes</th><th>Cuándo usarlo</th></tr></thead>
    <tbody>
      <tr><td>TINYINT</td><td>-128 a 127 (o 0-255 UNSIGNED)</td><td>1</td><td>Flags, estados pequeños, edades</td></tr>
      <tr><td>SMALLINT</td><td>-32,768 a 32,767</td><td>2</td><td>Contadores moderados, códigos postales</td></tr>
      <tr><td>INT / INTEGER</td><td>-2,147,483,648 a 2,147,483,647</td><td>4</td><td>IDs, cantidades generales (el más común)</td></tr>
      <tr><td>BIGINT</td><td>±9.2 × 10¹⁸</td><td>8</td><td>IDs de sistemas masivos, timestamps en ms</td></tr>
      <tr><td>DECIMAL(p,s)</td><td>Exacto hasta 65 dígitos</td><td>Variable</td><td>Dinero, precios, calificaciones exactas</td></tr>
      <tr><td>FLOAT</td><td>±3.4 × 10³⁸ aprox.</td><td>4</td><td>Mediciones científicas (no usar para dinero)</td></tr>
      <tr><td>DOUBLE</td><td>±1.8 × 10³⁰⁸ aprox.</td><td>8</td><td>Cálculos científicos de alta precisión</td></tr>
    </tbody>
  </table>
</div>

<div class="info-box">
  <strong>⚠️ DECIMAL vs FLOAT para dinero:</strong> Nunca uses FLOAT o DOUBLE para valores monetarios. Estos tipos usan punto flotante binario y pueden introducir errores de redondeo. Usa siempre <code>DECIMAL(10,2)</code> para precios y montos.
</div>

<pre><code class="language-sql">-- Ejemplos de tipos numéricos en academia_sql
SELECT
  salario,           -- DECIMAL(10,2)
  duracion_horas,    -- INT
  activo             -- TINYINT(1) = 0 o 1
FROM cursos
LIMIT 3;</code></pre>

<h3>Tipos de Texto</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Tipo</th><th>Longitud máx.</th><th>Almacenamiento</th><th>Cuándo usarlo</th></tr></thead>
    <tbody>
      <tr><td>CHAR(n)</td><td>255 caracteres</td><td>Fijo: siempre n bytes</td><td>Códigos de longitud fija (ISO país, DNI)</td></tr>
      <tr><td>VARCHAR(n)</td><td>65,535 caracteres</td><td>Variable: solo lo que ocupa</td><td>Nombres, emails, títulos (el más común)</td></tr>
      <tr><td>TEXT</td><td>65,535 bytes (~64 KB)</td><td>Fuera de la fila</td><td>Descripciones largas, comentarios</td></tr>
      <tr><td>MEDIUMTEXT</td><td>16 MB</td><td>Fuera de la fila</td><td>Artículos, documentos medianos</td></tr>
      <tr><td>LONGTEXT</td><td>4 GB</td><td>Fuera de la fila</td><td>Contenido muy extenso, HTML completo</td></tr>
      <tr><td>JSON</td><td>1 GB</td><td>Formato binario optimizado</td><td>Datos semiestructurados, configuraciones</td></tr>
    </tbody>
  </table>
</div>

<div class="info-box">
  <strong>CHAR vs VARCHAR:</strong><br>
  <code>CHAR(10)</code> para guardar "Ana" siempre usa 10 bytes (rellena con espacios). Ideal para columnas donde todos los valores tienen la misma longitud.<br>
  <code>VARCHAR(10)</code> para guardar "Ana" usa solo 4 bytes (3 + 1 de longitud). Ideal cuando la longitud varía mucho.
</div>

<h3>Tipos de Fecha y Hora</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Tipo</th><th>Formato</th><th>Rango</th><th>Cuándo usarlo</th></tr></thead>
    <tbody>
      <tr><td>DATE</td><td>YYYY-MM-DD</td><td>1000-01-01 a 9999-12-31</td><td>Fechas sin hora: nacimientos, contratos</td></tr>
      <tr><td>TIME</td><td>HH:MM:SS</td><td>-838:59:59 a 838:59:59</td><td>Duraciones, horarios</td></tr>
      <tr><td>DATETIME</td><td>YYYY-MM-DD HH:MM:SS</td><td>1000-01-01 a 9999-12-31</td><td>Eventos con fecha y hora exacta</td></tr>
      <tr><td>TIMESTAMP</td><td>YYYY-MM-DD HH:MM:SS</td><td>1970-01-01 a 2038-01-19</td><td>Auditoría: cuándo se creó/modificó un registro</td></tr>
      <tr><td>YEAR</td><td>YYYY</td><td>1901 a 2155</td><td>Solo año: año de publicación</td></tr>
    </tbody>
  </table>
</div>

<div class="info-box">
  <strong>DATE vs DATETIME vs TIMESTAMP:</strong><br>
  • <strong>DATE</strong>: solo fecha. Para fecha_nacimiento, fecha_contrato.<br>
  • <strong>DATETIME</strong>: fecha + hora, sin zona horaria. El valor no cambia si mueves el servidor.<br>
  • <strong>TIMESTAMP</strong>: fecha + hora en UTC. Se convierte a la zona horaria del servidor. Ideal para created_at / updated_at. Problema del año 2038.
</div>

<h3>Tipos Especiales</h3>
<pre><code class="language-sql">-- BOOLEAN (alias de TINYINT(1))
activo BOOLEAN DEFAULT TRUE   -- MySQL guarda 0 o 1

-- ENUM: lista cerrada de valores válidos
nivel ENUM('principiante', 'intermedio', 'avanzado') NOT NULL

-- JSON: datos estructurados flexibles (MySQL 5.7.8+)
metadatos JSON

-- Consultar dentro de JSON
SELECT preferencias->>'$.tema' AS tema FROM configuraciones;</code></pre>

<div class="best-practices">
  <strong>Buenas prácticas al elegir tipos de datos:</strong>
  <ul>
    <li>Usa el tipo más pequeño que cubra tus necesidades — ahorra espacio y acelera índices</li>
    <li>Usa <code>DECIMAL</code> para dinero, nunca <code>FLOAT</code></li>
    <li>Usa <code>VARCHAR</code> en lugar de <code>CHAR</code> a menos que la longitud sea siempre fija</li>
    <li>Usa <code>TIMESTAMP</code> con <code>DEFAULT CURRENT_TIMESTAMP</code> para columnas de auditoría</li>
    <li>Evita <code>TEXT</code> en columnas que necesitas indexar — usa <code>VARCHAR</code></li>
  </ul>
</div>
`
      },

      {
        id: 'create-table',
        title: 'CREATE TABLE — Creación de Tablas',
        level: 'basico',
        content: `
<h2>CREATE TABLE — Creación de Tablas</h2>
<p>La sentencia <code>CREATE TABLE</code> define la estructura de una tabla especificando columnas, tipos de datos y restricciones (constraints) que garantizan la integridad de los datos.</p>

<h3>Constraints (Restricciones) Principales</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Constraint</th><th>Descripción</th><th>Ejemplo</th></tr></thead>
    <tbody>
      <tr><td>PRIMARY KEY</td><td>Identifica cada fila de forma única. No puede ser NULL ni repetirse.</td><td><code>id INT PRIMARY KEY</code></td></tr>
      <tr><td>AUTO_INCREMENT</td><td>MySQL asigna el siguiente número automáticamente.</td><td><code>id INT AUTO_INCREMENT</code></td></tr>
      <tr><td>NOT NULL</td><td>La columna no puede quedar vacía.</td><td><code>nombre VARCHAR(100) NOT NULL</code></td></tr>
      <tr><td>UNIQUE</td><td>No permite valores duplicados, pero sí permite NULL.</td><td><code>email VARCHAR(150) UNIQUE</code></td></tr>
      <tr><td>DEFAULT</td><td>Valor predeterminado si no se especifica uno al insertar.</td><td><code>activo BOOLEAN DEFAULT TRUE</code></td></tr>
      <tr><td>CHECK</td><td>Valida que el valor cumpla una condición (MySQL 8.0.16+).</td><td><code>precio DECIMAL CHECK (precio &gt; 0)</code></td></tr>
      <tr><td>FOREIGN KEY</td><td>Referencia a la PRIMARY KEY de otra tabla.</td><td><code>FOREIGN KEY (dept_id) REFERENCES departamentos(departamento_id)</code></td></tr>
    </tbody>
  </table>
</div>

<h3>Ejemplo 1 — Tabla proyectos</h3>
<pre><code class="language-sql">CREATE TABLE proyectos (
  proyecto_id      INT              AUTO_INCREMENT,
  nombre           VARCHAR(200)     NOT NULL,
  descripcion      TEXT,
  departamento_id  INT              NOT NULL,
  lider_id         INT,
  presupuesto      DECIMAL(12, 2)   NOT NULL DEFAULT 0.00,
  fecha_inicio     DATE             NOT NULL,
  fecha_fin        DATE,
  estado           ENUM('planificacion', 'activo', 'pausado', 'finalizado')
                                    NOT NULL DEFAULT 'planificacion',
  activo           BOOLEAN          NOT NULL DEFAULT TRUE,
  fecha_creacion   TIMESTAMP        DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (proyecto_id),
  UNIQUE (nombre),
  CONSTRAINT fk_proyecto_departamento
    FOREIGN KEY (departamento_id)
    REFERENCES departamentos (departamento_id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT fk_proyecto_lider
    FOREIGN KEY (lider_id)
    REFERENCES empleados (empleado_id)
    ON DELETE SET NULL,
  CONSTRAINT chk_presupuesto
    CHECK (presupuesto &gt;= 0),
  CONSTRAINT chk_fechas
    CHECK (fecha_fin IS NULL OR fecha_fin &gt;= fecha_inicio)
);</code></pre>

<h3>Verificar la estructura creada</h3>
<pre><code class="language-sql">-- Muestra columnas con tipo, nulabilidad, default y key
DESCRIBE proyectos;

-- Muestra el CREATE TABLE exacto generado por MySQL
SHOW CREATE TABLE proyectosG</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th><th>Extra</th></tr></thead>
    <tbody>
      <tr><td>proyecto_id</td><td>int</td><td>NO</td><td>PRI</td><td>NULL</td><td>auto_increment</td></tr>
      <tr><td>nombre</td><td>varchar(200)</td><td>NO</td><td>UNI</td><td>NULL</td><td></td></tr>
      <tr><td>departamento_id</td><td>int</td><td>NO</td><td>MUL</td><td>NULL</td><td></td></tr>
      <tr><td>presupuesto</td><td>decimal(12,2)</td><td>NO</td><td></td><td>0.00</td><td></td></tr>
      <tr><td>estado</td><td>enum(...)</td><td>NO</td><td></td><td>planificacion</td><td></td></tr>
      <tr><td>fecha_creacion</td><td>timestamp</td><td>YES</td><td></td><td>CURRENT_TIMESTAMP</td><td></td></tr>
    </tbody>
  </table>
</div>

<div class="best-practices">
  <strong>Buenas prácticas al crear tablas:</strong>
  <ul>
    <li>Nombra los constraints explícitamente (<code>CONSTRAINT fk_nombre</code>) para facilitar su eliminación posterior</li>
    <li>Siempre define un PRIMARY KEY en cada tabla</li>
    <li>Agrega <code>fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP</code> para auditoría</li>
    <li>Usa <code>ON DELETE RESTRICT</code> por defecto en FK — previene borrados accidentales</li>
    <li>Usa <code>CREATE TABLE IF NOT EXISTS</code> para evitar error si ya existe</li>
  </ul>
</div>

<div class="common-errors">
  <strong>Errores comunes al crear tablas:</strong>
  <ul>
    <li><strong>Error 1005 (Can't create table):</strong> La tabla referenciada en FK no existe, o el tipo de dato no coincide exactamente con la PK referenciada.</li>
    <li><strong>Error 1215 (Cannot add foreign key):</strong> La columna de referencia no tiene un índice.</li>
    <li><strong>ENUM con valores incorrectos:</strong> Insertar un valor que no está en el ENUM resulta en error.</li>
  </ul>
</div>
`
      },

      {
        id: 'alter-table',
        title: 'ALTER TABLE — Modificar Tablas',
        level: 'intermedio',
        content: `
<h2>ALTER TABLE — Modificar Tablas Existentes</h2>
<p><code>ALTER TABLE</code> permite modificar la estructura de una tabla que ya existe: agregar, cambiar o eliminar columnas, índices y constraints.</p>

<h3>Operaciones con Columnas</h3>
<pre><code class="language-sql">-- ADD COLUMN: agregar columnas (múltiples en una sola sentencia)
ALTER TABLE estudiantes
  ADD COLUMN telefono    VARCHAR(20)  AFTER email,
  ADD COLUMN pais        VARCHAR(50)  DEFAULT 'Colombia',
  ADD COLUMN actualizado TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
                                      ON UPDATE CURRENT_TIMESTAMP;

-- MODIFY COLUMN: cambiar tipo o restricciones (mantiene el nombre)
ALTER TABLE estudiantes
  MODIFY COLUMN ciudad VARCHAR(100) NOT NULL DEFAULT 'Sin especificar';

-- RENAME COLUMN: renombrar (MySQL 8.0+)
ALTER TABLE estudiantes
  RENAME COLUMN telefono TO numero_telefono;

-- CHANGE COLUMN: renombrar Y modificar tipo (versiones anteriores)
ALTER TABLE estudiantes
  CHANGE COLUMN telefono numero_telefono VARCHAR(25);

-- DROP COLUMN: eliminar una columna (¡elimina los datos!)
ALTER TABLE estudiantes
  DROP COLUMN numero_telefono;

-- RENAME TABLE
ALTER TABLE proyectos RENAME TO proyectos_empresa;</code></pre>

<h3>Operaciones con Constraints</h3>
<pre><code class="language-sql">-- Agregar índice único
ALTER TABLE empleados
  ADD CONSTRAINT uq_empleado_email UNIQUE (email);

-- Agregar índice para acelerar búsquedas
ALTER TABLE inscripciones
  ADD INDEX idx_estudiante_estado (estudiante_id, estado);

-- Agregar FOREIGN KEY
ALTER TABLE proyectos
  ADD CONSTRAINT fk_proyecto_gerente
    FOREIGN KEY (lider_id) REFERENCES empleados (empleado_id)
    ON DELETE SET NULL;

-- Ver constraints existentes antes de eliminar
SELECT CONSTRAINT_NAME FROM information_schema.TABLE_CONSTRAINTS
WHERE TABLE_NAME = 'proyectos' AND CONSTRAINT_TYPE = 'FOREIGN KEY';

-- Eliminar índice
ALTER TABLE empleados DROP INDEX uq_empleado_email;

-- Eliminar FOREIGN KEY
ALTER TABLE proyectos DROP FOREIGN KEY fk_proyecto_gerente;</code></pre>

<h3>Ejemplo práctico completo</h3>
<pre><code class="language-sql">-- Evolución de la tabla estudiantes:

-- 1. Agregar nuevas columnas
ALTER TABLE estudiantes
  ADD COLUMN telefono   VARCHAR(20),
  ADD COLUMN activo     BOOLEAN NOT NULL DEFAULT TRUE AFTER carrera;

-- 2. Ciudad NOT NULL con default
ALTER TABLE estudiantes
  MODIFY COLUMN ciudad VARCHAR(100) NOT NULL DEFAULT 'No especificada';

-- 3. Índices para búsquedas frecuentes
ALTER TABLE estudiantes
  ADD INDEX idx_ciudad (ciudad),
  ADD INDEX idx_carrera (carrera);

-- Verificar los cambios
DESC estudiantes;
SHOW INDEX FROM estudiantes;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th></tr></thead>
    <tbody>
      <tr><td>estudiante_id</td><td>int</td><td>NO</td><td>PRI</td><td>NULL</td></tr>
      <tr><td>nombre</td><td>varchar(100)</td><td>NO</td><td></td><td>NULL</td></tr>
      <tr><td>email</td><td>varchar(150)</td><td>NO</td><td>UNI</td><td>NULL</td></tr>
      <tr><td>telefono</td><td>varchar(20)</td><td>YES</td><td></td><td>NULL</td></tr>
      <tr><td>ciudad</td><td>varchar(100)</td><td>NO</td><td>MUL</td><td>No especificada</td></tr>
      <tr><td>activo</td><td>tinyint(1)</td><td>NO</td><td></td><td>1</td></tr>
    </tbody>
  </table>
</div>

<div class="info-box">
  <strong>⚠️ ALTER TABLE en producción con millones de filas:</strong><br>
  Muchas operaciones bloquean la tabla durante la ejecución. Para tablas grandes usa:
  <ul>
    <li><strong>pt-online-schema-change</strong> (Percona Toolkit) — modifica sin bloquear</li>
    <li>En MySQL 8.0+: <code>ALGORITHM=INSTANT</code> para muchas operaciones</li>
    <li>Siempre hacer backup antes en producción</li>
  </ul>
</div>

<div class="common-errors">
  <strong>Errores frecuentes:</strong>
  <ul>
    <li><strong>Error 1091 (Can't DROP):</strong> Intentas eliminar un índice o columna que no existe.</li>
    <li><strong>Error 1833 (FK constraint):</strong> No puedes modificar el tipo de una columna que es parte de una FK sin eliminar la FK primero.</li>
    <li><strong>Error 1292 (Incorrect value):</strong> Al agregar NOT NULL a columna que ya tiene NULLs — actualiza esos NULLs primero con UPDATE.</li>
  </ul>
</div>
`
      },

      {
        id: 'drop-truncate',
        title: 'DROP, TRUNCATE y DELETE — Diferencias',
        level: 'intermedio',
        content: `
<h2>DROP, TRUNCATE y DELETE — Diferencias Clave</h2>
<p>Existen tres formas de eliminar datos o estructuras en MySQL, cada una con comportamiento y consecuencias muy diferentes. Confundirlas puede causar pérdida irreversible de datos.</p>

<h3>DROP — Elimina la Estructura Completa</h3>
<pre><code class="language-sql">-- Eliminar tabla completa (estructura + todos los datos)
DROP TABLE IF EXISTS proyectos;

-- Eliminar múltiples tablas
DROP TABLE IF EXISTS evaluaciones, proyectos;

-- Eliminar una base de datos con TODO lo que contiene
DROP DATABASE IF EXISTS academia_sql;</code></pre>

<h3>TRUNCATE — Vacía la Tabla (Mantiene la Estructura)</h3>
<pre><code class="language-sql">-- Elimina TODOS los datos, mantiene estructura, reinicia AUTO_INCREMENT
TRUNCATE TABLE evaluaciones;

-- Después de TRUNCATE, el AUTO_INCREMENT vuelve a 1
INSERT INTO proyectos (nombre, departamento_id, presupuesto, fecha_inicio)
VALUES ('Nuevo', 1, 50000.00, CURDATE());
-- → proyecto_id = 1 (reiniciado)</code></pre>

<h3>DELETE sin WHERE — Elimina Fila por Fila</h3>
<pre><code class="language-sql">-- Dentro de transacción, se puede deshacer
START TRANSACTION;
  DELETE FROM evaluaciones;
ROLLBACK;  -- Los datos vuelven

-- TRUNCATE NO respeta transacciones (hace commit implícito)
START TRANSACTION;
  TRUNCATE TABLE evaluaciones;
ROLLBACK;  -- En MySQL los datos NO vuelven</code></pre>

<h3>Tabla Comparativa</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Característica</th><th>DROP TABLE</th><th>TRUNCATE TABLE</th><th>DELETE (sin WHERE)</th></tr></thead>
    <tbody>
      <tr><td>¿Qué elimina?</td><td>Estructura + datos</td><td>Solo datos</td><td>Solo datos</td></tr>
      <tr><td>¿Mantiene la tabla?</td><td>No</td><td>Sí</td><td>Sí</td></tr>
      <tr><td>¿Reinicia AUTO_INCREMENT?</td><td>N/A</td><td>Sí (vuelve a 1)</td><td>No</td></tr>
      <tr><td>¿Se puede deshacer (ROLLBACK)?</td><td>No</td><td>No (commit implícito)</td><td>Sí</td></tr>
      <tr><td>¿Activa triggers?</td><td>No</td><td>No</td><td>Sí</td></tr>
      <tr><td>¿Respeta FK constraints?</td><td>No (da error)</td><td>No (da error)</td><td>Sí</td></tr>
      <tr><td>Velocidad en tabla grande</td><td>Instantáneo</td><td>Muy rápido</td><td>Lento (fila por fila)</td></tr>
      <tr><td>Tipo de sentencia</td><td>DDL</td><td>DDL</td><td>DML</td></tr>
    </tbody>
  </table>
</div>

<h3>Cuándo usar cada uno</h3>
<pre><code class="language-sql">-- Usa DROP TABLE cuando ya no necesitas la tabla para nada
DROP TABLE IF EXISTS tabla_borrador;

-- Usa TRUNCATE para vaciar completamente y reiniciar IDs
TRUNCATE TABLE logs_sistema;

-- Usa DELETE para eliminar con condición (el caso más común)
DELETE FROM inscripciones WHERE estado = 'cancelado';</code></pre>

<div class="common-errors">
  <strong>Advertencias críticas:</strong>
  <ul>
    <li><strong>DROP DATABASE elimina TODO</strong> — todas las tablas, vistas, procedimientos y datos. No hay papelera.</li>
    <li><strong>TRUNCATE no se puede deshacer</strong> en MySQL aunque estés dentro de BEGIN/START TRANSACTION.</li>
    <li><strong>Siempre haz backup</strong> antes de DROP o TRUNCATE en producción.</li>
    <li><strong>Prueba primero con SELECT:</strong> antes de DELETE, ejecuta SELECT con la misma condición para ver qué borrarás.</li>
  </ul>
</div>
`
      },

      {
        id: 'create-index',
        title: 'Índices — CREATE INDEX',
        level: 'intermedio',
        content: `
<h2>Índices — CREATE INDEX</h2>
<p>Un índice es una estructura de datos separada que MySQL mantiene junto a la tabla para acelerar las búsquedas. Es como el índice al final de un libro: en lugar de leer cada página, vas directamente a la indicada.</p>

<h3>Tipos de Índices en MySQL</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Tipo</th><th>Descripción</th><th>Permite duplicados</th><th>Permite NULL</th></tr></thead>
    <tbody>
      <tr><td>PRIMARY KEY</td><td>Índice principal, único por tabla</td><td>No</td><td>No</td></tr>
      <tr><td>UNIQUE INDEX</td><td>Garantiza que no hay duplicados</td><td>No</td><td>Sí (múltiples NULL)</td></tr>
      <tr><td>INDEX (normal)</td><td>Acelera búsquedas sin restricción de unicidad</td><td>Sí</td><td>Sí</td></tr>
      <tr><td>FULLTEXT INDEX</td><td>Para búsqueda de texto completo con MATCH...AGAINST</td><td>Sí</td><td>Sí</td></tr>
    </tbody>
  </table>
</div>

<h3>Sintaxis CREATE INDEX</h3>
<pre><code class="language-sql">-- Índice simple en una columna
CREATE INDEX idx_empleado_cargo ON empleados (cargo);

-- Índice único
CREATE UNIQUE INDEX idx_empleado_email ON empleados (email);

-- Índice compuesto (varias columnas)
CREATE INDEX idx_dept_cargo ON empleados (departamento_id, cargo);

-- Índice en cursos por nivel y precio
CREATE INDEX idx_curso_nivel_precio ON cursos (nivel, precio);

-- FULLTEXT para búsqueda en texto libre
CREATE FULLTEXT INDEX idx_curso_desc ON cursos (nombre, descripcion);

-- Uso de FULLTEXT
SELECT nombre FROM cursos
WHERE MATCH(nombre, descripcion) AGAINST('programación bases datos');</code></pre>

<h3>Cuándo SÍ crear índices</h3>
<pre><code class="language-sql">-- Columnas en WHERE frecuentes
CREATE INDEX idx_cargo ON empleados (cargo);

-- Columnas en ORDER BY frecuente
CREATE INDEX idx_precio ON cursos (precio);

-- FK ya tienen índice automático en MySQL
-- departamento_id en empleados → creado con la FK</code></pre>

<h3>Ver y eliminar índices</h3>
<pre><code class="language-sql">-- Ver todos los índices de una tabla
SHOW INDEX FROM empleados;

-- Eliminar un índice
DROP INDEX idx_cargo ON empleados;
ALTER TABLE empleados DROP INDEX idx_cargo;  -- equivalente</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Table</th><th>Key_name</th><th>Column_name</th><th>Cardinality</th></tr></thead>
    <tbody>
      <tr><td>empleados</td><td>PRIMARY</td><td>empleado_id</td><td>120</td></tr>
      <tr><td>empleados</td><td>idx_empleado_email</td><td>email</td><td>120</td></tr>
      <tr><td>empleados</td><td>idx_dept_cargo</td><td>departamento_id</td><td>5</td></tr>
    </tbody>
  </table>
</div>

<div class="info-box">
  <strong>El costo de los índices:</strong> No son gratis. Cada índice adicional ralentiza INSERT, UPDATE y DELETE porque MySQL debe actualizarlo. Crea solo los que realmente necesitas.
</div>

<div class="best-practices">
  <strong>Estrategia para índices:</strong>
  <ul>
    <li>MySQL crea automáticamente índices para PRIMARY KEY y FOREIGN KEY</li>
    <li>Usa EXPLAIN antes de crear un índice para confirmar que hace full scan</li>
    <li>Un índice compuesto (a, b) sirve para filtrar por (a) o (a, b), pero NO por (b) solo</li>
    <li>El orden importa en índices compuestos: pon primero la columna más selectiva</li>
    <li>Las columnas BOOLEAN (activo: 0/1) tienen baja cardinalidad — un índice ahí no ayuda mucho</li>
  </ul>
</div>
`
      },

      {
        id: 'create-view',
        title: 'Vistas — CREATE VIEW',
        level: 'intermedio',
        content: `
<h2>Vistas — CREATE VIEW</h2>
<p>Una vista es una <strong>consulta SQL guardada con un nombre</strong>, que se comporta como una tabla virtual. No almacena datos propios — cada vez que la consultas, MySQL ejecuta la consulta subyacente y devuelve los resultados actualizados.</p>

<h3>¿Cuándo usar vistas?</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Caso de uso</th><th>Ejemplo</th></tr></thead>
    <tbody>
      <tr><td>Simplificar consultas complejas</td><td>Una vista con 4 JOINs que el equipo consulta diariamente</td></tr>
      <tr><td>Seguridad / control de acceso</td><td>Mostrar empleados pero ocultar la columna salario</td></tr>
      <tr><td>Abstracción</td><td>Si renombras una tabla, la vista oculta el cambio a las apps</td></tr>
      <tr><td>Reutilización de lógica</td><td>Definir una vez el cálculo de "curso activo con inscritos"</td></tr>
    </tbody>
  </table>
</div>

<h3>Ejemplo 1 — Vista de empleados con departamento</h3>
<pre><code class="language-sql">CREATE OR REPLACE VIEW vista_empleados_detalle AS
SELECT
  e.empleado_id,
  CONCAT(e.nombre, ' ', e.apellido)  AS nombre_completo,
  e.email,
  e.cargo,
  e.salario,
  d.nombre                            AS departamento,
  d.ciudad                            AS ciudad_oficina,
  TIMESTAMPDIFF(YEAR, e.fecha_contrato, CURDATE()) AS anos_empresa
FROM empleados e
JOIN departamentos d ON e.departamento_id = d.departamento_id
WHERE e.activo = TRUE;

-- Usar la vista como si fuera una tabla
SELECT nombre_completo, cargo, departamento, anos_empresa
FROM vista_empleados_detalle
WHERE departamento = 'Tecnología'
ORDER BY salario DESC;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>nombre_completo</th><th>cargo</th><th>departamento</th><th>anos_empresa</th></tr></thead>
    <tbody>
      <tr><td>Carlos Mendoza</td><td>Arquitecto de Software</td><td>Tecnología</td><td>8</td></tr>
      <tr><td>Laura Gómez</td><td>Desarrolladora Senior</td><td>Tecnología</td><td>5</td></tr>
      <tr><td>Andrés Vargas</td><td>Analista de Datos</td><td>Tecnología</td><td>3</td></tr>
    </tbody>
  </table>
</div>

<h3>Ejemplo 2 — Vista de estadísticas por curso</h3>
<pre><code class="language-sql">CREATE OR REPLACE VIEW vista_estadisticas_cursos AS
SELECT
  c.curso_id,
  c.nombre                                             AS curso,
  c.nivel,
  c.precio,
  COUNT(i.inscripcion_id)                              AS total_inscritos,
  ROUND(AVG(i.calificacion), 1)                        AS promedio_calificacion
FROM cursos c
LEFT JOIN inscripciones i ON c.curso_id = i.curso_id
WHERE c.activo = TRUE
GROUP BY c.curso_id, c.nombre, c.nivel, c.precio;

-- Reporte usando la vista
SELECT curso, nivel, total_inscritos, promedio_calificacion
FROM vista_estadisticas_cursos
WHERE total_inscritos > 10
ORDER BY total_inscritos DESC LIMIT 3;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>curso</th><th>nivel</th><th>total_inscritos</th><th>promedio_calificacion</th></tr></thead>
    <tbody>
      <tr><td>SQL desde Cero</td><td>principiante</td><td>87</td><td>4.3</td></tr>
      <tr><td>Python para Datos</td><td>intermedio</td><td>64</td><td>4.7</td></tr>
      <tr><td>Machine Learning</td><td>avanzado</td><td>41</td><td>4.1</td></tr>
    </tbody>
  </table>
</div>

<h3>Administrar vistas</h3>
<pre><code class="language-sql">-- Listar todas las vistas
SHOW FULL TABLES WHERE Table_type = 'VIEW';

-- Ver la definición de una vista
SHOW CREATE VIEW vista_empleados_detalleG

-- Eliminar una vista (NO elimina los datos)
DROP VIEW IF EXISTS vista_estadisticas_cursos;</code></pre>

<div class="info-box">
  <strong>Vistas actualizables vs. no actualizables:</strong><br>
  Una vista es <em>actualizable</em> (puedes INSERT/UPDATE a través de ella) solo si su consulta base es simple: sin GROUP BY, sin funciones de agregado, sin DISTINCT, sin subconsultas, sin UNION.<br><br>
  Las vistas con JOINs, GROUP BY o funciones de agregación son de <strong>solo lectura</strong>.
</div>

<div class="common-errors">
  <strong>Errores frecuentes con vistas:</strong>
  <ul>
    <li><strong>Error 1356 (View references invalid table):</strong> Si renombras o eliminas una tabla que usa una vista, la vista queda "rota".</li>
    <li><strong>Rendimiento:</strong> Las vistas no almacenan resultados en caché. Una vista con JOINs costosos será lenta cada vez que la consultes.</li>
    <li><strong>Nombres de columnas ambiguos:</strong> Si la consulta tiene dos columnas con el mismo nombre, debes usar alias.</li>
  </ul>
</div>
`
      },

      {
        id: 'columnas-generadas',
        title: 'Columnas Generadas (GENERATED COLUMNS)',
        level: 'intermedio',
        content: `
<p>Las <strong>columnas generadas</strong> son columnas cuyo valor MySQL calcula automáticamente a partir de una expresión basada en otras columnas de la misma fila. Nunca se insertan ni actualizan manualmente: el motor las mantiene siempre sincronizadas.</p>

<h2>Tipos: VIRTUAL vs STORED</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Característica</th><th>VIRTUAL</th><th>STORED</th></tr></thead>
  <tbody>
    <tr><td>Se guarda en disco</td><td>No</td><td>Sí</td></tr>
    <tr><td>Se calcula cuando</td><td>Al leer (SELECT)</td><td>Al escribir (INSERT/UPDATE)</td></tr>
    <tr><td>Ocupa espacio</td><td>No</td><td>Sí</td></tr>
    <tr><td>Se puede indexar</td><td>No directamente</td><td>Sí</td></tr>
    <tr><td>Uso recomendado</td><td>Cálculos simples frecuentes</td><td>Cuando necesitas indexar o filtrar</td></tr>
  </tbody>
</table>
</div>

<h2>Sintaxis</h2>
<pre><code class="language-sql">-- Formato general
columna tipo AS (expresion) [VIRTUAL | STORED]

-- VIRTUAL es el valor por defecto si no se especifica</code></pre>

<h2>Ejemplos con academia_sql</h2>
<pre><code class="language-sql">-- 1. Columna aprobado en inscripciones (VIRTUAL)
ALTER TABLE inscripciones
  ADD COLUMN aprobado TINYINT(1) AS (calificacion >= 3.0) VIRTUAL;

-- 2. Nombre completo en empleados (VIRTUAL)
ALTER TABLE empleados
  ADD COLUMN nombre_completo VARCHAR(200)
  AS (CONCAT(nombre, ' ', apellido)) VIRTUAL;

-- 3. Mes de venta en ventas (STORED — indexable)
ALTER TABLE ventas
  ADD COLUMN mes_venta CHAR(7)
  AS (DATE_FORMAT(fecha_venta, '%Y-%m')) STORED;

-- 4. Valor del inventario en productos (VIRTUAL)
ALTER TABLE productos
  ADD COLUMN valor_inventario DECIMAL(15,2)
  AS (precio * stock) VIRTUAL;

-- Crear una tabla con columnas generadas desde el inicio
CREATE TABLE productos_completo (
  producto_id   INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(200),
  precio        DECIMAL(10,2),
  stock         INT,
  precio_con_iva DECIMAL(10,2) AS (precio * 1.19) VIRTUAL,
  valor_inventario DECIMAL(15,2) AS (precio * stock) VIRTUAL
);</code></pre>

<h2>Usar columnas generadas en consultas</h2>
<pre><code class="language-sql">-- Se usan exactamente igual que cualquier otra columna
SELECT
  e.nombre_completo,
  i.aprobado,
  i.calificacion
FROM empleados e
JOIN inscripciones i ON e.empleado_id = i.estudiante_id
WHERE i.aprobado = 1;

-- Resumen de inventario por categoría
SELECT
  categoria_id,
  COUNT(*)               AS cantidad_productos,
  SUM(valor_inventario)  AS valor_total_inventario,
  AVG(valor_inventario)  AS valor_promedio
FROM productos
GROUP BY categoria_id
ORDER BY valor_total_inventario DESC;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>categoria_id</th><th>cantidad_productos</th><th>valor_total_inventario</th><th>valor_promedio</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>12</td><td>48500000.00</td><td>4041666.67</td></tr>
    <tr><td>2</td><td>28</td><td>12800000.00</td><td>457142.86</td></tr>
    <tr><td>3</td><td>45</td><td>3240000.00</td><td>72000.00</td></tr>
  </tbody>
</table>
</div>

<h2>Indexar una columna STORED</h2>
<pre><code class="language-sql">-- Las columnas STORED se pueden indexar para acelerar filtros y GROUP BY
CREATE INDEX idx_mes_venta ON ventas(mes_venta);

-- Ahora esta consulta usa el índice en lugar de calcular DATE_FORMAT fila por fila
SELECT mes_venta, SUM(total) AS total_mes
FROM ventas
WHERE mes_venta BETWEEN '2026-01' AND '2026-06'
GROUP BY mes_venta
ORDER BY mes_venta;

-- DESCRIBE tabla muestra la expresión y el tipo de la columna generada
DESCRIBE ventas;
-- mes_venta: Type=char(7), Extra=STORED GENERATED</code></pre>

<div class="best-practices">
  <h3>Restricciones importantes</h3>
  <ul>
    <li>No puedes hacer INSERT o UPDATE sobre una columna generada: MySQL lo rechazará con error</li>
    <li>La expresión solo puede referenciar columnas de la misma fila; no puede usar subqueries ni funciones no deterministas como NOW() o RAND()</li>
    <li>Una columna generada no puede referenciar a otra columna generada de la misma tabla</li>
  </ul>
</div>

<div class="info-box">
  <strong>Columnas generadas vs Vistas:</strong> Las columnas generadas viven <em>dentro</em> de la tabla y forman parte de su estructura. Una vista es una tabla virtual <em>externa</em> que envuelve una consulta. Para cálculos por fila que quieres indexar, usa columnas generadas. Para combinar varias tablas o exponer subconjuntos de datos, usa vistas.
</div>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 6: DML — MANIPULACIÓN DE DATOS
  // ─────────────────────────────────────────────────────────────
  {
    id: 'dml',
    title: 'DML — Modificar Datos',
    icon: '✏️',
    level: 'intermedio',
    description: 'Aprende a insertar, actualizar y eliminar datos con INSERT, UPDATE y DELETE. Domina las operaciones que modifican el contenido de tu base de datos.',
    topics: [
      {
        id: 'insert-into',
        title: 'INSERT INTO — Insertar datos',
        level: 'intermedio',
        content: `
<h2>INSERT INTO — Insertar datos</h2>
<p><strong>INSERT INTO</strong> es la sentencia DML que agrega nuevas filas a una tabla. Es la operación de "creación" del CRUD (Create, Read, Update, Delete).</p>

<h3>Forma 1: Insertar una sola fila</h3>
<pre><code class="language-sql">-- Insertar un nuevo estudiante
INSERT INTO estudiantes (nombre, apellido, email, fecha_nacimiento, ciudad, carrera, fecha_registro)
VALUES ('Laura', 'Mendoza', 'laura@email.com', '2001-03-15', 'Medellín', 'Ingeniería de Sistemas', CURDATE());

-- Ver el ID generado automáticamente
SELECT LAST_INSERT_ID() AS nuevo_id;</code></pre>

<div class="info-box">
  <strong>Buena práctica:</strong> Siempre especifica explícitamente las columnas en el INSERT. Si omites los nombres y la estructura cambia en el futuro, tu INSERT fallará o insertará valores en columnas incorrectas.
</div>

<h3>Forma 2: Insertar múltiples filas (más eficiente)</h3>
<p>Un solo INSERT con varias filas es significativamente más rápido que múltiples INSERT separados porque hace una sola transacción.</p>
<pre><code class="language-sql">INSERT INTO cursos (nombre, descripcion, categoria_id, profesor_id, precio, nivel, duracion_horas, activo)
VALUES
  ('SQL Básico', 'Fundamentos de bases de datos relacionales', 1, 3, 150000, 'principiante', 20, 1),
  ('SQL Avanzado', 'Subconsultas, índices y optimización', 1, 3, 250000, 'avanzado', 35, 1),
  ('Python para Datos', 'Análisis de datos con Python y pandas', 2, 5, 300000, 'intermedio', 40, 1);</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Método</th><th>Sentencias SQL</th><th>Transacciones</th><th>Rendimiento</th></tr></thead>
    <tbody>
      <tr><td>3 INSERT separados</td><td>3</td><td>3</td><td>Más lento</td></tr>
      <tr><td>1 INSERT con 3 filas</td><td>1</td><td>1</td><td>Más rápido</td></tr>
    </tbody>
  </table>
</div>

<h3>Forma 3: INSERT INTO ... SELECT</h3>
<p>Copia datos de una tabla a otra. Ideal para respaldos, tablas de historial o poblar tablas derivadas.</p>
<pre><code class="language-sql">-- Copiar todos los empleados activos a tabla histórica
INSERT INTO historico_empleados (nombre, apellido, email, departamento_id, salario, cargo)
SELECT nombre, apellido, email, departamento_id, salario, cargo
FROM empleados
WHERE activo = 1;

-- Crear resumen por departamento
INSERT INTO resumen_departamentos (departamento_id, total_empleados, salario_promedio)
SELECT departamento_id, COUNT(*), AVG(salario)
FROM empleados WHERE activo = 1
GROUP BY departamento_id;</code></pre>

<h3>INSERT IGNORE — Ignorar duplicados</h3>
<pre><code class="language-sql">-- Si ya existe estudiante con ese email (UNIQUE), lo ignora sin error
INSERT IGNORE INTO estudiantes (nombre, apellido, email, ciudad, carrera, fecha_registro)
VALUES ('Carlos', 'López', 'carlos@email.com', 'Bogotá', 'Diseño', CURDATE());</code></pre>

<h3>INSERT ON DUPLICATE KEY UPDATE — Upsert</h3>
<p>Inserta si no existe, actualiza si ya existe. Muy útil para sincronizar datos.</p>
<pre><code class="language-sql">INSERT INTO estudiantes (nombre, apellido, email, ciudad, carrera, fecha_registro)
VALUES ('Carlos', 'López', 'carlos@email.com', 'Medellín', 'Diseño', CURDATE())
ON DUPLICATE KEY UPDATE
  nombre  = VALUES(nombre),
  ciudad  = VALUES(ciudad);</code></pre>

<div class="common-errors">
  <strong>Errores comunes en INSERT:</strong>
  <ul>
    <li><strong>Cannot add or update a child row: foreign key constraint fails</strong> — Insertando un valor en FK que no existe en la tabla padre.</li>
    <li><strong>Duplicate entry for key 'email'</strong> — Violando una restricción UNIQUE. Usa INSERT IGNORE o ON DUPLICATE KEY UPDATE.</li>
    <li><strong>Field doesn't have a default value</strong> — Omitiste una columna NOT NULL sin DEFAULT.</li>
  </ul>
</div>

<div class="best-practices">
  <strong>Buenas prácticas:</strong>
  <ul>
    <li>Siempre especifica la lista de columnas en el INSERT, nunca omitas los nombres</li>
    <li>Usa INSERT con múltiples filas en vez de múltiples INSERT individuales</li>
    <li>Usa LAST_INSERT_ID() para obtener el ID generado si lo necesitas</li>
    <li>Envuelve inserciones críticas en transacciones para poder hacer ROLLBACK</li>
  </ul>
</div>
`
      },

      {
        id: 'update',
        title: 'UPDATE — Actualizar datos',
        level: 'intermedio',
        content: `
<h2>UPDATE — Actualizar datos</h2>
<p><strong>UPDATE</strong> modifica el valor de una o más columnas en filas existentes. Es la operación de "actualización" del CRUD.</p>

<div class="common-errors">
  <strong>⚠️ La regla de oro del UPDATE</strong><br>
  <strong>SIEMPRE ejecuta primero un SELECT con la misma condición WHERE</strong> para verificar exactamente qué filas se van a modificar. Un UPDATE sin WHERE o con WHERE incorrecto puede ser devastador.
</div>

<h3>Sintaxis básica con WHERE</h3>
<pre><code class="language-sql">-- Paso 1: verificar qué filas se verán afectadas
SELECT empleado_id, nombre, apellido, email
FROM empleados
WHERE empleado_id = 7;

-- Paso 2: ejecutar el UPDATE con confianza
UPDATE empleados
SET email = 'nuevo.email@empresa.com'
WHERE empleado_id = 7;</code></pre>

<h3>UPDATE con múltiples columnas</h3>
<pre><code class="language-sql">UPDATE empleados
SET cargo   = 'Senior Developer',
    salario = 5500000
WHERE empleado_id = 7;</code></pre>

<h3>UPDATE con expresiones matemáticas</h3>
<pre><code class="language-sql">-- Dar un aumento del 10% a todos los empleados de Tecnología
-- Paso 1: verificar antes
SELECT e.empleado_id, e.nombre, e.salario, ROUND(e.salario * 1.10) AS nuevo_salario
FROM empleados e
JOIN departamentos d ON e.departamento_id = d.departamento_id
WHERE d.nombre = 'Tecnología' AND e.activo = 1;

-- Paso 2: aplicar el aumento
UPDATE empleados e
JOIN departamentos d ON e.departamento_id = d.departamento_id
SET e.salario = e.salario * 1.10
WHERE d.nombre = 'Tecnología' AND e.activo = 1;</code></pre>

<h3>UPDATE con subconsulta en WHERE</h3>
<pre><code class="language-sql">-- Marcar como inactivos cursos sin ninguna inscripción
UPDATE cursos
SET activo = 0
WHERE curso_id NOT IN (
    SELECT DISTINCT curso_id FROM inscripciones
);</code></pre>

<h3>UPDATE con JOIN</h3>
<p>La forma más potente: actualizar usando datos de otra tabla relacionada.</p>
<pre><code class="language-sql">-- Actualizar estado de inscripciones a 'completado' cuando calificación >= 60
UPDATE inscripciones i
JOIN cursos c ON i.curso_id = c.curso_id
SET i.estado = 'completado'
WHERE i.calificacion >= 60 AND i.estado = 'activo';

-- Dar bono del 5% a empleados de departamentos con presupuesto > 50 millones
UPDATE empleados e
JOIN departamentos d ON e.departamento_id = d.departamento_id
SET e.salario = e.salario * 1.05
WHERE d.presupuesto > 50000000 AND e.activo = 1;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Tipo de UPDATE</th><th>Cuándo usarlo</th></tr></thead>
    <tbody>
      <tr><td>UPDATE simple con WHERE</td><td>Modificar filas por su PK o un filtro simple</td></tr>
      <tr><td>UPDATE múltiples columnas</td><td>Actualizar varios campos del mismo registro</td></tr>
      <tr><td>UPDATE con expresión matemática</td><td>Aumentos, descuentos, incrementos proporcionales</td></tr>
      <tr><td>UPDATE con subconsulta</td><td>Filtrar basado en datos de otra tabla</td></tr>
      <tr><td>UPDATE con JOIN</td><td>Actualizar usando columnas de otra tabla relacionada</td></tr>
    </tbody>
  </table>
</div>

<div class="common-errors">
  <strong>Errores comunes en UPDATE:</strong>
  <ul>
    <li><strong>UPDATE sin WHERE</strong> — El error más costoso: actualiza TODAS las filas de la tabla. Siempre usa WHERE.</li>
    <li><strong>WHERE incorrecto</strong> — Afectar filas que no debían modificarse. Verifica con SELECT primero.</li>
    <li><strong>Cannot update: foreign key constraint fails</strong> — Intentas asignar un valor FK que no existe en la tabla padre.</li>
  </ul>
</div>
`
      },

      {
        id: 'delete',
        title: 'DELETE — Eliminar datos',
        level: 'intermedio',
        content: `
<h2>DELETE — Eliminar datos</h2>
<p><strong>DELETE</strong> elimina permanentemente filas de una tabla. Es la operación de "borrado" del CRUD y debe usarse con mucho cuidado.</p>

<div class="common-errors">
  <strong>⚠️ Regla de oro del DELETE</strong><br>
  <strong>Antes de cualquier DELETE, ejecuta un SELECT con la misma condición WHERE</strong> para ver exactamente qué filas se van a eliminar.
</div>

<h3>DELETE básico con WHERE</h3>
<pre><code class="language-sql">-- Paso 1: verificar qué vamos a borrar
SELECT inscripcion_id, estudiante_id, curso_id, estado
FROM inscripciones
WHERE estado = 'abandonado' AND fecha_inscripcion < '2024-01-01';

-- Paso 2: borrar con confianza
DELETE FROM inscripciones
WHERE estado = 'abandonado' AND fecha_inscripcion < '2024-01-01';</code></pre>

<h3>DELETE con subconsulta</h3>
<pre><code class="language-sql">-- Eliminar cursos que nunca han tenido inscripciones
DELETE FROM cursos
WHERE curso_id NOT IN (
    SELECT DISTINCT curso_id FROM inscripciones
) AND activo = 0;</code></pre>

<h3>DELETE con JOIN</h3>
<pre><code class="language-sql">-- Eliminar inscripciones de cursos dados de baja
DELETE i
FROM inscripciones i
JOIN cursos c ON i.curso_id = c.curso_id
WHERE c.activo = 0;

-- Eliminar inscripciones abandonadas de estudiantes de una ciudad
DELETE i
FROM inscripciones i
JOIN estudiantes e ON i.estudiante_id = e.estudiante_id
WHERE e.ciudad = 'Bucaramanga' AND i.estado = 'abandonado';</code></pre>

<h3>Orden correcto con claves foráneas</h3>
<p>Si las tablas tienen FK, debes borrar en orden: <strong>primero los hijos, luego los padres</strong>.</p>
<pre><code class="language-sql">-- INCORRECTO: intentar borrar el padre primero da ERROR de FK
-- DELETE FROM departamentos WHERE departamento_id = 3; -- ERROR!

-- CORRECTO: borrar hijos primero
DELETE FROM inscripciones
WHERE estudiante_id IN (
    SELECT estudiante_id FROM estudiantes WHERE ciudad = 'Bucaramanga'
);
DELETE FROM estudiantes WHERE ciudad = 'Bucaramanga';</code></pre>

<h3>Soft Delete — El patrón recomendado</h3>
<p>En aplicaciones reales rara vez se eliminan datos físicamente. En cambio se usa <strong>Soft Delete</strong>: marcar el registro como inactivo.</p>
<pre><code class="language-sql">-- En vez de DELETE, actualizar el campo activo
UPDATE cursos SET activo = 0 WHERE curso_id = 15;
UPDATE empleados SET activo = 0 WHERE empleado_id = 22;

-- Para "restaurar":
UPDATE cursos SET activo = 1 WHERE curso_id = 15;

-- Las consultas normales filtran por activo = 1
SELECT * FROM cursos WHERE activo = 1;
SELECT * FROM empleados WHERE activo = 1 AND departamento_id = 3;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Característica</th><th>DELETE</th><th>TRUNCATE</th><th>DROP</th></tr></thead>
    <tbody>
      <tr><td>¿Qué elimina?</td><td>Filas específicas</td><td>Todas las filas</td><td>La tabla completa</td></tr>
      <tr><td>Usa WHERE</td><td>Sí</td><td>No</td><td>No</td></tr>
      <tr><td>Reversible (ROLLBACK)</td><td>Sí</td><td>No (en MySQL)</td><td>No</td></tr>
      <tr><td>Resetea AUTO_INCREMENT</td><td>No</td><td>Sí</td><td>N/A</td></tr>
      <tr><td>Velocidad en tabla grande</td><td>Más lento</td><td>Muy rápido</td><td>Instantáneo</td></tr>
    </tbody>
  </table>
</div>

<div class="best-practices">
  <strong>Buenas prácticas:</strong>
  <ul>
    <li>Prefiere Soft Delete (campo activo) sobre DELETE físico en producción</li>
    <li>Siempre verifica con SELECT antes de ejecutar DELETE</li>
    <li>Usa transacciones para poder hacer ROLLBACK si algo sale mal</li>
    <li>Borra respetando el orden de las FK: hijos antes que padres</li>
    <li>Haz un respaldo de la tabla antes de borrar grandes volúmenes: <code>CREATE TABLE backup AS SELECT * FROM tabla;</code></li>
  </ul>
</div>
`
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 7: SQL BÁSICO — CONSULTAS FUNDAMENTALES
  // ─────────────────────────────────────────────────────────────
  {
    id: 'sql-basico',
    title: 'SQL Básico',
    icon: '📝',
    level: 'basico',
    description: 'Las consultas fundamentales de SQL: SELECT, WHERE, ORDER BY, LIMIT y más.',
    topics: [
      {
        id: 'select',
        title: 'SELECT — Consultar datos',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p><code>SELECT</code> es el comando más usado en SQL. Sirve para <strong>consultar (leer) datos</strong> de una o más tablas. No modifica nada — solo lee.</p>

<h2>Sintaxis</h2>
<pre><code class="language-sql">-- Seleccionar todas las columnas
SELECT * FROM nombre_tabla;

-- Seleccionar columnas específicas
SELECT columna1, columna2, columna3 FROM nombre_tabla;

-- Con alias
SELECT columna1 AS apodo, columna2 AS otro_nombre FROM nombre_tabla;</code></pre>

<h2>Ejemplos con academia_sql</h2>
<pre><code class="language-sql">-- Ejemplo 1: Ver todos los estudiantes
SELECT * FROM estudiantes;

-- Ejemplo 2: Solo nombre y ciudad
SELECT nombre, apellido, ciudad FROM estudiantes;

-- Ejemplo 3: Con alias
SELECT
  nombre       AS 'Nombre',
  apellido     AS 'Apellido',
  ciudad       AS 'Ciudad de residencia'
FROM estudiantes;</code></pre>

<h2>Resultado esperado (Ejemplo 2)</h2>
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>ciudad</th></tr></thead>
  <tbody>
    <tr><td>Juan</td><td>Pérez</td><td>Bogotá</td></tr>
    <tr><td>Luisa</td><td>Fernández</td><td>Medellín</td></tr>
    <tr><td>Tomás</td><td>García</td><td>Cali</td></tr>
    <tr><td colspan="3" style="text-align:center;font-style:italic;">...12 filas más</td></tr>
  </tbody>
</table>

<h2>Explicación paso a paso</h2>
<pre><code class="language-sql">SELECT nombre, apellido, ciudad  -- 1. Qué columnas quiero ver
FROM estudiantes                 -- 2. De qué tabla
;</code></pre>

<div class="common-errors">
  <h3>❌ Errores comunes</h3>
  <ul>
    <li>Olvidar el FROM: <code>SELECT nombre</code> ← falta <code>FROM tabla</code></li>
    <li>Escribir mal el nombre de la tabla o columna (distingue mayúsculas en algunos sistemas)</li>
    <li>Usar <code>SELECT *</code> en producción — trae datos innecesarios y es más lento</li>
  </ul>
</div>

<div class="best-practices">
  <h3>✅ Buenas prácticas</h3>
  <ul>
    <li>Especifica siempre las columnas que necesitas, no uses <code>SELECT *</code> en código de producción</li>
    <li>Usa alias descriptivos con <code>AS</code> para mejorar la legibilidad</li>
    <li>Escribe las palabras reservadas en MAYÚSCULAS (convención)</li>
  </ul>
</div>
        `
      },

      {
        id: 'where',
        title: 'WHERE — Filtrar datos',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p><code>WHERE</code> permite <strong>filtrar filas</strong> que cumplan una condición específica. Solo devuelve los registros que coincidan con el criterio.</p>

<h2>Sintaxis</h2>
<pre><code class="language-sql">SELECT columnas
FROM tabla
WHERE condición;</code></pre>

<h2>Ejemplos con academia_sql</h2>
<pre><code class="language-sql">-- Estudiantes de Bogotá
SELECT nombre, apellido, ciudad
FROM estudiantes
WHERE ciudad = 'Bogotá';

-- Cursos que cuestan menos de 100.000
SELECT nombre, precio, nivel
FROM cursos
WHERE precio < 100000;

-- Empleados con salario mayor a 5 millones
SELECT nombre, apellido, salario, cargo
FROM empleados
WHERE salario > 5000000;</code></pre>

<h2>Resultado esperado (Ejemplo 1)</h2>
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>ciudad</th></tr></thead>
  <tbody>
    <tr><td>Juan</td><td>Pérez</td><td>Bogotá</td></tr>
    <tr><td>Andrea</td><td>Muñoz</td><td>Bogotá</td></tr>
    <tr><td>Natalia</td><td>Giraldo</td><td>Bogotá</td></tr>
    <tr><td>Julián</td><td>Suárez</td><td>Bogotá</td></tr>
    <tr><td>Valentina</td><td>Reyes</td><td>Bogotá</td></tr>
  </tbody>
</table>

<div class="common-errors">
  <h3>❌ Errores comunes</h3>
  <ul>
    <li>Usar <code>=</code> con NULL: <code>WHERE calificacion = NULL</code> ← usar <code>IS NULL</code></li>
    <li>Olvidar las comillas en texto: <code>WHERE ciudad = Bogotá</code> ← debe ser <code>'Bogotá'</code></li>
    <li>Confundir <code>WHERE</code> con <code>HAVING</code> (HAVING es para grupos con GROUP BY)</li>
  </ul>
</div>
        `
      },

      {
        id: 'operadores-comparacion',
        title: 'Operadores de Comparación',
        level: 'basico',
        content: `
<h2>Operadores disponibles</h2>
<table class="result-table">
  <thead><tr><th>Operador</th><th>Significado</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><code>=</code></td><td>Igual a</td><td><code>WHERE ciudad = 'Bogotá'</code></td></tr>
    <tr><td><code>&lt;&gt;</code> o <code>!=</code></td><td>Diferente de</td><td><code>WHERE nivel &lt;&gt; 'Básico'</code></td></tr>
    <tr><td><code>&gt;</code></td><td>Mayor que</td><td><code>WHERE salario &gt; 5000000</code></td></tr>
    <tr><td><code>&lt;</code></td><td>Menor que</td><td><code>WHERE precio &lt; 100000</code></td></tr>
    <tr><td><code>&gt;=</code></td><td>Mayor o igual</td><td><code>WHERE calificacion &gt;= 9.0</code></td></tr>
    <tr><td><code>&lt;=</code></td><td>Menor o igual</td><td><code>WHERE duracion_horas &lt;= 30</code></td></tr>
  </tbody>
</table>

<h2>Ejemplos con academia_sql</h2>
<pre><code class="language-sql">-- Cursos de nivel Avanzado
SELECT nombre, nivel, precio
FROM cursos
WHERE nivel = 'Avanzado';</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>nivel</th><th>precio</th></tr></thead>
  <tbody>
    <tr><td>MySQL Avanzado</td><td>Avanzado</td><td>149000</td></tr>
    <tr><td>Machine Learning con Python</td><td>Avanzado</td><td>199000</td></tr>
    <tr><td>Java Backend con Spring</td><td>Avanzado</td><td>169000</td></tr>
    <tr><td>Data Engineering con Spark</td><td>Avanzado</td><td>219000</td></tr>
    <tr><td>Google Cloud con BigQuery</td><td>Avanzado</td><td>189000</td></tr>
  </tbody>
</table>
</div>

<pre><code class="language-sql">-- BETWEEN: cursos entre 80.000 y 150.000
SELECT nombre, precio
FROM cursos
WHERE precio BETWEEN 80000 AND 150000;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>precio</th></tr></thead>
  <tbody>
    <tr><td>SQL desde Cero</td><td>89000</td></tr>
    <tr><td>JavaScript ES6+</td><td>89000</td></tr>
    <tr><td>Ciberseguridad Básica</td><td>89000</td></tr>
    <tr><td>Bases de Datos NoSQL</td><td>109000</td></tr>
    <tr><td>MySQL Avanzado</td><td>149000</td></tr>
  </tbody>
</table>
</div>

<h2>IS NULL / IS NOT NULL</h2>
<pre><code class="language-sql">-- Inscripciones SIN calificación (estudiantes activos que aún no terminan)
SELECT estudiante_id, curso_id, estado
FROM inscripciones
WHERE calificacion IS NULL;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>estudiante_id</th><th>curso_id</th><th>estado</th></tr></thead>
  <tbody>
    <tr><td>11</td><td>4</td><td>Activo</td></tr>
    <tr><td>12</td><td>3</td><td>Activo</td></tr>
    <tr><td>13</td><td>6</td><td>Activo</td></tr>
    <tr><td>15</td><td>1</td><td>Activo</td></tr>
    <tr><td>15</td><td>7</td><td>Activo</td></tr>
    <tr><td colspan="3" style="text-align:center;font-style:italic;color:var(--color-text-muted)">8 filas en total</td></tr>
  </tbody>
</table>
</div>

<div class="common-errors">
  <h3>❌ Error muy común</h3>
  <p>Nunca uses <code>= NULL</code> ni <code>!= NULL</code> — siempre usa <code>IS NULL</code> o <code>IS NOT NULL</code>. En SQL, <code>NULL = NULL</code> no es verdadero.</p>
</div>
        `
      },

      {
        id: 'operadores-logicos',
        title: 'AND, OR, NOT',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p>Los operadores lógicos permiten combinar múltiples condiciones en el <code>WHERE</code>.</p>

<h2>AND — Ambas condiciones deben ser verdaderas</h2>
<pre><code class="language-sql">-- Cursos de nivel Básico que cuestan menos de 90.000
SELECT nombre, nivel, precio
FROM cursos
WHERE nivel = 'Básico' AND precio < 90000;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>nivel</th><th>precio</th></tr></thead>
  <tbody>
    <tr><td>Diseño Web Moderno</td><td>Básico</td><td>79000</td></tr>
    <tr><td>Redes para Principiantes</td><td>Básico</td><td>69000</td></tr>
    <tr><td>Laptop Stand</td><td>Básico</td><td>75000</td></tr>
  </tbody>
</table>
</div>

<h2>OR — Al menos una condición debe ser verdadera</h2>
<pre><code class="language-sql">-- Estudiantes de Bogotá o Medellín
SELECT nombre, apellido, ciudad
FROM estudiantes
WHERE ciudad = 'Bogotá' OR ciudad = 'Medellín';</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>ciudad</th></tr></thead>
  <tbody>
    <tr><td>Juan</td><td>Pérez</td><td>Bogotá</td></tr>
    <tr><td>Luisa</td><td>Fernández</td><td>Medellín</td></tr>
    <tr><td>Andrea</td><td>Muñoz</td><td>Bogotá</td></tr>
    <tr><td>Natalia</td><td>Giraldo</td><td>Bogotá</td></tr>
    <tr><td>Camilo</td><td>Castro</td><td>Medellín</td></tr>
    <tr><td colspan="3" style="text-align:center;font-style:italic;color:var(--color-text-muted)">...3 filas más</td></tr>
  </tbody>
</table>
</div>

<h2>NOT — Niega la condición</h2>
<pre><code class="language-sql">-- Empleados que NO son de Tecnología (departamento_id = 1)
SELECT nombre, apellido, cargo
FROM empleados
WHERE NOT departamento_id = 1;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>cargo</th></tr></thead>
  <tbody>
    <tr><td>Luis</td><td>Gómez</td><td>Ejecutivo de Ventas</td></tr>
    <tr><td>María</td><td>López</td><td>Ejecutiva de Ventas</td></tr>
    <tr><td>Pedro</td><td>Martínez</td><td>Jefe de RRHH</td></tr>
    <tr><td colspan="3" style="text-align:center;font-style:italic;color:var(--color-text-muted)">...8 filas más (todos excepto los de Tecnología)</td></tr>
  </tbody>
</table>
</div>

<h2>Combinando operadores (con paréntesis)</h2>
<pre><code class="language-sql">-- Cursos Básicos o Intermedios con precio menor a 120.000
SELECT nombre, nivel, precio
FROM cursos
WHERE (nivel = 'Básico' OR nivel = 'Intermedio')
  AND precio < 120000
ORDER BY precio;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>nivel</th><th>precio</th></tr></thead>
  <tbody>
    <tr><td>Redes para Principiantes</td><td>Básico</td><td>69000</td></tr>
    <tr><td>Diseño Web Moderno</td><td>Básico</td><td>79000</td></tr>
    <tr><td>SQL desde Cero</td><td>Básico</td><td>89000</td></tr>
    <tr><td>JavaScript ES6+</td><td>Básico</td><td>89000</td></tr>
    <tr><td>Ciberseguridad Básica</td><td>Básico</td><td>89000</td></tr>
    <tr><td>Bases de Datos NoSQL</td><td>Intermedio</td><td>109000</td></tr>
  </tbody>
</table>
</div>

<div class="common-errors">
  <h3>⚠️ Cuidado con la precedencia</h3>
  <p>AND tiene mayor precedencia que OR. Siempre usa <strong>paréntesis</strong> cuando mezcles AND y OR para evitar resultados inesperados:</p>
  <pre><code class="language-sql">-- ❌ Puede dar resultados inesperados (AND se evalúa primero)
WHERE ciudad = 'Bogotá' OR ciudad = 'Cali' AND precio > 100000

-- ✅ Con paréntesis es claro
WHERE (ciudad = 'Bogotá' OR ciudad = 'Cali') AND precio > 100000</code></pre>
</div>
        `
      },

      {
        id: 'like',
        title: 'LIKE — Búsqueda de patrones',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p><code>LIKE</code> sirve para buscar texto que <strong>coincida con un patrón</strong>, usando comodines:</p>
<ul>
  <li><code>%</code> — representa cero o más caracteres</li>
  <li><code>_</code> — representa exactamente un carácter</li>
</ul>

<h2>Ejemplos con academia_sql</h2>
<pre><code class="language-sql">-- Cursos que empiezan con "SQL"
SELECT nombre FROM cursos WHERE nombre LIKE 'SQL%';

-- Cursos que contienen la palabra "Python"
SELECT nombre FROM cursos WHERE nombre LIKE '%Python%';

-- Estudiantes con apellido que termina en "ez"
SELECT nombre, apellido FROM estudiantes WHERE apellido LIKE '%ez';

-- Cursos con exactamente 4 letras antes de un espacio
SELECT nombre FROM cursos WHERE nombre LIKE '____ %';

-- Correos de Gmail
SELECT email FROM clientes WHERE email LIKE '%@gmail.com';</code></pre>

<h2>Resultado esperado (Ejemplo 2)</h2>
<table class="result-table">
  <thead><tr><th>nombre</th></tr></thead>
  <tbody>
    <tr><td>Python para Data Science</td></tr>
    <tr><td>Machine Learning con Python</td></tr>
    <tr><td>Libro: Python Data Science</td></tr>
  </tbody>
</table>

<div class="common-errors">
  <h3>❌ Errores comunes</h3>
  <ul>
    <li>Olvidar el patrón entre comillas simples: <code>LIKE %Python%</code> ← falta <code>'%Python%'</code></li>
    <li>LIKE por defecto <strong>no distingue mayúsculas/minúsculas</strong> en MySQL (depende del collation)</li>
    <li>Usar LIKE en lugar de <code>=</code> cuando buscas una coincidencia exacta (más lento)</li>
  </ul>
</div>
        `
      },

      {
        id: 'in-not-in',
        title: 'IN / NOT IN',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p><code>IN</code> permite filtrar filas donde el valor de una columna esté dentro de una <strong>lista de valores específicos</strong>. Es más limpio que varios <code>OR</code>.</p>

<h2>Sintaxis</h2>
<pre><code class="language-sql">-- IN: el valor está en la lista
SELECT columnas FROM tabla WHERE columna IN (valor1, valor2, valor3);

-- NOT IN: el valor NO está en la lista
SELECT columnas FROM tabla WHERE columna NOT IN (valor1, valor2, valor3);</code></pre>

<h2>Ejemplos con academia_sql</h2>
<pre><code class="language-sql">-- Cursos de nivel Básico o Avanzado
SELECT nombre, nivel, precio
FROM cursos
WHERE nivel IN ('Básico', 'Avanzado')
ORDER BY nivel, precio;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>nivel</th><th>precio</th></tr></thead>
  <tbody>
    <tr><td>MySQL Avanzado</td><td>Avanzado</td><td>149000</td></tr>
    <tr><td>Java Backend con Spring</td><td>Avanzado</td><td>169000</td></tr>
    <tr><td>Google Cloud con BigQuery</td><td>Avanzado</td><td>189000</td></tr>
    <tr><td>Machine Learning con Python</td><td>Avanzado</td><td>199000</td></tr>
    <tr><td>Data Engineering con Spark</td><td>Avanzado</td><td>219000</td></tr>
    <tr><td>Redes para Principiantes</td><td>Básico</td><td>69000</td></tr>
    <tr><td colspan="3" style="text-align:center;font-style:italic;color:var(--color-text-muted)">...6 filas Básico más</td></tr>
  </tbody>
</table>
</div>

<pre><code class="language-sql">-- Ventas que NO sean Pendientes ni Canceladas (solo Pagadas)
SELECT venta_id, cliente_id, total, estado
FROM ventas
WHERE estado NOT IN ('Pendiente', 'Cancelada')
LIMIT 5;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>venta_id</th><th>cliente_id</th><th>total</th><th>estado</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>1</td><td>289000</td><td>Pagada</td></tr>
    <tr><td>2</td><td>2</td><td>1250000</td><td>Pagada</td></tr>
    <tr><td>3</td><td>3</td><td>178000</td><td>Pagada</td></tr>
    <tr><td>4</td><td>1</td><td>345000</td><td>Pagada</td></tr>
    <tr><td>5</td><td>4</td><td>469000</td><td>Pagada</td></tr>
  </tbody>
</table>
</div>

<div class="info-box">
  <strong>IN equivale a múltiples OR:</strong><br>
  <code>WHERE ciudad IN ('Bogotá', 'Cali')</code><br>
  es lo mismo que:<br>
  <code>WHERE ciudad = 'Bogotá' OR ciudad = 'Cali'</code><br>
  Pero IN es más legible cuando hay muchos valores.
</div>
        `
      },

      {
        id: 'distinct',
        title: 'DISTINCT — Sin duplicados',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p><code>DISTINCT</code> elimina las filas duplicadas del resultado. Solo muestra valores únicos.</p>

<h2>Sintaxis</h2>
<pre><code class="language-sql">SELECT DISTINCT columna FROM tabla;
SELECT DISTINCT columna1, columna2 FROM tabla;</code></pre>

<h2>Ejemplos con academia_sql</h2>
<pre><code class="language-sql">-- ¿En qué ciudades viven los estudiantes?
SELECT DISTINCT ciudad FROM estudiantes ORDER BY ciudad;

-- ¿Qué niveles de cursos existen?
SELECT DISTINCT nivel FROM cursos;

-- ¿Qué combinaciones de ciudad y carrera existen?
SELECT DISTINCT ciudad, carrera FROM estudiantes ORDER BY ciudad, carrera;

-- ¿En qué estados pueden estar las ventas?
SELECT DISTINCT estado FROM ventas;</code></pre>

<h2>Resultado esperado (Ejemplo 1)</h2>
<table class="result-table">
  <thead><tr><th>ciudad</th></tr></thead>
  <tbody>
    <tr><td>Barranquilla</td></tr>
    <tr><td>Bogotá</td></tr>
    <tr><td>Bucaramanga</td></tr>
    <tr><td>Cali</td></tr>
    <tr><td>Cartagena</td></tr>
    <tr><td>Manizales</td></tr>
    <tr><td>Medellín</td></tr>
    <tr><td>Pereira</td></tr>
  </tbody>
</table>

<div class="common-errors">
  <h3>⚠️ Nota importante</h3>
  <p>Cuando usas <code>DISTINCT</code> con múltiples columnas, elimina combinaciones duplicadas, <strong>no</strong> valores duplicados individuales.</p>
</div>
        `
      },

      {
        id: 'order-by',
        title: 'ORDER BY — Ordenar resultados',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p><code>ORDER BY</code> ordena los resultados de forma <strong>ascendente</strong> (de menor a mayor, A→Z) o <strong>descendente</strong> (de mayor a menor, Z→A).</p>

<h2>Sintaxis</h2>
<pre><code class="language-sql">SELECT columnas FROM tabla ORDER BY columna ASC;   -- ascendente (por defecto)
SELECT columnas FROM tabla ORDER BY columna DESC;  -- descendente
SELECT columnas FROM tabla ORDER BY col1, col2 DESC;  -- múltiples columnas</code></pre>

<h2>Ejemplos con academia_sql</h2>
<pre><code class="language-sql">-- Cursos del más barato al más caro
SELECT nombre, precio, nivel
FROM cursos
ORDER BY precio ASC
LIMIT 6;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>precio</th><th>nivel</th></tr></thead>
  <tbody>
    <tr><td>Redes para Principiantes</td><td>69000</td><td>Básico</td></tr>
    <tr><td>Diseño Web Moderno</td><td>79000</td><td>Básico</td></tr>
    <tr><td>SQL desde Cero</td><td>89000</td><td>Básico</td></tr>
    <tr><td>JavaScript ES6+</td><td>89000</td><td>Básico</td></tr>
    <tr><td>Ciberseguridad Básica</td><td>89000</td><td>Básico</td></tr>
    <tr><td>Bases de Datos NoSQL</td><td>109000</td><td>Intermedio</td></tr>
  </tbody>
</table>
</div>

<pre><code class="language-sql">-- Empleados del salario más alto al más bajo
SELECT nombre, apellido, salario, cargo
FROM empleados
ORDER BY salario DESC
LIMIT 5;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>salario</th><th>cargo</th></tr></thead>
  <tbody>
    <tr><td>Valentina</td><td>Cruz</td><td>5800000</td><td>Arquitecta de Software</td></tr>
    <tr><td>Andrés</td><td>Vargas</td><td>5200000</td><td>Contador Senior</td></tr>
    <tr><td>Felipe</td><td>Morales</td><td>5100000</td><td>Desarrollador Backend</td></tr>
    <tr><td>Carlos</td><td>Ramírez</td><td>5500000</td><td>Desarrollador Senior</td></tr>
    <tr><td>Isabel</td><td>Castillo</td><td>4900000</td><td>Directora Financiera</td></tr>
  </tbody>
</table>
</div>

<pre><code class="language-sql">-- Estudiantes ordenados por ciudad y luego por apellido
SELECT nombre, apellido, ciudad
FROM estudiantes
ORDER BY ciudad ASC, apellido ASC
LIMIT 6;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>ciudad</th></tr></thead>
  <tbody>
    <tr><td>Ricardo</td><td>Ospina</td><td>Barranquilla</td></tr>
    <tr><td>Andrea</td><td>Muñoz</td><td>Bogotá</td></tr>
    <tr><td>Daniela</td><td>Molina</td><td>Bogotá</td></tr>
    <tr><td>Juan</td><td>Pérez</td><td>Bogotá</td></tr>
    <tr><td>Julián</td><td>Suárez</td><td>Bogotá</td></tr>
    <tr><td>Natalia</td><td>Giraldo</td><td>Bogotá</td></tr>
  </tbody>
</table>
</div>

<div class="info-box">
  <strong>Orden de ejecución SQL:</strong>
  <ol>
    <li>FROM — de qué tabla</li>
    <li>WHERE — filtrar filas</li>
    <li>SELECT — qué columnas mostrar</li>
    <li>ORDER BY — ordenar el resultado</li>
    <li>LIMIT — limitar filas finales</li>
  </ol>
</div>
        `
      },

      {
        id: 'limit',
        title: 'LIMIT — Limitar resultados',
        level: 'basico',
        content: `
<h2>Explicación sencilla</h2>
<p><code>LIMIT</code> restringe cuántas filas devuelve la consulta. Útil para ver una muestra de datos, paginación o encontrar el top N.</p>

<h2>Sintaxis</h2>
<pre><code class="language-sql">SELECT columnas FROM tabla LIMIT cantidad;
SELECT columnas FROM tabla LIMIT offset, cantidad;  -- con paginación</code></pre>

<h2>Ejemplos con academia_sql</h2>
<pre><code class="language-sql">-- Los 5 cursos más caros
SELECT nombre, precio
FROM cursos
ORDER BY precio DESC
LIMIT 5;

-- Los 3 empleados con mayor salario
SELECT nombre, apellido, salario
FROM empleados
ORDER BY salario DESC
LIMIT 3;

-- Paginación: mostrar resultados del 6 al 10 (página 2)
SELECT nombre, apellido
FROM estudiantes
ORDER BY apellido
LIMIT 5 OFFSET 5;   -- o también: LIMIT 5, 5</code></pre>

<h2>Resultado esperado (Los 3 más caros)</h2>
<table class="result-table">
  <thead><tr><th>nombre</th><th>precio</th></tr></thead>
  <tbody>
    <tr><td>Data Engineering con Spark</td><td>219000</td></tr>
    <tr><td>Machine Learning con Python</td><td>199000</td></tr>
    <tr><td>Google Cloud con BigQuery</td><td>189000</td></tr>
  </tbody>
</table>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 8: SQL INTERMEDIO — JOINS Y AGRUPACIONES
  // ─────────────────────────────────────────────────────────────
  {
    id: 'sql-intermedio',
    title: 'SQL Intermedio',
    icon: '⚙️',
    level: 'intermedio',
    description: 'Funciones de agregado, GROUP BY, HAVING, JOINs y más herramientas de análisis.',
    topics: [
      {
        id: 'inner-join',
        title: 'INNER JOIN — Unir tablas',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p>Un <code>JOIN</code> sirve para <strong>combinar columnas de dos (o más) tablas en un solo resultado</strong>, usando una columna en común entre ellas.</p>
<p><code>INNER JOIN</code> es el tipo más común: devuelve <strong>solo las filas que tienen coincidencia en ambas tablas</strong>. Si una fila no tiene pareja en la otra tabla, simplemente no aparece.</p>

<div class="diagram-box">
  Tabla A (empleados)              Tabla B (departamentos)
  ┌──────────────────┐             ┌──────────────────────┐
  │ emp_id │ dept_id │             │ dept_id │ nombre      │
  │   1    │    1    │◄──── ON ───►│    1    │ Tecnología  │
  │   2    │    1    │◄── match ──►│    2    │ Ventas      │
  │   3    │    2    │◄── match ──►│    3    │ RRHH        │
  └──────────────────┘             └──────────────────────┘
  INNER JOIN → devuelve filas que tienen match en ambos lados
</div>

<h2>Sintaxis</h2>
<pre><code class="language-sql">SELECT t1.columna, t2.columna
FROM tabla_izquierda  t1           -- alias t1 para abreviar
INNER JOIN tabla_derecha t2
  ON t1.columna_en_comun = t2.columna_en_comun;</code></pre>

<p>La parte <code>ON</code> es la condición que conecta las dos tablas. Generalmente es una <strong>llave foránea (FK)</strong> que apunta a una <strong>llave primaria (PK)</strong>.</p>

<h2>Ejemplo 1 — Empleados con el nombre de su departamento</h2>
<p>La tabla <code>empleados</code> tiene <code>departamento_id</code> (FK) y la tabla <code>departamentos</code> tiene <code>departamento_id</code> (PK). Las unimos por ahí.</p>
<pre><code class="language-sql">SELECT
  e.nombre,
  e.apellido,
  e.cargo,
  d.nombre AS departamento     -- viene de la tabla departamentos
FROM empleados e
INNER JOIN departamentos d
  ON e.departamento_id = d.departamento_id
ORDER BY d.nombre;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>cargo</th><th>departamento</th></tr></thead>
  <tbody>
    <tr><td>Carlos</td><td>Ramírez</td><td>Desarrollador Senior</td><td>Tecnología</td></tr>
    <tr><td>Ana</td><td>Torres</td><td>Desarrolladora Frontend</td><td>Tecnología</td></tr>
    <tr><td>Luis</td><td>Gómez</td><td>Ejecutivo de Ventas</td><td>Ventas</td></tr>
    <tr><td>María</td><td>López</td><td>Ejecutiva de Ventas</td><td>Ventas</td></tr>
    <tr><td colspan="4" style="text-align:center;color:var(--color-text-muted);font-style:italic">...10 filas más</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 2 — Doble JOIN (tres tablas a la vez)</h2>
<p>Queremos ver cada curso con el nombre del profesor y la categoría. Necesitamos unir 3 tablas.</p>
<pre><code class="language-sql">SELECT
  c.nombre        AS curso,
  c.nivel,
  c.precio,
  CONCAT(p.nombre, ' ', p.apellido) AS profesor,  -- de tabla profesores
  cat.nombre      AS categoria                     -- de tabla categorias
FROM cursos c
INNER JOIN profesores p
  ON c.profesor_id = p.profesor_id       -- 1er JOIN
INNER JOIN categorias cat
  ON c.categoria_id = cat.categoria_id   -- 2do JOIN
ORDER BY c.precio;</code></pre>

<h2>Ejemplo 3 — JOIN con tabla intermedia (relación N:M)</h2>
<p>Para conectar <code>estudiantes</code> con <code>cursos</code> hay que pasar por la tabla intermedia <code>inscripciones</code>.</p>
<pre><code class="language-sql">SELECT
  e.nombre        AS estudiante,
  e.ciudad,
  c.nombre        AS curso,
  i.calificacion,
  i.estado
FROM inscripciones i                          -- empezamos desde la tabla intermedia
INNER JOIN estudiantes e
  ON i.estudiante_id = e.estudiante_id        -- 1er JOIN
INNER JOIN cursos c
  ON i.curso_id = c.curso_id                  -- 2do JOIN
WHERE i.calificacion IS NOT NULL
ORDER BY i.calificacion DESC
LIMIT 10;</code></pre>

<div class="common-errors">
  <h3>❌ Errores comunes en JOIN</h3>
  <ul>
    <li><strong>Olvidar el ON:</strong> <code>FROM empleados INNER JOIN departamentos</code> sin condición → genera un producto cartesiano (15 × 6 = 90 filas incorrectas)</li>
    <li><strong>Columnas ambiguas:</strong> Si ambas tablas tienen una columna llamada <code>nombre</code>, debes usar el alias: <code>e.nombre</code>, <code>d.nombre</code></li>
    <li><strong>Usar INNER JOIN cuando necesitas LEFT JOIN:</strong> Si un curso no tiene inscripciones, no aparecerá con INNER JOIN pero sí con LEFT JOIN</li>
  </ul>
</div>
        `
      },

      {
        id: 'left-right-join',
        title: 'LEFT JOIN y RIGHT JOIN',
        level: 'intermedio',
        content: `
<h2>¿Cuándo no alcanza con INNER JOIN?</h2>
<p>Con <code>INNER JOIN</code> solo ves las filas que tienen coincidencia en <strong>ambas</strong> tablas. Pero a veces necesitas ver <em>todas</em> las filas de una tabla, aunque no tengan pareja en la otra. Ahí entran <code>LEFT JOIN</code> y <code>RIGHT JOIN</code>.</p>

<h2>LEFT JOIN — todos los de la izquierda</h2>
<p>Devuelve <strong>todas las filas de la tabla izquierda</strong> (la que está en el FROM). Si no hay coincidencia en la tabla derecha, las columnas de esa tabla aparecen como <code>NULL</code>.</p>

<div class="diagram-box">
  FROM tabla_A  LEFT JOIN  tabla_B  ON ...

  Tabla A  │  Tabla B
  ─────────┼────────────
  fila 1   │  match ✓      ← aparece con datos de B
  fila 2   │  match ✓      ← aparece con datos de B
  fila 3   │  sin match    ← aparece con NULL en columnas de B
  fila 4   │  sin match    ← aparece con NULL en columnas de B
</div>

<h2>Ejemplo 1 — Cursos sin inscripciones</h2>
<p>Necesitamos ver TODOS los cursos, incluso los que nadie ha tomado todavía.</p>
<pre><code class="language-sql">SELECT
  c.nombre         AS curso,
  c.nivel,
  COUNT(i.inscripcion_id) AS inscritos    -- será 0 si no hay inscripciones
FROM cursos c
LEFT JOIN inscripciones i
  ON c.curso_id = i.curso_id
GROUP BY c.curso_id, c.nombre, c.nivel
ORDER BY inscritos DESC;</code></pre>

<p>Con INNER JOIN, los cursos sin inscritos desaparecerían del resultado. Con LEFT JOIN los conservamos con <code>inscritos = 0</code>.</p>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>curso</th><th>nivel</th><th>inscritos</th></tr></thead>
  <tbody>
    <tr><td>SQL para Todos</td><td>Básico</td><td>5</td></tr>
    <tr><td>Python Avanzado</td><td>Avanzado</td><td>4</td></tr>
    <tr><td>Machine Learning Básico</td><td>Intermedio</td><td>3</td></tr>
    <tr style="background:var(--color-warning-bg,#fef3c7)"><td>Introducción a R</td><td>Básico</td><td>0</td></tr>
    <tr style="background:var(--color-warning-bg,#fef3c7)"><td>Tableau Avanzado</td><td>Avanzado</td><td>0</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 2 — Detectar filas "huérfanas" (sin pareja)</h2>
<p>Un patrón muy útil: LEFT JOIN + <code>WHERE columna_derecha IS NULL</code> detecta filas sin coincidencia.</p>
<pre><code class="language-sql">-- Cursos que NADIE ha tomado (sin inscripciones)
SELECT c.nombre, c.nivel, c.precio
FROM cursos c
LEFT JOIN inscripciones i
  ON c.curso_id = i.curso_id
WHERE i.inscripcion_id IS NULL;     -- solo los que no tienen pareja</code></pre>

<h2>Ejemplo 3 — Todos los estudiantes, aunque no tengan calificación</h2>
<pre><code class="language-sql">SELECT
  e.nombre,
  e.apellido,
  i.calificacion,
  i.estado
FROM estudiantes e
LEFT JOIN inscripciones i
  ON e.estudiante_id = i.estudiante_id
  AND i.curso_id = 1        -- condición adicional en el ON (no en WHERE)
ORDER BY e.apellido;</code></pre>

<div class="info-box">
  <strong>Importante:</strong> Si filtras por columnas de la tabla derecha en el <code>WHERE</code>, conviertes el LEFT JOIN en un INNER JOIN implícito. Pon esas condiciones en el <code>ON</code>, no en el <code>WHERE</code>.
</div>

<h2>RIGHT JOIN — todos los de la derecha</h2>
<p>Es exactamente lo contrario: devuelve todas las filas de la tabla de la derecha (la que está después del JOIN). Es menos usado porque siempre puedes reescribirlo como LEFT JOIN invirtiendo el orden.</p>

<pre><code class="language-sql">-- Todos los departamentos, aunque no tengan empleados
SELECT
  d.nombre   AS departamento,
  e.nombre   AS empleado,
  e.cargo
FROM empleados e
RIGHT JOIN departamentos d
  ON e.departamento_id = d.departamento_id
ORDER BY d.nombre;

-- La consulta anterior equivale a este LEFT JOIN (mismo resultado):
SELECT
  d.nombre   AS departamento,
  e.nombre   AS empleado,
  e.cargo
FROM departamentos d
LEFT JOIN empleados e
  ON d.departamento_id = e.departamento_id
ORDER BY d.nombre;</code></pre>

<h2>Comparación de los tres tipos de JOIN</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead>
    <tr><th>Tipo</th><th>Qué devuelve</th><th>NULLs posibles</th><th>Caso de uso</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>INNER JOIN</strong></td><td>Solo filas con match en ambas tablas</td><td>No</td><td>Quiero solo los que tienen relación</td></tr>
    <tr><td><strong>LEFT JOIN</strong></td><td>Todos los de la izquierda + matches de la derecha</td><td>Sí (columnas derechas)</td><td>Quiero todos de una tabla, con o sin pareja</td></tr>
    <tr><td><strong>RIGHT JOIN</strong></td><td>Todos los de la derecha + matches de la izquierda</td><td>Sí (columnas izquierdas)</td><td>Igual que LEFT, pero invirtiendo el orden</td></tr>
  </tbody>
</table>
</div>

<div class="best-practices">
  <h3>✅ Consejo práctico</h3>
  <p>En el día a día, casi siempre usarás <strong>INNER JOIN</strong> y <strong>LEFT JOIN</strong>. El RIGHT JOIN es equivalente a un LEFT JOIN con las tablas invertidas, por lo que la mayoría de los equipos evita mezclarlo para mantener el código consistente.</p>
</div>
        `
      },

      {
        id: 'cross-join',
        title: 'CROSS JOIN — Producto cartesiano',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p>El <code>CROSS JOIN</code> combina <strong>cada fila de la tabla A con cada fila de la tabla B</strong>. Si la tabla A tiene 3 filas y la tabla B tiene 3 filas, el resultado tiene 3 × 3 = 9 filas. No usa una condición <code>ON</code> porque no busca coincidencias: simplemente genera todas las combinaciones posibles.</p>
<p>A este resultado se le llama <strong>producto cartesiano</strong> — el mismo concepto que en matemáticas cuando multiplicas dos conjuntos.</p>

<div class="diagram-box">
Tabla A (departamentos)    Tabla B (niveles)      Resultado: A x B
+-----------------------+  +-------------+       +--------------------------------+
| Tecnología            |  | Básico      |       | Tecnología   + Básico          |
| Ventas                |  | Intermedio  |  =    | Tecnología   + Intermedio      |
| Marketing             |  | Avanzado    |       | Tecnología   + Avanzado        |
+-----------------------+  +-------------+       | Ventas       + Básico          |
 3 filas                    3 filas              | Ventas       + Intermedio      |
                                                 | Ventas       + Avanzado        |
                                                 | Marketing    + Básico          |
                                                 | Marketing    + Intermedio      |
                                                 | Marketing    + Avanzado        |
                                                 +--------------------------------+
                                                  3 x 3 = 9 combinaciones
</div>

<h2>Sintaxis</h2>
<pre><code class="language-sql">-- Forma explícita (preferida, más clara)
SELECT a.columna, b.columna
FROM tabla_a a
CROSS JOIN tabla_b b;

-- Forma implícita con coma (evítala — puede confundirse con un INNER JOIN sin ON)
SELECT a.columna, b.columna
FROM tabla_a a, tabla_b b;</code></pre>

<div class="info-box">
  <strong>Nota:</strong> En MySQL, <code>FROM tabla_a, tabla_b</code> sin una condición WHERE produce exactamente el mismo resultado que CROSS JOIN. Sin embargo, la forma explícita con CROSS JOIN deja claro que el producto cartesiano es <em>intencional</em>, no un error.
</div>

<h2>Caso de uso 1 — Ver todas las combinaciones departamento × nivel de curso</h2>
<p>Generar <em>todas</em> las combinaciones posibles entre departamentos y niveles de curso, para luego comparar cuáles ya tienen cursos asignados y cuáles no.</p>
<pre><code class="language-sql">-- Todas las combinaciones posibles: departamento x nivel de curso
SELECT
  d.nombre    AS departamento,
  niveles.nivel
FROM departamentos d
CROSS JOIN (
  SELECT DISTINCT nivel FROM cursos
) AS niveles
ORDER BY d.nombre, niveles.nivel;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>departamento</th><th>nivel</th></tr></thead>
  <tbody>
    <tr><td>Administración</td><td>Avanzado</td></tr>
    <tr><td>Administración</td><td>Básico</td></tr>
    <tr><td>Administración</td><td>Intermedio</td></tr>
    <tr><td>Marketing</td><td>Avanzado</td></tr>
    <tr><td>Marketing</td><td>Básico</td></tr>
    <tr><td>Marketing</td><td>Intermedio</td></tr>
    <tr><td>Tecnología</td><td>Avanzado</td></tr>
    <tr><td>Tecnología</td><td>Básico</td></tr>
    <tr><td>Tecnología</td><td>Intermedio</td></tr>
  </tbody>
</table>
</div>

<h2>Caso de uso 2 — Generar un calendario de turnos</h2>
<p>Cada empleado del departamento de Ventas debe cubrir un turno cada día de la semana. El CROSS JOIN genera la grilla completa automáticamente.</p>
<pre><code class="language-sql">-- Grilla de turnos: empleados de Ventas x días de la semana
SELECT
  CONCAT(e.nombre, ' ', e.apellido)  AS empleado,
  dias.dia_semana
FROM empleados e
CROSS JOIN (
  SELECT 'Lunes'     AS dia_semana UNION ALL
  SELECT 'Martes'    UNION ALL
  SELECT 'Miércoles' UNION ALL
  SELECT 'Jueves'    UNION ALL
  SELECT 'Viernes'
) AS dias
WHERE e.departamento_id = 2
ORDER BY e.apellido, dias.dia_semana;</code></pre>

<h2>Caso de uso 3 — Tabla de precios con descuentos</h2>
<pre><code class="language-sql">-- Precio de cada curso con cada nivel de descuento posible
SELECT
  c.nombre                                            AS curso,
  c.precio                                            AS precio_original,
  desc_niveles.porcentaje,
  ROUND(c.precio * (1 - desc_niveles.porcentaje / 100), 0) AS precio_final
FROM cursos c
CROSS JOIN (
  SELECT 10 AS porcentaje UNION ALL
  SELECT 20              UNION ALL
  SELECT 30
) AS desc_niveles
ORDER BY c.nombre, desc_niveles.porcentaje;</code></pre>

<h2>Diferencia entre CROSS JOIN e INNER JOIN sin ON</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Forma</th><th>Resultado</th><th>Intención</th></tr></thead>
  <tbody>
    <tr><td><code>FROM a CROSS JOIN b</code></td><td>Producto cartesiano</td><td>Intencional — quiero todas las combinaciones</td></tr>
    <tr><td><code>FROM a INNER JOIN b</code> sin ON</td><td>Producto cartesiano</td><td>Error — olvidé la condición ON</td></tr>
    <tr><td><code>FROM a, b</code></td><td>Producto cartesiano</td><td>Ambiguo — puede ser intencional o error</td></tr>
  </tbody>
</table>
</div>

<div class="common-errors">
  <h3>Errores comunes con CROSS JOIN</h3>
  <ul>
    <li><strong>Tablas grandes:</strong> 1,000 filas × 1,000 filas = 1,000,000 de filas. Con 10,000 × 10,000 son 100 millones. Puede colapsar el servidor.</li>
    <li><strong>Olvidar ON en INNER JOIN:</strong> Si olvidaste el ON, el resultado es un CROSS JOIN no deseado. Verifica siempre el conteo de filas antes de procesar el resultado.</li>
    <li><strong>Usar CROSS JOIN cuando necesitas INNER JOIN:</strong> Si hay una FK que relaciona las tablas, usa INNER JOIN con ON.</li>
  </ul>
</div>

<div class="best-practices">
  <h3>Cuándo usar CROSS JOIN</h3>
  <ul>
    <li>Generar combinaciones de opciones (tallas × colores, empleados × turnos, productos × descuentos)</li>
    <li>Crear datos de prueba o matrices de referencia</li>
    <li>Subqueries que producen listas pequeñas y conocidas de valores</li>
  </ul>
</div>
        `
      },

      {
        id: 'self-join',
        title: 'SELF JOIN — Unir una tabla consigo misma',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p>Un <code>SELF JOIN</code> no es un tipo de JOIN nuevo — es simplemente un JOIN donde la <strong>tabla izquierda y la tabla derecha son la misma tabla</strong>, pero con <strong>alias distintos</strong> para distinguirlas.</p>
<p>Es necesario cuando una tabla tiene filas que se relacionan entre sí. El ejemplo clásico: una tabla de empleados donde cada fila tiene un campo <code>jefe_id</code> que apunta a otro empleado de la misma tabla.</p>

<div class="diagram-box">
Tabla empleados                              SELF JOIN (dos "copias" con alias)
+----------+----------+----------+           e1 (empleado)       e2 (su jefe)
| emp_id   | nombre   | jefe_id  |           +--------------+   +--------------+
|    1     | Patricia |  NULL    |           | emp_id = 2   |   | emp_id = 1   |
|    2     | Carlos   |    1     |  ------>  | nombre=Carlos|-->| nombre=Patri |
|    3     | Ana      |    1     |           | jefe_id = 1  |   | (es el jefe) |
|    4     | Luis     |    2     |           +--------------+   +--------------+
+----------+----------+----------+
jefe_id apunta a emp_id de otra fila
</div>

<div class="info-box">
  <strong>Clave:</strong> Siempre debes usar alias diferentes para distinguir las dos "copias" de la misma tabla. Por convención suelen ser <code>e1</code> y <code>e2</code>, o nombres descriptivos como <code>empleado</code> y <code>jefe</code>.
</div>

<h2>Sintaxis</h2>
<pre><code class="language-sql">-- Formato general
SELECT e1.columna AS dato_fila, e2.columna AS dato_pareja
FROM mi_tabla e1
JOIN mi_tabla e2      -- misma tabla, alias distinto
  ON e1.fk_columna = e2.pk_columna;</code></pre>

<h2>Caso 1 — Jerarquía: empleados y su jefe directo</h2>
<pre><code class="language-sql">-- INNER JOIN: solo empleados que SÍ tienen jefe asignado
SELECT
  e1.nombre  AS empleado,
  e1.cargo   AS cargo_empleado,
  e2.nombre  AS jefe_directo,
  e2.cargo   AS cargo_jefe
FROM empleados e1
INNER JOIN empleados e2
  ON e1.jefe_id = e2.empleado_id
ORDER BY e2.nombre, e1.nombre;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>empleado</th><th>cargo_empleado</th><th>jefe_directo</th><th>cargo_jefe</th></tr></thead>
  <tbody>
    <tr><td>Carlos</td><td>Desarrollador Senior</td><td>Patricia</td><td>Directora de Tecnología</td></tr>
    <tr><td>Ana</td><td>Desarrolladora Frontend</td><td>Patricia</td><td>Directora de Tecnología</td></tr>
    <tr><td>Luis</td><td>Ejecutivo de Ventas</td><td>Carlos</td><td>Desarrollador Senior</td></tr>
  </tbody>
</table>
</div>

<pre><code class="language-sql">-- LEFT JOIN: incluye también a Patricia (la directora, sin jefe)
SELECT
  e1.nombre  AS empleado,
  e1.cargo,
  COALESCE(e2.nombre, 'Sin jefe (CEO/Director)')  AS jefe_directo
FROM empleados e1
LEFT JOIN empleados e2
  ON e1.jefe_id = e2.empleado_id
ORDER BY jefe_directo, e1.nombre;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>empleado</th><th>cargo</th><th>jefe_directo</th></tr></thead>
  <tbody>
    <tr><td>Carlos</td><td>Desarrollador Senior</td><td>Patricia</td></tr>
    <tr><td>Ana</td><td>Desarrolladora Frontend</td><td>Patricia</td></tr>
    <tr><td>Luis</td><td>Ejecutivo de Ventas</td><td>Carlos</td></tr>
    <tr><td>Patricia</td><td>Directora de Tecnología</td><td>Sin jefe (CEO/Director)</td></tr>
  </tbody>
</table>
</div>

<h2>Caso 2 — Comparar filas: pares en el mismo departamento con diferente cargo</h2>
<p>La clave es usar <code>e1.empleado_id &lt; e2.empleado_id</code> para evitar duplicados (no queremos tanto A-B como B-A).</p>
<pre><code class="language-sql">SELECT
  e1.nombre  AS empleado_1,
  e1.cargo   AS cargo_1,
  e2.nombre  AS empleado_2,
  e2.cargo   AS cargo_2,
  d.nombre   AS departamento
FROM empleados e1
JOIN empleados e2
  ON e1.departamento_id = e2.departamento_id
 AND e1.cargo           != e2.cargo
 AND e1.empleado_id      < e2.empleado_id  -- evita duplicados A-B vs B-A
JOIN departamentos d
  ON e1.departamento_id = d.departamento_id
ORDER BY d.nombre;</code></pre>

<h2>Caso 3 — Detectar registros duplicados</h2>
<pre><code class="language-sql">-- Estudiantes con el mismo nombre Y apellido (posibles duplicados)
SELECT
  e1.estudiante_id  AS id_1,
  e2.estudiante_id  AS id_2,
  e1.nombre,
  e1.apellido,
  e1.email          AS email_1,
  e2.email          AS email_2
FROM estudiantes e1
JOIN estudiantes e2
  ON e1.nombre    = e2.nombre
 AND e1.apellido  = e2.apellido
 AND e1.estudiante_id &lt; e2.estudiante_id
ORDER BY e1.apellido, e1.nombre;</code></pre>

<div class="common-errors">
  <h3>Errores comunes en SELF JOIN</h3>
  <ul>
    <li><strong>Olvidar los alias:</strong> <code>FROM empleados JOIN empleados ON ...</code> da error de ambigüedad. Siempre: <code>FROM empleados e1 JOIN empleados e2</code>.</li>
    <li><strong>Producto cartesiano accidental:</strong> Si la condición ON no es suficientemente restrictiva, obtienes cada fila combinada con todas las demás.</li>
    <li><strong>Comparar una fila consigo misma:</strong> Sin <code>e1.id != e2.id</code>, cada fila se une consigo misma. Usa <code>e1.id &lt; e2.id</code> para pares sin duplicados.</li>
  </ul>
</div>
        `
      },

      {
        id: 'full-outer-join',
        title: 'FULL OUTER JOIN — Unión completa',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p>El <code>FULL OUTER JOIN</code> devuelve <strong>todas las filas de ambas tablas</strong>, emparejando las que coinciden y poniendo <code>NULL</code> en las columnas de la tabla contraria cuando no hay coincidencia. Es la unión de LEFT JOIN y RIGHT JOIN.</p>

<div class="diagram-box">
Diagrama de Venn — tipos de JOIN

     LEFT JOIN          INNER JOIN          RIGHT JOIN
    +--------+          +-------+           +--------+
    |XXXX +--+          |   +   |           +--+ XXXX|
    |XXXX |  |          |   |   |           |  | XXXX|
    +--------+          +-------+           +--------+
     A + comun           solo comun          comun + B

     FULL OUTER JOIN = LEFT UNION RIGHT
    +--------------+
    |XXXXX + XXXXXX|   Todos de A + coincidencias + todos de B
    |XXXXX + XXXXXX|   NULLs donde no hay pareja en el otro lado
    +--------------+
</div>

<h2>El problema: MySQL no soporta FULL OUTER JOIN directamente</h2>
<p>PostgreSQL, SQL Server y Oracle tienen FULL OUTER JOIN nativo. <strong>MySQL no lo soporta.</strong> Se simula combinando LEFT JOIN y RIGHT JOIN con UNION.</p>

<h2>La solución: LEFT JOIN UNION RIGHT JOIN</h2>
<pre><code class="language-sql">-- Estructura general de la simulación
SELECT columnas
FROM tabla_a a
LEFT JOIN tabla_b b ON a.id = b.id

UNION

SELECT columnas
FROM tabla_a a
RIGHT JOIN tabla_b b ON a.id = b.id;</code></pre>

<div class="info-box">
  <strong>¿Por qué UNION y no UNION ALL?</strong><br>
  UNION elimina duplicados — necesario porque las filas con match aparecerían dos veces (una en el LEFT JOIN y otra en el RIGHT JOIN). UNION ALL es más rápido pero daría resultados incorrectos aquí.
</div>

<h2>Ejemplo — Encontrar "huérfanos" de ambos lados</h2>
<p>Ver tanto los estudiantes sin ninguna inscripción COMO los cursos sin ningún estudiante inscritos, en una sola consulta.</p>
<pre><code class="language-sql">-- Estudiantes sin ningún curso inscrito
SELECT
  e.estudiante_id,
  CONCAT(e.nombre, ' ', e.apellido)  AS estudiante,
  NULL                               AS curso_id,
  NULL                               AS curso
FROM estudiantes e
LEFT JOIN inscripciones i ON e.estudiante_id = i.estudiante_id
WHERE i.inscripcion_id IS NULL

UNION

-- Cursos sin ningún estudiante inscrito
SELECT
  NULL         AS estudiante_id,
  NULL         AS estudiante,
  c.curso_id,
  c.nombre     AS curso
FROM cursos c
LEFT JOIN inscripciones i ON c.curso_id = i.curso_id
WHERE i.inscripcion_id IS NULL;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>estudiante_id</th><th>estudiante</th><th>curso_id</th><th>curso</th></tr></thead>
  <tbody>
    <tr><td>12</td><td>Roberto Sánchez</td><td>NULL</td><td>NULL</td></tr>
    <tr><td>15</td><td>Diana Morales</td><td>NULL</td><td>NULL</td></tr>
    <tr><td>NULL</td><td>NULL</td><td>8</td><td>Introducción a R</td></tr>
    <tr><td>NULL</td><td>NULL</td><td>11</td><td>Tableau Avanzado</td></tr>
  </tbody>
</table>
</div>

<h2>Comparación de los 4 tipos de JOIN</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead>
    <tr><th>Tipo</th><th>Filas de A</th><th>Filas de B</th><th>NULLs</th><th>Cuándo usarlo</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>INNER JOIN</strong></td><td>Solo con match</td><td>Solo con match</td><td>No</td><td>Solo las filas que se relacionan</td></tr>
    <tr><td><strong>LEFT JOIN</strong></td><td>Todas</td><td>Solo con match</td><td>En columnas de B</td><td>Todas las de A, con o sin pareja en B</td></tr>
    <tr><td><strong>RIGHT JOIN</strong></td><td>Solo con match</td><td>Todas</td><td>En columnas de A</td><td>Todas las de B, con o sin pareja en A</td></tr>
    <tr><td><strong>FULL OUTER</strong></td><td>Todas</td><td>Todas</td><td>En ambos lados</td><td>Huérfanos de ambas tablas a la vez</td></tr>
  </tbody>
</table>
</div>

<div class="best-practices">
  <h3>Cuándo usar FULL OUTER JOIN simulado</h3>
  <ul>
    <li>Auditorías de integridad: detectar registros sin pareja en ambas tablas simultáneamente</li>
    <li>Comparar dos fuentes de datos para encontrar discrepancias en cualquier dirección</li>
    <li>Reportes de conciliación (transacciones en sistema A que no están en B, y viceversa)</li>
  </ul>
</div>
        `
      },

      {
        id: 'union',
        title: 'UNION y UNION ALL',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p><code>UNION</code> combina los resultados de dos o más consultas SELECT en un solo conjunto de resultados. Ambas consultas deben tener el <strong>mismo número de columnas y tipos de datos compatibles</strong>.</p>

<h2>UNION vs UNION ALL</h2>
<table class="result-table">
  <thead><tr><th></th><th>UNION</th><th>UNION ALL</th></tr></thead>
  <tbody>
    <tr><td>Duplicados</td><td>Los elimina</td><td>Los conserva</td></tr>
    <tr><td>Velocidad</td><td>Más lento (debe comparar)</td><td>Más rápido</td></tr>
    <tr><td>Uso</td><td>Cuando no quieres repetidos</td><td>Cuando necesitas todos los registros</td></tr>
  </tbody>
</table>

<h2>Ejemplo 1 — Lista única de correos (UNION elimina duplicados)</h2>
<pre><code class="language-sql">-- Combina emails de dos tablas, sin repetir si alguien aparece en ambas
SELECT email, 'estudiante' AS tipo FROM estudiantes
UNION
SELECT email, 'cliente'    AS tipo FROM clientes
ORDER BY tipo, email
LIMIT 6;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>email</th><th>tipo</th></tr></thead>
  <tbody>
    <tr><td>al.torres@gmail.com</td><td>cliente</td></tr>
    <tr><td>b.santos@gmail.com</td><td>cliente</td></tr>
    <tr><td>c.lozano@gmail.com</td><td>cliente</td></tr>
    <tr><td>c.mendoza@gmail.com</td><td>cliente</td></tr>
    <tr><td>a.munoz@mail.com</td><td>estudiante</td></tr>
    <tr><td>c.castro@mail.com</td><td>estudiante</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 2 — UNION ALL conserva duplicados</h2>
<pre><code class="language-sql">-- Empleados de Tecnología + empleados con salario alto
-- Si alguien está en ambos grupos, aparece dos veces (UNION ALL no filtra)
SELECT nombre, apellido, 'Tecnología'  AS razon
FROM empleados WHERE departamento_id = 1
UNION ALL
SELECT nombre, apellido, 'Salario alto'
FROM empleados WHERE salario > 5000000;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>razon</th></tr></thead>
  <tbody>
    <tr><td>Carlos</td><td>Ramírez</td><td>Tecnología</td></tr>
    <tr><td>Ana</td><td>Torres</td><td>Tecnología</td></tr>
    <tr><td>Valentina</td><td>Cruz</td><td>Tecnología</td></tr>
    <tr><td>Felipe</td><td>Morales</td><td>Tecnología</td></tr>
    <tr style="background:var(--color-warning-bg,#fef3c7)"><td>Valentina</td><td>Cruz</td><td>Salario alto</td></tr>
    <tr style="background:var(--color-warning-bg,#fef3c7)"><td>Carlos</td><td>Ramírez</td><td>Salario alto</td></tr>
    <tr><td colspan="3" style="text-align:center;font-style:italic;color:var(--color-text-muted)">Nota: Valentina y Carlos aparecen 2 veces (son de Tecnología Y tienen salario alto)</td></tr>
  </tbody>
</table>
</div>

<div class="common-errors">
  <h3>❌ Errores comunes</h3>
  <ul>
    <li>Diferente número de columnas en cada SELECT — ambas partes deben tener el mismo número</li>
    <li>Tipos de datos incompatibles entre columnas de la misma posición</li>
    <li>Poner ORDER BY en cada SELECT individual — solo va al final, después del último SELECT</li>
  </ul>
</div>
        `
      },

      {
        id: 'funciones-agregado',
        title: 'Funciones de Agregado',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p>Las funciones de agregado <strong>toman un grupo de filas y devuelven un único valor resumen</strong>: cuántas hay, cuánto suman, cuál es el promedio, el máximo o el mínimo.</p>
<p>Imagina que tienes 30 inscripciones en una tabla. En vez de revisar una por una, <code>AVG(calificacion)</code> te da el promedio en un instante.</p>

<h2>Las 5 funciones principales</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Función</th><th>¿Qué calcula?</th><th>Ignora NULL</th><th>Ejemplo de uso</th></tr></thead>
  <tbody>
    <tr><td><code>COUNT(*)</code></td><td>Cuenta todas las filas</td><td>No</td><td>Total de ventas registradas</td></tr>
    <tr><td><code>COUNT(col)</code></td><td>Cuenta filas no nulas</td><td>Sí</td><td>Inscripciones con calificación</td></tr>
    <tr><td><code>SUM(col)</code></td><td>Suma los valores</td><td>Sí</td><td>Total de ingresos en ventas</td></tr>
    <tr><td><code>AVG(col)</code></td><td>Calcula el promedio</td><td>Sí</td><td>Nota promedio de un curso</td></tr>
    <tr><td><code>MIN(col)</code></td><td>El valor más bajo</td><td>Sí</td><td>Curso más barato</td></tr>
    <tr><td><code>MAX(col)</code></td><td>El valor más alto</td><td>Sí</td><td>Salario más alto</td></tr>
  </tbody>
</table>
</div>

<h2>COUNT — Contar filas</h2>
<pre><code class="language-sql">-- Total de estudiantes registrados
SELECT COUNT(*) AS total_estudiantes
FROM estudiantes;
-- Resultado: 15

-- Cuántas inscripciones tienen calificación asignada
-- (NULL no se cuenta con COUNT(columna))
SELECT
  COUNT(*)             AS total_inscripciones,
  COUNT(calificacion)  AS con_calificacion,
  COUNT(*) - COUNT(calificacion) AS sin_calificacion
FROM inscripciones;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>total_inscripciones</th><th>con_calificacion</th><th>sin_calificacion</th></tr></thead>
  <tbody><tr><td>30</td><td>22</td><td>8</td></tr></tbody>
</table>
</div>

<h2>SUM — Sumar valores</h2>
<pre><code class="language-sql">-- Total de ingresos de todas las ventas pagadas
SELECT SUM(total) AS ingresos_totales
FROM ventas
WHERE estado = 'Pagada';

-- Total de horas de todos los cursos disponibles
SELECT SUM(duracion_horas) AS horas_totales
FROM cursos
WHERE activo = 1;</code></pre>

<h2>AVG — Promedio</h2>
<pre><code class="language-sql">-- Promedio de calificaciones (solo donde hay nota)
SELECT ROUND(AVG(calificacion), 2) AS promedio_general
FROM inscripciones
WHERE calificacion IS NOT NULL;
-- Resultado: algo cerca de 8.80

-- Precio promedio por nivel de curso
SELECT nivel, ROUND(AVG(precio), 0) AS precio_promedio
FROM cursos
GROUP BY nivel;</code></pre>

<h2>MIN y MAX — Mínimo y máximo</h2>
<pre><code class="language-sql">-- Rango de salarios en la empresa
SELECT
  MIN(salario) AS salario_minimo,
  MAX(salario) AS salario_maximo,
  MAX(salario) - MIN(salario) AS diferencia
FROM empleados;

-- Curso más barato y más caro
SELECT MIN(precio) AS mas_barato, MAX(precio) AS mas_caro FROM cursos;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>salario_minimo</th><th>salario_maximo</th><th>diferencia</th></tr></thead>
  <tbody><tr><td>3,500,000</td><td>5,800,000</td><td>2,300,000</td></tr></tbody>
</table>
</div>

<div class="info-box">
  <strong>Regla clave — COUNT(*) vs COUNT(columna):</strong><br>
  <code>COUNT(*)</code> → cuenta <em>todas</em> las filas, incluyendo las que tienen NULL.<br>
  <code>COUNT(calificacion)</code> → solo cuenta filas donde <code>calificacion</code> tiene un valor real (no NULL).<br>
  Usa <code>COUNT(*)</code> para saber cuántos registros hay; usa <code>COUNT(columna)</code> para saber cuántos tienen ese dato.
</div>

<div class="common-errors">
  <h3>❌ Error frecuente</h3>
  <p>Mezclar una columna normal con una función de agregado <strong>sin</strong> GROUP BY:</p>
  <pre><code class="language-sql">-- ❌ Error: ¿cuál nombre devuelve junto al COUNT?
SELECT nombre, COUNT(*) FROM estudiantes;

-- ✅ Correcto: agrupa por lo que quieres mostrar individualmente
SELECT ciudad, COUNT(*) AS cantidad FROM estudiantes GROUP BY ciudad;</code></pre>
</div>
        `
      },

      {
        id: 'group-by',
        title: 'GROUP BY — Agrupar datos',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p><code>GROUP BY</code> <strong>junta en un solo grupo</strong> todas las filas que tienen el mismo valor en una columna, y luego te deja calcular resúmenes de cada grupo con funciones como <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>…</p>
<p>Piénsalo así: imagina que tienes una lista de 30 inscripciones. Con GROUP BY puedes decir "agrúpalas por curso y dime cuántas hay en cada uno".</p>

<h2>¿Cómo funciona paso a paso?</h2>
<div class="info-box">
  SQL ejecuta <code>GROUP BY</code> en este orden:<br>
  1️⃣ <code>FROM</code> → trae todas las filas<br>
  2️⃣ <code>WHERE</code> → filtra filas individuales (antes de agrupar)<br>
  3️⃣ <code>GROUP BY</code> → junta filas con el mismo valor<br>
  4️⃣ Funciones de agregado → calcula COUNT, SUM, etc. por grupo<br>
  5️⃣ <code>HAVING</code> → filtra grupos (después de agrupar)<br>
  6️⃣ <code>SELECT</code> → muestra el resultado<br>
  7️⃣ <code>ORDER BY</code> → ordena
</div>

<h2>Sintaxis</h2>
<pre><code class="language-sql">SELECT columna_a_agrupar, FUNCION(otra_columna)
FROM tabla
WHERE condicion_de_filas          -- opcional, filtra ANTES de agrupar
GROUP BY columna_a_agrupar
ORDER BY columna_a_agrupar;</code></pre>

<h2>Ejemplo 1 — Contar empleados por departamento</h2>
<pre><code class="language-sql">SELECT departamento_id, COUNT(*) AS empleados
FROM empleados
GROUP BY departamento_id
ORDER BY empleados DESC;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>departamento_id</th><th>empleados</th></tr></thead>
  <tbody>
    <tr><td>1 (Tecnología)</td><td>4</td></tr>
    <tr><td>2 (Ventas)</td><td>3</td></tr>
    <tr><td>3 (RRHH)</td><td>2</td></tr>
    <tr><td>4 (Marketing)</td><td>2</td></tr>
    <tr><td>5 (Finanzas)</td><td>2</td></tr>
    <tr><td>6 (Operaciones)</td><td>2</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 2 — Ventas por estado (varias funciones a la vez)</h2>
<pre><code class="language-sql">SELECT
  estado,
  COUNT(*)       AS cantidad_ventas,
  SUM(total)     AS monto_total,
  ROUND(AVG(total), 0) AS ticket_promedio
FROM ventas
GROUP BY estado;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>estado</th><th>cantidad_ventas</th><th>monto_total</th><th>ticket_promedio</th></tr></thead>
  <tbody>
    <tr><td>Pagada</td><td>23</td><td>~10.500.000</td><td>~456.000</td></tr>
    <tr><td>Pendiente</td><td>2</td><td>~1.030.000</td><td>~515.000</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 3 — Precio mín, máx y promedio por nivel de curso</h2>
<pre><code class="language-sql">SELECT
  nivel,
  COUNT(*)            AS total_cursos,
  MIN(precio)         AS precio_minimo,
  MAX(precio)         AS precio_maximo,
  ROUND(AVG(precio),0) AS precio_promedio
FROM cursos
GROUP BY nivel
ORDER BY precio_promedio;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nivel</th><th>total_cursos</th><th>precio_minimo</th><th>precio_maximo</th><th>precio_promedio</th></tr></thead>
  <tbody>
    <tr><td>Básico</td><td>6</td><td>69.000</td><td>159.000</td><td>95.667</td></tr>
    <tr><td>Intermedio</td><td>4</td><td>109.000</td><td>139.000</td><td>124.250</td></tr>
    <tr><td>Avanzado</td><td>5</td><td>149.000</td><td>219.000</td><td>176.800</td></tr>
  </tbody>
</table>
</div>

<div class="common-errors">
  <h3>❌ La regla de oro de GROUP BY</h3>
  <p>Toda columna en el <code>SELECT</code> que <strong>no sea una función de agregado</strong> DEBE estar en el <code>GROUP BY</code>. Si no, MySQL no sabe qué valor mostrar.</p>
  <pre><code class="language-sql">-- ❌ ERROR: ciudad no está en GROUP BY ni en función de agregado
SELECT nivel, ciudad, COUNT(*) FROM cursos GROUP BY nivel;

-- ✅ CORRECTO: solo nivel en GROUP BY, sin ciudad
SELECT nivel, COUNT(*) AS cantidad FROM cursos GROUP BY nivel;

-- ✅ TAMBIÉN CORRECTO: si quieres ciudad, la incluyes en GROUP BY
SELECT nivel, ciudad, COUNT(*) AS cantidad
FROM cursos GROUP BY nivel, ciudad;</code></pre>
</div>
        `
      },

      {
        id: 'having',
        title: 'HAVING — Filtrar grupos',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p><code>HAVING</code> filtra grupos <strong>después</strong> de que <code>GROUP BY</code> los haya formado. Es al GROUP BY lo que WHERE es a las filas individuales.</p>
<p><strong>Regla fácil de recordar:</strong></p>
<div class="info-box">
  ➡️ <strong>WHERE</strong> = "filtra filas <em>antes</em> de agrupar" → no puede usar COUNT(), SUM(), AVG()…<br>
  ➡️ <strong>HAVING</strong> = "filtra grupos <em>después</em> de agrupar" → sí puede usar COUNT(), SUM(), AVG()…
</div>

<h2>WHERE vs HAVING — comparación visual</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Pregunta</th><th>WHERE</th><th>HAVING</th></tr></thead>
  <tbody>
    <tr><td>¿Cuándo actúa?</td><td>Antes del GROUP BY</td><td>Después del GROUP BY</td></tr>
    <tr><td>¿Qué filtra?</td><td>Filas individuales</td><td>Grupos ya calculados</td></tr>
    <tr><td>¿Puede usar COUNT, SUM, AVG…?</td><td>❌ No</td><td>✅ Sí</td></tr>
    <tr><td>Ejemplo de uso</td><td>Empleados activos</td><td>Departamentos con más de 2 empleados</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 1 — Solo departamentos con más de 2 empleados</h2>
<pre><code class="language-sql">SELECT departamento_id, COUNT(*) AS empleados
FROM empleados
GROUP BY departamento_id
HAVING COUNT(*) > 2;
-- Solo muestra el departamento 1 (Tecnología tiene 4 empleados) y 2 (Ventas tiene 3)</code></pre>

<h2>Ejemplo 2 — Cursos con promedio de calificación mayor a 9</h2>
<pre><code class="language-sql">SELECT
  curso_id,
  ROUND(AVG(calificacion), 2) AS promedio,
  COUNT(*)                    AS inscritos
FROM inscripciones
WHERE calificacion IS NOT NULL     -- WHERE: elimina filas sin calificación ANTES de agrupar
GROUP BY curso_id
HAVING AVG(calificacion) > 9.0     -- HAVING: filtra grupos cuyo promedio sea > 9
ORDER BY promedio DESC;</code></pre>

<h2>Ejemplo 3 — WHERE + GROUP BY + HAVING juntos (el combo completo)</h2>
<p>Queremos saber: <em>"¿Qué ciudades tienen más de 2 estudiantes inscritos en el curso 1 (SQL desde Cero)?"</em></p>
<pre><code class="language-sql">SELECT
  es.ciudad,
  COUNT(*) AS inscritos_en_sql
FROM inscripciones i
JOIN estudiantes es ON i.estudiante_id = es.estudiante_id
WHERE i.curso_id = 1              -- WHERE filtra ANTES: solo inscripciones del curso 1
GROUP BY es.ciudad                -- agrupa por ciudad
HAVING COUNT(*) >= 2              -- HAVING filtra DESPUÉS: ciudades con 2 o más
ORDER BY inscritos_en_sql DESC;</code></pre>

<div class="common-errors">
  <h3>❌ Error típico: usar función de agregado en WHERE</h3>
  <pre><code class="language-sql">-- ❌ Esto da error en MySQL
SELECT departamento_id, COUNT(*)
FROM empleados
WHERE COUNT(*) > 2          -- ← ERROR: WHERE no puede usar COUNT()
GROUP BY departamento_id;

-- ✅ La función de agregado va en HAVING
SELECT departamento_id, COUNT(*) AS empleados
FROM empleados
GROUP BY departamento_id
HAVING COUNT(*) > 2;</code></pre>
</div>
        `
      },

      {
        id: 'case',
        title: 'CASE — Condicionales',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p><code>CASE</code> funciona como un <code>if/else</code> en SQL. Permite crear una nueva columna con valores calculados basados en condiciones.</p>

<h2>Sintaxis — dos formas</h2>
<pre><code class="language-sql">-- Forma 1: CASE con valor exacto
CASE columna
  WHEN valor1 THEN resultado1
  WHEN valor2 THEN resultado2
  ELSE resultado_por_defecto
END

-- Forma 2: CASE con condiciones
CASE
  WHEN condicion1 THEN resultado1
  WHEN condicion2 THEN resultado2
  ELSE resultado_por_defecto
END</code></pre>

<h2>Ejemplo 1 — Clasificar cursos por precio</h2>
<pre><code class="language-sql">SELECT nombre, precio,
  CASE
    WHEN precio < 90000  THEN 'Económico'
    WHEN precio < 150000 THEN 'Estándar'
    ELSE 'Premium'
  END AS categoria_precio
FROM cursos
ORDER BY precio
LIMIT 6;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>precio</th><th>categoria_precio</th></tr></thead>
  <tbody>
    <tr><td>Redes para Principiantes</td><td>69000</td><td>Económico</td></tr>
    <tr><td>Diseño Web Moderno</td><td>79000</td><td>Económico</td></tr>
    <tr><td>SQL desde Cero</td><td>89000</td><td>Económico</td></tr>
    <tr><td>JavaScript ES6+</td><td>89000</td><td>Económico</td></tr>
    <tr><td>Ciberseguridad Básica</td><td>89000</td><td>Económico</td></tr>
    <tr><td>Bases de Datos NoSQL</td><td>109000</td><td>Estándar</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 2 — Nivel de salario de empleados</h2>
<pre><code class="language-sql">SELECT nombre, apellido, salario,
  CASE
    WHEN salario < 4000000 THEN 'Junior'
    WHEN salario < 5500000 THEN 'Medio'
    ELSE 'Senior'
  END AS nivel_salarial
FROM empleados
ORDER BY salario DESC;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>salario</th><th>nivel_salarial</th></tr></thead>
  <tbody>
    <tr><td>Valentina</td><td>Cruz</td><td>5800000</td><td>Senior</td></tr>
    <tr><td>Carlos</td><td>Ramírez</td><td>5500000</td><td>Medio</td></tr>
    <tr><td>Andrés</td><td>Vargas</td><td>5200000</td><td>Medio</td></tr>
    <tr><td>Felipe</td><td>Morales</td><td>5100000</td><td>Medio</td></tr>
    <tr><td>Isabel</td><td>Castillo</td><td>4900000</td><td>Medio</td></tr>
    <tr><td>Diego</td><td>Medina</td><td>3500000</td><td>Junior</td></tr>
    <tr><td colspan="4" style="text-align:center;font-style:italic;color:var(--color-text-muted)">...9 filas más</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 3 — CASE en GROUP BY (contar por categoría)</h2>
<pre><code class="language-sql">-- Cuántos cursos hay en cada categoría de precio
SELECT
  CASE
    WHEN precio < 90000  THEN 'Económico'
    WHEN precio < 150000 THEN 'Estándar'
    ELSE 'Premium'
  END AS categoria_precio,
  COUNT(*) AS cantidad
FROM cursos
GROUP BY categoria_precio
ORDER BY MIN(precio);</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>categoria_precio</th><th>cantidad</th></tr></thead>
  <tbody>
    <tr><td>Económico</td><td>5</td></tr>
    <tr><td>Estándar</td><td>5</td></tr>
    <tr><td>Premium</td><td>5</td></tr>
  </tbody>
</table>
</div>
        `
      },

      {
        id: 'cast-funciones-texto',
        title: 'CAST, UPPER, LOWER, SUBSTR, CONCAT',
        level: 'intermedio',
        content: `
<h2>CAST — Conversión de tipos</h2>
<p>Convierte un valor de un tipo de dato a otro. Útil cuando necesitas tratar un número como texto o viceversa.</p>
<pre><code class="language-sql">-- Convertir precio a texto (para concatenar o mostrar con formato)
SELECT nombre, CAST(precio AS CHAR) AS precio_texto
FROM cursos LIMIT 4;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>precio_texto</th></tr></thead>
  <tbody>
    <tr><td>SQL desde Cero</td><td>89000</td></tr>
    <tr><td>MySQL Avanzado</td><td>149000</td></tr>
    <tr><td>Python para Data Science</td><td>129000</td></tr>
    <tr><td>Machine Learning con Python</td><td>199000</td></tr>
  </tbody>
</table>
</div>

<h2>UPPER y LOWER — Cambiar mayúsculas/minúsculas</h2>
<pre><code class="language-sql">-- Nombre completo en MAYÚSCULAS
SELECT
  UPPER(nombre)   AS nombre_may,
  LOWER(apellido) AS apellido_min
FROM empleados LIMIT 4;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre_may</th><th>apellido_min</th></tr></thead>
  <tbody>
    <tr><td>CARLOS</td><td>ramírez</td></tr>
    <tr><td>ANA</td><td>torres</td></tr>
    <tr><td>LUIS</td><td>gómez</td></tr>
    <tr><td>MARÍA</td><td>lópez</td></tr>
  </tbody>
</table>
</div>

<h2>CONCAT — Unir textos</h2>
<pre><code class="language-sql">-- Nombre completo + cargo en una sola cadena
SELECT CONCAT(nombre, ' ', apellido, ' — ', cargo) AS info_empleado
FROM empleados
LIMIT 4;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>info_empleado</th></tr></thead>
  <tbody>
    <tr><td>Carlos Ramírez — Desarrollador Senior</td></tr>
    <tr><td>Ana Torres — Desarrolladora Frontend</td></tr>
    <tr><td>Luis Gómez — Ejecutivo de Ventas</td></tr>
    <tr><td>María López — Ejecutiva de Ventas</td></tr>
  </tbody>
</table>
</div>

<h2>SUBSTR — Extraer parte de un texto</h2>
<pre><code class="language-sql">-- SUBSTR(texto, posicion_inicio, longitud)
-- Extraer el dominio del email (todo lo que está después de @)
SELECT
  email,
  SUBSTR(email, LOCATE('@', email) + 1) AS dominio
FROM estudiantes LIMIT 4;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>email</th><th>dominio</th></tr></thead>
  <tbody>
    <tr><td>j.perez@mail.com</td><td>mail.com</td></tr>
    <tr><td>l.fernandez@mail.com</td><td>mail.com</td></tr>
    <tr><td>t.garcia@mail.com</td><td>mail.com</td></tr>
    <tr><td>a.munoz@mail.com</td><td>mail.com</td></tr>
  </tbody>
</table>
</div>

<h2>ROUND, CEILING, FLOOR — Redondeo numérico</h2>
<pre><code class="language-sql">-- Comparar los tres tipos de redondeo con calificaciones
SELECT
  calificacion,
  ROUND(calificacion, 0)   AS redondeo,    -- al entero más cercano
  CEILING(calificacion)    AS techo,       -- siempre sube
  FLOOR(calificacion)      AS piso         -- siempre baja
FROM inscripciones
WHERE calificacion IS NOT NULL
LIMIT 5;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>calificacion</th><th>redondeo</th><th>techo</th><th>piso</th></tr></thead>
  <tbody>
    <tr><td>9.5</td><td>10</td><td>10</td><td>9</td></tr>
    <tr><td>8.8</td><td>9</td><td>9</td><td>8</td></tr>
    <tr><td>7.2</td><td>7</td><td>8</td><td>7</td></tr>
    <tr><td>9.1</td><td>9</td><td>10</td><td>9</td></tr>
    <tr><td>8.5</td><td>9</td><td>9</td><td>8</td></tr>
  </tbody>
</table>
</div>
        `
      },

      {
        id: 'regexp',
        title: 'REGEXP / RLIKE — Expresiones Regulares',
        level: 'intermedio',
        content: `
<h2>Explicación sencilla</h2>
<p><code>REGEXP</code> (y su sinónimo <code>RLIKE</code>) permite buscar patrones complejos en texto — mucho más potente que <code>LIKE</code>. En lugar de solo usar <code>%</code> y <code>_</code>, tienes un lenguaje completo de patrones.</p>

<h2>LIKE vs REGEXP</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Característica</th><th>LIKE</th><th>REGEXP</th></tr></thead>
  <tbody>
    <tr><td>Cualquier texto</td><td><code>%</code></td><td><code>.*</code></td></tr>
    <tr><td>Un solo carácter</td><td><code>_</code></td><td><code>.</code></td></tr>
    <tr><td>Inicio de cadena</td><td>No disponible</td><td><code>^</code></td></tr>
    <tr><td>Fin de cadena</td><td>No disponible</td><td><code>$</code></td></tr>
    <tr><td>Alternativa (o/o)</td><td>No disponible</td><td><code>|</code></td></tr>
    <tr><td>Rango de caracteres</td><td>No disponible</td><td><code>[a-z]</code></td></tr>
    <tr><td>Rendimiento</td><td>Más rápido</td><td>Más lento</td></tr>
  </tbody>
</table>
</div>

<h2>Metacaracteres principales</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Símbolo</th><th>Significado</th><th>Ejemplo</th><th>Coincide con</th></tr></thead>
  <tbody>
    <tr><td><code>.</code></td><td>Cualquier carácter</td><td><code>a.c</code></td><td>abc, a1c, a-c</td></tr>
    <tr><td><code>*</code></td><td>Cero o más del anterior</td><td><code>ab*c</code></td><td>ac, abc, abbc</td></tr>
    <tr><td><code>+</code></td><td>Uno o más del anterior</td><td><code>ab+c</code></td><td>abc, abbc (no ac)</td></tr>
    <tr><td><code>?</code></td><td>Cero o uno del anterior</td><td><code>colou?r</code></td><td>color, colour</td></tr>
    <tr><td><code>^</code></td><td>Inicio de la cadena</td><td><code>^Ana</code></td><td>Ana García</td></tr>
    <tr><td><code>$</code></td><td>Fin de la cadena</td><td><code>com$</code></td><td>gmail.com</td></tr>
    <tr><td><code>[abc]</code></td><td>Cualquier carácter de la lista</td><td><code>[aeiou]</code></td><td>a, e, i, o, u</td></tr>
    <tr><td><code>[a-z]</code></td><td>Rango de caracteres</td><td><code>[0-9]</code></td><td>0 a 9</td></tr>
    <tr><td><code>[^abc]</code></td><td>Carácter que NO esté en la lista</td><td><code>[^0-9]</code></td><td>Cualquier no-dígito</td></tr>
    <tr><td><code>|</code></td><td>Alternativa (OR)</td><td><code>gmail|hotmail</code></td><td>gmail o hotmail</td></tr>
    <tr><td><code>{n}</code></td><td>Exactamente n repeticiones</td><td><code>[0-9]{3}</code></td><td>123, 456</td></tr>
    <tr><td><code>{n,m}</code></td><td>Entre n y m repeticiones</td><td><code>[0-9]{2,4}</code></td><td>12, 123, 1234</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 1 — Emails con formato inválido</h2>
<pre><code class="language-sql">-- Emails que NO tienen la estructura mínima válida
SELECT estudiante_id, nombre, apellido, email
FROM estudiantes
WHERE email NOT REGEXP '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
ORDER BY apellido;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>estudiante_id</th><th>nombre</th><th>apellido</th><th>email</th></tr></thead>
  <tbody>
    <tr><td>7</td><td>Pedro</td><td>Martínez</td><td>pedro.martinez</td></tr>
    <tr><td>13</td><td>Laura</td><td>Ríos</td><td>lauraRios@</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 2 — Nombres que empiezan con vocal</h2>
<pre><code class="language-sql">SELECT nombre, apellido, ciudad
FROM estudiantes
WHERE nombre REGEXP '^[AEIOUaeiouÁÉÍÓÚáéíóú]'
ORDER BY nombre;</code></pre>

<h2>Ejemplo 3 — Filtrar por dominio de email</h2>
<pre><code class="language-sql">-- Solo emails de gmail.com o hotmail.com
SELECT nombre, apellido, email
FROM estudiantes
WHERE email REGEXP '@(gmail|hotmail)\.com$'
ORDER BY apellido;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>email</th></tr></thead>
  <tbody>
    <tr><td>Carlos</td><td>Ramírez</td><td>carlos.ramirez@gmail.com</td></tr>
    <tr><td>Ana</td><td>Torres</td><td>ana.torres@hotmail.com</td></tr>
    <tr><td>María</td><td>López</td><td>maria.lopez@gmail.com</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 4 — Buscar por patrón alternativo (OR en el nombre)</h2>
<pre><code class="language-sql">-- Cursos que contienen "SQL", "Python" o "R" en el nombre
SELECT nombre, nivel, precio
FROM cursos
WHERE nombre REGEXP 'SQL|Python|\bR\b'
ORDER BY nombre;</code></pre>

<h2>Funciones REGEXP avanzadas (MySQL 8.0+)</h2>
<pre><code class="language-sql">-- REGEXP_REPLACE: reemplazar con patrón regex
SELECT REGEXP_REPLACE(nombre, ' {2,}', ' ') AS nombre_limpio
FROM estudiantes;

-- REGEXP_SUBSTR: extraer la parte que coincide
SELECT email, REGEXP_SUBSTR(email, '@(.+)$') AS dominio_completo
FROM estudiantes;

-- REGEXP_INSTR: posición donde empieza la coincidencia
SELECT nombre, REGEXP_INSTR(email, '@') AS posicion_arroba
FROM estudiantes;</code></pre>

<h2>Mayúsculas y minúsculas</h2>
<pre><code class="language-sql">-- Por defecto REGEXP NO distingue mayúsculas de minúsculas
SELECT nombre FROM cursos WHERE nombre REGEXP 'sql';  -- encuentra SQL, Sql, sql

-- Para case-sensitive: usar REGEXP BINARY
SELECT nombre FROM cursos WHERE nombre REGEXP BINARY 'SQL';  -- solo 'SQL' exacto</code></pre>

<div class="info-box">
  <strong>Diferencias con Python/JavaScript:</strong><br>
  MySQL &lt; 8.0 no soporta <code>\d</code>, <code>\w</code>, <code>\s</code>. Usa <code>[0-9]</code>, <code>[a-zA-Z0-9_]</code> y <code>[ \t\n]</code> respectivamente. MySQL 8.0+ usa la librería ICU y soporta más metacaracteres.
</div>

<div class="best-practices">
  <h3>Rendimiento: REGEXP vs LIKE</h3>
  <ul>
    <li>REGEXP es más lento que LIKE — evalúa cada fila con el motor de regex</li>
    <li>Si el patrón puede expresarse con LIKE, usa LIKE</li>
    <li>Para búsquedas de texto en grandes volúmenes, usa índices FULLTEXT con MATCH ... AGAINST</li>
    <li>Filtra primero con condiciones de índice, luego aplica REGEXP sobre el conjunto reducido</li>
  </ul>
</div>

<div class="common-errors">
  <h3>Errores comunes con REGEXP</h3>
  <ul>
    <li><strong>El punto (.) coincide con cualquier carácter:</strong> <code>gmail.com</code> también coincide con "gmailXcom". Para punto literal usa <code>\.</code></li>
    <li><strong>Doble escape del backslash:</strong> En SQL, el backslash ya es carácter de escape, así que para un backslash en el patrón necesitas <code>\\</code></li>
    <li><strong>Asumir que funciona como Python:</strong> <code>\d</code> no funciona en MySQL &lt; 8.0. Usa <code>[0-9]</code> para mayor compatibilidad.</li>
  </ul>
</div>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 9: SQL AVANZADO — SUBCONSULTAS Y VENTANAS
  // ─────────────────────────────────────────────────────────────
  {
    id: 'sql-avanzado',
    title: 'SQL Avanzado',
    icon: '🚀',
    level: 'avanzado',
    description: 'Subconsultas, CTEs y funciones de ventana para consultas analíticas complejas.',
    topics: [
      {
        id: 'subconsultas',
        title: 'Subconsultas',
        level: 'avanzado',
        content: `
<h2>¿Qué es una subconsulta?</h2>
<p>Una <strong>subconsulta</strong> (o subquery) es simplemente una consulta SELECT que vive <strong>dentro de otra consulta</strong>. Se escribe entre paréntesis <code>( )</code>.</p>
<p>La consulta exterior usa el resultado de la interior como si fuera un valor, una lista o una tabla.</p>

<div class="diagram-box">
  SELECT ...
  FROM ...
  WHERE columna = (
      SELECT columna          ← subconsulta: se ejecuta PRIMERO
      FROM otra_tabla
      WHERE condición
  );
</div>

<h2>Tipo 1 — Subconsulta escalar (devuelve un solo valor)</h2>
<p>La más común: la subconsulta devuelve <strong>exactamente 1 fila y 1 columna</strong>. Se usa con <code>=</code>, <code>&gt;</code>, <code>&lt;</code>.</p>
<pre><code class="language-sql">-- Empleados que ganan MÁS que el promedio general
-- Paso 1 (subconsulta): calcula el promedio → ej: 4.800.000
-- Paso 2 (consulta exterior): filtra quienes superan ese número
SELECT nombre, apellido, salario
FROM empleados
WHERE salario > (
    SELECT AVG(salario)
    FROM empleados         -- devuelve un solo número
)
ORDER BY salario DESC;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>apellido</th><th>salario</th></tr></thead>
  <tbody>
    <tr><td>Valentina</td><td>Herrera</td><td>5.800.000</td></tr>
    <tr><td>Carlos</td><td>Ramírez</td><td>5.500.000</td></tr>
    <tr><td>Andrés</td><td>Jiménez</td><td>5.200.000</td></tr>
    <tr><td>Felipe</td><td>Castro</td><td>5.100.000</td></tr>
  </tbody>
</table>
</div>

<h2>Tipo 2 — Subconsulta de lista (devuelve varias filas)</h2>
<p>La subconsulta devuelve una lista de valores. Se usa con <code>IN</code> o <code>NOT IN</code>.</p>
<pre><code class="language-sql">-- Estudiantes que tomaron AL MENOS un curso de nivel 'Avanzado'
SELECT nombre, apellido, email
FROM estudiantes
WHERE estudiante_id IN (
    SELECT i.estudiante_id
    FROM inscripciones i
    JOIN cursos c ON i.curso_id = c.curso_id
    WHERE c.nivel = 'Avanzado'    -- devuelve una lista de IDs
);

-- Cursos que NADIE ha tomado (subconsulta con NOT IN)
SELECT nombre, nivel, precio
FROM cursos
WHERE curso_id NOT IN (
    SELECT DISTINCT curso_id
    FROM inscripciones
);</code></pre>

<h2>Tipo 3 — Subconsulta en FROM (tabla derivada)</h2>
<p>La subconsulta actúa como si fuera una tabla. Se <strong>debe</strong> poner un alias.</p>
<pre><code class="language-sql">-- ¿Cuántos inscritos tiene en promedio cada curso?
-- Primero contamos por curso (tabla derivada), luego calculamos el promedio
SELECT AVG(total_inscritos) AS promedio_inscritos_por_curso
FROM (
    SELECT curso_id, COUNT(*) AS total_inscritos
    FROM inscripciones
    GROUP BY curso_id
) AS conteo;    -- alias obligatorio

-- Top 3 departamentos con mayor salario promedio
SELECT departamento_id, salario_promedio
FROM (
    SELECT departamento_id, ROUND(AVG(salario), 0) AS salario_promedio
    FROM empleados
    GROUP BY departamento_id
) AS promedios
ORDER BY salario_promedio DESC
LIMIT 3;</code></pre>

<h2>Tipo 4 — Subconsulta correlacionada</h2>
<p>La subconsulta <strong>referencia columnas de la consulta exterior</strong>. Se ejecuta una vez por cada fila exterior (más lenta, pero muy expresiva).</p>
<pre><code class="language-sql">-- Para cada empleado, cuántos compañeros tiene en su mismo departamento
SELECT
    e.nombre,
    e.apellido,
    e.departamento_id,
    (
        SELECT COUNT(*)
        FROM empleados e2
        WHERE e2.departamento_id = e.departamento_id  -- referencia a e (exterior)
          AND e2.empleado_id != e.empleado_id
    ) AS num_companieros
FROM empleados e
ORDER BY e.departamento_id;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Tipo</th><th>Devuelve</th><th>Se usa con</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><strong>Escalar</strong></td><td>1 valor</td><td><code>=</code>, <code>&gt;</code>, <code>&lt;</code></td><td><code>WHERE salario &gt; (SELECT AVG...)</code></td></tr>
    <tr><td><strong>Lista</strong></td><td>N valores, 1 col</td><td><code>IN</code>, <code>NOT IN</code></td><td><code>WHERE id IN (SELECT id...)</code></td></tr>
    <tr><td><strong>Tabla derivada</strong></td><td>N filas, N cols</td><td><code>FROM (...) AS alias</code></td><td>La usas como tabla temporal</td></tr>
    <tr><td><strong>Correlacionada</strong></td><td>1 valor (por fila)</td><td><code>SELECT</code> o <code>WHERE</code></td><td>Referencia columnas exteriores</td></tr>
  </tbody>
</table>
</div>

<div class="info-box">
  <strong>Subconsulta vs CTE:</strong> Usa subconsulta cuando la lógica es simple y se usa una sola vez. Usa CTE cuando la subconsulta se repite o cuando quieres que el código sea más legible (siguiente tema).
</div>
        `
      },

      {
        id: 'cte',
        title: 'CTE — Common Table Expressions',
        level: 'avanzado',
        content: `
<h2>¿Qué es una CTE?</h2>
<p>Una <strong>CTE</strong> (Common Table Expression) es como crear una "tabla temporal con nombre" para usar dentro de una misma consulta. Se define con la palabra clave <code>WITH</code> antes del SELECT principal.</p>
<p>Piensa en ella como una <strong>variable</strong> que guarda el resultado de una subconsulta, para poder nombrarla y reusarla.</p>

<div class="diagram-box">
  Sin CTE (difícil de leer):
  SELECT * FROM (SELECT * FROM (SELECT ...)) AS x WHERE ...

  Con CTE (fácil de leer):
  WITH paso1 AS (SELECT ...)    ← defines las piezas con nombre
  SELECT * FROM paso1 WHERE ... ← las usas limpiamente
</div>

<h2>Sintaxis</h2>
<pre><code class="language-sql">WITH nombre_de_la_cte AS (
    -- aquí va tu subconsulta
    SELECT columna1, columna2
    FROM tabla
    WHERE condición
)
-- aquí usas la CTE como si fuera una tabla real
SELECT *
FROM nombre_de_la_cte
WHERE otra_condición;</code></pre>

<h2>Ejemplo 1 — CTE simple (reemplaza una subconsulta en FROM)</h2>
<p>Veamos el mismo problema con subconsulta y luego con CTE para comparar.</p>
<pre><code class="language-sql">-- ❌ Sin CTE: difícil de leer
SELECT nombre, inscritos
FROM (
    SELECT c.nombre, COUNT(i.inscripcion_id) AS inscritos
    FROM cursos c
    LEFT JOIN inscripciones i ON c.curso_id = i.curso_id
    GROUP BY c.curso_id, c.nombre
) AS sub
WHERE inscritos >= 3;

-- ✅ Con CTE: mucho más claro
WITH cursos_con_inscritos AS (
    SELECT
        c.curso_id,
        c.nombre,
        c.nivel,
        COUNT(i.inscripcion_id) AS inscritos
    FROM cursos c
    LEFT JOIN inscripciones i ON c.curso_id = i.curso_id
    GROUP BY c.curso_id, c.nombre, c.nivel
)
SELECT nombre, nivel, inscritos
FROM cursos_con_inscritos
WHERE inscritos >= 3
ORDER BY inscritos DESC;</code></pre>

<h2>Ejemplo 2 — CTE para comparar con el promedio del grupo</h2>
<p>Queremos ver qué empleados ganan más que el promedio de su propio departamento.</p>
<pre><code class="language-sql">-- Paso 1: CTE calcula el promedio por departamento
WITH promedio_por_dept AS (
    SELECT
        departamento_id,
        ROUND(AVG(salario), 0) AS promedio_dept
    FROM empleados
    GROUP BY departamento_id
)
-- Paso 2: unimos con empleados y filtramos
SELECT
    e.nombre,
    e.apellido,
    e.salario,
    pd.promedio_dept,
    ROUND(e.salario - pd.promedio_dept, 0) AS diferencia
FROM empleados e
JOIN promedio_por_dept pd
    ON e.departamento_id = pd.departamento_id
WHERE e.salario > pd.promedio_dept
ORDER BY diferencia DESC;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>salario</th><th>promedio_dept</th><th>diferencia</th></tr></thead>
  <tbody>
    <tr><td>Valentina</td><td>5.800.000</td><td>5.133.333</td><td>+666.667</td></tr>
    <tr><td>Carlos</td><td>5.500.000</td><td>5.133.333</td><td>+366.667</td></tr>
    <tr><td>Pedro</td><td>4.200.000</td><td>3.900.000</td><td>+300.000</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 3 — Múltiples CTEs encadenadas</h2>
<p>Puedes definir varias CTEs separadas por coma. Cada una puede usar las anteriores.</p>
<pre><code class="language-sql">WITH
-- CTE 1: total gastado por cliente
ventas_por_cliente AS (
    SELECT
        cliente_id,
        COUNT(*)       AS num_ventas,
        SUM(total)     AS total_gastado
    FROM ventas
    WHERE estado = 'Pagada'
    GROUP BY cliente_id
),
-- CTE 2: filtra solo los VIP (usan la CTE 1)
clientes_vip AS (
    SELECT cliente_id, total_gastado
    FROM ventas_por_cliente
    WHERE total_gastado > 500000     -- umbral VIP
)
-- Consulta final: une clientes con su estado VIP
SELECT
    c.nombre,
    c.apellido,
    c.ciudad,
    cv.total_gastado
FROM clientes c
JOIN clientes_vip cv ON c.cliente_id = cv.cliente_id
ORDER BY cv.total_gastado DESC;</code></pre>

<h2>CTE vs Subconsulta — ¿cuándo usar cada una?</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th></th><th>Subconsulta</th><th>CTE</th></tr></thead>
  <tbody>
    <tr><td><strong>Legibilidad</strong></td><td>Baja (anidada)</td><td>Alta (con nombre claro)</td></tr>
    <tr><td><strong>Reutilización</strong></td><td>Tienes que repetirla</td><td>La usas múltiples veces</td></tr>
    <tr><td><strong>Debug</strong></td><td>Difícil de aislar</td><td>Puedes ejecutar la CTE sola</td></tr>
    <tr><td><strong>Complejidad</strong></td><td>Para casos simples</td><td>Para casos medios/complejos</td></tr>
  </tbody>
</table>
</div>

<div class="best-practices">
  <h3>✅ Truco para debuguear una CTE</h3>
  <p>Si quieres ver qué devuelve una CTE antes de usarla en la consulta final, simplemente cambia el SELECT final por <code>SELECT * FROM nombre_cte</code> y ejecutas solo esa parte. Luego agregar la lógica encima.</p>
</div>
        `
      },

      {
        id: 'window-functions',
        title: 'Funciones de Ventana',
        level: 'avanzado',
        content: `
<h2>¿Por qué existen las funciones de ventana?</h2>
<p>Imagina que quieres ver el salario de cada empleado junto con el promedio de su departamento, en la misma fila. Con <code>GROUP BY</code> no puedes: te colapsa a una fila por grupo y pierdes el detalle individual.</p>
<p>Las <strong>funciones de ventana</strong> resuelven esto: calculan un valor agregado <strong>sin eliminar filas</strong>. Cada fila conserva su identidad, pero también "ve" el cálculo del grupo al que pertenece.</p>

<div class="diagram-box">
  GROUP BY                           Función de ventana
  ─────────────────────────          ────────────────────────────────────
  Carlos   │ 5.500.000               Carlos    │ 5.500.000 │ avg: 5.133.333
  Ana      │ 4.900.000  →  colapsa  Ana       │ 4.900.000 │ avg: 5.133.333
  Felipe   │ 5.000.000     a 1 fila Felipe    │ 5.000.000 │ avg: 5.133.333
  ─────────┴────────────             └──────────────────────────────────────
  avg: 5.133.333                     Cada fila conserva su propio dato
</div>

<h2>Sintaxis base</h2>
<pre><code class="language-sql">FUNCION() OVER (
    PARTITION BY columna   -- divide en grupos (como GROUP BY pero sin colapsar)
    ORDER BY columna       -- ordena dentro de cada grupo
)</code></pre>

<p>La clave es el <code>OVER (...)</code>: ahí defines "la ventana" (el conjunto de filas que considera la función).</p>

<h2>Funciones de ranking</h2>

<h3>ROW_NUMBER() — número único por fila</h3>
<p>Asigna un número único (1, 2, 3...) a cada fila. Si hay empates en el ORDER BY, los desempata arbitrariamente.</p>
<pre><code class="language-sql">-- Numerar empleados de mayor a menor salario
SELECT
    nombre,
    apellido,
    salario,
    ROW_NUMBER() OVER (ORDER BY salario DESC) AS posicion
FROM empleados;</code></pre>

<h3>RANK() — ranking con empates (salta números)</h3>
<p>Si dos filas empatan, reciben el mismo número, pero el siguiente número se salta.</p>
<pre><code class="language-sql">SELECT
    nombre,
    precio,
    RANK() OVER (ORDER BY precio DESC) AS ranking
FROM cursos;</code></pre>

<h3>DENSE_RANK() — ranking con empates (sin saltos)</h3>
<p>Igual que RANK pero no salta números después de un empate.</p>
<pre><code class="language-sql">SELECT
    nombre,
    apellido,
    salario,
    DENSE_RANK() OVER (ORDER BY salario DESC) AS ranking
FROM empleados;</code></pre>

<h2>Comparación práctica: ROW_NUMBER vs RANK vs DENSE_RANK</h2>
<p>Cuando hay dos empleados con el mismo salario (5.000.000), cada función se comporta diferente:</p>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Nombre</th><th>Salario</th><th>ROW_NUMBER</th><th>RANK</th><th>DENSE_RANK</th></tr></thead>
  <tbody>
    <tr><td>Valentina</td><td>5.800.000</td><td>1</td><td>1</td><td>1</td></tr>
    <tr><td>Carlos</td><td>5.500.000</td><td>2</td><td>2</td><td>2</td></tr>
    <tr><td>Andrés</td><td>5.200.000</td><td>3</td><td>3</td><td>3</td></tr>
    <tr><td>Felipe</td><td>5.100.000</td><td>4</td><td>4</td><td>4</td></tr>
    <tr style="background:var(--color-warning-bg,#fef3c7)"><td>Empleado A</td><td>5.000.000</td><td>5</td><td>5</td><td>5</td></tr>
    <tr style="background:var(--color-warning-bg,#fef3c7)"><td>Empleado B</td><td>5.000.000</td><td>6</td><td>5</td><td>5</td></tr>
    <tr><td>Empleado C</td><td>4.900.000</td><td>7</td><td>7 ← salta el 6</td><td>6 ← continúa</td></tr>
  </tbody>
</table>
</div>

<h2>PARTITION BY — ventana por grupo</h2>
<p><code>PARTITION BY</code> divide las filas en grupos. El ranking se <strong>reinicia</strong> en cada grupo, como si corrieras la función por separado para cada uno.</p>
<pre><code class="language-sql">-- Ranking de empleados POR DEPARTAMENTO (no global)
SELECT
    e.nombre,
    e.apellido,
    d.nombre           AS departamento,
    e.salario,
    RANK() OVER (
        PARTITION BY e.departamento_id   -- reinicia el ranking por depto
        ORDER BY e.salario DESC
    ) AS posicion_en_depto
FROM empleados e
JOIN departamentos d ON e.departamento_id = d.departamento_id
ORDER BY d.nombre, posicion_en_depto;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>departamento</th><th>salario</th><th>posicion_en_depto</th></tr></thead>
  <tbody>
    <tr><td>Valentina</td><td>Tecnología</td><td>5.800.000</td><td>1</td></tr>
    <tr><td>Carlos</td><td>Tecnología</td><td>5.500.000</td><td>2</td></tr>
    <tr><td>Ana</td><td>Tecnología</td><td>4.900.000</td><td>3</td></tr>
    <tr style="border-top:2px solid var(--color-border)"><td>Luis</td><td>Ventas</td><td>4.500.000</td><td>1</td></tr>
    <tr><td>María</td><td>Ventas</td><td>4.200.000</td><td>2</td></tr>
  </tbody>
</table>
</div>

<h2>Funciones de agregación como ventana</h2>
<p>También puedes usar <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code> como funciones de ventana.</p>
<pre><code class="language-sql">-- Ver salario de cada empleado vs el promedio de su departamento
SELECT
    e.nombre,
    e.apellido,
    e.salario,
    ROUND(AVG(e.salario) OVER (PARTITION BY e.departamento_id), 0) AS promedio_dept,
    ROUND(e.salario - AVG(e.salario) OVER (PARTITION BY e.departamento_id), 0) AS diferencia
FROM empleados e
ORDER BY e.departamento_id, diferencia DESC;

-- Total acumulado de ventas (running total) por fecha
SELECT
    venta_id,
    fecha_venta,
    total,
    SUM(total) OVER (ORDER BY fecha_venta) AS total_acumulado
FROM ventas
WHERE estado = 'Pagada'
ORDER BY fecha_venta;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th></th><th>GROUP BY</th><th>Función de ventana</th></tr></thead>
  <tbody>
    <tr><td><strong>Filas en resultado</strong></td><td>1 fila por grupo</td><td>Mismas filas que la tabla original</td></tr>
    <tr><td><strong>Acceso a fila individual</strong></td><td>No (se pierde)</td><td>Sí (cada fila conserva sus datos)</td></tr>
    <tr><td><strong>Sintaxis</strong></td><td><code>GROUP BY col</code></td><td><code>FUNCION() OVER (PARTITION BY col)</code></td></tr>
    <tr><td><strong>Cuándo usar</strong></td><td>Solo necesitas el resumen</td><td>Necesitas detalle + cálculo agregado</td></tr>
  </tbody>
</table>
</div>

<div class="info-box">
  <strong>Tip:</strong> Las funciones de ventana se ejecutan <em>después</em> del WHERE, GROUP BY y HAVING. Por eso no puedes usarlas directamente en un WHERE. Si necesitas filtrar por ellas, envuelve la consulta en una CTE o subconsulta.
</div>
        `
      },

      {
        id: 'pivot-datos',
        title: 'Pivotar Datos con CASE + GROUP BY',
        level: 'avanzado',
        content: `
<p><strong>Pivotar</strong> significa rotar una tabla: convertir valores únicos de una columna en columnas independientes. Es la diferencia entre un formato <em>largo</em> (muchas filas, pocas columnas) y un formato <em>ancho</em> (pocas filas, muchas columnas).</p>

<div class="info-box">
  <strong>MySQL no tiene PIVOT nativo</strong> como SQL Server o Oracle. La técnica estándar en MySQL es combinar CASE WHEN dentro de funciones de agregación (SUM, COUNT, MAX) con GROUP BY.
</div>

<h2>La técnica central</h2>
<div class="diagram-box">
SELECT
  columna_que_sera_fila,
  SUM(CASE WHEN columna_pivot = 'valor_A' THEN dato ELSE 0 END) AS valor_A,
  SUM(CASE WHEN columna_pivot = 'valor_B' THEN dato ELSE 0 END) AS valor_B,
  SUM(CASE WHEN columna_pivot = 'valor_C' THEN dato ELSE 0 END) AS valor_C
FROM tabla
GROUP BY columna_que_sera_fila;
</div>

<h2>Ejemplo 1 — Inscripciones por nivel de curso para cada mes</h2>
<p>Datos antes de pivotar (formato largo):</p>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>mes</th><th>nivel</th><th>total_inscritos</th></tr></thead>
  <tbody>
    <tr><td>2026-01</td><td>principiante</td><td>45</td></tr>
    <tr><td>2026-01</td><td>intermedio</td><td>28</td></tr>
    <tr><td>2026-01</td><td>avanzado</td><td>12</td></tr>
    <tr><td>2026-02</td><td>principiante</td><td>52</td></tr>
    <tr><td>...</td><td>...</td><td>...</td></tr>
  </tbody>
</table>
</div>

<pre><code class="language-sql">-- Pivotar: una fila por mes, una columna por nivel
SELECT
  DATE_FORMAT(i.fecha_inscripcion, '%Y-%m')          AS mes,
  COUNT(CASE WHEN c.nivel = 'principiante' THEN 1 END) AS principiante,
  COUNT(CASE WHEN c.nivel = 'intermedio'   THEN 1 END) AS intermedio,
  COUNT(CASE WHEN c.nivel = 'avanzado'     THEN 1 END) AS avanzado,
  COUNT(*)                                             AS total
FROM inscripciones i
JOIN cursos c ON i.curso_id = c.curso_id
GROUP BY mes
ORDER BY mes;</code></pre>

<p>Datos después de pivotar (formato ancho):</p>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>mes</th><th>principiante</th><th>intermedio</th><th>avanzado</th><th>total</th></tr></thead>
  <tbody>
    <tr><td>2026-01</td><td>45</td><td>28</td><td>12</td><td>85</td></tr>
    <tr><td>2026-02</td><td>52</td><td>31</td><td>18</td><td>101</td></tr>
    <tr><td>2026-03</td><td>38</td><td>24</td><td>15</td><td>77</td></tr>
    <tr><td>2026-04</td><td>61</td><td>35</td><td>22</td><td>118</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 2 — Promedio de calificaciones por curso según estado</h2>
<pre><code class="language-sql">SELECT
  c.nombre                                                           AS curso,
  ROUND(AVG(CASE WHEN i.estado = 'activo'     THEN i.calificacion END), 2) AS prom_activo,
  ROUND(AVG(CASE WHEN i.estado = 'completado' THEN i.calificacion END), 2) AS prom_completado,
  ROUND(AVG(CASE WHEN i.estado = 'abandonado' THEN i.calificacion END), 2) AS prom_abandonado
FROM inscripciones i
JOIN cursos c ON i.curso_id = c.curso_id
GROUP BY c.curso_id, c.nombre
ORDER BY c.nombre;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>curso</th><th>prom_activo</th><th>prom_completado</th><th>prom_abandonado</th></tr></thead>
  <tbody>
    <tr><td>Machine Learning</td><td>3.20</td><td>4.10</td><td>2.40</td></tr>
    <tr><td>Python Intermedio</td><td>3.50</td><td>4.30</td><td>NULL</td></tr>
    <tr><td>SQL Básico</td><td>3.80</td><td>4.50</td><td>2.10</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 3 — Ventas por empleado para cada mes del trimestre</h2>
<pre><code class="language-sql">SELECT
  e.nombre                                                           AS empleado,
  SUM(CASE WHEN MONTH(v.fecha_venta) = 4 THEN v.total ELSE 0 END)   AS abril,
  SUM(CASE WHEN MONTH(v.fecha_venta) = 5 THEN v.total ELSE 0 END)   AS mayo,
  SUM(CASE WHEN MONTH(v.fecha_venta) = 6 THEN v.total ELSE 0 END)   AS junio,
  SUM(v.total)                                                       AS total_trimestre
FROM ventas v
JOIN empleados e ON v.empleado_id = e.empleado_id
WHERE v.fecha_venta BETWEEN '2026-04-01' AND '2026-06-30'
GROUP BY e.empleado_id, e.nombre
ORDER BY total_trimestre DESC;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>empleado</th><th>abril</th><th>mayo</th><th>junio</th><th>total_trimestre</th></tr></thead>
  <tbody>
    <tr><td>Roberto Silva</td><td>48200.00</td><td>55100.00</td><td>61300.00</td><td>164600.00</td></tr>
    <tr><td>Laura Méndez</td><td>42000.00</td><td>38700.00</td><td>49800.00</td><td>130500.00</td></tr>
    <tr><td>Carlos Ruiz</td><td>31500.00</td><td>44200.00</td><td>29100.00</td><td>104800.00</td></tr>
  </tbody>
</table>
</div>

<h2>UNPIVOT — la operación inversa (columnas a filas)</h2>
<pre><code class="language-sql">-- MySQL tampoco tiene UNPIVOT nativo — se simula con UNION ALL
-- Transforma columnas abril, mayo, junio en filas

SELECT empleado_id, 'abril' AS mes, abril AS total FROM resumen_trimestral
UNION ALL
SELECT empleado_id, 'mayo'  AS mes, mayo  AS total FROM resumen_trimestral
UNION ALL
SELECT empleado_id, 'junio' AS mes, junio AS total FROM resumen_trimestral
ORDER BY empleado_id, mes;</code></pre>

<div class="best-practices">
  <h3>CASE PIVOT vs GROUP_CONCAT</h3>
  <p>GROUP_CONCAT pone todos los valores en una sola celda separados por coma ("enero:100,febrero:200"). PIVOT con CASE crea columnas separadas e independientes que puedes usar en cálculos, ordenar y filtrar individualmente. Usa PIVOT cuando necesitas análisis comparativo columna a columna.</p>
</div>

<div class="common-errors">
  <h3>Limitación principal</h3>
  <p>Las columnas del PIVOT deben ser conocidas en tiempo de escritura de la consulta. Si los valores son dinámicos (pivotar por nombres de cursos que cambian), necesitas construir la consulta como texto en un Stored Procedure usando PREPARE y EXECUTE (SQL dinámico). El PIVOT estático con CASE es suficiente para categorías fijas como meses, estados o niveles.</p>
</div>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 10: FUNCIONES AVANZADAS
  // ─────────────────────────────────────────────────────────────
  {
    id: 'funciones-avanzadas',
    title: 'Funciones Avanzadas',
    icon: '🔧',
    level: 'intermedio',
    description: 'Funciones de fecha, manejo de NULLs, GROUP_CONCAT, texto avanzado y matemáticas para consultas más potentes.',
    topics: [
      {
        id: 'funciones-matematicas',
        title: 'Funciones Matemáticas',
        level: 'basico',
        content: `
<h2>Funciones Matemáticas</h2>
<p>MySQL incluye funciones matemáticas para cálculos numéricos, redondeos y operaciones con números.</p>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Función</th><th>Descripción</th><th>Ejemplo → Resultado</th></tr></thead>
    <tbody>
      <tr><td>ABS(n)</td><td>Valor absoluto</td><td>ABS(-7) → 7</td></tr>
      <tr><td>MOD(a,b) o a % b</td><td>Resto de la división</td><td>MOD(10,3) → 1</td></tr>
      <tr><td>POWER(a,b)</td><td>a elevado a b</td><td>POWER(2,5) → 32</td></tr>
      <tr><td>SQRT(n)</td><td>Raíz cuadrada</td><td>SQRT(81) → 9</td></tr>
      <tr><td>RAND()</td><td>Aleatorio entre 0 y 1</td><td>RAND() → 0.4271</td></tr>
      <tr><td>TRUNCATE(n,d)</td><td>Corta decimales sin redondear</td><td>TRUNCATE(9.876,1) → 9.8</td></tr>
      <tr><td>ROUND(n,d)</td><td>Redondea a d decimales</td><td>ROUND(9.876,1) → 9.9</td></tr>
      <tr><td>CEIL(n) / CEILING(n)</td><td>Redondea hacia arriba</td><td>CEIL(4.1) → 5</td></tr>
      <tr><td>FLOOR(n)</td><td>Redondea hacia abajo</td><td>FLOOR(4.9) → 4</td></tr>
    </tbody>
  </table>
</div>

<div class="info-box">
  <strong>TRUNCATE vs ROUND:</strong> TRUNCATE simplemente corta los decimales sobrantes; ROUND aplica redondeo.<br>
  <code>TRUNCATE(9.999, 2) = 9.99</code> pero <code>ROUND(9.999, 2) = 10.00</code>
</div>

<h3>Ejemplo: comisiones de ventas</h3>
<pre><code class="language-sql">SELECT
    venta_id,
    total,
    ROUND(total * 0.08, 2)    AS comision,
    TRUNCATE(total * 0.08, 2) AS comision_truncada,
    CEIL(total)               AS total_redondeado
FROM ventas LIMIT 4;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>venta_id</th><th>total</th><th>comision</th><th>comision_truncada</th><th>total_redondeado</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>1250.00</td><td>100.00</td><td>100.00</td><td>1250</td></tr>
      <tr><td>2</td><td>3499.90</td><td>279.99</td><td>279.99</td><td>3500</td></tr>
      <tr><td>3</td><td>450.55</td><td>36.04</td><td>36.04</td><td>451</td></tr>
      <tr><td>4</td><td>980.33</td><td>78.43</td><td>78.42</td><td>981</td></tr>
    </tbody>
  </table>
</div>

<pre><code class="language-sql">-- MOD para identificar filas pares/impares
SELECT venta_id, total, MOD(venta_id, 2) AS es_impar
FROM ventas LIMIT 3;

-- POWER para calcular interés compuesto
SELECT
    total,
    ROUND(total * POWER(1.05, 1), 2) AS con_5pct_recargo
FROM ventas LIMIT 3;</code></pre>
`
      },

      {
        id: 'funciones-fecha',
        title: 'Funciones de Fecha y Hora',
        level: 'intermedio',
        content: `
<h2>Funciones de Fecha y Hora</h2>
<p>MySQL ofrece un conjunto potente de funciones para trabajar con fechas y horas. Son esenciales para calcular antigüedad, edades, filtrar por periodos y formatear fechas.</p>

<div class="info-box">
  <strong>Funciones para la fecha/hora actual:</strong>
  <ul>
    <li><strong>NOW()</strong> — Fecha y hora actual: '2026-06-19 14:30:55'</li>
    <li><strong>CURDATE()</strong> — Solo la fecha: '2026-06-19'</li>
    <li><strong>CURTIME()</strong> — Solo la hora: '14:30:55'</li>
    <li><strong>SYSDATE()</strong> — Hora exacta del momento de ejecución (NOW() se fija al inicio de la consulta)</li>
  </ul>
</div>

<pre><code class="language-sql">SELECT NOW() AS ahora, CURDATE() AS hoy, CURTIME() AS hora;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>ahora</th><th>hoy</th><th>hora</th></tr></thead>
    <tbody>
      <tr><td>2026-06-19 14:30:55</td><td>2026-06-19</td><td>14:30:55</td></tr>
    </tbody>
  </table>
</div>

<h3>DATE_FORMAT(fecha, formato)</h3>
<p>Convierte una fecha a texto con el formato que desees.</p>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Especificador</th><th>Significado</th><th>Ejemplo</th></tr></thead>
    <tbody>
      <tr><td>%Y</td><td>Año (4 dígitos)</td><td>2026</td></tr>
      <tr><td>%m</td><td>Mes (2 dígitos)</td><td>06</td></tr>
      <tr><td>%d</td><td>Día (2 dígitos)</td><td>19</td></tr>
      <tr><td>%H</td><td>Hora (24h)</td><td>14</td></tr>
      <tr><td>%i</td><td>Minutos</td><td>30</td></tr>
      <tr><td>%W</td><td>Nombre del día (en inglés)</td><td>Friday</td></tr>
      <tr><td>%M</td><td>Nombre del mes (en inglés)</td><td>June</td></tr>
    </tbody>
  </table>
</div>

<pre><code class="language-sql">SELECT
    nombre,
    DATE_FORMAT(fecha_contrato, '%d/%m/%Y')      AS fecha_legible,
    DATE_FORMAT(fecha_contrato, '%W %M de %Y')   AS fecha_completa
FROM empleados LIMIT 3;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>nombre</th><th>fecha_legible</th><th>fecha_completa</th></tr></thead>
    <tbody>
      <tr><td>Ana</td><td>15/03/2020</td><td>Sunday March de 2020</td></tr>
      <tr><td>Luis</td><td>01/07/2021</td><td>Thursday July de 2021</td></tr>
      <tr><td>Marta</td><td>22/11/2022</td><td>Tuesday November de 2022</td></tr>
    </tbody>
  </table>
</div>

<h3>DATEDIFF y DATE_ADD / DATE_SUB</h3>
<pre><code class="language-sql">-- DATEDIFF: diferencia en días
SELECT DATEDIFF('2026-06-19', '2026-06-01') AS dias;  -- 18

-- DATE_ADD / DATE_SUB: sumar o restar intervalos
SELECT
    DATE_ADD(CURDATE(), INTERVAL 7 DAY)   AS en_una_semana,
    DATE_SUB(CURDATE(), INTERVAL 1 MONTH) AS hace_un_mes,
    DATE_ADD(NOW(), INTERVAL 2 HOUR)      AS en_dos_horas;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>en_una_semana</th><th>hace_un_mes</th><th>en_dos_horas</th></tr></thead>
    <tbody>
      <tr><td>2026-06-26</td><td>2026-05-19</td><td>2026-06-19 16:30:55</td></tr>
    </tbody>
  </table>
</div>

<h3>TIMESTAMPDIFF — antigüedad y edad</h3>
<p><strong>TIMESTAMPDIFF(unidad, fecha1, fecha2)</strong> calcula la diferencia en la unidad indicada (YEAR, MONTH, DAY, HOUR). Ideal para antigüedad laboral o edad.</p>

<pre><code class="language-sql">-- Antigüedad de empleados en años
SELECT
    nombre, apellido, fecha_contrato,
    TIMESTAMPDIFF(YEAR, fecha_contrato, CURDATE()) AS anios_empresa
FROM empleados
ORDER BY anios_empresa DESC LIMIT 4;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>nombre</th><th>apellido</th><th>fecha_contrato</th><th>anios_empresa</th></tr></thead>
    <tbody>
      <tr><td>Ana</td><td>Gómez</td><td>2020-03-15</td><td>6</td></tr>
      <tr><td>Luis</td><td>Pérez</td><td>2021-07-01</td><td>4</td></tr>
      <tr><td>Marta</td><td>Ruiz</td><td>2022-11-22</td><td>3</td></tr>
      <tr><td>Juan</td><td>Díaz</td><td>2024-02-10</td><td>2</td></tr>
    </tbody>
  </table>
</div>

<pre><code class="language-sql">-- Inscripciones de los últimos 30 días
SELECT inscripcion_id, estudiante_id, fecha_inscripcion
FROM inscripciones
WHERE fecha_inscripcion >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
ORDER BY fecha_inscripcion DESC;

-- Ventas agrupadas por mes
SELECT
    DATE_FORMAT(fecha_venta, '%Y-%m') AS mes,
    COUNT(*)                          AS num_ventas,
    SUM(total)                        AS total_mes
FROM ventas
GROUP BY DATE_FORMAT(fecha_venta, '%Y-%m')
ORDER BY mes;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>mes</th><th>num_ventas</th><th>total_mes</th></tr></thead>
    <tbody>
      <tr><td>2026-04</td><td>12</td><td>4520.00</td></tr>
      <tr><td>2026-05</td><td>18</td><td>7340.50</td></tr>
      <tr><td>2026-06</td><td>9</td><td>3110.00</td></tr>
    </tbody>
  </table>
</div>

<h3>Resumen de funciones de fecha</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Función</th><th>Uso</th></tr></thead>
    <tbody>
      <tr><td>NOW() / CURDATE()</td><td>Fecha/hora actual</td></tr>
      <tr><td>DATE_FORMAT()</td><td>Formatear fecha como texto</td></tr>
      <tr><td>STR_TO_DATE(texto, formato)</td><td>Convertir texto a fecha</td></tr>
      <tr><td>DATEDIFF()</td><td>Diferencia en días</td></tr>
      <tr><td>TIMESTAMPDIFF()</td><td>Diferencia en cualquier unidad</td></tr>
      <tr><td>DATE_ADD() / DATE_SUB()</td><td>Sumar/restar intervalos</td></tr>
      <tr><td>YEAR() / MONTH() / DAY()</td><td>Extraer componentes de fecha</td></tr>
    </tbody>
  </table>
</div>

<div class="common-errors">
  <strong>Errores comunes:</strong>
  <ul>
    <li>Aplicar <code>YEAR(columna)</code> en WHERE sobre tablas grandes impide usar índices. Prefiere rangos: <code>fecha &gt;= '2022-01-01' AND fecha &lt; '2023-01-01'</code>.</li>
    <li>Confundir el orden de DATEDIFF: es fecha1 - fecha2, no al revés.</li>
    <li>NOW() incluye hora; al comparar con CURDATE() puede excluir registros del día actual.</li>
  </ul>
</div>
`
      },

      {
        id: 'funciones-nulas',
        title: 'COALESCE, IFNULL y manejo de NULLs',
        level: 'intermedio',
        content: `
<h2>COALESCE, IFNULL y manejo de NULLs</h2>
<p>NULL representa la <strong>ausencia de valor</strong>: no se conoce, no aplica o no existe. NO es lo mismo que cero (0) ni que una cadena vacía ('').Tratar NULL correctamente es clave para evitar resultados inesperados.</p>

<div class="info-box">
  <strong>NULL no es:</strong> 0, cadena vacía '', ni FALSE. Es simplemente "desconocido". Por eso cualquier operación con NULL suele dar NULL como resultado.
</div>

<h3>IFNULL(columna, valor_si_null)</h3>
<p>Devuelve el valor de la columna; si es NULL, devuelve el valor de reemplazo. Solo acepta dos argumentos.</p>

<pre><code class="language-sql">SELECT
    estudiante_id,
    calificacion,
    IFNULL(calificacion, 'Sin calificar') AS nota
FROM inscripciones LIMIT 4;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>estudiante_id</th><th>calificacion</th><th>nota</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>4.5</td><td>4.5</td></tr>
      <tr><td>2</td><td>NULL</td><td>Sin calificar</td></tr>
      <tr><td>3</td><td>3.8</td><td>3.8</td></tr>
      <tr><td>4</td><td>NULL</td><td>Sin calificar</td></tr>
    </tbody>
  </table>
</div>

<h3>COALESCE(val1, val2, val3, ...)</h3>
<p>Devuelve el <strong>primer valor no NULL</strong> de la lista. Es más flexible que IFNULL porque acepta múltiples argumentos. Es estándar ANSI SQL.</p>

<pre><code class="language-sql">SELECT
    nombre,
    COALESCE(email, 'sin-email@academia.com') AS contacto
FROM estudiantes LIMIT 3;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>nombre</th><th>contacto</th></tr></thead>
    <tbody>
      <tr><td>Carlos</td><td>carlos@mail.com</td></tr>
      <tr><td>Lucía</td><td>sin-email@academia.com</td></tr>
      <tr><td>Pedro</td><td>pedro@mail.com</td></tr>
    </tbody>
  </table>
</div>

<h3>NULLIF(expr1, expr2)</h3>
<p>Devuelve NULL si ambas expresiones son iguales. Su uso clásico es <strong>evitar la división por cero</strong>.</p>
<pre><code class="language-sql">-- Sin protección: error si stock = 0
-- Con NULLIF: devuelve NULL en vez de error
SELECT nombre, precio / NULLIF(stock, 0) AS precio_por_unidad
FROM productos;</code></pre>

<h3>IS NULL e IS NOT NULL</h3>
<p>Para filtrar valores nulos SIEMPRE usa IS NULL / IS NOT NULL, <strong>nunca el operador =</strong>.</p>
<pre><code class="language-sql">-- Inscripciones sin calificar
SELECT * FROM inscripciones WHERE calificacion IS NULL;

-- Estudiantes con email registrado
SELECT * FROM estudiantes WHERE email IS NOT NULL;</code></pre>

<h3>NULL en COUNT</h3>
<p>Distinción importante: <strong>COUNT(*)</strong> cuenta todas las filas; <strong>COUNT(columna)</strong> ignora los NULL.</p>
<pre><code class="language-sql">SELECT
    COUNT(*)            AS total_filas,
    COUNT(calificacion) AS con_calificacion
FROM inscripciones;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>total_filas</th><th>con_calificacion</th></tr></thead>
    <tbody>
      <tr><td>50</td><td>38</td></tr>
    </tbody>
  </table>
</div>

<div class="common-errors">
  <strong>Errores comunes con NULL:</strong>
  <ul>
    <li><strong>Usar = NULL en lugar de IS NULL.</strong> <code>WHERE calificacion = NULL</code> NUNCA devuelve filas, porque NULL no es igual a nada. Usa <code>WHERE calificacion IS NULL</code>.</li>
    <li>Esperar que SUM o AVG incluyan los NULL: las funciones de agregación los ignoran.</li>
    <li>Concatenar texto con una columna NULL produce NULL en toda la cadena. Usa COALESCE para protegerte.</li>
  </ul>
</div>
`
      },

      {
        id: 'funciones-texto-avanzado',
        title: 'Funciones de Texto Avanzadas',
        level: 'intermedio',
        content: `
<h2>Funciones de Texto Avanzadas</h2>
<p>Más allá de UPPER y LOWER, MySQL ofrece funciones para limpiar, buscar, recortar, rellenar y formatear cadenas.</p>

<div class="info-box">
  <strong>Resumen de funciones de texto:</strong>
  <div class="result-table-wrapper">
    <table class="result-table">
      <thead><tr><th>Función</th><th>Descripción</th><th>Ejemplo → Resultado</th></tr></thead>
      <tbody>
        <tr><td>LENGTH(s)</td><td>Cuenta bytes</td><td>LENGTH('canción') → 8</td></tr>
        <tr><td>CHAR_LENGTH(s)</td><td>Cuenta caracteres</td><td>CHAR_LENGTH('canción') → 7</td></tr>
        <tr><td>TRIM(s)</td><td>Quita espacios a ambos lados</td><td>TRIM('  hi  ') → 'hi'</td></tr>
        <tr><td>LTRIM(s)</td><td>Quita espacios a la izquierda</td><td>LTRIM('  hi') → 'hi'</td></tr>
        <tr><td>RTRIM(s)</td><td>Quita espacios a la derecha</td><td>RTRIM('hi  ') → 'hi'</td></tr>
        <tr><td>REPLACE(s,b,r)</td><td>Reemplaza b por r</td><td>REPLACE('a-b-c','-','/') → 'a/b/c'</td></tr>
        <tr><td>LOCATE(b,s)</td><td>Posición de b en s (0 si no)</td><td>LOCATE('@','a@b') → 2</td></tr>
        <tr><td>LEFT(s,n)</td><td>n caracteres desde la izquierda</td><td>LEFT('Hola',2) → 'Ho'</td></tr>
        <tr><td>RIGHT(s,n)</td><td>n caracteres desde la derecha</td><td>RIGHT('Hola',2) → 'la'</td></tr>
        <tr><td>LPAD(s,n,c)</td><td>Rellena a la izquierda hasta n</td><td>LPAD('5',3,'0') → '005'</td></tr>
        <tr><td>RPAD(s,n,c)</td><td>Rellena a la derecha hasta n</td><td>RPAD('5',3,'0') → '500'</td></tr>
        <tr><td>REPEAT(s,n)</td><td>Repite s, n veces</td><td>REPEAT('ab',3) → 'ababab'</td></tr>
        <tr><td>REVERSE(s)</td><td>Invierte la cadena</td><td>REVERSE('abc') → 'cba'</td></tr>
        <tr><td>FORMAT(n,d)</td><td>Formatea número con separadores de miles</td><td>FORMAT(1234.5,2) → '1,234.50'</td></tr>
      </tbody>
    </table>
  </div>
</div>

<h3>Ejemplo: formatear precios</h3>
<pre><code class="language-sql">SELECT
    nombre,
    precio,
    CONCAT('$', FORMAT(precio, 2)) AS precio_formato
FROM productos LIMIT 3;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>nombre</th><th>precio</th><th>precio_formato</th></tr></thead>
    <tbody>
      <tr><td>Teclado</td><td>1250.00</td><td>$1,250.00</td></tr>
      <tr><td>Monitor</td><td>3499.90</td><td>$3,499.90</td></tr>
      <tr><td>Mouse</td><td>450.50</td><td>$450.50</td></tr>
    </tbody>
  </table>
</div>

<h3>Ejemplo: extraer usuario de un email</h3>
<pre><code class="language-sql">SELECT
    email,
    LEFT(email, LOCATE('@', email) - 1) AS usuario
FROM estudiantes LIMIT 3;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>email</th><th>usuario</th></tr></thead>
    <tbody>
      <tr><td>carlos@mail.com</td><td>carlos</td></tr>
      <tr><td>lucia@mail.com</td><td>lucia</td></tr>
    </tbody>
  </table>
</div>

<h3>Ejemplo: rellenar IDs con ceros</h3>
<pre><code class="language-sql">SELECT
    empleado_id,
    CONCAT('EMP-', LPAD(empleado_id, 5, '0')) AS codigo
FROM empleados LIMIT 3;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>empleado_id</th><th>codigo</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>EMP-00001</td></tr>
      <tr><td>42</td><td>EMP-00042</td></tr>
      <tr><td>317</td><td>EMP-00317</td></tr>
    </tbody>
  </table>
</div>

<div class="common-errors">
  <strong>Errores comunes:</strong>
  <ul>
    <li>Usar LENGTH cuando se quería contar caracteres con tildes; usa CHAR_LENGTH.</li>
    <li>LOCATE devuelve 0 (no NULL) cuando no encuentra el texto; restar 1 sin verificar puede dar resultados negativos.</li>
    <li>Confundir el orden: LOCATE(aguja, pajar) vs INSTR(pajar, aguja).</li>
  </ul>
</div>
`
      },

      {
        id: 'group-concat',
        title: 'GROUP_CONCAT — Agrupar en lista',
        level: 'intermedio',
        content: `
<h2>GROUP_CONCAT — Agrupar valores en una lista</h2>
<p><strong>GROUP_CONCAT</strong> es una función de agregación que une los valores de un grupo en una <strong>sola cadena de texto</strong>. Es perfecta para mostrar listas relacionadas en una sola fila.</p>

<h3>Ejemplo básico: estudiantes inscritos por curso</h3>
<pre><code class="language-sql">SELECT
    c.nombre AS curso,
    GROUP_CONCAT(e.nombre SEPARATOR ', ') AS estudiantes
FROM cursos c
JOIN inscripciones i ON c.curso_id = i.curso_id
JOIN estudiantes e   ON i.estudiante_id = e.estudiante_id
GROUP BY c.curso_id, c.nombre;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>curso</th><th>estudiantes</th></tr></thead>
    <tbody>
      <tr><td>SQL Básico</td><td>Carlos, Lucía, Pedro</td></tr>
      <tr><td>Python Avanzado</td><td>Ana, Marta</td></tr>
      <tr><td>Bases de Datos</td><td>Carlos, Pedro, Lucía, Juan</td></tr>
    </tbody>
  </table>
</div>

<h3>Con ORDER BY interno</h3>
<pre><code class="language-sql">SELECT
    categoria_id,
    GROUP_CONCAT(nombre ORDER BY nombre ASC SEPARATOR ' | ') AS cursos
FROM cursos
GROUP BY categoria_id;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>categoria_id</th><th>cursos</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>Bases de Datos | SQL Básico | SQL Intermedio</td></tr>
      <tr><td>2</td><td>Python Avanzado | Python Básico</td></tr>
    </tbody>
  </table>
</div>

<h3>Con DISTINCT — eliminar duplicados</h3>
<pre><code class="language-sql">SELECT
    departamento_id,
    GROUP_CONCAT(DISTINCT cargo SEPARATOR ', ') AS cargos
FROM empleados
GROUP BY departamento_id;</code></pre>

<h3>Combinado con COUNT</h3>
<pre><code class="language-sql">SELECT
    departamento_id,
    COUNT(*) AS num_empleados,
    GROUP_CONCAT(nombre SEPARATOR ', ') AS lista
FROM empleados
GROUP BY departamento_id;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>departamento_id</th><th>num_empleados</th><th>lista</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>3</td><td>Ana, Luis, Marta</td></tr>
      <tr><td>2</td><td>2</td><td>Juan, Sofía</td></tr>
    </tbody>
  </table>
</div>

<div class="info-box">
  <strong>Límite group_concat_max_len:</strong> Por defecto GROUP_CONCAT trunca el resultado a <strong>1024 caracteres</strong>. Para listas largas, aumenta el límite en la sesión:
  <pre><code class="language-sql">SET SESSION group_concat_max_len = 100000;</code></pre>
</div>

<div class="common-errors">
  <strong>Errores comunes:</strong>
  <ul>
    <li>Olvidar GROUP BY: sin él, GROUP_CONCAT junta TODAS las filas en una sola cadena.</li>
    <li>Listas que aparecen cortadas por el límite de 1024 caracteres sin darse cuenta.</li>
    <li>Esperar que ORDER BY externo afecte el orden dentro de GROUP_CONCAT. El orden debe ir DENTRO de la función.</li>
  </ul>
</div>
`
      },

      {
        id: 'json-funciones',
        title: 'Funciones JSON en MySQL',
        level: 'avanzado',
        content: `
<p>Desde MySQL 5.7.8, el motor incluye soporte nativo para el tipo de dato <strong>JSON</strong>. A diferencia de guardar JSON como TEXT, el tipo JSON valida la sintaxis al insertar y permite acceso directo a propiedades sin parsear manualmente.</p>

<div class="info-box">
  <strong>JSON vs TEXT:</strong> El tipo JSON garantiza que el valor almacenado siempre sea JSON válido y habilita todas las funciones de acceso y modificación. TEXT solo almacena texto plano sin validación.
</div>

<h2>Crear objetos y arrays JSON</h2>
<pre><code class="language-sql">-- JSON_OBJECT crea un objeto desde pares clave-valor
SELECT JSON_OBJECT('nombre', 'Ana', 'edad', 28, 'activo', TRUE);
-- {"nombre": "Ana", "edad": 28, "activo": true}

-- JSON_ARRAY crea un array desde una lista de valores
SELECT JSON_ARRAY('matematicas', 'fisica', 'quimica');
-- ["matematicas", "fisica", "quimica"]

-- Tabla con columna JSON
CREATE TABLE configuraciones (
  usuario_id INT PRIMARY KEY,
  preferencias JSON NOT NULL
);

INSERT INTO configuraciones VALUES
(1, JSON_OBJECT(
  'tema', 'oscuro',
  'idioma', 'es',
  'notificaciones', JSON_OBJECT('email', TRUE, 'sms', FALSE),
  'cursos_favoritos', JSON_ARRAY(3, 7, 12)
)),
(2, JSON_OBJECT('tema', 'claro', 'idioma', 'en',
  'notificaciones', JSON_OBJECT('email', FALSE, 'sms', TRUE),
  'cursos_favoritos', JSON_ARRAY(1, 5)));</code></pre>

<h2>Acceder a datos dentro de JSON</h2>
<pre><code class="language-sql">-- Operador -> devuelve el valor con comillas (tipo JSON)
-- Operador ->> devuelve sin comillas (texto puro)
SELECT usuario_id,
  preferencias->'$.tema'                    AS tema_con_comillas,
  preferencias->>'$.tema'                   AS tema_sin_comillas,
  preferencias->>'$.notificaciones.email'   AS email_activo,
  preferencias->>'$.cursos_favoritos[0]'    AS primer_curso
FROM configuraciones;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>usuario_id</th><th>tema_con_comillas</th><th>tema_sin_comillas</th><th>email_activo</th><th>primer_curso</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>"oscuro"</td><td>oscuro</td><td>true</td><td>3</td></tr>
    <tr><td>2</td><td>"claro"</td><td>claro</td><td>false</td><td>1</td></tr>
  </tbody>
</table>
</div>

<pre><code class="language-sql">-- JSON_EXTRACT es equivalente al operador ->
SELECT JSON_EXTRACT(preferencias, '$.tema') FROM configuraciones WHERE usuario_id = 1;
-- "oscuro"

-- Paths anidados y arrays
SELECT preferencias->>'$.notificaciones.sms'   AS notif_sms,
       preferencias->>'$.cursos_favoritos[1]'  AS segundo_curso
FROM configuraciones WHERE usuario_id = 1;</code></pre>

<h2>Buscar dentro de JSON</h2>
<pre><code class="language-sql">-- JSON_CONTAINS: verifica si un valor existe en la ruta indicada
-- Devuelve 1 (encontrado) o 0 (no encontrado)
SELECT usuario_id
FROM configuraciones
WHERE JSON_CONTAINS(preferencias, 'true', '$.notificaciones.email');
-- Devuelve usuario_id = 1

-- JSON_SEARCH: devuelve la ruta donde se encuentra el valor
-- 'one' = primera coincidencia, 'all' = todas las coincidencias
SELECT JSON_SEARCH(preferencias, 'one', 'oscuro') AS ruta
FROM configuraciones WHERE usuario_id = 1;
-- "$.tema"</code></pre>

<h2>Modificar JSON</h2>
<pre><code class="language-sql">-- JSON_SET: inserta si la clave NO existe, reemplaza si existe
UPDATE configuraciones
SET preferencias = JSON_SET(preferencias,
  '$.tema', 'alto-contraste',
  '$.fuente_size', 16)
WHERE usuario_id = 1;

-- JSON_INSERT: SOLO inserta si la clave NO existe (no sobreescribe)
UPDATE configuraciones
SET preferencias = JSON_INSERT(preferencias, '$.version', '2.0')
WHERE usuario_id = 2;

-- JSON_REPLACE: SOLO reemplaza si la clave YA existe (no inserta nuevas)
UPDATE configuraciones
SET preferencias = JSON_REPLACE(preferencias, '$.idioma', 'fr')
WHERE usuario_id = 2;

-- JSON_REMOVE: elimina una clave del objeto
UPDATE configuraciones
SET preferencias = JSON_REMOVE(preferencias, '$.notificaciones.sms')
WHERE usuario_id = 1;</code></pre>

<h2>Funciones de agregación JSON</h2>
<pre><code class="language-sql">-- JSON_ARRAYAGG: agrupa valores de una columna en un array JSON
SELECT
  e.estudiante_id,
  e.nombre,
  JSON_ARRAYAGG(c.nombre) AS cursos_inscritos
FROM estudiantes e
JOIN inscripciones i ON e.estudiante_id = i.estudiante_id
JOIN cursos c        ON i.curso_id = c.curso_id
GROUP BY e.estudiante_id, e.nombre
LIMIT 3;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>estudiante_id</th><th>nombre</th><th>cursos_inscritos</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>María López</td><td>["SQL Básico", "Python Intermedio", "Estadística"]</td></tr>
    <tr><td>2</td><td>Carlos Ruiz</td><td>["SQL Básico", "Excel Avanzado"]</td></tr>
    <tr><td>3</td><td>Ana Torres</td><td>["Machine Learning", "SQL Básico"]</td></tr>
  </tbody>
</table>
</div>

<pre><code class="language-sql">-- JSON_OBJECTAGG: agrupa pares clave-valor en un objeto JSON
SELECT
  d.nombre AS departamento,
  JSON_OBJECTAGG(e.nombre, e.salario) AS salarios_por_empleado
FROM departamentos d
JOIN empleados e ON d.departamento_id = e.departamento_id
GROUP BY d.departamento_id, d.nombre
LIMIT 2;</code></pre>

<h2>Verificar y explorar JSON</h2>
<pre><code class="language-sql">-- JSON_VALID: devuelve 1 si el texto es JSON válido
SELECT JSON_VALID('{"nombre": "Ana"}');   -- 1
SELECT JSON_VALID('{nombre: Ana}');       -- 0 (clave sin comillas)

-- JSON_TYPE: devuelve el tipo del valor JSON
SELECT
  JSON_TYPE(preferencias)                      AS tipo_raiz,   -- OBJECT
  JSON_TYPE(preferencias->'$.cursos_favoritos') AS tipo_lista,  -- ARRAY
  JSON_TYPE(preferencias->'$.tema')             AS tipo_tema    -- STRING
FROM configuraciones WHERE usuario_id = 1;

-- JSON_LENGTH: número de claves en un objeto o elementos en un array
SELECT
  JSON_LENGTH(preferencias)                       AS claves_en_objeto,
  JSON_LENGTH(preferencias->'$.cursos_favoritos') AS cantidad_cursos
FROM configuraciones WHERE usuario_id = 1;</code></pre>

<div class="best-practices">
  <h3>Cuándo usar JSON</h3>
  <ul>
    <li>Datos semiestructurados donde los atributos varían por registro (preferencias de usuario, metadatos)</li>
    <li>Integraciones con APIs externas que devuelven JSON y no vale la pena normalizar</li>
    <li>Atributos opcionales que la mayoría de filas no tienen (evita muchas columnas NULL)</li>
  </ul>
</div>

<div class="common-errors">
  <h3>Cuándo NO usar JSON</h3>
  <ul>
    <li>Si necesitas filtrar, ordenar o indexar ese dato frecuentemente: mejor una columna normal</li>
    <li>Si el dato es relacional y tiene cardinalidad alta: normaliza en una tabla separada</li>
    <li>Para datos financieros o críticos donde el esquema debe ser estricto y auditado</li>
  </ul>
</div>
        `
      },

      {
        id: 'lag-lead-window',
        title: 'LAG, LEAD, FIRST_VALUE, LAST_VALUE y NTILE',
        level: 'avanzado',
        content: `
<p>Las <strong>window functions de navegación</strong> permiten acceder a filas vecinas o a los extremos de la partición sin hacer un JOIN adicional. A diferencia de ROW_NUMBER o SUM sobre ventana, estas funciones te "mueven" en la secuencia de datos.</p>

<div class="info-box">
  <strong>Recordatorio:</strong> Las window functions calculan sobre un conjunto de filas relacionadas sin colapsar el resultado como hace GROUP BY. Cada fila del resultado mantiene su identidad y además puede "ver" las filas vecinas.
</div>

<h2>Comparativa de las funciones</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Función</th><th>Accede a</th><th>Uso típico</th></tr></thead>
  <tbody>
    <tr><td><code>LAG(col, n, default)</code></td><td>N filas anteriores</td><td>Comparar con periodo pasado</td></tr>
    <tr><td><code>LEAD(col, n, default)</code></td><td>N filas posteriores</td><td>Ver el valor siguiente</td></tr>
    <tr><td><code>FIRST_VALUE(col)</code></td><td>Primera fila de la partición</td><td>Comparar con el valor inicial</td></tr>
    <tr><td><code>LAST_VALUE(col)</code></td><td>Última fila de la ventana actual</td><td>Comparar con el más reciente</td></tr>
    <tr><td><code>NTILE(n)</code></td><td>No navega — clasifica</td><td>Dividir en cuartiles / deciles</td></tr>
  </tbody>
</table>
</div>

<h2>LAG — comparar con el valor anterior</h2>
<pre><code class="language-sql">-- Comparar ventas mes a mes y calcular variación porcentual
SELECT
  DATE_FORMAT(fecha_venta, '%Y-%m')         AS mes,
  SUM(total)                                AS ventas_mes,
  LAG(SUM(total), 1, 0)
    OVER (ORDER BY DATE_FORMAT(fecha_venta, '%Y-%m')) AS mes_anterior,
  ROUND(
    (SUM(total) - LAG(SUM(total), 1, 0) OVER (ORDER BY DATE_FORMAT(fecha_venta, '%Y-%m')))
    / NULLIF(LAG(SUM(total), 1, 0) OVER (ORDER BY DATE_FORMAT(fecha_venta, '%Y-%m')), 0)
    * 100, 2
  ) AS variacion_pct
FROM ventas
GROUP BY mes
ORDER BY mes;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>mes</th><th>ventas_mes</th><th>mes_anterior</th><th>variacion_pct</th></tr></thead>
  <tbody>
    <tr><td>2026-01</td><td>142000.00</td><td>0</td><td>NULL</td></tr>
    <tr><td>2026-02</td><td>158500.00</td><td>142000.00</td><td>11.62</td></tr>
    <tr><td>2026-03</td><td>137200.00</td><td>158500.00</td><td>-13.44</td></tr>
    <tr><td>2026-04</td><td>171800.00</td><td>137200.00</td><td>25.22</td></tr>
  </tbody>
</table>
</div>

<h2>LEAD — ver el valor siguiente</h2>
<pre><code class="language-sql">-- Mostrar el próximo curso de cada estudiante
SELECT
  e.nombre                                       AS estudiante,
  c.nombre                                       AS curso_actual,
  i.fecha_inscripcion,
  LEAD(c.nombre, 1, 'Sin curso siguiente')
    OVER (PARTITION BY i.estudiante_id ORDER BY i.fecha_inscripcion) AS proximo_curso,
  LEAD(i.fecha_inscripcion, 1)
    OVER (PARTITION BY i.estudiante_id ORDER BY i.fecha_inscripcion) AS fecha_proximo
FROM inscripciones i
JOIN estudiantes e ON i.estudiante_id = e.estudiante_id
JOIN cursos c      ON i.curso_id = c.curso_id
ORDER BY i.estudiante_id, i.fecha_inscripcion;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>estudiante</th><th>curso_actual</th><th>fecha_inscripcion</th><th>proximo_curso</th><th>fecha_proximo</th></tr></thead>
  <tbody>
    <tr><td>María López</td><td>SQL Básico</td><td>2026-01-10</td><td>Python Intermedio</td><td>2026-02-15</td></tr>
    <tr><td>María López</td><td>Python Intermedio</td><td>2026-02-15</td><td>Estadística</td><td>2026-04-01</td></tr>
    <tr><td>María López</td><td>Estadística</td><td>2026-04-01</td><td>Sin curso siguiente</td><td>NULL</td></tr>
  </tbody>
</table>
</div>

<h2>FIRST_VALUE — comparar con el primero del grupo</h2>
<pre><code class="language-sql">-- Cada venta vs la primera venta del mismo empleado
SELECT
  e.nombre                                     AS empleado,
  v.fecha_venta,
  v.total,
  FIRST_VALUE(v.total)
    OVER (
      PARTITION BY v.empleado_id
      ORDER BY v.fecha_venta
      ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    )                                          AS primera_venta,
  ROUND(v.total - FIRST_VALUE(v.total)
    OVER (
      PARTITION BY v.empleado_id
      ORDER BY v.fecha_venta
      ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ), 2)                                      AS diferencia_con_primera
FROM ventas v
JOIN empleados e ON v.empleado_id = e.empleado_id
ORDER BY v.empleado_id, v.fecha_venta;</code></pre>

<h2>LAST_VALUE — comparar con el más reciente</h2>
<pre><code class="language-sql">-- IMPORTANTE: sin definir el frame, LAST_VALUE solo llega hasta la fila actual
-- Siempre especificar ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING

SELECT
  e.nombre                                     AS empleado,
  v.fecha_venta,
  v.total,
  LAST_VALUE(v.total)
    OVER (
      PARTITION BY v.empleado_id
      ORDER BY v.fecha_venta
      ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING  -- obligatorio
    )                                          AS ultima_venta
FROM ventas v
JOIN empleados e ON v.empleado_id = e.empleado_id
ORDER BY v.empleado_id, v.fecha_venta;</code></pre>

<h2>NTILE — dividir en grupos iguales</h2>
<pre><code class="language-sql">-- Clasificar empleados en cuartiles de salario
SELECT
  nombre,
  salario,
  NTILE(4)  OVER (ORDER BY salario DESC)  AS cuartil_salario,
  NTILE(10) OVER (ORDER BY salario DESC)  AS decil_salario
FROM empleados
ORDER BY salario DESC;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>nombre</th><th>salario</th><th>cuartil_salario</th><th>decil_salario</th></tr></thead>
  <tbody>
    <tr><td>Roberto Silva</td><td>8500000</td><td>1</td><td>1</td></tr>
    <tr><td>Laura Méndez</td><td>7200000</td><td>1</td><td>2</td></tr>
    <tr><td>Carlos Ruiz</td><td>6100000</td><td>2</td><td>4</td></tr>
    <tr><td>Ana Torres</td><td>4800000</td><td>3</td><td>6</td></tr>
    <tr><td>Luis García</td><td>3200000</td><td>4</td><td>9</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo completo — Contexto de cada venta: anterior, actual y siguiente</h2>
<pre><code class="language-sql">SELECT
  v.venta_id,
  v.fecha_venta,
  LAG(v.total, 1)  OVER (ORDER BY v.fecha_venta) AS venta_anterior,
  v.total                                         AS venta_actual,
  LEAD(v.total, 1) OVER (ORDER BY v.fecha_venta) AS venta_siguiente,
  CASE
    WHEN v.total > LAG(v.total, 1) OVER (ORDER BY v.fecha_venta) THEN 'Subió'
    WHEN v.total < LAG(v.total, 1) OVER (ORDER BY v.fecha_venta) THEN 'Bajó'
    ELSE 'Igual'
  END                                             AS tendencia
FROM ventas v
ORDER BY v.fecha_venta;</code></pre>

<div class="common-errors">
  <h3>Error frecuente con LAST_VALUE</h3>
  <p>El frame por defecto con ORDER BY es <code>RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code>. Esto hace que LAST_VALUE en cada fila solo vea hasta sí misma, devolviendo siempre el valor de la fila actual. Para ver el último valor real de la partición siempre especifica: <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code>.</p>
</div>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 11: TRANSACCIONES Y CONTROL DE CONCURRENCIA
  // ─────────────────────────────────────────────────────────────
  {
    id: 'transacciones',
    title: 'Transacciones',
    icon: '🔄',
    level: 'intermedio',
    description: 'Entiende las transacciones y las propiedades ACID para garantizar la integridad de los datos ante errores y operaciones concurrentes.',
    topics: [
      {
        id: 'acid',
        title: 'Propiedades ACID',
        level: 'intermedio',
        content: `
<h2>¿Qué es una transacción?</h2>
<p>Una <strong>transacción</strong> es un conjunto de operaciones SQL que se ejecutan como una unidad indivisible. O se ejecutan <em>todas</em> con éxito, o no se ejecuta <em>ninguna</em>. No hay términos medios.</p>

<div class="info-box">
  <strong>Ejemplo clásico:</strong> Una transferencia bancaria involucra dos pasos: (1) debitar $100.000 de la cuenta A y (2) acreditar $100.000 en la cuenta B. Si el paso 1 se hace pero el paso 2 falla por un error, el dinero desaparece. Una transacción garantiza que ambos pasos ocurran, o ninguno.
</div>

<h2>Las 4 propiedades ACID</h2>
<div class="diagram-box">
<strong>A</strong> — Atomicidad  |  <strong>C</strong> — Consistencia  |  <strong>I</strong> — Aislamiento  |  <strong>D</strong> — Durabilidad
</div>

<h3>A — Atomicidad</h3>
<p>La transacción es <strong>todo o nada</strong>. Si cualquier operación falla, todas las anteriores se deshacen automáticamente (ROLLBACK).</p>
<pre><code class="language-sql">BEGIN;
  INSERT INTO inscripciones (estudiante_id, curso_id, fecha_inscripcion, estado)
  VALUES (42, 7, CURDATE(), 'activo');
  UPDATE cursos SET duracion_horas = duracion_horas WHERE curso_id = 7;
COMMIT;
-- Si la segunda sentencia falla, la primera también se revierte</code></pre>

<h3>C — Consistencia</h3>
<p>La base de datos pasa de un <strong>estado válido a otro estado válido</strong>. Todas las reglas (FK, UNIQUE, NOT NULL, CHECK) se mantienen antes y después de cada transacción.</p>

<h3>I — Aislamiento</h3>
<p>Las transacciones <strong>concurrentes no se interfieren</strong> entre sí. Los cambios de una transacción en curso no son visibles para otras hasta que se confirmen con COMMIT.</p>

<h3>D — Durabilidad</h3>
<p>Una vez confirmada con <strong>COMMIT</strong>, los cambios son permanentes y sobreviven a fallos del sistema (cortes de luz, caída del servidor).</p>

<h2>Diagrama: transacción que falla</h2>
<div class="diagram-box">
<pre>
INICIO TRANSACCION
       |
       v
  [INSERT inscripcion]  -- OK
       |
       v
  [UPDATE cupo_disponible]  -- ERROR (cupo = 0)
       |
       v
  ROLLBACK AUTOMATICO
       |
       v
  BD queda igual que al inicio
  (el INSERT tambien se deshace)
</pre>
</div>

<h2>Ejemplo con academia_sql</h2>
<pre><code class="language-sql">START TRANSACTION;

-- Insertar la inscripción
INSERT INTO inscripciones (estudiante_id, curso_id, fecha_inscripcion, estado)
VALUES (15, 3, CURDATE(), 'activo');

-- Si todo salió bien
COMMIT;
-- Si algo falla en cualquier paso:
-- ROLLBACK;</code></pre>

<div class="best-practices">
  <strong>¿Por qué ACID importa en la práctica?</strong>
  <ul>
    <li>Sistemas financieros: transferencias, pagos, saldos correctos</li>
    <li>Comercio electrónico: no vender el mismo producto a dos compradores</li>
    <li>Sistemas de salud: registros médicos consistentes</li>
    <li>Cualquier sistema donde los datos incorrectos tengan consecuencias reales</li>
  </ul>
</div>
`
      },

      {
        id: 'begin-commit-rollback',
        title: 'BEGIN, COMMIT y ROLLBACK',
        level: 'intermedio',
        content: `
<h2>Control manual de transacciones</h2>
<p>Por defecto MySQL opera en modo <strong>AUTOCOMMIT</strong>: cada sentencia se confirma automáticamente. Para agrupar múltiples sentencias en una unidad atómica, usamos las instrucciones de control.</p>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Instrucción</th><th>Descripción</th></tr></thead>
    <tbody>
      <tr><td><code>START TRANSACTION</code> / <code>BEGIN</code></td><td>Inicia una nueva transacción</td></tr>
      <tr><td><code>COMMIT</code></td><td>Confirma todos los cambios y los hace permanentes</td></tr>
      <tr><td><code>ROLLBACK</code></td><td>Deshace todos los cambios desde el BEGIN</td></tr>
      <tr><td><code>SAVEPOINT nombre</code></td><td>Crea un punto de guardado dentro de la transacción</td></tr>
      <tr><td><code>ROLLBACK TO SAVEPOINT nombre</code></td><td>Revierte hasta el savepoint (sin cancelar la transacción)</td></tr>
    </tbody>
  </table>
</div>

<h3>Ejemplo: transferencia entre cuentas</h3>
<pre><code class="language-sql">START TRANSACTION;

-- Debitar de la cuenta origen
UPDATE cuentas
SET saldo = saldo - 100000
WHERE cuenta_id = 1001 AND saldo >= 100000;

-- Acreditar en la cuenta destino
UPDATE cuentas
SET saldo = saldo + 100000
WHERE cuenta_id = 2005;

-- Si todo salió bien
COMMIT;
-- Si algo falló: ROLLBACK;</code></pre>

<h3>Ejemplo con academia_sql: inscribir estudiante</h3>
<pre><code class="language-sql">START TRANSACTION;

-- Verificar que el estudiante no esté ya inscrito
SELECT inscripcion_id
FROM inscripciones
WHERE estudiante_id = 23 AND curso_id = 5;

-- Insertar la inscripción
INSERT INTO inscripciones (estudiante_id, curso_id, fecha_inscripcion, estado)
VALUES (23, 5, CURDATE(), 'activo');

COMMIT;
SELECT LAST_INSERT_ID() AS nueva_inscripcion_id;</code></pre>

<h3>SAVEPOINT — Puntos de restauración parciales</h3>
<pre><code class="language-sql">START TRANSACTION;

INSERT INTO cursos (nombre, precio, nivel, activo)
VALUES ('Machine Learning', 400000, 'avanzado', 1);

SAVEPOINT despues_de_curso;

INSERT INTO inscripciones (estudiante_id, curso_id, fecha_inscripcion, estado)
VALUES (99, LAST_INSERT_ID(), CURDATE(), 'activo');

-- Si la inscripción falla pero el curso sí era correcto:
ROLLBACK TO SAVEPOINT despues_de_curso;
-- La inserción del curso sigue vigente, solo se deshizo la inscripción

COMMIT;  -- confirma solo la inserción del curso</code></pre>

<h3>Estado de los datos en cada paso</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Paso</th><th>Acción</th><th>¿Visible para otros?</th><th>¿Permanente?</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>START TRANSACTION</td><td>—</td><td>—</td></tr>
      <tr><td>2</td><td>INSERT INTO inscripciones</td><td>Solo en tu sesión</td><td>No</td></tr>
      <tr><td>3</td><td>UPDATE cursos SET ...</td><td>Solo en tu sesión</td><td>No</td></tr>
      <tr><td>4a</td><td>COMMIT</td><td>Sí, para todos</td><td>Sí</td></tr>
      <tr><td>4b</td><td>ROLLBACK</td><td>Nada fue visible</td><td>No (todo deshecho)</td></tr>
    </tbody>
  </table>
</div>

<h3>AUTOCOMMIT</h3>
<pre><code class="language-sql">-- Ver el estado actual de autocommit
SHOW VARIABLES LIKE 'autocommit';

-- Deshabilitar autocommit para la sesión actual
SET autocommit = 0;
-- Ahora debes hacer COMMIT manualmente

-- Rehabilitar
SET autocommit = 1;</code></pre>

<div class="common-errors">
  <strong>Errores comunes con transacciones:</strong>
  <ul>
    <li><strong>Olvidar el COMMIT</strong> — Los cambios existen en tu sesión pero al cerrarla, se hace ROLLBACK automático y los pierdes.</li>
    <li><strong>Transacciones muy largas</strong> — Mantener una transacción abierta por mucho tiempo bloquea recursos. Hazlas lo más cortas posible.</li>
    <li><strong>DDL dentro de transacciones</strong> — En MySQL, sentencias DDL (CREATE, ALTER, DROP) hacen COMMIT implícito. No puedes hacer ROLLBACK de un ALTER TABLE.</li>
  </ul>
</div>
`
      },

      {
        id: 'niveles-aislamiento',
        title: 'Niveles de Aislamiento',
        level: 'avanzado',
        content: `
<h2>¿Por qué existen los niveles de aislamiento?</h2>
<p>Cuando múltiples usuarios acceden a la base de datos <strong>al mismo tiempo</strong>, pueden surgir problemas de concurrencia. Los niveles de aislamiento definen cuánto está "protegida" una transacción de los efectos de otras que se ejecutan simultáneamente.</p>
<p>Es un equilibrio: mayor aislamiento = más seguro pero más lento.</p>

<h2>Problemas de concurrencia</h2>
<h3>1. Dirty Read (Lectura sucia)</h3>
<p>Una transacción lee datos que otra <strong>modificó pero aún no confirmó</strong>. Si hace ROLLBACK, los datos leídos nunca fueron reales.</p>
<pre><code class="language-sql">-- Transacción A (sin COMMIT aún)
UPDATE empleados SET salario = 9000000 WHERE empleado_id = 5;

-- Transacción B lee el salario ANTES del COMMIT (con READ UNCOMMITTED)
-- Ve 9000000 — dato "sucio". Si A hace ROLLBACK, ese salario nunca existió.</code></pre>

<h3>2. Non-Repeatable Read</h3>
<p>Una transacción lee la misma fila dos veces y obtiene <strong>resultados diferentes</strong> porque otra transacción la modificó entre las dos lecturas.</p>

<h3>3. Phantom Read (Lectura fantasma)</h3>
<p>Una consulta devuelve un conjunto de filas, y al repetirla encuentra <strong>filas nuevas</strong> porque otra transacción hizo INSERT.</p>

<h2>Los 4 niveles de aislamiento</h2>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Nivel</th><th>Dirty Read</th><th>Non-Repeatable Read</th><th>Phantom Read</th><th>Rendimiento</th></tr></thead>
    <tbody>
      <tr><td><strong>READ UNCOMMITTED</strong></td><td>Posible</td><td>Posible</td><td>Posible</td><td>Máximo</td></tr>
      <tr><td><strong>READ COMMITTED</strong></td><td>Prevenido</td><td>Posible</td><td>Posible</td><td>Alto</td></tr>
      <tr><td><strong>REPEATABLE READ</strong> (default MySQL)</td><td>Prevenido</td><td>Prevenido</td><td>Prevenido*</td><td>Medio</td></tr>
      <tr><td><strong>SERIALIZABLE</strong></td><td>Prevenido</td><td>Prevenido</td><td>Prevenido</td><td>Mínimo</td></tr>
    </tbody>
  </table>
</div>
<p><small>* MySQL InnoDB previene phantom reads en REPEATABLE READ mediante MVCC (Multi-Version Concurrency Control).</small></p>

<h2>Cómo cambiar el nivel</h2>
<pre><code class="language-sql">-- Ver el nivel actual
SHOW VARIABLES LIKE 'transaction_isolation';

-- Cambiar para la sesión actual
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;

-- Cambiar solo para la próxima transacción
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Nivel</th><th>Cuándo usarlo</th></tr></thead>
    <tbody>
      <tr><td><strong>READ UNCOMMITTED</strong></td><td>Casi nunca. Solo estadísticas aproximadas donde la precisión no importa.</td></tr>
      <tr><td><strong>READ COMMITTED</strong></td><td>Alta concurrencia donde leer datos confirmados es suficiente (default de PostgreSQL).</td></tr>
      <tr><td><strong>REPEATABLE READ</strong></td><td>El default de MySQL. Equilibrio entre seguridad y rendimiento. Adecuado para la mayoría.</td></tr>
      <tr><td><strong>SERIALIZABLE</strong></td><td>Cuando la integridad es absolutamente crítica (sistemas financieros, contabilidad).</td></tr>
    </tbody>
  </table>
</div>

<div class="info-box">
  <strong>En la práctica:</strong> Para la gran mayoría de aplicaciones, el nivel por defecto <strong>REPEATABLE READ</strong> de MySQL es suficiente. Solo cambia el nivel si tienes un caso de uso muy específico y entiendes las implicaciones en rendimiento.
</div>
`
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 12: PROGRAMACIÓN EN LA BASE DE DATOS
  // ─────────────────────────────────────────────────────────────
  {
    id: 'programacion-bd',
    title: 'Programacion en la Base de Datos',
    icon: '⚙️',
    level: 'avanzado',
    description: 'Domina la programacion dentro de MySQL: Stored Procedures, Funciones, Triggers y control de flujo para crear logica de negocio robusta directamente en la base de datos.',
    topics: [
      {
        id: 'stored-procedures',
        title: 'Stored Procedures — Procedimientos Almacenados',
        level: 'intermedio',
        content: `
<h2>Que es un Stored Procedure</h2>
<p>Un <strong>Stored Procedure</strong> (procedimiento almacenado) es un bloque de codigo SQL que se guarda en la base de datos con un nombre y puede ejecutarse cuando se necesite usando <code>CALL</code>. Es como una funcion en programacion, pero que vive dentro de MySQL.</p>

<div class='info-box'>
  <strong>Analogia:</strong> imagina que tienes una receta de cocina escrita y guardada. En lugar de dictar los pasos cada vez, simplemente dices "prepara la receta #5". Eso es un stored procedure: logica guardada lista para invocar.
</div>

<h2>Ventajas de usar Stored Procedures</h2>
<ul>
  <li><strong>Reutilizabilidad:</strong> escribes la logica una vez y la llamas desde cualquier lugar</li>
  <li><strong>Rendimiento:</strong> MySQL compila y optimiza el procedimiento la primera vez que se ejecuta</li>
  <li><strong>Seguridad:</strong> el usuario solo necesita permiso EXECUTE, no acceso directo a las tablas</li>
  <li><strong>Mantenimiento:</strong> si la logica cambia, solo modificas el procedimiento en un lugar</li>
  <li><strong>Reduccion de trafico de red:</strong> en vez de enviar multiples queries, envias un solo CALL</li>
</ul>

<h2>Sintaxis basica con DELIMITER</h2>
<p>Debes cambiar el delimitador porque el cuerpo del procedimiento contiene punto y coma (;) y MySQL necesita saber donde termina el procedimiento completo.</p>

<pre><code class='language-sql'>-- Cambiar el delimitador para que MySQL no interprete los ; internos
DELIMITER $$

CREATE PROCEDURE nombre_procedimiento()
BEGIN
    -- Codigo SQL aqui
    SELECT 'Hola desde el procedimiento';
END$$

-- Restaurar el delimitador normal
DELIMITER ;

-- Llamar al procedimiento
CALL nombre_procedimiento();</code></pre>

<h2>Parametros: IN, OUT e INOUT</h2>
<div class='result-table-wrapper'><table class='result-table'>
  <thead><tr><th>Tipo</th><th>Descripcion</th><th>Flujo</th></tr></thead>
  <tbody>
    <tr><td><code>IN</code></td><td>El procedimiento RECIBE un valor (el mas comun)</td><td>Caller → Procedure</td></tr>
    <tr><td><code>OUT</code></td><td>El procedimiento DEVUELVE un valor</td><td>Procedure → Caller</td></tr>
    <tr><td><code>INOUT</code></td><td>El procedimiento recibe Y devuelve un valor</td><td>Caller ↔ Procedure</td></tr>
  </tbody>
</table></div>

<h2>Variables locales con DECLARE</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE ejemplo_variables()
BEGIN
    -- Declarar variables locales (siempre al inicio del BEGIN)
    DECLARE v_total INT DEFAULT 0;
    DECLARE v_nombre VARCHAR(100) DEFAULT '';
    DECLARE v_salario DECIMAL(10,2);

    -- Asignar valores
    SET v_total = 10;
    SET v_nombre = 'Carlos';

    -- Asignar con SELECT INTO
    SELECT nombre, salario INTO v_nombre, v_salario
    FROM empleados WHERE id_empleado = 1;

    SELECT v_nombre AS nombre, v_salario AS salario;
END$$
DELIMITER ;</code></pre>

<h2>Estructuras de control</h2>
<pre><code class='language-sql'>-- IF / ELSEIF / ELSE
IF condicion THEN
    -- codigo
ELSEIF otra_condicion THEN
    -- codigo
ELSE
    -- codigo
END IF;

-- CASE
CASE variable
    WHEN valor1 THEN SET resultado = 'Opcion 1';
    WHEN valor2 THEN SET resultado = 'Opcion 2';
    ELSE SET resultado = 'Otro';
END CASE;

-- WHILE
WHILE condicion DO
    -- codigo
END WHILE;

-- REPEAT (equivalente a do-while)
REPEAT
    -- codigo
UNTIL condicion
END REPEAT;</code></pre>

<h2>Ejemplo 1: Obtener empleados de un departamento (parametro IN)</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE obtener_empleados_departamento(
    IN p_id_departamento INT
)
BEGIN
    SELECT e.id_empleado,
           e.nombre,
           e.cargo,
           e.salario,
           d.nombre_departamento
    FROM empleados e
    JOIN departamentos d ON e.id_departamento = d.id_departamento
    WHERE e.id_departamento = p_id_departamento
    ORDER BY e.nombre;
END$$
DELIMITER ;

-- Uso:
CALL obtener_empleados_departamento(2);
CALL obtener_empleados_departamento(5);</code></pre>

<h2>Ejemplo 2: Contar inscripciones de un estudiante (parametro OUT)</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE contar_inscripciones_estudiante(
    IN  p_id_estudiante INT,
    OUT p_total         INT
)
BEGIN
    SELECT COUNT(*) INTO p_total
    FROM inscripciones
    WHERE id_estudiante = p_id_estudiante;
END$$
DELIMITER ;

-- Uso: el resultado se guarda en @total
CALL contar_inscripciones_estudiante(3, @total);
SELECT @total AS total_inscripciones;</code></pre>

<h2>Ejemplo 3: Inscribir estudiante con validaciones (logica completa)</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE inscribir_estudiante(
    IN  p_id_estudiante INT,
    IN  p_id_curso      INT,
    OUT p_mensaje       VARCHAR(200)
)
BEGIN
    DECLARE v_existe INT DEFAULT 0;
    DECLARE v_cupos  INT DEFAULT 0;

    -- Verificar si ya esta inscrito
    SELECT COUNT(*) INTO v_existe
    FROM inscripciones
    WHERE id_estudiante = p_id_estudiante
      AND id_curso = p_id_curso;

    IF v_existe > 0 THEN
        SET p_mensaje = 'El estudiante ya esta inscrito en este curso';
    ELSE
        -- Verificar si hay cupos disponibles
        SELECT cupos_disponibles INTO v_cupos
        FROM cursos WHERE id_curso = p_id_curso;

        IF v_cupos <= 0 THEN
            SET p_mensaje = 'No hay cupos disponibles en este curso';
        ELSE
            -- Realizar la inscripcion
            INSERT INTO inscripciones (id_estudiante, id_curso, fecha_inscripcion)
            VALUES (p_id_estudiante, p_id_curso, CURDATE());

            -- Descontar un cupo
            UPDATE cursos
            SET cupos_disponibles = cupos_disponibles - 1
            WHERE id_curso = p_id_curso;

            SET p_mensaje = 'Inscripcion realizada exitosamente';
        END IF;
    END IF;
END$$
DELIMITER ;

-- Uso:
CALL inscribir_estudiante(1, 3, @resultado);
SELECT @resultado;</code></pre>

<h2>Administrar procedimientos</h2>
<pre><code class='language-sql'>-- Ver todos los procedimientos de la BD
SHOW PROCEDURE STATUS LIKE 'obtener%';

-- Ver el codigo de un procedimiento
SHOW CREATE PROCEDURE obtener_empleados_departamento;

-- Eliminar un procedimiento
DROP PROCEDURE IF EXISTS obtener_empleados_departamento;</code></pre>

<h2>Cuando usar Stored Procedures</h2>
<div class='best-practices'>
  <h4>Usa Stored Procedures cuando...</h4>
  <ul>
    <li>La operacion involucra multiples tablas y pasos (logica de negocio compleja)</li>
    <li>La misma operacion se repite desde multiples aplicaciones o servicios</li>
    <li>Quieres que el usuario solo pueda ejecutar operaciones predefinidas (seguridad)</li>
    <li>Necesitas operaciones en lote que procesan muchos registros</li>
    <li>El rendimiento es critico y quieres evitar multiples viajes a la BD</li>
  </ul>
</div>

<div class='common-errors'>
  <h4>Errores comunes con Stored Procedures</h4>
  <ul>
    <li>Olvidar cambiar el DELIMITER antes de crear el procedimiento</li>
    <li>Declarar variables despues de otras instrucciones (deben ir al inicio del BEGIN)</li>
    <li>Usar el mismo nombre de variable que el nombre de una columna (crea ambiguedad)</li>
    <li>Olvidar restaurar el delimitador a ; despues de crear el procedimiento</li>
  </ul>
</div>
`
      },

      {
        id: 'stored-functions',
        title: 'Funciones Almacenadas (FUNCTION)',
        level: 'intermedio',
        content: `
<h2>Diferencia entre Function y Procedure</h2>
<p>Tanto las funciones como los procedimientos son bloques de codigo guardados en la BD, pero tienen diferencias clave:</p>

<div class='result-table-wrapper'><table class='result-table'>
  <thead><tr><th>Caracteristica</th><th>FUNCTION</th><th>PROCEDURE</th></tr></thead>
  <tbody>
    <tr><td>Retorna valor</td><td>Si, siempre (RETURN)</td><td>No directamente (usa OUT)</td></tr>
    <tr><td>Uso en SELECT</td><td>Si, como cualquier funcion SQL</td><td>No, se llama con CALL</td></tr>
    <tr><td>Parametros</td><td>Solo IN</td><td>IN, OUT, INOUT</td></tr>
    <tr><td>Puede modificar datos</td><td>Generalmente no (depende de configuracion)</td><td>Si</td></tr>
    <tr><td>Ejemplo de uso</td><td><code>SELECT mi_funcion(col) FROM tabla</code></td><td><code>CALL mi_procedimiento(args)</code></td></tr>
  </tbody>
</table></div>

<div class='info-box'>
  <strong>Regla practica:</strong> usa una FUNCTION cuando necesitas calcular o transformar un valor para usarlo en un SELECT. Usa un PROCEDURE cuando necesitas ejecutar una operacion que puede tener efectos secundarios (insertar, actualizar, eliminar).
</div>

<h2>Sintaxis de CREATE FUNCTION</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE FUNCTION nombre_funcion(parametro TIPO)
RETURNS tipo_retorno
DETERMINISTIC  -- o NOT DETERMINISTIC
BEGIN
    DECLARE v_resultado TIPO;
    -- logica
    RETURN v_resultado;
END$$
DELIMITER ;</code></pre>

<h2>DETERMINISTIC vs NOT DETERMINISTIC</h2>
<p>Esta declaracion le indica a MySQL si la funcion siempre retorna el mismo resultado dado los mismos argumentos:</p>
<ul>
  <li><strong>DETERMINISTIC:</strong> mismos inputs siempre producen el mismo output. MySQL puede cachear los resultados. Ejemplo: calcular el nivel de un estudiante por promedio.</li>
  <li><strong>NOT DETERMINISTIC:</strong> el resultado puede variar aunque los inputs sean iguales (ej: funciones que usan RAND() o NOW()). MySQL no puede cachear.</li>
</ul>

<h2>Ejemplo 1: Nivel del estudiante segun promedio</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE FUNCTION nivel_estudiante(p_promedio DECIMAL(5,2))
RETURNS VARCHAR(20)
DETERMINISTIC
BEGIN
    DECLARE v_nivel VARCHAR(20);

    IF p_promedio >= 4.5 THEN
        SET v_nivel = 'Excelente';
    ELSEIF p_promedio >= 3.5 THEN
        SET v_nivel = 'Bueno';
    ELSEIF p_promedio >= 3.0 THEN
        SET v_nivel = 'Aprobado';
    ELSE
        SET v_nivel = 'Reprobado';
    END IF;

    RETURN v_nivel;
END$$
DELIMITER ;

-- Uso directo en SELECT:
SELECT nombre,
       promedio,
       nivel_estudiante(promedio) AS nivel
FROM estudiantes
ORDER BY promedio DESC;</code></pre>

<h2>Ejemplo 2: Formatear salario en pesos colombianos</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE FUNCTION formatear_salario_cop(p_salario DECIMAL(12,2))
RETURNS VARCHAR(30)
DETERMINISTIC
BEGIN
    -- FORMAT(numero, decimales) agrega separadores de miles
    RETURN CONCAT('$', FORMAT(p_salario, 0, 'es_CO'));
END$$
DELIMITER ;

-- Uso:
SELECT nombre,
       cargo,
       salario,
       formatear_salario_cop(salario) AS salario_formateado
FROM empleados
ORDER BY salario DESC;</code></pre>

<h2>Ejemplo 3: Antiguedad en anos de un empleado</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE FUNCTION antiguedad_anos(p_fecha_ingreso DATE)
RETURNS INT
DETERMINISTIC
BEGIN
    RETURN TIMESTAMPDIFF(YEAR, p_fecha_ingreso, CURDATE());
END$$
DELIMITER ;

-- Uso:
SELECT nombre,
       fecha_ingreso,
       antiguedad_anos(fecha_ingreso) AS anos_empresa,
       CASE
           WHEN antiguedad_anos(fecha_ingreso) >= 10 THEN 'Veterano'
           WHEN antiguedad_anos(fecha_ingreso) >= 5  THEN 'Senior'
           WHEN antiguedad_anos(fecha_ingreso) >= 1  THEN 'Regular'
           ELSE 'Nuevo'
       END AS categoria
FROM empleados
ORDER BY fecha_ingreso;</code></pre>

<h2>Administrar funciones</h2>
<pre><code class='language-sql'>-- Ver todas las funciones
SHOW FUNCTION STATUS WHERE Db = 'academia_sql';

-- Ver el codigo de una funcion
SHOW CREATE FUNCTION nivel_estudiante;

-- Eliminar una funcion
DROP FUNCTION IF EXISTS nivel_estudiante;</code></pre>

<h2>Cuando usar Function vs Procedure</h2>
<div class='best-practices'>
  <h4>Usa FUNCTION cuando...</h4>
  <ul>
    <li>Necesitas calcular un valor derivado para usar en SELECT, WHERE o HAVING</li>
    <li>La logica es un calculo o transformacion sin efectos secundarios</li>
    <li>Quieres reutilizar logica de calculo en multiples queries</li>
  </ul>
  <h4>Usa PROCEDURE cuando...</h4>
  <ul>
    <li>La operacion inserta, actualiza o elimina datos</li>
    <li>Necesitas retornar multiples valores o conjuntos de resultados</li>
    <li>La logica incluye transacciones o manejo de errores complejo</li>
  </ul>
</div>

<div class='common-errors'>
  <h4>Errores comunes con funciones</h4>
  <ul>
    <li>Olvidar la clausula RETURNS antes del BEGIN</li>
    <li>Olvidar el RETURN al final de todos los caminos de ejecucion</li>
    <li>No especificar DETERMINISTIC cuando la funcion es deterministica (afecta rendimiento y replicacion)</li>
    <li>Intentar usar funciones con efectos secundarios en contextos de solo lectura</li>
  </ul>
</div>
`
      },

      {
        id: 'variables-control-flujo',
        title: 'Variables y Control de Flujo en SQL',
        level: 'intermedio',
        content: `
<h2>Variables de usuario</h2>
<p>Las <strong>variables de usuario</strong> son variables de sesion que empiezan con <code>@</code>. Existen durante toda la sesion de conexion y no necesitan declararse.</p>

<pre><code class='language-sql'>-- Asignar valor con SET
SET @nombre = 'Carlos';
SET @salario = 3500000;
SET @fecha = CURDATE();

-- Asignar con SELECT INTO
SELECT COUNT(*) INTO @total_empleados FROM empleados;

-- Asignar con SELECT (sintaxis alternativa)
SELECT @promedio := AVG(salario) FROM empleados;

-- Usar la variable
SELECT @nombre, @salario, @total_empleados;

-- Las variables de usuario son utiles para pasar valores entre queries
SET @id_dept = 2;
SELECT * FROM empleados WHERE id_departamento = @id_dept;
SELECT * FROM departamentos WHERE id_departamento = @id_dept;</code></pre>

<h2>Variables de sistema</h2>
<p>Las <strong>variables de sistema</strong> empiezan con <code>@@</code> y contienen informacion sobre la configuracion de MySQL:</p>

<pre><code class='language-sql'>-- Informacion del servidor
SELECT @@version;           -- Version de MySQL
SELECT @@datadir;           -- Directorio donde se guardan los datos
SELECT @@hostname;          -- Nombre del servidor
SELECT @@max_connections;   -- Maximo de conexiones simultaneas
SELECT @@character_set_database;  -- Juego de caracteres de la BD

-- Ver todas las variables del sistema
SHOW VARIABLES;
SHOW VARIABLES LIKE 'max%';
SHOW VARIABLES LIKE '%timeout%';</code></pre>

<h2>Variables locales con DECLARE (dentro de procedures)</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE demo_variables()
BEGIN
    -- DECLARE va siempre al inicio del bloque BEGIN
    DECLARE v_contador  INT DEFAULT 0;
    DECLARE v_nombre    VARCHAR(100);
    DECLARE v_salario   DECIMAL(10,2) DEFAULT 0.00;
    DECLARE v_activo    BOOLEAN DEFAULT TRUE;

    -- Asignar valores
    SET v_contador = 1;
    SELECT nombre, salario INTO v_nombre, v_salario
    FROM empleados LIMIT 1;

    SELECT v_contador, v_nombre, v_salario, v_activo;
END$$
DELIMITER ;</code></pre>

<h2>IF / ELSEIF / ELSE / END IF</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE clasificar_salario(IN p_salario DECIMAL(10,2))
BEGIN
    DECLARE v_categoria VARCHAR(30);

    IF p_salario >= 8000000 THEN
        SET v_categoria = 'Salario Alto';
    ELSEIF p_salario >= 4000000 THEN
        SET v_categoria = 'Salario Medio-Alto';
    ELSEIF p_salario >= 2000000 THEN
        SET v_categoria = 'Salario Medio';
    ELSE
        SET v_categoria = 'Salario Bajo';
    END IF;

    SELECT p_salario AS salario, v_categoria AS categoria;
END$$
DELIMITER ;

CALL clasificar_salario(5500000);</code></pre>

<h2>CASE dentro de procedimientos</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE mensaje_dia()
BEGIN
    DECLARE v_dia    INT;
    DECLARE v_mensaje VARCHAR(50);

    SET v_dia = DAYOFWEEK(CURDATE());  -- 1=Domingo, 7=Sabado

    CASE v_dia
        WHEN 1 THEN SET v_mensaje = 'Feliz domingo';
        WHEN 2 THEN SET v_mensaje = 'Buen inicio de semana';
        WHEN 6 THEN SET v_mensaje = 'Ya casi es fin de semana';
        WHEN 7 THEN SET v_mensaje = 'Feliz sabado';
        ELSE SET v_mensaje = 'Buen dia laboral';
    END CASE;

    SELECT v_mensaje AS mensaje;
END$$
DELIMITER ;</code></pre>

<h2>WHILE</h2>
<pre><code class='language-sql">DELIMITER $$
CREATE PROCEDURE generar_numeros(IN p_hasta INT)
BEGIN
    DECLARE v_i INT DEFAULT 1;

    CREATE TEMPORARY TABLE IF NOT EXISTS temp_numeros (numero INT);
    TRUNCATE TABLE temp_numeros;

    WHILE v_i <= p_hasta DO
        INSERT INTO temp_numeros VALUES (v_i);
        SET v_i = v_i + 1;
    END WHILE;

    SELECT * FROM temp_numeros;
END$$
DELIMITER ;

CALL generar_numeros(10);</code></pre>

<h2>REPEAT ... UNTIL</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE demo_repeat()
BEGIN
    DECLARE v_i INT DEFAULT 0;

    REPEAT
        SET v_i = v_i + 1;
        -- Se ejecuta AL MENOS una vez antes de verificar la condicion
    UNTIL v_i >= 5
    END REPEAT;

    SELECT v_i AS valor_final;  -- Resultado: 5
END$$
DELIMITER ;</code></pre>

<h2>LOOP con LEAVE e ITERATE</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE demo_loop()
BEGIN
    DECLARE v_i INT DEFAULT 0;

    mi_bucle: LOOP
        SET v_i = v_i + 1;

        -- ITERATE salta al siguiente ciclo (equivalente a continue)
        IF v_i = 3 THEN
            ITERATE mi_bucle;
        END IF;

        -- LEAVE sale del bucle (equivalente a break)
        IF v_i >= 6 THEN
            LEAVE mi_bucle;
        END IF;

        SELECT v_i AS iteracion;
    END LOOP mi_bucle;
END$$
DELIMITER ;</code></pre>

<h2>Cursores: iterar fila por fila</h2>
<p>Un <strong>cursor</strong> permite recorrer el resultado de un SELECT fila por fila dentro de un procedimiento:</p>

<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE aplicar_aumento_escalonado()
BEGIN
    DECLARE v_id       INT;
    DECLARE v_salario  DECIMAL(10,2);
    DECLARE v_aumento  DECIMAL(5,2);
    DECLARE v_fin      BOOLEAN DEFAULT FALSE;

    -- 1. Declarar el cursor
    DECLARE cur_empleados CURSOR FOR
        SELECT id_empleado, salario FROM empleados ORDER BY salario;

    -- 2. Handler para cuando no hay mas filas
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_fin = TRUE;

    -- 3. Abrir el cursor
    OPEN cur_empleados;

    -- 4. Recorrer las filas
    bucle_cursor: LOOP
        FETCH cur_empleados INTO v_id, v_salario;

        IF v_fin THEN
            LEAVE bucle_cursor;
        END IF;

        -- Logica: aumento inversamente proporcional al salario
        IF v_salario < 2000000 THEN
            SET v_aumento = 0.10;   -- 10% para salarios bajos
        ELSEIF v_salario < 5000000 THEN
            SET v_aumento = 0.07;   -- 7% para salarios medios
        ELSE
            SET v_aumento = 0.05;   -- 5% para salarios altos
        END IF;

        UPDATE empleados
        SET salario = salario * (1 + v_aumento)
        WHERE id_empleado = v_id;

    END LOOP bucle_cursor;

    -- 5. Cerrar el cursor
    CLOSE cur_empleados;

    SELECT 'Aumentos aplicados correctamente' AS resultado;
END$$
DELIMITER ;

-- Usar con cuidado: modifica todos los salarios
-- CALL aplicar_aumento_escalonado();</code></pre>

<h2>Manejo de errores con HANDLER</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE insertar_con_manejo_error(
    IN p_nombre  VARCHAR(100),
    IN p_email   VARCHAR(150)
)
BEGIN
    DECLARE v_error_msg VARCHAR(200);

    -- Declarar handler para errores SQL generales
    DECLARE CONTINUE HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1
            v_error_msg = MESSAGE_TEXT;
        SELECT CONCAT('Error capturado: ', v_error_msg) AS error;
    END;

    -- Declarar handler para error de duplicado (codigo 1062)
    DECLARE EXIT HANDLER FOR 1062
    BEGIN
        SELECT 'Error: el email ya existe en la base de datos' AS error;
    END;

    INSERT INTO estudiantes (nombre, email) VALUES (p_nombre, p_email);
    SELECT 'Estudiante insertado correctamente' AS resultado;
END$$
DELIMITER ;</code></pre>

<h2>Ejemplo completo: generar datos de prueba con WHILE</h2>
<pre><code class='language-sql'>DELIMITER $$
CREATE PROCEDURE generar_estudiantes_prueba(IN p_cantidad INT)
BEGIN
    DECLARE v_i INT DEFAULT 1;

    WHILE v_i <= p_cantidad DO
        INSERT INTO estudiantes (nombre, email, fecha_registro)
        VALUES (
            CONCAT('Estudiante Test ', v_i),
            CONCAT('test', v_i, '@academia.edu'),
            DATE_ADD(CURDATE(), INTERVAL -FLOOR(RAND() * 365) DAY)
        );
        SET v_i = v_i + 1;
    END WHILE;

    SELECT CONCAT(p_cantidad, ' estudiantes de prueba creados') AS resultado;
END$$
DELIMITER ;

-- Generar 20 estudiantes de prueba
-- CALL generar_estudiantes_prueba(20);</code></pre>

<div class='best-practices'>
  <h4>Buenas practicas con variables y control de flujo</h4>
  <ul>
    <li>Prefija las variables locales (v_) y los parametros (p_) para distinguirlos de las columnas</li>
    <li>Declara siempre el HANDLER FOR NOT FOUND antes de usar cursores</li>
    <li>Cierra siempre los cursores con CLOSE cuando termines de usarlos</li>
    <li>Prefiere UPDATE con WHERE sobre cursores cuando sea posible (los cursores son lentos para grandes volumenes)</li>
    <li>Usa LEAVE con etiqueta en loops anidados para mayor claridad</li>
  </ul>
</div>

<div class='common-errors'>
  <h4>Errores comunes</h4>
  <ul>
    <li>Declarar variables despues de cursores o handlers (el orden es: DECLARE variables, DECLARE cursores, DECLARE handlers)</li>
    <li>Olvidar el HANDLER FOR NOT FOUND al usar cursores (el loop se vuelve infinito)</li>
    <li>Confundir variables de usuario (@var) con variables locales (DECLARE): las locales solo existen dentro del procedure</li>
    <li>Usar cursores para operaciones que se pueden hacer con un solo UPDATE o INSERT ... SELECT</li>
  </ul>
</div>
`
      },

      {
        id: 'triggers',
        title: 'Triggers — Disparadores',
        level: 'avanzado',
        content: `
<h2>1. Que es un Trigger y cuando se usa</h2>
<p>Un <strong>trigger</strong> (disparador) es un bloque de codigo SQL que el motor de base de datos ejecuta <strong>automaticamente</strong> cuando ocurre un evento DML (INSERT, UPDATE o DELETE) en una tabla especifica. A diferencia de un stored procedure, el trigger <strong>no se llama manualmente</strong>: MySQL lo dispara solo, sin importar desde donde venga la operacion.</p>

<div class='info-box'>
  <strong>Diferencia clave con Stored Procedures:</strong><br>
  Un stored procedure es codigo que <em>tu llamas explicitamente</em> con <code>CALL nombre_procedure()</code>. Un trigger es codigo que <em>MySQL llama por ti</em> cada vez que ocurre el evento, sin excepcion. La aplicacion no puede evitar que el trigger se ejecute — el motor lo garantiza. Esto lo hace ideal para auditorias irrenunciables y validaciones criticas de negocio.
</div>

<p><strong>Casos de uso tipicos:</strong></p>
<ul>
  <li>Auditar cambios: registrar quien cambio que campo, cuando y con que valor anterior</li>
  <li>Normalizar datos entrantes: convertir texto a mayusculas, limpiar espacios, asignar defaults</li>
  <li>Validar reglas de negocio complejas que las FK o CHECK constraints no pueden cubrir</li>
  <li>Mantener contadores y totales sincronizados automaticamente</li>
  <li>Archivar registros eliminados en tablas historicas antes de que desaparezcan</li>
</ul>

<h2>2. Anatomia completa de un Trigger</h2>

<h3>Las 6 combinaciones posibles</h3>
<div class='result-table-wrapper'><table class='result-table'>
  <thead>
    <tr><th>Tipo</th><th>Cuando se ejecuta</th><th>Uso tipico</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>BEFORE INSERT</strong></td><td>Justo antes de insertar la fila</td><td>Normalizar datos, validar formato, asignar defaults</td></tr>
    <tr><td><strong>AFTER INSERT</strong></td><td>Despues de insertar exitosamente</td><td>Actualizar contadores, crear notificaciones, cascadas</td></tr>
    <tr><td><strong>BEFORE UPDATE</strong></td><td>Justo antes de modificar la fila</td><td>Validar reglas de negocio, impedir cambios no permitidos</td></tr>
    <tr><td><strong>AFTER UPDATE</strong></td><td>Despues de modificar exitosamente</td><td>Auditoria de cambios, sincronizar tablas relacionadas</td></tr>
    <tr><td><strong>BEFORE DELETE</strong></td><td>Justo antes de eliminar la fila</td><td>Validar si se puede eliminar, pre-archivar datos</td></tr>
    <tr><td><strong>AFTER DELETE</strong></td><td>Despues de eliminar exitosamente</td><td>Archivar en historico, limpiar registros relacionados</td></tr>
  </tbody>
</table></div>

<p><strong>FOR EACH ROW</strong> es obligatorio en MySQL — el trigger se ejecuta una vez por cada fila afectada. Si un UPDATE modifica 1000 filas, el trigger se dispara 1000 veces. MySQL no tiene triggers por statement (a diferencia de PostgreSQL).</p>

<h3>NEW y OLD: las referencias a los datos</h3>
<p>Dentro del trigger tienes acceso a los valores de la fila a traves de <code>NEW</code> y <code>OLD</code>, pero su disponibilidad depende del tipo de evento:</p>

<div class='result-table-wrapper'><table class='result-table'>
  <thead>
    <tr><th>Tipo de trigger</th><th>NEW disponible</th><th>OLD disponible</th><th>Notas</th></tr>
  </thead>
  <tbody>
    <tr><td>INSERT</td><td>Si (valores a insertar)</td><td>No</td><td>No existe fila anterior</td></tr>
    <tr><td>UPDATE</td><td>Si (valores nuevos)</td><td>Si (valores anteriores)</td><td>Puedes comparar OLD vs NEW</td></tr>
    <tr><td>DELETE</td><td>No</td><td>Si (valores de la fila eliminada)</td><td>No existe fila nueva</td></tr>
  </tbody>
</table></div>

<h3>BEFORE vs AFTER: diferencia critica</h3>
<div class='result-table-wrapper'><table class='result-table'>
  <thead>
    <tr><th>Timing</th><th>Puedes modificar NEW</th><th>Datos ya guardados</th><th>Cuando usarlo</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>BEFORE</strong></td><td>Si — <code>SET NEW.col = valor</code></td><td>No</td><td>Normalizar, validar, asignar defaults antes de guardar</td></tr>
    <tr><td><strong>AFTER</strong></td><td>No (ya se guardo)</td><td>Si</td><td>Auditoria, actualizar otras tablas con el dato ya confirmado</td></tr>
  </tbody>
</table></div>

<div class='info-box'>
  <strong>Regla de oro:</strong> usa BEFORE cuando necesitas <em>cambiar o validar</em> lo que se va a guardar. Usa AFTER cuando necesitas <em>reaccionar</em> a lo que ya se guardo.
</div>

<h2>3. Sintaxis completa con DELIMITER</h2>

<p>El cliente MySQL usa el punto y coma <code>;</code> para detectar el fin de una sentencia y enviarla al servidor. El problema es que dentro del trigger hay multiples sentencias que tambien terminan en <code>;</code>. Necesitas cambiar el delimitador temporalmente para que MySQL entienda que todo el bloque es una sola sentencia:</p>

<pre><code class='language-sql'>-- 1. Cambiar el delimitador a $$ (puede ser cualquier simbolo no usado en SQL)
DELIMITER $$

-- 2. Crear el trigger (los ; internos no confunden al cliente)
CREATE TRIGGER nombre_trigger
  BEFORE INSERT ON nombre_tabla   -- evento: BEFORE/AFTER + INSERT/UPDATE/DELETE
  FOR EACH ROW                    -- fila por fila (siempre en MySQL)
BEGIN
    -- Aqui va la logica del trigger
    -- Cada sentencia termina en ; normalmente
    SET NEW.nombre = UPPER(NEW.nombre);

    IF NEW.salario <= 0 THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'El salario debe ser positivo';
    END IF;
END$$   -- <-- el $$ indica al cliente que AQUI termina el CREATE TRIGGER completo

-- 3. Restaurar el delimitador normal
DELIMITER ;</code></pre>

<h2>4. Ejemplo 1 — BEFORE INSERT: normalizacion automatica de datos</h2>
<p>Cuando se inserta un nuevo empleado, el trigger normaliza el nombre/apellido, valida el email, verifica el salario y asigna el cargo por defecto si viene vacio.</p>

<pre><code class='language-sql'>DELIMITER $$

CREATE TRIGGER normalizar_empleado_antes_de_insertar
BEFORE INSERT ON empleados
FOR EACH ROW
BEGIN
    -- 1. Capitalizar nombre: primera letra mayuscula, resto minuscula
    --    CONCAT(UPPER(LEFT(str,1)), LOWER(SUBSTRING(str,2)))
    SET NEW.nombre   = CONCAT(UPPER(LEFT(NEW.nombre, 1)),
                              LOWER(SUBSTRING(NEW.nombre, 2)));
    SET NEW.apellido = CONCAT(UPPER(LEFT(NEW.apellido, 1)),
                              LOWER(SUBSTRING(NEW.apellido, 2)));

    -- 2. Validar formato de email con REGEXP
    IF NEW.email NOT REGEXP '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+.[A-Za-z]{2,}$' THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Error: el email no tiene un formato valido';
    END IF;

    -- 3. Validar que el salario sea positivo
    IF NEW.salario <= 0 THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Error: el salario debe ser mayor a 0';
    END IF;

    -- 4. Asignar cargo por defecto si viene vacio o NULL
    IF NEW.cargo IS NULL OR TRIM(NEW.cargo) = '' THEN
        SET NEW.cargo = 'Sin asignar';
    END IF;
END$$

DELIMITER ;

-- =============================================
-- PRUEBA 1: INSERT valido — debe funcionar
-- =============================================
INSERT INTO empleados
    (nombre, apellido, email, departamento_id, salario, cargo, fecha_contrato)
VALUES
    ('carlos', 'GARCIA', 'carlos.garcia@empresa.com', 1, 3500000, 'Analista', '2024-01-15');

-- Resultado: nombre queda 'Carlos', apellido queda 'Garcia'
-- SELECT nombre, apellido FROM empleados ORDER BY empleado_id DESC LIMIT 1;

-- =============================================
-- PRUEBA 2: Email invalido — debe fallar con error
-- =============================================
INSERT INTO empleados
    (nombre, apellido, email, departamento_id, salario, fecha_contrato)
VALUES
    ('Pedro', 'Lopez', 'emailinvalido', 1, 2800000, '2024-01-15');
-- Error: el email no tiene un formato valido

-- =============================================
-- PRUEBA 3: Salario negativo — debe fallar
-- =============================================
INSERT INTO empleados
    (nombre, apellido, email, departamento_id, salario, fecha_contrato)
VALUES
    ('Ana', 'Ruiz', 'ana@empresa.com', 2, -1000, '2024-01-15');
-- Error: el salario debe ser mayor a 0</code></pre>

<h2>5. Ejemplo 2 — BEFORE UPDATE: control de cambios de salario</h2>
<p>Antes de permitir cualquier actualizacion de salario, el trigger verifica que el cambio este dentro de rangos aceptables para proteger contra errores humanos y operaciones no autorizadas.</p>

<pre><code class='language-sql'>DELIMITER $$

CREATE TRIGGER controlar_cambio_salario
BEFORE UPDATE ON empleados
FOR EACH ROW
BEGIN
    DECLARE v_porcentaje_cambio DECIMAL(10,2);

    -- Solo aplicar la logica si el salario esta cambiando
    IF OLD.salario != NEW.salario THEN

        -- Calcular el porcentaje de cambio
        -- Positivo = aumento, Negativo = disminucion
        SET v_porcentaje_cambio = ((NEW.salario - OLD.salario) / OLD.salario) * 100;

        -- Regla 1: impedir disminuciones de mas del 20%
        -- (proteccion contra errores de digitacion)
        IF v_porcentaje_cambio < -20 THEN
            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'Error: no se permite reducir el salario mas del 20%. Verifique el valor ingresado.';
        END IF;

        -- Regla 2: impedir aumentos de mas del 50%
        -- (requiere autorizacion especial — debe hacerse por otro canal)
        IF v_porcentaje_cambio > 50 THEN
            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'Error: aumentos mayores al 50% requieren autorizacion del comite. Contacte a RRHH.';
        END IF;

    END IF;
END$$

DELIMITER ;

-- =============================================
-- PRUEBA: aumento valido del 15% — funciona
-- =============================================
-- Supongamos que empleado_id=1 tiene salario = 3500000
UPDATE empleados SET salario = 4025000 WHERE empleado_id = 1;
-- OK: 15% de aumento, dentro del rango permitido

-- =============================================
-- PRUEBA: reduccion del 30% — debe fallar
-- =============================================
UPDATE empleados SET salario = 2450000 WHERE empleado_id = 1;
-- Error: no se permite reducir el salario mas del 20%...

-- =============================================
-- PRUEBA: aumento del 80% — debe fallar
-- =============================================
UPDATE empleados SET salario = 7245000 WHERE empleado_id = 1;
-- Error: aumentos mayores al 50% requieren autorizacion del comite...</code></pre>

<h2>6. Ejemplo 3 — AFTER UPDATE: auditoria completa de cambios</h2>
<p>Despues de cualquier actualizacion en la tabla empleados, el trigger registra en <code>audit_log</code> solo los campos que realmente cambiaron, con usuario, timestamp y valor anterior/nuevo.</p>

<pre><code class='language-sql'>-- Primero: crear la tabla de auditoria
CREATE TABLE IF NOT EXISTS audit_log (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    tabla_afectada VARCHAR(50)   NOT NULL,
    operacion      VARCHAR(10)   NOT NULL,
    id_registro    INT           NOT NULL,
    campo          VARCHAR(100)  NOT NULL,
    valor_anterior TEXT,
    valor_nuevo    TEXT,
    usuario_bd     VARCHAR(100)  DEFAULT (CURRENT_USER()),
    ip_usuario     VARCHAR(50),
    fecha_hora     DATETIME      DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_tabla_id (tabla_afectada, id_registro),
    INDEX idx_fecha    (fecha_hora)
);

-- Luego: crear el trigger de auditoria
DELIMITER $$

CREATE TRIGGER auditar_cambios_empleado
AFTER UPDATE ON empleados
FOR EACH ROW
BEGIN
    -- Registrar SOLO los campos que cambiaron (comparando OLD vs NEW)

    IF OLD.nombre != NEW.nombre THEN
        INSERT INTO audit_log (tabla_afectada, operacion, id_registro, campo, valor_anterior, valor_nuevo)
        VALUES ('empleados', 'UPDATE', NEW.empleado_id, 'nombre', OLD.nombre, NEW.nombre);
    END IF;

    IF OLD.apellido != NEW.apellido THEN
        INSERT INTO audit_log (tabla_afectada, operacion, id_registro, campo, valor_anterior, valor_nuevo)
        VALUES ('empleados', 'UPDATE', NEW.empleado_id, 'apellido', OLD.apellido, NEW.apellido);
    END IF;

    IF OLD.email != NEW.email THEN
        INSERT INTO audit_log (tabla_afectada, operacion, id_registro, campo, valor_anterior, valor_nuevo)
        VALUES ('empleados', 'UPDATE', NEW.empleado_id, 'email', OLD.email, NEW.email);
    END IF;

    IF OLD.salario != NEW.salario THEN
        INSERT INTO audit_log (tabla_afectada, operacion, id_registro, campo, valor_anterior, valor_nuevo)
        VALUES ('empleados', 'UPDATE', NEW.empleado_id, 'salario', OLD.salario, NEW.salario);
    END IF;

    IF OLD.cargo != NEW.cargo THEN
        INSERT INTO audit_log (tabla_afectada, operacion, id_registro, campo, valor_anterior, valor_nuevo)
        VALUES ('empleados', 'UPDATE', NEW.empleado_id, 'cargo', OLD.cargo, NEW.cargo);
    END IF;

    IF OLD.departamento_id != NEW.departamento_id THEN
        INSERT INTO audit_log (tabla_afectada, operacion, id_registro, campo, valor_anterior, valor_nuevo)
        VALUES ('empleados', 'UPDATE', NEW.empleado_id, 'departamento_id',
                OLD.departamento_id, NEW.departamento_id);
    END IF;

    IF OLD.activo != NEW.activo THEN
        INSERT INTO audit_log (tabla_afectada, operacion, id_registro, campo, valor_anterior, valor_nuevo)
        VALUES ('empleados', 'UPDATE', NEW.empleado_id, 'activo', OLD.activo, NEW.activo);
    END IF;
END$$

DELIMITER ;

-- =============================================
-- PRUEBA: actualizar salario y cargo a la vez
-- =============================================
UPDATE empleados
    SET salario = 4200000, cargo = 'Senior Analista'
WHERE empleado_id = 3;

-- Consultar el audit_log
SELECT id, campo, valor_anterior, valor_nuevo, usuario_bd, fecha_hora
FROM audit_log
WHERE tabla_afectada = 'empleados' AND id_registro = 3
ORDER BY fecha_hora DESC;</code></pre>

<p>Resultado de ejemplo del <code>audit_log</code> despues del UPDATE anterior:</p>

<div class='result-table-wrapper'><table class='result-table'>
  <thead>
    <tr><th>id</th><th>campo</th><th>valor_anterior</th><th>valor_nuevo</th><th>usuario_bd</th><th>fecha_hora</th></tr>
  </thead>
  <tbody>
    <tr><td>12</td><td>salario</td><td>3500000</td><td>4200000</td><td>root@localhost</td><td>2026-06-19 10:42:33</td></tr>
    <tr><td>13</td><td>cargo</td><td>Analista</td><td>Senior Analista</td><td>root@localhost</td><td>2026-06-19 10:42:33</td></tr>
  </tbody>
</table></div>

<h2>7. Ejemplo 4 — AFTER INSERT: acciones en cascada al inscribir un estudiante</h2>
<p>Cuando se inserta una nueva inscripcion, el trigger actualiza automaticamente tres partes del sistema: el contador del curso, las notificaciones, y el estado del estudiante.</p>

<pre><code class='language-sql'>-- Tablas de apoyo necesarias
CREATE TABLE IF NOT EXISTS notificaciones (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    tipo           VARCHAR(50),
    mensaje        TEXT,
    estudiante_id  INT,
    curso_id       INT,
    leida          BOOLEAN DEFAULT FALSE,
    fecha_hora     DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Asegurarse de que la tabla cursos tenga el contador
-- ALTER TABLE cursos ADD COLUMN total_inscritos INT DEFAULT 0;

DELIMITER $$

CREATE TRIGGER al_inscribir_estudiante
AFTER INSERT ON inscripciones
FOR EACH ROW
BEGIN
    DECLARE v_inscripciones_previas INT;

    -- 1. Incrementar el contador de inscritos en el curso
    UPDATE cursos
    SET total_inscritos = total_inscritos + 1
    WHERE curso_id = NEW.curso_id;

    -- 2. Crear una notificacion de bienvenida
    INSERT INTO notificaciones (tipo, mensaje, estudiante_id, curso_id)
    VALUES (
        'INSCRIPCION',
        CONCAT('Bienvenido al curso. Tu inscripcion ha sido registrada exitosamente.'),
        NEW.estudiante_id,
        NEW.curso_id
    );

    -- 3. Si es la primera inscripcion del estudiante, marcarlo como activo
    SELECT COUNT(*) INTO v_inscripciones_previas
    FROM inscripciones
    WHERE estudiante_id = NEW.estudiante_id
      AND inscripcion_id != NEW.inscripcion_id;  -- excluir la recien insertada

    IF v_inscripciones_previas = 0 THEN
        UPDATE estudiantes
        SET estudiante_activo = TRUE
        WHERE estudiante_id = NEW.estudiante_id;
    END IF;
END$$

DELIMITER ;

-- PRUEBA: inscribir un estudiante
INSERT INTO inscripciones (estudiante_id, curso_id, fecha_inscripcion)
VALUES (15, 3, CURDATE());

-- Verificar los efectos en cascada
SELECT total_inscritos FROM cursos WHERE curso_id = 3;
SELECT * FROM notificaciones WHERE estudiante_id = 15;
SELECT estudiante_activo FROM estudiantes WHERE estudiante_id = 15;</code></pre>

<h2>8. Ejemplo 5 — AFTER DELETE: archivado historico automatico</h2>
<p>Cuando se elimina un empleado, el trigger copia toda su informacion a la tabla historica antes de que desaparezca definitivamente, registrando quien hizo la eliminacion y cuando.</p>

<pre><code class='language-sql'>-- Tabla historica completa de empleados dados de baja
CREATE TABLE IF NOT EXISTS empleados_historico (
    id_historico       INT AUTO_INCREMENT PRIMARY KEY,
    empleado_id_orig   INT,
    nombre             VARCHAR(100),
    apellido           VARCHAR(100),
    email              VARCHAR(150),
    departamento_id    INT,
    salario            DECIMAL(12,2),
    cargo              VARCHAR(100),
    fecha_contrato     DATE,
    -- Metadatos de la eliminacion
    fecha_baja         DATETIME     DEFAULT CURRENT_TIMESTAMP,
    eliminado_por      VARCHAR(100) DEFAULT (CURRENT_USER()),
    motivo_baja        VARCHAR(255) DEFAULT 'No especificado'
);

DELIMITER $$

CREATE TRIGGER archivar_empleado_al_eliminar
AFTER DELETE ON empleados
FOR EACH ROW
BEGIN
    -- 1. Copiar todos los datos del empleado al historico
    INSERT INTO empleados_historico
        (empleado_id_orig, nombre, apellido, email,
         departamento_id, salario, cargo, fecha_contrato)
    VALUES
        (OLD.empleado_id, OLD.nombre, OLD.apellido, OLD.email,
         OLD.departamento_id, OLD.salario, OLD.cargo, OLD.fecha_contrato);

    -- 2. Marcar sus inscripciones/registros relacionados como huerfanos
    --    (en vez de eliminarlos, los marcamos para revision)
    -- UPDATE inscripciones
    -- SET estado = 'EMPLEADO_ELIMINADO'
    -- WHERE empleado_responsable_id = OLD.empleado_id;

    -- 3. El registro de quien elimino y cuando queda en eliminado_por y fecha_baja
    --    CURRENT_USER() retorna algo como 'root@localhost' o 'admin@192.168.1.10'
END$$

DELIMITER ;

-- PRUEBA: eliminar un empleado
DELETE FROM empleados WHERE empleado_id = 10;

-- Verificar que quedo en el historico
SELECT empleado_id_orig, nombre, apellido, cargo, salario,
       fecha_baja, eliminado_por
FROM empleados_historico
WHERE empleado_id_orig = 10;</code></pre>

<div class='result-table-wrapper'><table class='result-table'>
  <thead>
    <tr><th>empleado_id_orig</th><th>nombre</th><th>apellido</th><th>cargo</th><th>salario</th><th>fecha_baja</th><th>eliminado_por</th></tr>
  </thead>
  <tbody>
    <tr><td>10</td><td>Maria</td><td>Torres</td><td>Coordinadora</td><td>3800000.00</td><td>2026-06-19 14:23:11</td><td>root@localhost</td></tr>
  </tbody>
</table></div>

<h2>9. Multiples triggers en la misma tabla</h2>
<p>Desde MySQL 5.7 es posible tener <strong>multiples triggers del mismo tipo</strong> en la misma tabla. Esto permite separar responsabilidades (un trigger para auditoria, otro para notificaciones) sin meter todo en un solo bloque gigante.</p>

<pre><code class='language-sql'>-- Trigger 1: auditoria de cambios de salario
DELIMITER $$
CREATE TRIGGER t_audit_salario
AFTER UPDATE ON empleados
FOR EACH ROW
BEGIN
    IF OLD.salario != NEW.salario THEN
        INSERT INTO audit_log (tabla_afectada, operacion, id_registro, campo, valor_anterior, valor_nuevo)
        VALUES ('empleados', 'UPDATE', NEW.empleado_id, 'salario', OLD.salario, NEW.salario);
    END IF;
END$$
DELIMITER ;

-- Trigger 2: notificar al departamento de RRHH (se ejecuta DESPUES de t_audit_salario)
DELIMITER $$
CREATE TRIGGER t_notificar_cambio_salario
AFTER UPDATE ON empleados
FOR EACH ROW
FOLLOWS t_audit_salario    -- garantiza que este trigger corre DESPUES de t_audit_salario
BEGIN
    IF OLD.salario != NEW.salario THEN
        INSERT INTO notificaciones (tipo, mensaje, estudiante_id)
        VALUES ('CAMBIO_SALARIO',
                CONCAT('Salario de ', NEW.nombre, ' actualizado de ',
                       OLD.salario, ' a ', NEW.salario),
                NULL);
    END IF;
END$$
DELIMITER ;

-- PRECEDES es lo opuesto: hace que el trigger corra ANTES del especificado
-- CREATE TRIGGER t3 AFTER UPDATE ON empleados FOR EACH ROW
-- PRECEDES t_audit_salario  -- t3 corre antes que t_audit_salario
-- BEGIN ... END$$</code></pre>

<pre><code class='language-sql'>-- Administrar y consultar triggers existentes

-- Ver todos los triggers de la BD actual
SHOW TRIGGERS;

-- Ver triggers de una tabla especifica
SHOW TRIGGERS FROM academia_sql LIKE 'empleados%';

-- Ver el codigo fuente completo de un trigger
SHOW CREATE TRIGGER t_audit_salario;

-- Ver triggers desde information_schema (mas detallado)
SELECT TRIGGER_NAME, EVENT_MANIPULATION, ACTION_TIMING,
       CREATED, DEFINER
FROM information_schema.TRIGGERS
WHERE TRIGGER_SCHEMA = 'academia_sql'
  AND EVENT_OBJECT_TABLE = 'empleados';

-- Eliminar un trigger
DROP TRIGGER IF EXISTS t_audit_salario;
DROP TRIGGER IF EXISTS t_notificar_cambio_salario;</code></pre>

<h2>10. SIGNAL SQLSTATE — Lanzar errores personalizados</h2>
<p>Dentro de un trigger puedes abortar la operacion y lanzar un error personalizado con <code>SIGNAL</code>. Cuando MySQL ejecuta SIGNAL, la transaccion se revierte y el cliente recibe el mensaje de error.</p>

<pre><code class='language-sql'>-- Sintaxis basica
SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Tu mensaje de error aqui';

-- SQLSTATE codes:
--   '00000' = exito (no usable para errores)
--   '45000' = error generico definido por el usuario (el mas comun en triggers)
--   '23000' = integrity constraint violation (similar a violar una FK)
--   '22000' = data exception (valor fuera de rango)

-- Ejemplo completo: validaciones multiples con mensajes especificos
DELIMITER $$
CREATE TRIGGER validar_inscripcion_completa
BEFORE INSERT ON inscripciones
FOR EACH ROW
BEGIN
    DECLARE v_cupos_disponibles INT;
    DECLARE v_ya_inscrito       INT;

    -- Validar 1: cupos disponibles en el curso
    SELECT (capacidad_maxima - total_inscritos) INTO v_cupos_disponibles
    FROM cursos WHERE curso_id = NEW.curso_id;

    IF v_cupos_disponibles <= 0 THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'No hay cupos disponibles en este curso';
    END IF;

    -- Validar 2: el estudiante no este ya inscrito
    SELECT COUNT(*) INTO v_ya_inscrito
    FROM inscripciones
    WHERE estudiante_id = NEW.estudiante_id
      AND curso_id = NEW.curso_id;

    IF v_ya_inscrito > 0 THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'El estudiante ya esta inscrito en este curso';
    END IF;
END$$
DELIMITER ;

-- GET DIAGNOSTICS: capturar el codigo de error dentro de un handler
DELIMITER $$
CREATE PROCEDURE inscribir_con_manejo_errores(p_estudiante INT, p_curso INT)
BEGIN
    DECLARE v_mensaje VARCHAR(500);
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_mensaje = MESSAGE_TEXT;
        SELECT CONCAT('Error capturado: ', v_mensaje) AS resultado;
    END;

    INSERT INTO inscripciones (estudiante_id, curso_id, fecha_inscripcion)
    VALUES (p_estudiante, p_curso, CURDATE());

    SELECT 'Inscripcion exitosa' AS resultado;
END$$
DELIMITER ;</code></pre>

<div class='info-box'>
  <strong>SIGNAL vs RESIGNAL:</strong><br>
  <code>SIGNAL</code> lanza un error nuevo desde cero. <code>RESIGNAL</code> re-lanza el error que ya estaba siendo manejado en un HANDLER, opcionalmente modificando el mensaje. Usa SIGNAL para validaciones en triggers y RESIGNAL dentro de handlers para propagar errores con contexto adicional.
</div>

<h2>11. Consideraciones de rendimiento</h2>
<p>Los triggers son transparentes para la aplicacion pero tienen un costo real de rendimiento que debes conocer:</p>

<div class='diagram-box'>
  <strong>Impacto en operaciones masivas</strong><br><br>
  Sin trigger: <code>UPDATE empleados SET salario = salario * 1.1</code> — 1 operacion de escritura<br>
  Con trigger de auditoria: la misma query genera 1 UPDATE + N INSERTs en audit_log (donde N = filas afectadas)<br><br>
  Si empleados tiene 50,000 filas: 50,000 INSERTs adicionales en audit_log. Puede tardar 10x mas.
</div>

<pre><code class='language-sql'>-- Como medir el impacto de un trigger
-- Metodo 1: comparar tiempo con y sin trigger

-- Desactivar temporalmente un trigger (no existe DROP + recrear, pero puedes usar una variable de control)
SET @audit_activo = FALSE;   -- tu trigger puede leer esta variable

-- Metodo 2: EXPLAIN ANALYZE (MySQL 8.0+) para ver el plan de ejecucion
EXPLAIN ANALYZE
UPDATE empleados SET salario = salario * 1.05 WHERE departamento_id = 2;

-- Metodo 3: medir con SHOW PROFILES
SET profiling = 1;
UPDATE empleados SET salario = salario * 1.05 WHERE departamento_id = 2;
SHOW PROFILE FOR QUERY 1;
SET profiling = 0;</code></pre>

<div class='best-practices'>
  <strong>Estrategias para operaciones masivas:</strong>
  <ul>
    <li>Para cargas masivas de datos: deshabilitar el trigger (DROP + recrear despues), cargar, volver a crear el trigger</li>
    <li>Usar stored procedures con logica de auditoria integrada para operaciones en batch</li>
    <li>Limitar el trigger solo a los campos que realmente necesitas auditar (IF OLD.campo != NEW.campo)</li>
    <li>Usar tablas particionadas para audit_log si crece muy rapido</li>
  </ul>
</div>

<h2>12. Limitaciones importantes de los Triggers en MySQL</h2>

<div class='common-errors'>
  <strong>Lo que NO puedes hacer dentro de un trigger:</strong>
  <ul>
    <li>Llamar stored procedures que hagan COMMIT o ROLLBACK explicito — el trigger vive dentro de la transaccion del evento DML</li>
    <li>Usar CALL a procedures que retornen result sets (multi-fila) — solo procedures que no retornan datos</li>
    <li>Crear o eliminar tablas (CREATE TABLE, DROP TABLE) — operaciones DDL no permitidas</li>
    <li>Usar SLEEP() — puede causar locks indefinidos</li>
    <li>Ejecutar LOAD DATA INFILE dentro del trigger</li>
    <li>Usar variables de usuario (@var) de forma confiable en entornos con replicacion — el valor puede no propagarse igual al replica</li>
    <li>Modificar la misma tabla que disparo el trigger (puede causar recursion infinita o error de MySQL)</li>
  </ul>
</div>

<pre><code class='language-sql'>-- ERROR comun: intentar modificar la tabla que disparo el trigger
-- Esto causa un error en MySQL:
DELIMITER $$
CREATE TRIGGER ejemplo_error
AFTER INSERT ON empleados
FOR EACH ROW
BEGIN
    -- ESTO FALLA: no puedes hacer UPDATE/INSERT/DELETE en la misma tabla
    UPDATE empleados SET activo = TRUE WHERE empleado_id = NEW.empleado_id;
    -- Error 1442: Can not update table 'empleados' in stored function/trigger
    -- porque esta tabla ya esta siendo usada por el trigger que la invoco
END$$
DELIMITER ;

-- SOLUCION: usar BEFORE INSERT y modificar NEW directamente
DELIMITER $$
CREATE TRIGGER ejemplo_correcto
BEFORE INSERT ON empleados
FOR EACH ROW
BEGIN
    -- Esto SI funciona: modificar NEW antes de que se inserte
    SET NEW.activo = TRUE;
END$$
DELIMITER ;</code></pre>

<h2>13. Cuando SI y cuando NO usar Triggers</h2>

<div class='result-table-wrapper'><table class='result-table'>
  <thead>
    <tr><th>Escenario</th><th>Usar trigger</th><th>Justificacion</th></tr>
  </thead>
  <tbody>
    <tr><td>Auditoria automatica e irrenunciable</td><td>Si</td><td>El motor garantiza la ejecucion, la aplicacion no puede saltarselo</td></tr>
    <tr><td>Validaciones que no caben en CHECK constraints</td><td>Si</td><td>Comparar con otras tablas, logica condicional compleja</td></tr>
    <tr><td>Mantener columnas derivadas sincronizadas</td><td>Si</td><td>Ej: total_inscritos, saldo_acumulado — siempre consistente</td></tr>
    <tr><td>Archivado automatico de registros eliminados</td><td>Si</td><td>Ninguna aplicacion puede olvidarse de archivar</td></tr>
    <tr><td>Integridad de negocio que las FK no cubren</td><td>Si</td><td>Reglas de negocio que van mas alla de la integridad referencial</td></tr>
    <tr><td>Logica de negocio compleja</td><td>No</td><td>Mejor en la capa de aplicacion donde es testeable y visible</td></tr>
    <tr><td>Triggers que disparan otros triggers (cascading)</td><td>No</td><td>Extremadamente dificil de depurar y rastrear</td></tr>
    <tr><td>El equipo no sabe que existen los triggers</td><td>No</td><td>Causa bugs misteriosos: datos cambian solos sin razon aparente</td></tr>
    <tr><td>Operaciones masivas de datos (batch ETL)</td><td>No</td><td>Impacto de rendimiento severo — usar procedures con logica explicita</td></tr>
  </tbody>
</table></div>

<div class='best-practices'>
  <strong>Buenas practicas al trabajar con triggers:</strong>
  <ul>
    <li><strong>Documenta todos los triggers</strong> en el README del proyecto o en comentarios al inicio del archivo SQL — la invisibilidad es el mayor problema de los triggers</li>
    <li><strong>Nombra los triggers con convencion clara:</strong> <code>BEFORE/AFTER_TABLA_EVENTO_descripcion</code> — ej: <code>before_empleados_insert_normalizar</code></li>
    <li><strong>Mantenerlos simples:</strong> si la logica del trigger supera 30-40 lineas, considera moverla a un stored procedure que el trigger llame</li>
    <li><strong>Probarlo con casos borde:</strong> NULL values, strings vacios, valores extremos — el trigger se ejecuta con cualquier dato</li>
    <li><strong>Revisar el impacto en transacciones:</strong> si el trigger falla (SIGNAL), toda la transaccion se revierte — asegurate de que eso sea el comportamiento deseado</li>
  </ul>
</div>
`
      },

      {
        id: 'create-event',
        title: 'CREATE EVENT — Tareas Programadas',
        level: 'avanzado',
        content: `
<p>Un <strong>Event</strong> en MySQL es una tarea SQL que se ejecuta automáticamente según un horario definido. Funciona como un <em>cron job</em> interno del motor: no requiere código externo, no depende del sistema operativo y se gestiona completamente con SQL.</p>

<div class="info-box">
  <strong>Event vs Trigger:</strong> Los Triggers responden a eventos de datos (INSERT / UPDATE / DELETE). Los Events responden al <strong>tiempo</strong>: se ejecutan en una fecha concreta o con periodicidad fija, sin importar si hay actividad en la BD.
</div>

<h2>Activar el Event Scheduler</h2>
<pre><code class="language-sql">-- Verificar si está activo
SHOW VARIABLES LIKE 'event_scheduler';

-- Si devuelve OFF, activarlo:
SET GLOBAL event_scheduler = ON;</code></pre>

<h2>Sintaxis general</h2>
<div class="diagram-box">
CREATE EVENT [IF NOT EXISTS] nombre_evento
ON SCHEDULE
  AT 'timestamp'                                  -- Una sola vez
  | EVERY n {SECOND|MINUTE|HOUR|DAY|WEEK|MONTH}
    [STARTS 'fecha_inicio']
    [ENDS   'fecha_fin']
[ON COMPLETION [NOT] PRESERVE]
[ENABLE | DISABLE]
[COMMENT 'descripcion']
DO
  sentencia_sql;
</div>

<h2>Ejemplo 1 — Limpiar inscripciones abandonadas (mensual)</h2>
<pre><code class="language-sql">CREATE EVENT IF NOT EXISTS limpiar_inscripciones_abandonadas
ON SCHEDULE
  EVERY 1 MONTH
  STARTS '2026-07-01 02:00:00'
ON COMPLETION PRESERVE        -- el evento persiste luego de ejecutarse
COMMENT 'Limpia inscripciones abandonadas con mas de 1 año'
DO
  DELETE FROM inscripciones
  WHERE estado = 'abandonado'
    AND fecha_inscripcion < DATE_SUB(NOW(), INTERVAL 1 YEAR);</code></pre>

<h2>Ejemplo 2 — Actualizar resumen estadístico diario</h2>
<pre><code class="language-sql">CREATE EVENT IF NOT EXISTS actualizar_resumen_diario
ON SCHEDULE
  EVERY 1 DAY
  STARTS CONCAT(CURDATE() + INTERVAL 1 DAY, ' 00:00:00')
ON COMPLETION PRESERVE
COMMENT 'Recalcula estadísticas diarias de inscripciones'
DO
  INSERT INTO resumen_diario (fecha, total_inscritos, promedio_calificacion, total_completados)
  SELECT
    CURDATE(),
    COUNT(*),
    ROUND(AVG(calificacion), 2),
    SUM(estado = 'completado')
  FROM inscripciones
  ON DUPLICATE KEY UPDATE
    total_inscritos       = VALUES(total_inscritos),
    promedio_calificacion = VALUES(promedio_calificacion),
    total_completados     = VALUES(total_completados);</code></pre>

<h2>Ejemplo 3 — Evento one-time: desactivar una promoción</h2>
<pre><code class="language-sql">-- Se ejecuta UNA SOLA VEZ en la fecha y hora indicadas
CREATE EVENT IF NOT EXISTS desactivar_promo_verano
ON SCHEDULE
  AT '2026-07-31 23:59:00'
ON COMPLETION NOT PRESERVE     -- se elimina automáticamente al ejecutarse
COMMENT 'Desactiva la promoción de verano al vencer'
DO
  UPDATE productos
  SET precio        = precio_original,
      en_promocion  = FALSE
  WHERE codigo_promo = 'VERANO2026';</code></pre>

<h2>Administrar eventos existentes</h2>
<pre><code class="language-sql">-- Ver todos los eventos
SHOW EVENTS;

-- Ver la definición completa de un evento
SHOW CREATE EVENT limpiar_inscripciones_abandonadas;

-- Deshabilitar temporalmente (sin eliminarlo)
ALTER EVENT limpiar_inscripciones_abandonadas DISABLE;

-- Volver a habilitarlo
ALTER EVENT limpiar_inscripciones_abandonadas ENABLE;

-- Cambiar el horario de un evento existente
ALTER EVENT actualizar_resumen_diario
ON SCHEDULE EVERY 1 DAY STARTS '2026-07-01 01:00:00';

-- Eliminar un evento
DROP EVENT IF EXISTS desactivar_promo_verano;</code></pre>

<h2>Resultado de SHOW EVENTS</h2>
<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>Name</th><th>Type</th><th>Execute At</th><th>Interval</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td>limpiar_inscripciones_abandonadas</td><td>RECURRING</td><td>NULL</td><td>1 MONTH</td><td>ENABLED</td></tr>
    <tr><td>actualizar_resumen_diario</td><td>RECURRING</td><td>NULL</td><td>1 DAY</td><td>ENABLED</td></tr>
    <tr><td>desactivar_promo_verano</td><td>ONE TIME</td><td>2026-07-31 23:59:00</td><td>NULL</td><td>ENABLED</td></tr>
  </tbody>
</table>
</div>

<div class="best-practices">
  <h3>Cuándo usar Events</h3>
  <ul>
    <li>Limpieza periódica de datos temporales, logs o registros expirados</li>
    <li>Generación nocturna de reportes o tablas de resumen para dashboards</li>
    <li>Archivado automático de registros históricos</li>
    <li>Actualizaciones de estado que dependen de fechas (vencimientos, promociones)</li>
  </ul>
</div>

<div class="common-errors">
  <h3>Errores frecuentes</h3>
  <ul>
    <li><strong>Olvidar activar el scheduler:</strong> si <code>event_scheduler = OFF</code>, los eventos existen pero nunca se ejecutan</li>
    <li><strong>No usar ON COMPLETION PRESERVE:</strong> sin esto, MySQL puede eliminar el evento tras la primera ejecución</li>
    <li><strong>Poner lógica compleja en el DO:</strong> para tareas complejas, el Event debe llamar a un Stored Procedure: <code>DO CALL mi_procedure();</code></li>
  </ul>
</div>
        `
      },

      {
        id: 'cte-recursiva',
        title: 'WITH RECURSIVE — CTEs Recursivas',
        level: 'avanzado',
        content: `
<p>Una <strong>CTE recursiva</strong> es una expresión de tabla común (WITH) que se referencia a sí misma. Esto permite recorrer estructuras jerárquicas (árboles, grafos) o generar secuencias sin usar procedimientos con bucles.</p>

<div class="info-box">
  <strong>CTE recursiva vs WHILE en un Procedure:</strong> Usa CTE recursiva cuando el resultado es un conjunto de datos (lo necesitas en un SELECT). Usa WHILE cuando la lógica requiere efectos secundarios (INSERT/UPDATE acumulativos) o condiciones muy complejas.
</div>

<h2>Estructura obligatoria</h2>
<div class="diagram-box">
WITH RECURSIVE nombre_cte AS (

  -- 1. CASO BASE (anchor): sin recursión, punto de partida
  SELECT columnas_iniciales

  UNION ALL

  -- 2. CASO RECURSIVO: se une con nombre_cte para avanzar
  SELECT columnas_siguientes
  FROM nombre_cte
  WHERE condicion_de_parada   -- SIEMPRE necesaria

)
SELECT * FROM nombre_cte
LIMIT 1000;   -- seguro adicional contra bucles infinitos
</div>

<h2>Ejemplo 1 — Generar serie de números (1 al 10)</h2>
<pre><code class="language-sql">WITH RECURSIVE serie AS (
  SELECT 1 AS n          -- caso base: empieza en 1

  UNION ALL

  SELECT n + 1           -- caso recursivo: suma 1
  FROM serie
  WHERE n < 10           -- condición de parada: hasta 10
)
SELECT n FROM serie;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>n</th></tr></thead>
  <tbody>
    <tr><td>1</td></tr><tr><td>2</td></tr><tr><td>3</td></tr>
    <tr><td>4</td></tr><tr><td>5</td></tr><tr><td>6</td></tr>
    <tr><td>7</td></tr><tr><td>8</td></tr><tr><td>9</td></tr>
    <tr><td>10</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 2 — Jerarquía de empleados (árbol organizacional)</h2>
<pre><code class="language-sql">-- Encontrar todos los subordinados de la directora con id = 1,
-- mostrando el nivel de profundidad en la jerarquía

WITH RECURSIVE jerarquia AS (

  -- Caso base: el nodo raíz (la directora)
  SELECT
    empleado_id,
    nombre,
    jefe_id,
    0         AS nivel,
    nombre    AS nombre_jefe
  FROM empleados
  WHERE empleado_id = 1

  UNION ALL

  -- Caso recursivo: subordinados del nivel anterior
  SELECT
    e.empleado_id,
    e.nombre,
    e.jefe_id,
    j.nivel + 1        AS nivel,
    j.nombre           AS nombre_jefe
  FROM empleados e
  JOIN jerarquia j ON e.jefe_id = j.empleado_id  -- conecta con el nivel superior
)
SELECT
  CONCAT(REPEAT('    ', nivel), nombre) AS organigrama,
  nivel,
  nombre_jefe
FROM jerarquia
ORDER BY nivel, nombre;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>organigrama</th><th>nivel</th><th>nombre_jefe</th></tr></thead>
  <tbody>
    <tr><td>Laura Méndez</td><td>0</td><td>Laura Méndez</td></tr>
    <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;Carlos Ruiz</td><td>1</td><td>Laura Méndez</td></tr>
    <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;Roberto Silva</td><td>1</td><td>Laura Méndez</td></tr>
    <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Ana Torres</td><td>2</td><td>Carlos Ruiz</td></tr>
    <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Luis García</td><td>2</td><td>Carlos Ruiz</td></tr>
  </tbody>
</table>
</div>

<h2>Ejemplo 3 — Generar todas las fechas de un mes</h2>
<pre><code class="language-sql">-- Útil para reportes donde necesitas mostrar días sin ventas
WITH RECURSIVE fechas_junio AS (
  SELECT DATE('2026-06-01') AS fecha    -- caso base: primer día

  UNION ALL

  SELECT DATE_ADD(fecha, INTERVAL 1 DAY)  -- caso recursivo: día siguiente
  FROM fechas_junio
  WHERE fecha < '2026-06-30'              -- condición de parada
)
SELECT
  f.fecha,
  DAYNAME(f.fecha)            AS dia_semana,
  COALESCE(SUM(v.total), 0)   AS total_ventas
FROM fechas_junio f
LEFT JOIN ventas v ON DATE(v.fecha_venta) = f.fecha
GROUP BY f.fecha
ORDER BY f.fecha;</code></pre>

<div class="result-table-wrapper">
<table class="result-table">
  <thead><tr><th>fecha</th><th>dia_semana</th><th>total_ventas</th></tr></thead>
  <tbody>
    <tr><td>2026-06-01</td><td>Monday</td><td>0.00</td></tr>
    <tr><td>2026-06-02</td><td>Tuesday</td><td>45200.00</td></tr>
    <tr><td>2026-06-03</td><td>Wednesday</td><td>0.00</td></tr>
    <tr><td>...</td><td>...</td><td>...</td></tr>
    <tr><td>2026-06-30</td><td>Tuesday</td><td>28900.00</td></tr>
  </tbody>
</table>
</div>

<h2>Límite de iteraciones</h2>
<pre><code class="language-sql">-- Ver el límite actual de recursión (default: 1000)
SELECT @@cte_max_recursion_depth;

-- Aumentar el límite para una sesión si la jerarquía es muy profunda
SET SESSION cte_max_recursion_depth = 5000;</code></pre>

<div class="common-errors">
  <h3>Errores frecuentes</h3>
  <ul>
    <li><strong>Olvidar la condición de parada:</strong> MySQL detiene al alcanzar <code>@@cte_max_recursion_depth</code> y lanza error. Siempre incluye WHERE en el caso recursivo.</li>
    <li><strong>Usar UNION en lugar de UNION ALL:</strong> UNION elimina duplicados comparando todas las filas en cada iteración, muy costoso y altera resultados. Las CTEs recursivas siempre deben usar UNION ALL.</li>
    <li><strong>Referenciar la CTE más de una vez en el caso recursivo:</strong> solo puede mencionarse una vez en el caso recursivo, no puede hacer self-joins con ella.</li>
  </ul>
</div>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 13: RENDIMIENTO Y OPTIMIZACIÓN
  // ─────────────────────────────────────────────────────────────
  {
    id: 'rendimiento',
    title: 'Rendimiento y Optimización',
    icon: '⚡',
    level: 'avanzado',
    description: 'Aprende a analizar y optimizar el rendimiento de tus consultas SQL con EXPLAIN, índices estratégicos y mejores prácticas.',
    topics: [
      {
        id: 'indices-detalle',
        title: 'Índices — Cómo funcionan internamente',
        level: 'avanzado',
        content: `
<h2>Índices — Cómo funcionan internamente</h2>
<p>Un índice es una estructura auxiliar que acelera la búsqueda, igual que el índice al final de un libro. Sin él, MySQL debe leer CADA fila de la tabla para encontrar lo que buscas.</p>

<div class="info-box">
  <strong>Analogía del libro:</strong> Para encontrar "transacción" en un libro de 800 páginas no lees página por página: vas al índice, encuentras la palabra y saltas directo a la página 412. Un índice de base de datos hace lo mismo.
</div>

<h3>Estructura B-Tree (árbol balanceado)</h3>
<p>La mayoría de índices en MySQL usan un <strong>árbol B+</strong>: ordenado y balanceado donde cada nodo apunta a rangos de valores. La búsqueda es O(log n) en lugar de O(n).</p>

<div class="diagram-box">
<pre>
                   [ 50 ]
                  /      \
             [20|35]      [70|90]
            /   |  \      /   |  \
        [..15][25..][40..][55..][80..][95..]

  Buscar 80: raiz(50) -> derecha -> nodo(70|90) -> hoja(80)
  Solo 3 saltos en lugar de escanear miles de filas.
</pre>
</div>

<h3>Tipos de índices</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Tipo</th><th>Descripción</th></tr></thead>
    <tbody>
      <tr><td>PRIMARY</td><td>Clave primaria, única y no nula. Una por tabla.</td></tr>
      <tr><td>UNIQUE</td><td>Garantiza valores únicos (permite NULL).</td></tr>
      <tr><td>INDEX / KEY</td><td>Índice normal, permite duplicados. Acelera búsquedas.</td></tr>
      <tr><td>FULLTEXT</td><td>Búsqueda de texto completo.</td></tr>
      <tr><td>COMPOSITE</td><td>Índice sobre varias columnas a la vez.</td></tr>
    </tbody>
  </table>
</div>

<pre><code class="language-sql">-- Crear índices
CREATE INDEX idx_apellido ON empleados(apellido);
CREATE UNIQUE INDEX idx_email ON estudiantes(email);
CREATE INDEX idx_dep_salario ON empleados(departamento_id, salario);

-- Ver índices de una tabla
SHOW INDEX FROM empleados;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Table</th><th>Key_name</th><th>Column_name</th><th>Cardinality</th></tr></thead>
    <tbody>
      <tr><td>empleados</td><td>PRIMARY</td><td>empleado_id</td><td>500</td></tr>
      <tr><td>empleados</td><td>idx_apellido</td><td>apellido</td><td>420</td></tr>
      <tr><td>empleados</td><td>idx_dep_salario</td><td>departamento_id</td><td>8</td></tr>
    </tbody>
  </table>
</div>

<h3>Regla del prefijo izquierdo</h3>
<p>En un índice compuesto <code>(departamento_id, salario)</code> MySQL puede usarlo para filtrar por <code>departamento_id</code> solo, o por <code>departamento_id + salario</code>, pero NO para filtrar por <code>salario</code> solo.</p>

<pre><code class="language-sql">-- USA el índice (departamento_id, salario)
SELECT * FROM empleados WHERE departamento_id = 3 AND salario > 2000000;

-- NO puede usar ese índice eficientemente (salario no es prefijo)
SELECT * FROM empleados WHERE salario > 2000000;</code></pre>

<div class="best-practices">
  <strong>Cuándo SÍ y cuándo NO crear índices:</strong>
  <ul>
    <li>✅ Columnas en WHERE, JOIN ON, ORDER BY, GROUP BY con alta cardinalidad</li>
    <li>✅ Columnas con muchos valores distintos (email, DNI, nombre)</li>
    <li>❌ Tablas muy pequeñas (menos de ~1,000 filas) — el full scan es más rápido</li>
    <li>❌ Columnas con pocos valores distintos (activo = 0/1) — baja cardinalidad</li>
    <li>❌ Tablas con muchos INSERTs por segundo — el overhead supera el beneficio</li>
  </ul>
</div>
`
      },

      {
        id: 'explain',
        title: 'EXPLAIN — Analizar el plan de ejecución',
        level: 'avanzado',
        content: `
<h2>EXPLAIN — Analizar el plan de ejecución</h2>
<p><strong>EXPLAIN</strong> muestra cómo MySQL planea ejecutar una consulta: qué índices usa, cuántas filas estima examinar y si hay operaciones costosas. Es la herramienta número uno para diagnosticar consultas lentas.</p>

<pre><code class="language-sql">EXPLAIN SELECT * FROM empleados WHERE apellido = 'Gómez';</code></pre>

<h3>Columnas más importantes</h3>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Columna</th><th>Significado</th></tr></thead>
    <tbody>
      <tr><td>type</td><td>Tipo de acceso: system > const > eq_ref > ref > range > index > ALL (de mejor a peor)</td></tr>
      <tr><td>key</td><td>Índice que se está usando (NULL = ninguno)</td></tr>
      <tr><td>rows</td><td>Estimación de filas que se examinarán</td></tr>
      <tr><td>Extra</td><td>"Using filesort" y "Using temporary" son señales de alerta</td></tr>
      <tr><td>possible_keys</td><td>Índices que MySQL podría usar</td></tr>
    </tbody>
  </table>
</div>

<h3>Ejemplo: SIN índice vs CON índice</h3>
<p>Sin índice en columna apellido:</p>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>type</th><th>key</th><th>rows</th><th>Extra</th></tr></thead>
    <tbody>
      <tr><td><strong>ALL</strong></td><td>NULL</td><td>500</td><td>Using where</td></tr>
    </tbody>
  </table>
</div>

<pre><code class="language-sql">-- Crear el índice
CREATE INDEX idx_apellido ON empleados(apellido);

-- Volver a analizar
EXPLAIN SELECT * FROM empleados WHERE apellido = 'Gómez';</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>type</th><th>key</th><th>rows</th><th>Extra</th></tr></thead>
    <tbody>
      <tr><td><strong>ref</strong></td><td>idx_apellido</td><td>2</td><td>Using where</td></tr>
    </tbody>
  </table>
</div>

<div class="info-box">
  <strong>Cómo leer el resultado:</strong> El gran cambio es <code>type</code>: de <strong>ALL</strong> (500 filas escaneadas) a <strong>ref</strong> (2 filas). Si ves <strong>type=ALL en una tabla grande</strong>, casi siempre falta un índice. También busca "Using filesort" y "Using temporary" en Extra — son costosos.
</div>

<h3>Variantes avanzadas</h3>
<pre><code class="language-sql">-- Plan detallado en formato JSON con costes estimados
EXPLAIN FORMAT=JSON SELECT * FROM empleados WHERE apellido = 'Gómez';

-- MySQL 8+: ejecuta la consulta y mide tiempos reales
EXPLAIN ANALYZE SELECT * FROM empleados WHERE apellido = 'Gómez';</code></pre>

<div class="best-practices">
  <strong>Pasos de optimización con EXPLAIN:</strong>
  <ol>
    <li>Ejecuta <strong>EXPLAIN</strong> sobre la consulta lenta.</li>
    <li>Identifica el problema: type=ALL, rows muy alto, Using filesort/temporary.</li>
    <li>Crea un índice en las columnas implicadas en WHERE, JOIN u ORDER BY.</li>
    <li>Vuelve a ejecutar EXPLAIN y confirma que type mejoró y rows bajó.</li>
  </ol>
</div>
`
      },

      {
        id: 'optimizacion-consultas',
        title: 'Optimizacion de Consultas — Guia Completa',
        level: 'avanzado',
        content: `
<h2>1. El ciclo de optimizacion</h2>
<div class="diagram-box">
  <pre>Identificar → Medir → Analizar → Optimizar → Verificar → Repetir</pre>
  <p>No optimices lo que no sabes que es lento. Medir primero evita invertir tiempo en partes del sistema que no son el cuello de botella. Como dijo Donald Knuth: "Premature optimization is the root of all evil."</p>
</div>

<h2>2. Slow Query Log — Encontrar las consultas lentas</h2>
<p>MySQL puede registrar automaticamente las queries que superan un umbral de tiempo. Es el primer lugar donde buscar cuando la aplicacion es lenta.</p>
<pre><code class="language-sql">-- Habilitar el slow query log en caliente (sin reiniciar MySQL):
SET GLOBAL slow_query_log = 'ON';

-- Definir el umbral: registrar queries que tarden mas de 1 segundo
SET GLOBAL long_query_time = 1;

-- Ver donde se guarda el archivo de log:
SHOW VARIABLES LIKE 'slow_query_log_file';

-- Tambien registrar queries que no usan ningun indice (muy util):
SET GLOBAL log_queries_not_using_indexes = 'ON';

-- Ver el estado actual de todas las variables del slow log:
SHOW VARIABLES LIKE '%slow%';</code></pre>

<div class="info-box">
  <strong>Que buscar en el slow query log:</strong> cada entrada muestra <code>Query_time</code> (tiempo total de ejecucion), <code>Lock_time</code> (tiempo esperando locks), <code>Rows_examined</code> (filas que MySQL tuvo que revisar) y <code>Rows_sent</code> (filas que realmente devolvio). Una proporcion alta de Rows_examined vs Rows_sent es la senal mas clara de que falta un indice o la query necesita reescribirse.
</div>

<pre><code class="language-sql">-- Analizar el slow query log desde la terminal (agrupa por patron de query):
-- mysqldumpslow -s t -t 10 /var/log/mysql/mysql-slow.log
-- -s t = ordenar por tiempo total
-- -t 10 = mostrar solo las 10 peores</code></pre>

<h2>3. SHOW PROCESSLIST — Queries en ejecucion ahora mismo</h2>
<pre><code class="language-sql">-- Ver todas las conexiones y queries activas:
SHOW PROCESSLIST;

-- Ver el SQL completo (sin truncar a 100 caracteres):
SHOW FULL PROCESSLIST;

-- Filtrar desde information_schema para mayor flexibilidad:
SELECT id, user, host, db, command, time, state, info
FROM information_schema.PROCESSLIST
WHERE command != 'Sleep'
ORDER BY time DESC;

-- Matar una query que lleva demasiado tiempo ejecutandose:
KILL 1234;   -- 1234 es el Id de la columna del SHOW PROCESSLIST</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Columna</th><th>Que indica</th><th>Senal de alerta</th></tr></thead>
    <tbody>
      <tr><td>Time</td><td>Segundos que lleva ejecutandose</td><td>Mas de 30 segundos en una query normal</td></tr>
      <tr><td>State: Sending data</td><td>Leyendo filas y enviando resultados</td><td>Normal, pero si tarda mucho puede faltar indice</td></tr>
      <tr><td>State: Sorting result</td><td>Ordenando en memoria o disco</td><td>Falta indice en columna de ORDER BY</td></tr>
      <tr><td>State: Waiting for lock</td><td>Esperando que otra transaccion libere un lock</td><td>Indicio de deadlock o transacciones largas</td></tr>
      <tr><td>State: Copying to tmp table</td><td>Creando tabla temporal</td><td>Costoso; revisar GROUP BY y subconsultas</td></tr>
    </tbody>
  </table>
</div>

<h2>4. EXPLAIN en profundidad</h2>
<p>EXPLAIN muestra el plan de ejecucion que MySQL eligio para la query, sin ejecutarla realmente. Es la herramienta de diagnostico mas importante.</p>
<pre><code class="language-sql">EXPLAIN SELECT e.nombre, d.nombre AS departamento
FROM empleados e
JOIN departamentos d ON e.departamento_id = d.departamento_id
WHERE e.salario > 3000000
ORDER BY e.salario DESC;</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Columna</th><th>Significado</th><th>Que buscar</th></tr></thead>
    <tbody>
      <tr><td>id</td><td>Identificador del SELECT dentro de la query</td><td>Queries complejas tienen multiples filas</td></tr>
      <tr><td>select_type</td><td>SIMPLE, PRIMARY, SUBQUERY, DERIVED, UNION...</td><td>DEPENDENT SUBQUERY es siempre lento</td></tr>
      <tr><td>table</td><td>Tabla que se esta procesando en este paso</td><td>Verificar el orden de acceso</td></tr>
      <tr><td><strong>type</strong></td><td>El metodo de acceso a la tabla — EL MAS IMPORTANTE</td><td>Ver tabla siguiente</td></tr>
      <tr><td>possible_keys</td><td>Indices que MySQL considero usar</td><td>NULL = no hay indice relevante</td></tr>
      <tr><td>key</td><td>Indice que MySQL eligio realmente</td><td>NULL = full table scan</td></tr>
      <tr><td>key_len</td><td>Bytes del indice usados</td><td>Menos bytes = puede que no use el indice completo</td></tr>
      <tr><td>rows</td><td>Filas estimadas a examinar</td><td>Numero alto = query costosa</td></tr>
      <tr><td>filtered</td><td>% estimado de filas que pasan el WHERE</td><td>Muy bajo = muchas filas descartadas despues de leerlas</td></tr>
      <tr><td>Extra</td><td>Informacion adicional sobre el plan</td><td>Ver tabla siguiente</td></tr>
    </tbody>
  </table>
</div>

<p><strong>Valores del campo <code>type</code> de mejor a peor:</strong></p>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>type</th><th>Significado</th><th>Cuando aparece</th><th>Aceptable en</th></tr></thead>
    <tbody>
      <tr><td><strong>system</strong></td><td>La tabla tiene exactamente 1 fila</td><td>Tablas de sistema</td><td>Siempre</td></tr>
      <tr><td><strong>const</strong></td><td>Se lee una sola fila usando PRIMARY KEY o UNIQUE</td><td>WHERE id = 5</td><td>Siempre</td></tr>
      <tr><td><strong>eq_ref</strong></td><td>Una fila por cada fila de la tabla anterior — JOIN con PK</td><td>JOIN en PRIMARY KEY</td><td>Siempre</td></tr>
      <tr><td><strong>ref</strong></td><td>Varias filas por valor, usando indice no unico</td><td>JOIN en FK o indice normal</td><td>Siempre</td></tr>
      <tr><td><strong>range</strong></td><td>Rango de filas usando indice</td><td>WHERE col BETWEEN x AND y</td><td>Siempre</td></tr>
      <tr><td><strong>index</strong></td><td>Recorre el indice completo (mas rapido que ALL)</td><td>Covering index sin filtro</td><td>Tablas pequenas</td></tr>
      <tr><td><strong>ALL</strong></td><td>Full table scan — lee TODA la tabla fila por fila</td><td>Sin indice en el WHERE</td><td>Solo tablas muy pequenas</td></tr>
    </tbody>
  </table>
</div>

<p><strong>Valores criticos en la columna <code>Extra</code>:</strong></p>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Extra</th><th>Significado</th><th>Accion recomendada</th></tr></thead>
    <tbody>
      <tr><td>Using index</td><td>Covering index: no necesita acceder a la tabla</td><td>Ideal — no hacer nada</td></tr>
      <tr><td>Using where</td><td>Filtra filas despues de leerlas del indice o tabla</td><td>Normal, verificar que el indice es eficiente</td></tr>
      <tr><td><strong>Using filesort</strong></td><td>No puede usar el indice para ordenar, crea un sort en memoria/disco</td><td>Crear indice en columnas del ORDER BY</td></tr>
      <tr><td><strong>Using temporary</strong></td><td>Crea una tabla temporal para procesar GROUP BY o DISTINCT</td><td>Crear indice en columnas del GROUP BY</td></tr>
      <tr><td>Using join buffer</td><td>El JOIN no usa indice en la tabla derecha</td><td>Agregar indice en la columna del JOIN</td></tr>
    </tbody>
  </table>
</div>

<h2>5. EXPLAIN ANALYZE (MySQL 8.0+)</h2>
<p>A diferencia del EXPLAIN normal que estima, EXPLAIN ANALYZE <strong>ejecuta la query realmente</strong> y muestra los tiempos medidos. Usarlo con cautela en produccion porque ejecuta la query completa.</p>
<pre><code class="language-sql">EXPLAIN ANALYZE
SELECT e.nombre, d.nombre AS departamento
FROM empleados e
JOIN departamentos d ON e.departamento_id = d.departamento_id
WHERE e.salario > 3000000;

-- Salida en formato TREE:
-- -> Nested loop inner join  (cost=12.50 rows=8) (actual time=0.089..0.134 rows=5 loops=1)
--     -> Filter: (e.salario > 3000000)  (cost=5.25 rows=8) (actual time=0.065..0.092 rows=5 loops=1)
--         -> Table scan on e  (cost=5.25 rows=25) (actual time=0.055..0.082 rows=25 loops=1)
--     -> Single-row index lookup on d using PRIMARY (departamento_id=e.departamento_id)
--        (cost=0.25 rows=1) (actual time=0.007..0.008 rows=1 loops=5)</code></pre>

<div class="info-box">
  <strong>Como leer la salida:</strong> <code>actual time=0.089..0.134</code> significa: 0.089ms para obtener la primera fila, 0.134ms para obtener todas las filas. <code>rows=5 loops=1</code> significa que el nodo proceso 5 filas y se ejecuto 1 vez. Si <code>rows estimado</code> difiere mucho del <code>rows actual</code>, las estadisticas estan desactualizadas — ejecutar <code>ANALYZE TABLE empleados;</code> para actualizarlas.
</div>

<h2>6. SHOW PROFILES — Profiling por fases</h2>
<pre><code class="language-sql">-- Habilitar el profiling para la sesion actual:
SET profiling = 1;

-- Ejecutar la query que quieres analizar:
SELECT e.nombre, AVG(v.monto) AS promedio_ventas
FROM empleados e
JOIN ventas v ON e.empleado_id = v.empleado_id
GROUP BY e.empleado_id, e.nombre
ORDER BY promedio_ventas DESC;

-- Ver el listado de queries recientes con tiempo total:
SHOW PROFILES;
-- +----------+------------+-------------------------------+
-- | Query_ID | Duration   | Query                         |
-- +----------+------------+-------------------------------+
-- |        1 | 0.25431200 | SELECT e.nombre, AVG(v.mont...|

-- Ver el desglose detallado por fase de la query 1:
SHOW PROFILE FOR QUERY 1;
-- +----------------------+----------+
-- | Status               | Duration |
-- +----------------------+----------+
-- | starting             | 0.000062 |
-- | Opening tables       | 0.000085 |
-- | init                 | 0.000032 |
-- | Sorting result       | 0.145230 |   <-- aqui esta el cuello de botella
-- | Sending data         | 0.108640 |
-- | end                  | 0.000012 |
-- | query end            | 0.000009 |
-- | closing tables       | 0.000018 |
-- | freeing items        | 0.000033 |
-- +----------------------+----------+</code></pre>

<h2>7. Estrategias de optimizacion con indices</h2>

<h3>7a. Covering Index — el indice que lo tiene todo</h3>
<p>Un covering index contiene todas las columnas que necesita la query. MySQL puede responder completamente desde el indice sin acceder a la tabla de datos. En EXPLAIN aparece como <code>Using index</code> en la columna Extra.</p>
<pre><code class="language-sql">-- Query frecuente: listar nombre y salario de empleados de un departamento
SELECT nombre, salario FROM empleados WHERE departamento_id = 3;

-- Sin covering index: MySQL usa el indice en departamento_id, luego va a la tabla
-- a buscar nombre y salario por cada fila encontrada. Dos accesos por fila.

-- Con covering index en (departamento_id, nombre, salario):
CREATE INDEX idx_cov_depto ON empleados (departamento_id, nombre, salario);
-- Ahora MySQL lee todo desde el indice. Cero accesos adicionales a la tabla.
-- EXPLAIN muestra: type=ref, key=idx_cov_depto, Extra=Using index

-- Verificar que es realmente un covering index:
EXPLAIN SELECT nombre, salario FROM empleados WHERE departamento_id = 3;
-- Extra debe decir "Using index" (sin "Using where" adicional)</code></pre>

<h3>7b. Index Hints — cuando el optimizador elige mal</h3>
<pre><code class="language-sql">-- Si el optimizador elige un indice suboptimo por estadisticas desactualizadas:

-- Primero: actualizar estadisticas (solucion preferida)
ANALYZE TABLE empleados;

-- Si persiste el problema, forzar el indice:
SELECT nombre, salario FROM empleados
FORCE INDEX (idx_salario)
WHERE salario > 3000000 AND activo = 1;

-- Ignorar un indice que el optimizador elige erroneamente:
SELECT nombre FROM empleados
IGNORE INDEX (idx_nombre)
WHERE departamento_id = 5;</code></pre>

<h3>7c. Indices funcionales — indices sobre expresiones (MySQL 8.0.13+)</h3>
<pre><code class="language-sql">-- Problema: esta query no puede usar el indice de fecha_venta porque aplica una funcion
SELECT SUM(monto) FROM ventas
WHERE DATE_FORMAT(fecha_venta, '%Y-%m') = '2026-06';

-- Solucion: crear un indice funcional sobre la expresion
CREATE INDEX idx_mes_venta ON ventas ((DATE_FORMAT(fecha_venta, '%Y-%m')));

-- Ahora la query puede usar el indice:
EXPLAIN SELECT SUM(monto) FROM ventas
WHERE DATE_FORMAT(fecha_venta, '%Y-%m') = '2026-06';
-- type=ref, key=idx_mes_venta → usa el indice</code></pre>

<h2>8. Optimizacion de JOINs</h2>
<pre><code class="language-sql">-- El optimizador de MySQL reordena los JOINs automaticamente.
-- Para ayudarlo: filtrar con WHERE antes del JOIN reduce las filas a procesar.

-- Menos eficiente: el JOIN procesa todas las ventas primero
SELECT e.nombre, SUM(v.monto) AS total
FROM empleados e
JOIN ventas v ON e.empleado_id = v.empleado_id
GROUP BY e.empleado_id, e.nombre;

-- Mas eficiente: pre-agregar ventas en una subconsulta y luego hacer JOIN
SELECT e.nombre, resumen.total
FROM empleados e
JOIN (
    SELECT empleado_id, SUM(monto) AS total
    FROM ventas
    WHERE fecha_venta >= '2026-01-01'
    GROUP BY empleado_id
) resumen ON e.empleado_id = resumen.empleado_id;

-- PROBLEMA N+1: el patron mas comun en ORMs
-- MAL (N+1): para cada empleado, ejecuta 1 query adicional para su departamento
-- SELECT * FROM empleados;
-- SELECT * FROM departamentos WHERE departamento_id = 1;  -- para empleado 1
-- SELECT * FROM departamentos WHERE departamento_id = 1;  -- para empleado 2
-- ... N queries mas

-- BIEN (1 sola query con JOIN):
SELECT e.nombre, d.nombre AS departamento
FROM empleados e
JOIN departamentos d ON e.departamento_id = d.departamento_id;</code></pre>

<h2>9. Problemas con GROUP BY y ORDER BY</h2>
<pre><code class="language-sql">-- "Using filesort": MySQL no puede usar el indice para ordenar.
-- Aparece cuando ORDER BY usa columnas no indexadas o en orden diferente al indice.

-- Query con filesort (sin indice en salario):
EXPLAIN SELECT nombre, salario FROM empleados ORDER BY salario DESC;
-- Extra: Using filesort  → MySQL ordena en memoria o en disco

-- Solucion: crear indice en la columna de ORDER BY
CREATE INDEX idx_salario ON empleados (salario);

-- Indice compuesto para query con WHERE + ORDER BY:
-- Query: WHERE departamento_id = 3 ORDER BY salario DESC
-- El indice optimo es (departamento_id, salario):
CREATE INDEX idx_depto_salario ON empleados (departamento_id, salario);
EXPLAIN SELECT nombre FROM empleados
WHERE departamento_id = 3 ORDER BY salario DESC;
-- Extra: Using index condition  → usa el indice para filtrar Y ordenar, sin filesort

-- "Using temporary": MySQL crea tabla temporal para GROUP BY.
-- Solucion: tener indice en las columnas del GROUP BY
CREATE INDEX idx_depto ON empleados (departamento_id);
EXPLAIN SELECT departamento_id, COUNT(*) FROM empleados GROUP BY departamento_id;
-- Extra: Using index  → resuelve el GROUP BY con el indice, sin tabla temporal</code></pre>

<h2>10. Optimizacion de subconsultas</h2>
<pre><code class="language-sql">-- SUBCONSULTA CORRELACIONADA: se ejecuta una vez por cada fila del SELECT externo. Muy lenta.
-- Para cada empleado, cuenta sus ventas:
SELECT nombre,
    (SELECT COUNT(*) FROM ventas v WHERE v.empleado_id = e.empleado_id) AS num_ventas
FROM empleados e;
-- Si hay 100 empleados: 100 + 1 = 101 queries ejecutadas

-- CONVERSION A JOIN (siempre preferir):
SELECT e.nombre, COUNT(v.venta_id) AS num_ventas
FROM empleados e
LEFT JOIN ventas v ON e.empleado_id = v.empleado_id
GROUP BY e.empleado_id, e.nombre;
-- 1 sola query, mucho mas eficiente

-- EXISTS vs IN para subconsultas:
-- EXISTS se detiene en la primera coincidencia (mas eficiente para listas grandes)
SELECT nombre FROM cursos c
WHERE EXISTS (SELECT 1 FROM inscripciones i WHERE i.curso_id = c.curso_id);

-- CTE (WITH) vs subconsulta en FROM (MySQL 8.0+):
-- Las CTEs pueden ser mas eficientes porque MySQL las puede optimizar mejor
WITH ventas_2026 AS (
    SELECT empleado_id, SUM(monto) AS total
    FROM ventas
    WHERE YEAR(fecha_venta) = 2026
    GROUP BY empleado_id
)
SELECT e.nombre, v.total
FROM empleados e
JOIN ventas_2026 v ON e.empleado_id = v.empleado_id
ORDER BY v.total DESC;</code></pre>

<h2>11. Particionamiento para tablas enormes</h2>
<pre><code class="language-sql">-- Particionamiento RANGE: dividir ventas por ano
CREATE TABLE ventas_particionada (
    venta_id    INT AUTO_INCREMENT,
    empleado_id INT NOT NULL,
    fecha_venta DATE NOT NULL,
    monto       DECIMAL(12,2),
    PRIMARY KEY (venta_id, fecha_venta)   -- la columna de particion debe estar en la PK
)
PARTITION BY RANGE (YEAR(fecha_venta)) (
    PARTITION p2023 VALUES LESS THAN (2024),
    PARTITION p2024 VALUES LESS THAN (2025),
    PARTITION p2025 VALUES LESS THAN (2026),
    PARTITION p2026 VALUES LESS THAN (2027),
    PARTITION pfuture VALUES LESS THAN MAXVALUE
);

-- Query que usa partition pruning (solo escanea la particion de 2026):
EXPLAIN SELECT SUM(monto) FROM ventas_particionada
WHERE fecha_venta >= '2026-01-01' AND fecha_venta < '2027-01-01';
-- partitions: p2026  → MySQL solo lee esa particion, ignora las demas

-- Ver las particiones de una tabla:
SELECT partition_name, table_rows
FROM information_schema.PARTITIONS
WHERE table_name = 'ventas_particionada';</code></pre>

<h2>12. Herramientas del ecosistema MySQL</h2>
<pre><code class="language-sql">-- Desfragmentar una tabla InnoDB y actualizar estadisticas:
OPTIMIZE TABLE ventas;    -- hace un rebuild completo en InnoDB

-- Actualizar solo las estadisticas del optimizador:
ANALYZE TABLE empleados;
ANALYZE TABLE ventas;

-- Verificar tablas que hacen full table scan (sys schema, MySQL 5.7.7+):
SELECT * FROM sys.schema_tables_with_full_table_scans
ORDER BY rows_full_scanned DESC LIMIT 10;

-- Indices que nunca se han usado (candidatos a eliminar):
SELECT * FROM sys.schema_unused_indexes;

-- Statements con full table scan mas frecuentes:
SELECT * FROM sys.statements_with_full_table_scans
ORDER BY no_index_used_count DESC LIMIT 10;</code></pre>

<h2>13. Tabla comparativa: tecnicas de optimizacion</h2>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Problema detectado</th><th>Herramienta de diagnostico</th><th>Solucion</th></tr></thead>
    <tbody>
      <tr><td>Query lenta pero no se cual</td><td>Slow Query Log + mysqldumpslow</td><td>Identificar y priorizar por tiempo total</td></tr>
      <tr><td>type=ALL en tabla grande</td><td>EXPLAIN</td><td>Agregar indice en columna del WHERE o JOIN</td></tr>
      <tr><td>Using filesort</td><td>EXPLAIN Extra</td><td>Indice en columna del ORDER BY</td></tr>
      <tr><td>Using temporary</td><td>EXPLAIN Extra</td><td>Indice en columna del GROUP BY</td></tr>
      <tr><td>rows_examined &gt;&gt; rows_sent</td><td>Slow Query Log</td><td>Mejorar selectividad del indice o del WHERE</td></tr>
      <tr><td>Subconsulta correlacionada lenta</td><td>EXPLAIN select_type=DEPENDENT</td><td>Convertir a JOIN o CTE</td></tr>
      <tr><td>Estadisticas desactualizadas</td><td>EXPLAIN ANALYZE vs EXPLAIN</td><td>ANALYZE TABLE</td></tr>
      <tr><td>Tabla de cientos de millones de filas</td><td>Tiempo de query</td><td>Particionamiento RANGE o LIST</td></tr>
    </tbody>
  </table>
</div>

<div class="best-practices">
  <h4>Las 15 reglas de optimizacion ordenadas por impacto</h4>
  <ol>
    <li><strong>Mide antes de optimizar.</strong> Usa Slow Query Log para identificar las queries realmente lentas.</li>
    <li><strong>Indexa las columnas de WHERE, JOIN y ORDER BY</strong> mas frecuentes.</li>
    <li><strong>Nunca apliques funciones sobre columnas indexadas en el WHERE</strong> — rompen el indice.</li>
    <li><strong>Usa EXPLAIN</strong> antes de cualquier cambio de indice o reescritura de query.</li>
    <li><strong>Elimina los full table scans (type=ALL)</strong> en tablas grandes — es la mejora de mayor impacto.</li>
    <li><strong>Elimina Using filesort y Using temporary</strong> en queries criticas con indices adecuados.</li>
    <li><strong>Convierte subconsultas correlacionadas a JOINs</strong> siempre que sea posible.</li>
    <li><strong>Usa covering indexes</strong> para queries de lectura frecuentes y criticas.</li>
    <li><strong>Evita SELECT *</strong> — trae columnas que no necesitas y puede impedir el uso de covering indexes.</li>
    <li><strong>Filtra con WHERE antes de GROUP BY</strong> — menos filas a agrupar.</li>
    <li><strong>Usa EXISTS en lugar de IN</strong> con subconsultas que pueden devolver muchas filas.</li>
    <li><strong>Pagina con keyset (WHERE id > ultimo_id)</strong> en lugar de LIMIT ... OFFSET grande.</li>
    <li><strong>Ejecuta ANALYZE TABLE</strong> despues de cargas masivas de datos.</li>
    <li><strong>Considera particionamiento</strong> para tablas con mas de 50-100 millones de filas.</li>
    <li><strong>Revisa sys.schema_unused_indexes</strong> periodicamente y elimina indices que no se usan.</li>
  </ol>
</div>
`
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 14: SEGURIDAD EN BASES DE DATOS
  // ─────────────────────────────────────────────────────────────
  {
    id: 'seguridad',
    title: 'Seguridad en Bases de Datos',
    icon: '🔒',
    level: 'intermedio',
    description: 'Aprende a proteger tu base de datos: usuarios, permisos, SQL Injection y buenas practicas de seguridad para entornos profesionales.',
    topics: [
      {
        id: 'usuarios-permisos',
        title: 'Usuarios y Permisos (GRANT/REVOKE)',
        level: 'intermedio',
        content: `
<h2>El principio de minimo privilegio</h2>
<p>Una de las reglas de oro en seguridad de bases de datos es <strong>nunca usar el usuario root para todo</strong>. El usuario root tiene acceso total a todas las bases de datos y puede hacer cualquier cosa: crear, eliminar, modificar. Si alguien obtiene esas credenciales, el desastre es total.</p>

<div class='info-box'>
  <strong>Principio de minimo privilegio:</strong> Cada usuario solo debe tener los permisos estrictamente necesarios para realizar su trabajo, ni uno mas.
</div>

<p>En lugar de compartir root, debes crear usuarios especificos con permisos limitados segun su rol.</p>

<h2>Crear usuarios con CREATE USER</h2>
<p>La sintaxis basica para crear un usuario en MySQL es:</p>
<pre><code class='language-sql'>-- Crear usuario que solo puede conectarse desde localhost
CREATE USER 'reportes'@'localhost' IDENTIFIED BY 'Password123!';

-- Crear usuario que puede conectarse desde cualquier host
CREATE USER 'api_user'@'%' IDENTIFIED BY 'ClaveSegura456!';

-- Crear usuario que solo puede conectarse desde una IP especifica
CREATE USER 'auditor'@'192.168.1.100' IDENTIFIED BY 'Audit789!';</code></pre>

<h2>El host importa: localhost vs % vs IP especifica</h2>
<div class='result-table-wrapper'><table class='result-table'>
  <thead><tr><th>Host</th><th>Significado</th><th>Uso recomendado</th></tr></thead>
  <tbody>
    <tr><td><code>'localhost'</code></td><td>Solo desde la misma maquina donde corre MySQL</td><td>Aplicaciones en el mismo servidor</td></tr>
    <tr><td><code>'%'</code></td><td>Desde cualquier host (acceso abierto)</td><td>Solo si hay firewall configurado</td></tr>
    <tr><td><code>'192.168.1.50'</code></td><td>Solo desde esa IP especifica</td><td>Conexiones de un servidor conocido</td></tr>
    <tr><td><code>'192.168.1.%'</code></td><td>Desde cualquier IP en esa subred</td><td>Red interna de la empresa</td></tr>
  </tbody>
</table></div>

<h2>GRANT — Otorgar permisos</h2>
<p>Con <code>GRANT</code> asignas permisos especificos a un usuario. La sintaxis es:</p>
<pre><code class='language-sql'>-- Permiso solo de lectura en toda la BD academia_sql
GRANT SELECT ON academia_sql.* TO 'reportes'@'localhost';

-- Permisos de lectura e insercion solo en la tabla empleados
GRANT SELECT, INSERT ON academia_sql.empleados TO 'rrhh'@'localhost';

-- Permisos de lectura, insercion, actualizacion y eliminacion
GRANT SELECT, INSERT, UPDATE, DELETE ON academia_sql.* TO 'desarrollador'@'localhost';

-- Todos los privilegios sobre la BD (equivalente a un DBA de esa BD)
GRANT ALL PRIVILEGES ON academia_sql.* TO 'admin_bd'@'localhost';

-- Aplicar los cambios inmediatamente
FLUSH PRIVILEGES;</code></pre>

<h2>REVOKE — Quitar permisos</h2>
<p>Con <code>REVOKE</code> eliminas permisos que habian sido otorgados previamente:</p>
<pre><code class='language-sql'>-- Quitar permiso de INSERT al usuario rrhh
REVOKE INSERT ON academia_sql.empleados FROM 'rrhh'@'localhost';

-- Quitar todos los privilegios de un usuario
REVOKE ALL PRIVILEGES ON academia_sql.* FROM 'desarrollador'@'localhost';</code></pre>

<h2>Ver los permisos de un usuario</h2>
<pre><code class='language-sql'>-- Ver los permisos del usuario reportes
SHOW GRANTS FOR 'reportes'@'localhost';

-- Ver tus propios permisos
SHOW GRANTS;</code></pre>

<h2>Modificar y eliminar usuarios</h2>
<pre><code class='language-sql'>-- Cambiar la contrasena de un usuario
ALTER USER 'reportes'@'localhost' IDENTIFIED BY 'NuevaContrasena!';

-- Eliminar un usuario
DROP USER 'reportes'@'localhost';</code></pre>

<h2>Permisos mas comunes</h2>
<div class='result-table-wrapper'><table class='result-table'>
  <thead><tr><th>Permiso</th><th>Descripcion</th></tr></thead>
  <tbody>
    <tr><td><code>SELECT</code></td><td>Leer datos de tablas</td></tr>
    <tr><td><code>INSERT</code></td><td>Insertar nuevos registros</td></tr>
    <tr><td><code>UPDATE</code></td><td>Modificar registros existentes</td></tr>
    <tr><td><code>DELETE</code></td><td>Eliminar registros</td></tr>
    <tr><td><code>CREATE</code></td><td>Crear tablas y bases de datos</td></tr>
    <tr><td><code>DROP</code></td><td>Eliminar tablas y bases de datos</td></tr>
    <tr><td><code>INDEX</code></td><td>Crear y eliminar indices</td></tr>
    <tr><td><code>ALL PRIVILEGES</code></td><td>Todos los permisos disponibles</td></tr>
  </tbody>
</table></div>

<h2>Roles tipicos en un equipo de trabajo</h2>
<div class='result-table-wrapper'><table class='result-table'>
  <thead><tr><th>Rol</th><th>Permisos tipicos</th><th>Ejemplo de uso</th></tr></thead>
  <tbody>
    <tr><td><strong>Lector</strong></td><td>SELECT</td><td>Analistas que solo consultan datos</td></tr>
    <tr><td><strong>Analista</strong></td><td>SELECT, INSERT (en tablas de reportes)</td><td>Equipo de inteligencia de negocios</td></tr>
    <tr><td><strong>Desarrollador</strong></td><td>SELECT, INSERT, UPDATE, DELETE</td><td>Aplicacion web que usa la BD</td></tr>
    <tr><td><strong>DBA</strong></td><td>ALL PRIVILEGES</td><td>Administrador de la base de datos</td></tr>
  </tbody>
</table></div>

<h2>Caso practico: usuario de reportes para academia_sql</h2>
<p>Supongamos que el departamento de reportes necesita consultar datos de estudiantes, cursos e inscripciones, pero no debe poder modificar nada:</p>
<pre><code class='language-sql'>-- 1. Crear el usuario
CREATE USER 'reportes_academia'@'localhost' IDENTIFIED BY 'ReportesSeguro2024!';

-- 2. Otorgar solo SELECT en las tablas necesarias
GRANT SELECT ON academia_sql.estudiantes TO 'reportes_academia'@'localhost';
GRANT SELECT ON academia_sql.cursos TO 'reportes_academia'@'localhost';
GRANT SELECT ON academia_sql.inscripciones TO 'reportes_academia'@'localhost';

-- 3. Verificar los permisos otorgados
SHOW GRANTS FOR 'reportes_academia'@'localhost';

-- Resultado esperado:
-- GRANT USAGE ON *.* TO 'reportes_academia'@'localhost'
-- GRANT SELECT ON academia_sql.estudiantes TO 'reportes_academia'@'localhost'
-- GRANT SELECT ON academia_sql.cursos TO 'reportes_academia'@'localhost'
-- GRANT SELECT ON academia_sql.inscripciones TO 'reportes_academia'@'localhost'</code></pre>

<h2>FLUSH PRIVILEGES: cuando es necesario</h2>
<div class='info-box'>
  <strong>FLUSH PRIVILEGES</strong> recarga las tablas de permisos desde el disco. Debes usarlo cuando modificas directamente las tablas del sistema (<code>mysql.user</code>, <code>mysql.db</code>) con INSERT/UPDATE/DELETE. <br><br>
  Si usas los comandos <code>GRANT</code>, <code>REVOKE</code>, <code>CREATE USER</code> y <code>DROP USER</code>, MySQL recarga los permisos automaticamente y NO necesitas ejecutar FLUSH PRIVILEGES.
</div>

<div class='best-practices'>
  <h4>Buenas practicas con usuarios y permisos</h4>
  <ul>
    <li>Nunca uses root para la conexion de tu aplicacion</li>
    <li>Crea un usuario por aplicacion o servicio</li>
    <li>Usa contrasenas fuertes y cambialas periodicamente</li>
    <li>Audita periodicamente los permisos con SHOW GRANTS</li>
    <li>Elimina usuarios que ya no se usen</li>
    <li>Evita usar el host % a menos que sea estrictamente necesario</li>
  </ul>
</div>

<div class='common-errors'>
  <h4>Errores comunes</h4>
  <ul>
    <li><strong>Error 1044 / Access denied:</strong> el usuario no tiene permiso para la operacion que intenta realizar</li>
    <li><strong>El usuario no puede conectarse:</strong> verifica que el host en CREATE USER coincida con el host desde el que se conecta</li>
    <li><strong>GRANT no surte efecto:</strong> si modificaste la tabla mysql.user directamente, ejecuta FLUSH PRIVILEGES</li>
  </ul>
</div>
`
      },

      {
        id: 'sql-injection',
        title: 'SQL Injection — Guia Completa de Ataques y Defensa',
        level: 'avanzado',
        content: `
<h2>1. Que es SQL Injection y por que sigue siendo el #1</h2>
<p><strong>SQL Injection (SQLi)</strong> es una vulnerabilidad de seguridad en la que un atacante inserta codigo SQL malicioso dentro de un input de la aplicacion que, al no ser sanitizado correctamente, se ejecuta en la base de datos con los mismos privilegios del usuario de conexion de la app.</p>
<p>La raiz del problema es siempre la misma: <strong>concatenar strings para construir SQL</strong> usando datos que vienen del usuario.</p>


<div class="info-box">
  <strong>OWASP Top 10:</strong> SQL Injection forma parte de la categoria "A03: Injection" del OWASP Top 10 y ha aparecido en esta lista durante mas de una decada. Es la vulnerabilidad mas documentada, mas ensenada y aun asi sigue siendo una de las mas explotadas en produccion. Brechas reales que involucran SQLi: Yahoo (2012, 450.000 credenciales expuestas), Sony Pictures (2011), y multiples ataques a cadenas de retail con datos de tarjetas de credito.
</div>

<h2>2. Anatomia de un ataque: el login vulnerable</h2>
<p>El siguiente bloque muestra como un backend PHP construye la query de login de forma incorrecta, concatenando directamente los valores del formulario:</p>

<pre><code class="language-sql">-- CODIGO PHP VULNERABLE (nunca hagas esto en produccion):
-- $email = $_POST["email"];
-- $pwd   = $_POST["password"];
-- $query = "SELECT * FROM usuarios WHERE email = '" . $email . "' AND password = '" . $pwd . "'";

-- Con un usuario normal (admin@test.com / micontrasena):
SELECT * FROM usuarios
WHERE email = 'admin@test.com' AND password = 'micontrasena';
-- Resultado: 1 fila → acceso concedido. Todo bien.

-- ATAQUE 1: saltarse la password con OR 1=1
-- El atacante escribe en el campo email:  admin@test.com' OR '1'='1
SELECT * FROM usuarios
WHERE email = 'admin@test.com' OR '1'='1' AND password = 'lo_que_sea';
-- '1'='1' es siempre TRUE → retorna todos los usuarios → acceso concedido

-- ATAQUE 2: comentar el resto de la query
-- El atacante escribe en el campo email:  ' OR 1=1 --
SELECT * FROM usuarios
WHERE email = '' OR 1=1 -- ' AND password = 'lo_que_sea';
-- El doble guion "--" comenta todo lo que sigue → la verificacion de password queda eliminada

-- ATAQUE 3: extraer todos los datos con UNION
-- El atacante escribe en el campo email:  ' UNION SELECT id, email, password, 4 FROM usuarios --
SELECT * FROM usuarios
WHERE email = '' UNION SELECT id, email, password, 4 FROM usuarios --';</code></pre>

<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Escenario</th><th>Lo que deberia ver</th><th>Lo que ve el atacante</th></tr></thead>
    <tbody>
      <tr><td>Login normal</td><td>Sus propios datos de sesion</td><td>Sus propios datos de sesion</td></tr>
      <tr><td>Ataque OR 1=1</td><td>Error de credenciales</td><td>Acceso como el primer usuario de la tabla</td></tr>
      <tr><td>Ataque con --</td><td>Error de credenciales</td><td>Acceso sin conocer ninguna password</td></tr>
      <tr><td>Ataque UNION</td><td>Datos del usuario autenticado</td><td>Emails y passwords de TODOS los usuarios</td></tr>
    </tbody>
  </table>
</div>

<h2>3. Tipos de SQL Injection</h2>

<h3>3a. In-band SQLi (Clasico)</h3>
<p>El atacante recibe la informacion directamente en la respuesta HTTP. Hay dos subtipos:</p>

<p><strong>Error-based:</strong> el atacante fuerza un error de MySQL que revela informacion sobre la estructura de la base de datos.</p>
<pre><code class="language-sql">-- Payload: forzar que el error muestre la version de MySQL
' AND extractvalue(1, concat(0x7e, version())) --

-- MySQL lanza un error visible en la pagina:
-- ERROR 1105: XPATH syntax error: '~8.0.32-MySQL Community Server'
-- El atacante ahora conoce la version exacta y puede adaptar sus payloads

-- Otro ejemplo: revelar el nombre de la BD actual
' AND extractvalue(1, concat(0x7e, database())) --
-- Error: XPATH syntax error: '~academia_sql'</code></pre>

<p><strong>Union-based:</strong> se usa UNION SELECT para anexar resultados de otras tablas a la respuesta normal.</p>
<pre><code class="language-sql">-- Paso 1: descubrir cuantas columnas tiene la query original
' ORDER BY 1 --
' ORDER BY 2 --
' ORDER BY 3 --   -- si este da error, la query original tiene 2 columnas

-- Paso 2: encontrar columnas visibles en la pagina
' UNION SELECT 'test1', 'test2' --

-- Paso 3: extraer datos criticos (asumiendo 2 columnas y que la 2da es visible)
' UNION SELECT NULL, concat(email, ':', password) FROM usuarios --

-- Resultado visible en la pagina:
-- admin@empresa.com:5f4dcc3b5aa765d61d8327deb882cf99
-- usuario1@empresa.com:e10adc3949ba59abbe56e057f20f883e</code></pre>

<h3>3b. Blind SQLi</h3>
<p>La aplicacion no muestra datos directamente, pero el atacante puede inferir informacion por el comportamiento de la respuesta.</p>

<p><strong>Boolean-based:</strong> la pagina responde diferente segun si la condicion inyectada es verdadera o falsa.</p>
<pre><code class="language-sql">-- Si la pagina muestra contenido cuando la condicion es TRUE y nada cuando es FALSE:
' AND SUBSTRING(password, 1, 1) = 'a' --   -- muestra contenido? = primera letra es 'a'
' AND SUBSTRING(password, 1, 1) = 'b' --   -- no muestra = no es 'b'
' AND SUBSTRING(password, 1, 1) = 'c' --   -- muestra = primera letra es 'c'

-- El atacante prueba caracter por caracter y reconstruye la password.
-- Worst case con 95 caracteres imprimibles: hasta 95 x longitud peticiones HTTP.
-- Para una password de 12 caracteres: hasta 1140 peticiones automatizadas.</code></pre>

<p><strong>Time-based:</strong> el atacante usa SLEEP() para inferir informacion segun el tiempo de respuesta. Muy dificil de detectar con WAF porque la query en si es SQL valido.</p>
<pre><code class="language-sql">-- Confirmar que el campo es vulnerable: si la respuesta tarda 5 segundos, hay SQLi
' AND IF(1=1, SLEEP(5), 0) --

-- Extraer la primera letra de la password del admin:
' AND IF(
    SUBSTRING(
      (SELECT password FROM usuarios WHERE email = 'admin@empresa.com'),
      1, 1
    ) = 'a',
    SLEEP(5),
    0
  ) --
-- Si la pagina tarda 5 segundos = primera letra es 'a'
-- Si responde al instante = no es 'a', probar siguiente caracter

-- Verificar si MySQL se ejecuta como root:
' AND IF(user() LIKE 'root%', SLEEP(5), 0) --</code></pre>

<h3>3c. Out-of-band SQLi</h3>
<p>Los datos se exfiltran a traves de un canal externo (DNS, HTTP). Requiere que el usuario de MySQL tenga privilegio FILE y acceso a internet desde el servidor. Es el mas dificil de detectar porque no deja rastro en los logs de la aplicacion.</p>
<pre><code class="language-sql">-- Escribir los datos a un archivo accesible desde el web server
' UNION SELECT password FROM usuarios INTO OUTFILE '/var/www/html/dump.txt' --

-- Leer un archivo del servidor (requiere privilegio FILE)
' UNION SELECT LOAD_FILE('/etc/passwd'), NULL --</code></pre>

<h3>3d. Second-order SQLi — el mas peligroso</h3>
<p>El payload se almacena en la BD durante el registro y se ejecuta mas tarde cuando otra parte de la app lo reutiliza. Bypasea los filtros del punto de entrada porque en el momento de la insercion parece texto inofensivo.</p>
<pre><code class="language-sql">-- Paso 1: el atacante se registra con username:   admin'--
-- La app inserta sin problema (el apostrofo queda escapado en el INSERT):
INSERT INTO usuarios (username, password) VALUES ('admin''--', 'password123');
-- Hasta aqui todo parece seguro.

-- Paso 2: la app tiene una funcion "cambiar mi password" que construye asi la query:
-- $username = cargar_desde_bd($id_session);   -- carga 'admin'--' de la BD SIN re-escapar
-- $query = "UPDATE usuarios SET password='$nueva' WHERE username='$username' AND password='$vieja'";
-- La query resultante:
UPDATE usuarios SET password = 'nueva123' WHERE username = 'admin'-- ' AND password = '...';
-- El -- comenta el AND password = '...' → el atacante cambio la password del admin sin conocerla.</code></pre>

<h2>4. Consecuencias posibles</h2>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>Accion del atacante</th><th>Operacion SQL</th><th>Nivel de gravedad</th></tr></thead>
    <tbody>
      <tr><td>Leer usuarios y passwords</td><td>SELECT</td><td>Alta</td></tr>
      <tr><td>Leer datos de tarjetas o documentos</td><td>SELECT</td><td>Critica</td></tr>
      <tr><td>Modificar precios o saldos</td><td>UPDATE</td><td>Critica</td></tr>
      <tr><td>Eliminar registros o tablas enteras</td><td>DELETE / DROP</td><td>Critica</td></tr>
      <tr><td>Crear un usuario administrador falso</td><td>INSERT</td><td>Critica</td></tr>
      <tr><td>Ejecutar comandos del SO (MSSQL: xp_cmdshell)</td><td>EXEC / xp_cmdshell</td><td>Catastrofica</td></tr>
      <tr><td>Escalar privilegios en la BD</td><td>GRANT</td><td>Critica</td></tr>
      <tr><td>Destruir toda la base de datos</td><td>DROP DATABASE</td><td>Catastrofica</td></tr>
    </tbody>
  </table>
</div>

<h2>5. Como prevenir: Defensa en profundidad</h2>

<h3>5a. Prepared Statements — Capa 1 (obligatoria)</h3>
<p>La solucion definitiva. El driver de base de datos envia la estructura SQL y los parametros <strong>en mensajes de red separados</strong>. MySQL nunca interpreta los parametros como codigo SQL; los trata como datos literales sin importar su contenido.</p>

<pre><code class="language-sql">-- PHP con PDO (VULNERABLE — NO hacer esto):
-- $query = "SELECT * FROM usuarios WHERE email = '$email'";

-- PHP con PDO (SEGURO — prepared statement):
-- $stmt = $pdo->prepare("SELECT * FROM usuarios WHERE email = ? AND password = ?");
-- $stmt->execute([$email, $password]);
-- Aunque $email sea "' OR 1=1 --", MySQL lo trata como texto literal, no como SQL.

-- Python con mysql-connector (SEGURO):
-- cursor.execute(
--     "SELECT * FROM usuarios WHERE email = %s AND password = %s",
--     (email, password)
-- )

-- Node.js con mysql2 (SEGURO):
-- const [rows] = await connection.execute(
--     "SELECT * FROM usuarios WHERE email = ? AND password = ?",
--     [email, password]
-- );

-- Java con JDBC (SEGURO):
-- PreparedStatement stmt = conn.prepareStatement(
--     "SELECT * FROM usuarios WHERE email = ? AND password = ?"
-- );
-- stmt.setString(1, email);
-- stmt.setString(2, password);
-- ResultSet rs = stmt.executeQuery();</code></pre>

<h3>5b. ORMs — Capa 1 alternativa</h3>
<p>SQLAlchemy, Hibernate, Eloquent y Sequelize generan queries parametrizadas automaticamente. Pero si usas raw queries dentro del ORM, la vulnerabilidad vuelve:</p>
<pre><code class="language-sql">-- SQLAlchemy (SEGURO — el ORM parametriza automaticamente):
-- db.session.query(Usuario).filter(Usuario.email == email).first()

-- SQLAlchemy con raw query (VULNERABLE — mismo problema que concatenacion):
-- db.engine.execute("SELECT * FROM usuarios WHERE email = '" + email + "'")

-- SQLAlchemy con raw query parametrizado (SEGURO):
-- db.engine.execute(text("SELECT * FROM usuarios WHERE email = :email"), email=email)</code></pre>

<h3>5c. Validacion de entrada — Capa 2</h3>
<p>No reemplaza los prepared statements, pero reduce la superficie de ataque. Siempre valida en el <strong>backend</strong>; la validacion del frontend se puede deshabilitar en segundos con las devtools del navegador.</p>
<pre><code class="language-sql">-- Si esperas un entero, verifica antes de usarlo en cualquier query:
-- PHP:   if (!filter_var($id, FILTER_VALIDATE_INT)) { die("ID invalido"); }
-- Python: if not isinstance(user_id, int): raise ValueError("ID invalido")

-- Para columnas dinamicas en ORDER BY o nombres de tabla (no parametrizables):
-- NUNCA: $query = "SELECT * FROM tabla ORDER BY " . $columna;
-- SEGURO: usar whitelist estricta de valores permitidos
-- $columnas_permitidas = ['nombre', 'salario', 'fecha_contrato'];
-- if (!in_array($columna, $columnas_permitidas)) { $columna = 'nombre'; }</code></pre>

<h3>5d. Principio de minimo privilegio — Capa 3</h3>
<p>Si un atacante logra inyectar SQL, solo puede hacer lo que el usuario de BD puede hacer. Un usuario de la app con permisos restringidos limita el dano catastroficamente.</p>
<pre><code class="language-sql">-- Usuario para la app web: solo lo estrictamente necesario
CREATE USER 'app_web'@'localhost' IDENTIFIED BY 'ClaveSegura2024!';
GRANT SELECT, INSERT, UPDATE, DELETE ON academia_sql.* TO 'app_web'@'localhost';
-- SIN DROP, CREATE, FILE, SUPER, ni GRANT OPTION

-- Usuario solo para reportes: sin posibilidad de modificar datos
CREATE USER 'app_reportes'@'localhost' IDENTIFIED BY 'ReportesSeguro2024!';
GRANT SELECT ON academia_sql.* TO 'app_reportes'@'localhost';</code></pre>

<h3>5e. Ocultar errores de MySQL — Capa 4</h3>
<p>Los mensajes de error de MySQL revelan al atacante: version del motor, nombres de tablas y columnas, estructura interna de las queries. En produccion deben ir solo a logs del servidor.</p>
<pre><code class="language-sql">-- En PHP (php.ini para produccion):
-- display_errors = Off
-- log_errors = On
-- error_log = /var/log/php/errors.log

-- Capturar errores en el codigo y mostrar mensaje generico:
-- try {
--     $stmt->execute();
-- } catch (PDOException $e) {
--     error_log($e->getMessage());           -- al log del servidor
--     echo "Error interno. Intenta de nuevo."; -- al usuario: sin detalles tecnicos
-- }</code></pre>

<h3>5f. WAF — Web Application Firewall (Capa 5)</h3>
<p>Detecta y bloquea patrones comunes de SQLi antes de que lleguen a la aplicacion. Es la ultima linea de defensa, no la primera. Un WAF mal configurado da una falsa sensacion de seguridad.</p>
<div class="result-table-wrapper">
  <table class="result-table">
    <thead><tr><th>WAF</th><th>Tipo</th><th>Caracteristica principal</th></tr></thead>
    <tbody>
      <tr><td>ModSecurity + OWASP CRS</td><td>Open source / self-hosted</td><td>Reglas OWASP Core Rule Set, muy completo y configurable</td></tr>
      <tr><td>AWS WAF</td><td>Cloud (Amazon)</td><td>Integrado con CloudFront y Application Load Balancer</td></tr>
      <tr><td>Cloudflare WAF</td><td>Cloud (Cloudflare)</td><td>Facil de configurar, reglas administradas y actualizadas</td></tr>
    </tbody>
  </table>
</div>

<h3>5g. Por que escapar caracteres NO es suficiente</h3>
<div class="common-errors">
  <h4>El error clasico: confiar en addslashes() o mysql_real_escape_string()</h4>
  <p><code>addslashes()</code> en PHP puede bypassearse con caracteres multi-byte en juegos de caracteres como GBK o Big5. El byte 0xbf27 en GBK forma un caracter valido que "consume" la barra invertida, dejando la comilla sin escapar.</p>
  <p><code>mysql_real_escape_string()</code> es obsoleto desde PHP 5.5 y eliminado en PHP 7. Ademas, no protege contra inyecciones numericas donde no hay comillas: si la query es <code>WHERE id = $id</code> y el atacante envia <code>1 OR 1=1</code>, no hay comillas que escapar.</p>
  <p><strong>La unica solucion robusta y portable son los Prepared Statements.</strong> Escapar es un parche fragil; parametrizar es la solucion arquitectonica correcta.</p>
</div>

<h2>6. Deteccion de SQLi en tu propio sistema</h2>
<pre><code class="language-sql">-- Buscar en logs de MySQL patrones tipicos de inyeccion:
-- grep -i "union|sleep|extractvalue|benchmark|information_schema" /var/log/mysql/mysql.log

-- Habilitar el General Query Log para auditar todas las queries (solo dev/staging):
SET GLOBAL general_log = 'ON';
SET GLOBAL general_log_file = '/var/log/mysql/general.log';

-- Auditar el codigo fuente: buscar concatenacion con variables de usuario en PHP:
-- grep -rn ". $_" /var/www/html/ | grep -i "query|sql|select|where"

-- Herramienta de pentesting etico para escaneo automatico:
-- sqlmap -u "https://miapp.com/login" --data="email=test&password=test" --level=2</code></pre>

<h2>7. Payloads de deteccion para pentesting etico</h2>
<div class="diagram-box">
  <strong>ADVERTENCIA:</strong> estos payloads son para usar UNICAMENTE en entornos de prueba con autorizacion explicita del propietario del sistema. Ejecutarlos sin autorizacion es un delito informatico en la mayoria de paises.
</div>
<pre><code class="language-sql">-- 1. Comilla simple: si la app lanza un error de MySQL, el campo es vulnerable
'

-- 2. Dos comillas seguidas: si la app se recupera, puede ser vulnerable
''

-- 3. Payload booleano: si responde diferente para TRUE vs FALSE, hay blind SQLi
1 AND 1=1
1 AND 1=2

-- 4. Time-based: si la respuesta tarda aprox. 5 segundos, hay SQLi
' AND SLEEP(5) --
1; WAITFOR DELAY '0:0:5' --    -- variante para MSSQL

-- 5. Comentarios SQL: si la query funciona igual, el comentario fue procesado
' --
' #
'/*

-- Senales que indican vulnerabilidad confirmada:
-- Error de MySQL visible en la pagina (Error-based SQLi)
-- Pagina en blanco cuando antes mostraba contenido (Boolean-based)
-- Respuesta que tarda exactamente N segundos (Time-based)
-- Mas resultados de los esperados en una lista (Union-based)</code></pre>

<h2>8. Checklist de seguridad anti-SQLi</h2>
<div class="best-practices">
  <h4>Verificacion completa antes de desplegar a produccion</h4>
  <ol>
    <li><strong>Prepared Statements en el 100% de las queries</strong> que usan datos del usuario, sin excepciones.</li>
    <li>Ningun string del usuario se concatena directamente en una query SQL.</li>
    <li>Para columnas y nombres de tabla dinamicos: usar whitelist estricta en el backend.</li>
    <li>Validar el tipo de dato en el backend antes de cualquier uso en la query.</li>
    <li>El usuario de BD de la app no tiene permisos DROP, CREATE, FILE, ni SUPER.</li>
    <li>Los errores de MySQL no se muestran al usuario final en produccion.</li>
    <li>Los errores se registran en logs del servidor con timestamp y contexto.</li>
    <li>WAF configurado con OWASP Core Rule Set o equivalente de proveedor cloud.</li>
    <li>Busqueda activa de concatenacion SQL en el codigo: revisar cada punto de entrada del usuario.</li>
    <li>Pentesting con sqlmap en entorno de staging antes del lanzamiento.</li>
    <li>Code review dedicado a puntos de entrada del usuario antes de hacer merge.</li>
    <li>Dependencias del framework y drivers de BD actualizados (CVEs parcheados).</li>
    <li>Logs de acceso monitoreados con alertas automaticas para patrones de exploracion.</li>
    <li>Respaldos regulares y probados para recuperacion ante ataques destructivos.</li>
    <li>Capacitacion en seguridad para todos los desarrolladores del equipo al menos una vez al ano.</li>
  </ol>
</div>
`
      },

      {
        id: 'mejores-practicas-seguridad',
        title: 'Buenas Practicas de Seguridad',
        level: 'intermedio',
        content: `
<h2>No almacenes contrasenas en texto plano</h2>
<p>Guardar contrasenas directamente en la base de datos es uno de los errores mas graves. Si la BD se ve comprometida, el atacante tiene acceso inmediato a todas las cuentas. La solucion es usar <strong>hashing criptografico</strong>.</p>

<div class='result-table-wrapper'><table class='result-table'>
  <thead><tr><th>Metodo</th><th>Seguridad</th><th>Recomendacion</th></tr></thead>
  <tbody>
    <tr><td>Texto plano</td><td>Ninguna</td><td>Nunca usar</td></tr>
    <tr><td>MD5 / SHA1</td><td>Muy baja (obsoleto)</td><td>Nunca usar</td></tr>
    <tr><td>SHA-256</td><td>Media (sin salt)</td><td>No recomendado para contrasenas</td></tr>
    <tr><td><strong>bcrypt</strong></td><td>Alta</td><td>Recomendado</td></tr>
    <tr><td><strong>Argon2</strong></td><td>Muy alta</td><td>Recomendado (estandar moderno)</td></tr>
  </tbody>
</table></div>

<div class='info-box'>
  <strong>Nunca implementes tu propio algoritmo de hashing.</strong> Usa bibliotecas probadas: bcrypt, argon2, scrypt. Estas funciones son deliberadamente lentas para dificultar ataques de fuerza bruta.
</div>

<h2>No almacenes informacion sensible sin cifrar</h2>
<p>Numeros de tarjeta de credito, numeros de documento, datos de salud: si debes almacenarlos, cifralos. MySQL ofrece funciones para cifrado simetrico a nivel de columna:</p>

<pre><code class='language-sql'>-- Cifrar datos con AES_ENCRYPT
-- Requiere una clave secreta que NO se guarda en la BD
INSERT INTO empleados_datos_sensibles (id_empleado, numero_documento)
VALUES (1, AES_ENCRYPT('1234567890', 'mi_clave_secreta_256bits'));

-- Descifrar con AES_DECRYPT
SELECT id_empleado,
       AES_DECRYPT(numero_documento, 'mi_clave_secreta_256bits') AS documento
FROM empleados_datos_sensibles
WHERE id_empleado = 1;</code></pre>

<div class='info-box'>
  <strong>Importante:</strong> la clave de cifrado no debe almacenarse en la misma base de datos. Usa variables de entorno o un sistema de gestion de secretos (AWS Secrets Manager, HashiCorp Vault).
</div>

<h2>Auditoria: registra quien hace que</h2>
<p>Un <strong>audit trail</strong> (registro de auditoria) es una tabla donde se registran todas las operaciones importantes: quien modifico que dato, cuando y desde donde. Es fundamental para detectar actividad sospechosa y cumplir regulaciones.</p>

<pre><code class='language-sql'>-- Crear tabla de auditoria para registrar cambios en empleados
CREATE TABLE IF NOT EXISTS audit_log (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    tabla_afectada VARCHAR(50)  NOT NULL,
    operacion     ENUM('INSERT', 'UPDATE', 'DELETE') NOT NULL,
    id_registro   INT          NOT NULL,
    campo_modificado VARCHAR(50),
    valor_anterior TEXT,
    valor_nuevo    TEXT,
    usuario_bd    VARCHAR(100) DEFAULT (CURRENT_USER()),
    fecha_hora    DATETIME     DEFAULT CURRENT_TIMESTAMP,
    ip_conexion   VARCHAR(45)
);

-- Ejemplo: registrar un cambio de salario manualmente
INSERT INTO audit_log (tabla_afectada, operacion, id_registro, campo_modificado, valor_anterior, valor_nuevo)
VALUES ('empleados', 'UPDATE', 5, 'salario', '3500000', '4000000');

-- Consultar el historial de cambios de un empleado
SELECT * FROM audit_log
WHERE tabla_afectada = 'empleados' AND id_registro = 5
ORDER BY fecha_hora DESC;</code></pre>

<h2>Respaldos regulares con pruebas de restauracion</h2>
<p>Un respaldo que nunca se ha probado no es un respaldo confiable. Establece un calendario de backups y prueba periodicamente que puedes restaurar los datos.</p>

<pre><code class='language-sql'>-- Desde la terminal (no dentro de MySQL):
-- Crear un respaldo completo de academia_sql
-- mysqldump -u root -p academia_sql > respaldo_academia_2024-01-15.sql

-- Restaurar un respaldo
-- mysql -u root -p academia_sql < respaldo_academia_2024-01-15.sql

-- Ver el tamano de la base de datos
SELECT table_schema AS 'Base de Datos',
       ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS 'Tamano (MB)'
FROM information_schema.tables
WHERE table_schema = 'academia_sql'
GROUP BY table_schema;</code></pre>

<h2>Mantener MySQL actualizado</h2>
<p>Las actualizaciones de MySQL frecuentemente incluyen parches de seguridad. Usa siempre una version con soporte activo y aplica actualizaciones regularmente, especialmente cuando se anuncian vulnerabilidades criticas.</p>

<h2>Deshabilitar el acceso remoto de root</h2>
<pre><code class='language-sql'>-- Verificar si root tiene acceso remoto
SELECT user, host FROM mysql.user WHERE user = 'root';

-- Asegurarse de que root solo pueda conectarse desde localhost
-- Si existe root@%, eliminarlo:
DROP USER IF EXISTS 'root'@'%';

-- Verificar que root solo existe en localhost
SELECT user, host FROM mysql.user WHERE user = 'root';</code></pre>

<h2>Usar SSL/TLS para las conexiones</h2>
<p>Las conexiones sin cifrar transmiten datos en texto plano por la red. Habilitar SSL/TLS protege la comunicacion entre la aplicacion y la base de datos, especialmente en entornos cloud o redes no confiables.</p>

<pre><code class='language-sql'>-- Verificar si SSL esta habilitado
SHOW VARIABLES LIKE '%ssl%';

-- Verificar si la conexion actual usa SSL
SHOW STATUS LIKE 'Ssl_cipher';

-- Crear usuario que DEBE conectarse con SSL
CREATE USER 'usuario_seguro'@'%' IDENTIFIED BY 'Password!' REQUIRE SSL;</code></pre>

<h2>Checklist de seguridad para MySQL</h2>
<div class='best-practices'>
  <h4>Lista de verificacion de seguridad</h4>
  <ul>
    <li>Root no tiene acceso remoto (solo localhost)</li>
    <li>Cada aplicacion tiene su propio usuario con minimos privilegios</li>
    <li>Las contrasenas son fuertes y se rotan periodicamente</li>
    <li>Las contrasenas de usuarios no se guardan en texto plano</li>
    <li>Los datos sensibles estan cifrados en la BD</li>
    <li>Hay una tabla de auditoria (audit_log) activa</li>
    <li>Los backups se realizan y se prueban regularmente</li>
    <li>MySQL esta en la ultima version estable con soporte</li>
    <li>Las conexiones usan SSL/TLS</li>
    <li>Los mensajes de error de la BD no se muestran al usuario final</li>
    <li>Se usan Prepared Statements en toda la aplicacion</li>
    <li>El puerto de MySQL (3306) no esta expuesto a internet directamente</li>
  </ul>
</div>

<div class='common-errors'>
  <h4>Errores de seguridad frecuentes en proyectos reales</h4>
  <ul>
    <li>Subir credenciales de BD a repositorios publicos en GitHub</li>
    <li>Usar la misma contrasena para la BD de desarrollo y produccion</li>
    <li>No tener backups hasta que ocurre una perdida de datos</li>
    <li>Dejar el puerto 3306 abierto en el firewall a internet</li>
    <li>Compartir el usuario root entre todos los desarrolladores del equipo</li>
  </ul>
</div>
`
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 15: BUENAS PRÁCTICAS
  // ─────────────────────────────────────────────────────────────
  {
    id: 'buenas-practicas',
    title: 'Buenas Prácticas',
    icon: '✅',
    level: 'intermedio',
    description: 'Hábitos y convenciones que hacen tu SQL más legible, eficiente y mantenible.',
    topics: [
      {
        id: 'practicas-generales',
        title: 'Buenas Prácticas Generales',
        level: 'intermedio',
        content: `
<h2>1. Nombres claros y descriptivos</h2>
<pre><code class="language-sql">-- ❌ Difícil de entender
SELECT n, a FROM e WHERE s > 5000000;

-- ✅ Claro y legible
SELECT nombre, apellido FROM empleados WHERE salario > 5000000;</code></pre>

<h2>2. No abusar de SELECT *</h2>
<pre><code class="language-sql">-- ❌ Trae todo (lento, impredecible)
SELECT * FROM ventas;

-- ✅ Solo lo necesario
SELECT venta_id, cliente_id, total, fecha_venta FROM ventas;</code></pre>

<h2>3. Usar alias descriptivos</h2>
<pre><code class="language-sql">-- ❌ Alias genérico o confuso
SELECT COUNT(*) c, SUM(total) s FROM ventas;

-- ✅ Alias descriptivos
SELECT COUNT(*) AS cantidad_ventas, SUM(total) AS ingresos_totales FROM ventas;</code></pre>

<h2>4. Comentar consultas complejas</h2>
<pre><code class="language-sql">-- Obtiene empleados cuyo salario supera el promedio de su departamento
WITH promedio_depto AS (
  SELECT departamento_id, AVG(salario) AS promedio  -- promedio por depto
  FROM empleados
  GROUP BY departamento_id
)
SELECT e.nombre, e.salario, pd.promedio
FROM empleados e
JOIN promedio_depto pd ON e.departamento_id = pd.departamento_id
WHERE e.salario > pd.promedio;  -- solo los que superan el promedio</code></pre>

<h2>5. Usar CTEs para consultas complejas</h2>
<pre><code class="language-sql">-- ❌ Subconsulta anidada difícil de leer
SELECT nombre FROM empleados WHERE salario > (SELECT AVG(salario) FROM empleados WHERE departamento_id = (SELECT departamento_id FROM departamentos WHERE nombre = 'Tecnología'));

-- ✅ CTE clara y legible
WITH dept_tecnologia AS (
  SELECT departamento_id FROM departamentos WHERE nombre = 'Tecnología'
),
promedio_tech AS (
  SELECT AVG(salario) AS promedio FROM empleados
  WHERE departamento_id = (SELECT departamento_id FROM dept_tecnologia)
)
SELECT nombre, salario FROM empleados
WHERE salario > (SELECT promedio FROM promedio_tech);</code></pre>

<h2>6. Usar WHERE en UPDATE y DELETE</h2>
<pre><code class="language-sql">-- ❌ PELIGROSO: actualiza TODOS los registros
UPDATE empleados SET salario = 0;

-- ✅ Solo el empleado indicado
UPDATE empleados SET salario = 5500000 WHERE empleado_id = 1;</code></pre>

<h2>7. Indexar columnas usadas en JOIN y WHERE</h2>
<pre><code class="language-sql">-- Si siempre buscas por email, crea un índice
CREATE INDEX idx_email ON estudiantes(email);

-- Si siempre haces JOIN por esta columna
CREATE INDEX idx_empleado_dept ON empleados(departamento_id);</code></pre>

<h2>8. Validar datos con restricciones</h2>
<pre><code class="language-sql">CREATE TABLE empleados (
  empleado_id INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,       -- no puede ser nulo
  email       VARCHAR(150) NOT NULL UNIQUE, -- único y obligatorio
  salario     DECIMAL(10,2) CHECK (salario >= 0),  -- no negativo
  activo      TINYINT(1) DEFAULT 1         -- activo por defecto
);</code></pre>
        `
      }

    ]
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO 16: ERRORES COMUNES
  // ─────────────────────────────────────────────────────────────
  {
    id: 'errores-comunes',
    title: 'Errores Comunes',
    icon: '⚠️',
    level: 'intermedio',
    description: 'Los errores más frecuentes en SQL y cómo evitarlos.',
    topics: [
      {
        id: 'errores-lista',
        title: 'Los 10 Errores Más Frecuentes',
        level: 'intermedio',
        content: `
<h2>1. Olvidar WHERE en UPDATE o DELETE</h2>
<pre><code class="language-sql">-- ❌ CATÁSTROFE: actualiza todos los registros
DELETE FROM ventas;
UPDATE empleados SET salario = 1000;

-- ✅ Siempre especifica el filtro
DELETE FROM ventas WHERE estado = 'Cancelada' AND fecha_venta < '2022-01-01';
UPDATE empleados SET salario = 5500000 WHERE empleado_id = 7;</code></pre>

<h2>2. Confundir WHERE con HAVING</h2>
<pre><code class="language-sql">-- ❌ No puedes usar función de agregado en WHERE
SELECT departamento_id, COUNT(*) FROM empleados
WHERE COUNT(*) > 2  -- ERROR
GROUP BY departamento_id;

-- ✅ Las funciones de agregado van en HAVING
SELECT departamento_id, COUNT(*) AS empleados FROM empleados
GROUP BY departamento_id
HAVING COUNT(*) > 2;</code></pre>

<h2>3. JOIN sin condición (producto cartesiano)</h2>
<pre><code class="language-sql">-- ❌ Sin condición ON → multiplica TODAS las filas entre sí (producto cartesiano)
SELECT * FROM empleados, departamentos;  -- 15 × 6 = 90 filas inesperadas

-- ✅ Siempre especifica la condición de JOIN
SELECT e.nombre, d.nombre
FROM empleados e
JOIN departamentos d ON e.departamento_id = d.departamento_id;</code></pre>

<h2>4. Confundir INNER JOIN con LEFT JOIN</h2>
<pre><code class="language-sql">-- Si usas INNER JOIN, los cursos sin inscripciones no aparecen
SELECT c.nombre, COUNT(i.inscripcion_id) AS inscritos
FROM cursos c
INNER JOIN inscripciones i ON c.curso_id = i.curso_id  -- pierde cursos vacíos
GROUP BY c.curso_id;

-- Si quieres VER TODOS los cursos aunque estén vacíos:
SELECT c.nombre, COUNT(i.inscripcion_id) AS inscritos
FROM cursos c
LEFT JOIN inscripciones i ON c.curso_id = i.curso_id  -- muestra todos
GROUP BY c.curso_id;</code></pre>

<h2>5. No poner todas las columnas del SELECT en GROUP BY</h2>
<pre><code class="language-sql">-- ❌ ERROR: nombre no está en GROUP BY ni en función de agregado
SELECT nombre, departamento_id, COUNT(*) FROM empleados GROUP BY departamento_id;

-- ✅ Incluye nombre en GROUP BY o quítalo del SELECT
SELECT departamento_id, COUNT(*) FROM empleados GROUP BY departamento_id;</code></pre>

<h2>6. Comparar NULL con = (igual)</h2>
<pre><code class="language-sql">-- ❌ Nunca funciona como esperas: NULL = NULL es FALSO
SELECT * FROM inscripciones WHERE calificacion = NULL;  -- no devuelve nada

-- ✅ Usa IS NULL o IS NOT NULL
SELECT * FROM inscripciones WHERE calificacion IS NULL;</code></pre>

<h2>7. No usar índices en columnas de JOIN frecuente</h2>
<pre><code class="language-sql">-- Agregar índices en columnas que se usan frecuentemente en JOIN o WHERE
CREATE INDEX idx_dept ON empleados(departamento_id);
CREATE INDEX idx_curso ON inscripciones(curso_id);
CREATE INDEX idx_estudiante ON inscripciones(estudiante_id);</code></pre>

<h2>8. Tablas sin llave primaria</h2>
<pre><code class="language-sql">-- ❌ Sin llave primaria: no puedes identificar filas únicas
CREATE TABLE logs (fecha DATE, evento VARCHAR(200));

-- ✅ Siempre define una llave primaria
CREATE TABLE logs (
  log_id  INT AUTO_INCREMENT PRIMARY KEY,
  fecha   DATE,
  evento  VARCHAR(200)
);</code></pre>

<h2>9. Mezclar demasiada información en una tabla</h2>
<pre><code class="language-sql">-- ❌ Todo en una tabla → difícil de mantener
CREATE TABLE pedido (
  id INT PRIMARY KEY,
  cliente_nombre VARCHAR(100),
  cliente_email VARCHAR(150),
  producto_nombre VARCHAR(200),
  producto_precio DECIMAL(10,2)
);

-- ✅ Tablas separadas + llaves foráneas (normalización)
-- tabla clientes + tabla productos + tabla pedidos con FKs</code></pre>

<h2>10. Agrupar mal con GROUP BY</h2>
<pre><code class="language-sql">-- Recuerda: GROUP BY agrupa. Si quieres condición sobre el grupo, usa HAVING.
-- Si quieres filtrar ANTES de agrupar, usa WHERE.

-- Ejemplo correcto: empleados activos, agrupados por departamento, solo los que tienen más de 2
SELECT departamento_id, COUNT(*) AS empleados
FROM empleados
WHERE activo = 1           -- filtra ANTES de agrupar
GROUP BY departamento_id
HAVING COUNT(*) > 2;       -- filtra el GRUPO</code></pre>
        `
      }

    ]
  }

];

// Exportar para uso global
if (typeof module !== 'undefined') module.exports = { MODULES };

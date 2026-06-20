// =============================================================
//  EJERCICIOS DE PRÁCTICA — academia_sql
//  Originalmente basados en ejercicios del curso (NetflixDB)
//  Adaptados para academia_sql
// =============================================================

const EXERCISES = [
  // ─────────────── BÁSICO ───────────────
  {
    id: 'ex-select-1',
    title: 'SELECT simple',
    level: 'basico',
    topic: 'SELECT',
    description: 'Obtén todos los registros de la tabla <code>estudiantes</code>.',
    hint: 'Usa <code>SELECT * FROM nombre_tabla</code> para seleccionar todas las columnas.',
    solution: `SELECT * FROM estudiantes;`,
    explanation: '<code>SELECT *</code> trae todas las columnas. <code>FROM estudiantes</code> indica de qué tabla. El resultado muestra los 15 estudiantes con todos sus datos.'
  },
  {
    id: 'ex-select-2',
    title: 'SELECT columnas específicas',
    level: 'basico',
    topic: 'SELECT',
    description: 'Selecciona el <code>nombre</code>, <code>apellido</code> y <code>carrera</code> de todos los estudiantes.',
    hint: 'Lista las columnas separadas por comas después del SELECT.',
    solution: `SELECT nombre, apellido, carrera\nFROM estudiantes;`,
    explanation: 'Al especificar las columnas, solo se traen esos datos. Es más eficiente que SELECT *.'
  },
  {
    id: 'ex-where-1',
    title: 'Filtrar con WHERE',
    level: 'basico',
    topic: 'WHERE',
    description: 'Obtén todos los registros de la tabla <code>cursos</code> donde el <code>nivel</code> sea <code>\'Básico\'</code>.',
    hint: 'Usa <code>WHERE columna = \'valor\'</code> para filtrar texto.',
    solution: `SELECT * FROM cursos\nWHERE nivel = 'Básico';`,
    explanation: 'WHERE filtra filas antes de mostrar el resultado. Solo aparecen cursos con nivel exactamente igual a \'Básico\'.'
  },
  {
    id: 'ex-operadores-1',
    title: 'Operadores de comparación',
    level: 'basico',
    topic: 'Operadores',
    description: 'Selecciona el <code>nombre</code> y <code>precio</code> de los cursos cuyo precio sea mayor a <code>150000</code>.',
    hint: 'Usa el operador <code>&gt;</code> en el WHERE.',
    solution: `SELECT nombre, precio\nFROM cursos\nWHERE precio > 150000;`,
    explanation: 'El operador > filtra solo los cursos con precio estrictamente mayor a 150000.'
  },
  {
    id: 'ex-logicos-1',
    title: 'Operadores lógicos AND, OR',
    level: 'basico',
    topic: 'AND OR NOT',
    description: 'Selecciona todas las columnas de los empleados cuyo <code>departamento_id</code> sea <code>1</code> (Tecnología) <strong>o</strong> cuyo <code>salario</code> sea mayor a <code>5000000</code>.',
    hint: 'Usa el operador <code>OR</code> para combinar dos condiciones.',
    solution: `SELECT * FROM empleados\nWHERE departamento_id = 1 OR salario > 5000000;`,
    explanation: 'OR devuelve filas donde al menos UNA de las condiciones es verdadera. Un empleado puede aparecer si cumple cualquiera de las dos condiciones.'
  },
  {
    id: 'ex-like-1',
    title: 'Búsqueda con LIKE',
    level: 'basico',
    topic: 'LIKE',
    description: 'Selecciona solo la columna <code>nombre</code> de la tabla <code>cursos</code> que contengan la palabra <code>\'Python\'</code> en su nombre.',
    hint: 'Usa <code>LIKE \'%Python%\'</code> con % al inicio y al final para buscar en cualquier posición.',
    solution: `SELECT nombre FROM cursos\nWHERE nombre LIKE '%Python%';`,
    explanation: 'El % al principio busca cualquier texto antes de "Python", y el % al final busca cualquier texto después.'
  },
  {
    id: 'ex-in-1',
    title: 'IN / NOT IN',
    level: 'basico',
    topic: 'IN NOT IN',
    description: 'Selecciona todas las columnas de <code>estudiantes</code> excluyendo los que sean de <code>\'Bogotá\'</code> o <code>\'Medellín\'</code>.',
    hint: 'Usa <code>NOT IN (\'valor1\', \'valor2\')</code>.',
    solution: `SELECT * FROM estudiantes\nWHERE ciudad NOT IN ('Bogotá', 'Medellín');`,
    explanation: 'NOT IN excluye todos los registros cuyos valores coincidan con los de la lista.'
  },
  {
    id: 'ex-distinct-1',
    title: 'DISTINCT',
    level: 'basico',
    topic: 'DISTINCT',
    description: 'Obtén todos los valores únicos de <code>nivel</code> de la tabla <code>cursos</code>.',
    hint: 'Usa <code>SELECT DISTINCT columna FROM tabla</code>.',
    solution: `SELECT DISTINCT nivel FROM cursos;`,
    explanation: 'DISTINCT elimina los duplicados. Aunque hay 15 cursos, solo existen 3 niveles únicos: Básico, Intermedio y Avanzado.'
  },
  {
    id: 'ex-orderby-1',
    title: 'ORDER BY',
    level: 'basico',
    topic: 'ORDER BY',
    description: 'Selecciona el <code>nombre</code> y <code>salario</code> de todos los empleados, ordenados de mayor a menor salario.',
    hint: 'Usa <code>ORDER BY salario DESC</code>.',
    solution: `SELECT nombre, apellido, salario\nFROM empleados\nORDER BY salario DESC;`,
    explanation: 'DESC ordena de mayor a menor. ASC (o sin especificar) ordena de menor a mayor.'
  },
  {
    id: 'ex-limit-1',
    title: 'LIMIT',
    level: 'basico',
    topic: 'LIMIT',
    description: 'Selecciona el <code>nombre</code> de los primeros 5 estudiantes de la tabla <code>estudiantes</code>.',
    hint: 'Usa <code>LIMIT 5</code> al final de la consulta.',
    solution: `SELECT nombre FROM estudiantes LIMIT 5;`,
    explanation: 'LIMIT restringe el número de filas devueltas. Útil para ver muestras de datos o paginación.'
  },

  // ─────────────── INTERMEDIO ───────────────
  {
    id: 'ex-agg-1',
    title: 'Funciones de agregado',
    level: 'intermedio',
    topic: 'Funciones de Agregado',
    description: 'Calcula el <strong>total acumulado de ventas</strong> (suma de <code>total</code>) de la tabla <code>ventas</code>.',
    hint: 'Usa la función <code>SUM()</code>.',
    solution: `SELECT SUM(total) AS total_ingresos\nFROM ventas;`,
    explanation: 'SUM() suma todos los valores de la columna. AS total_ingresos le da un nombre descriptivo al resultado.'
  },
  {
    id: 'ex-groupby-1',
    title: 'GROUP BY',
    level: 'intermedio',
    topic: 'GROUP BY',
    description: 'Cuenta cuántos <code>cursos</code> hay de cada <code>nivel</code> y ordena los resultados de forma ascendente por nivel.',
    hint: 'Usa <code>COUNT(*)</code> y <code>GROUP BY nivel</code>.',
    solution: `SELECT nivel, COUNT(*) AS cantidad_cursos\nFROM cursos\nGROUP BY nivel\nORDER BY nivel ASC;`,
    explanation: 'GROUP BY agrupa las filas por nivel. COUNT(*) cuenta cuántos hay en cada grupo.'
  },
  {
    id: 'ex-having-1',
    title: 'HAVING',
    level: 'intermedio',
    topic: 'HAVING',
    description: 'Muestra los departamentos que tienen <strong>más de 2 empleados</strong> usando HAVING.',
    hint: 'Agrupa por departamento_id y filtra con HAVING COUNT(*) > 2.',
    solution: `SELECT departamento_id, COUNT(*) AS empleados\nFROM empleados\nGROUP BY departamento_id\nHAVING COUNT(*) > 2;`,
    explanation: 'HAVING filtra grupos (no filas). Se usa DESPUÉS del GROUP BY. No puedes usar COUNT(*) en WHERE.'
  },
  {
    id: 'ex-innerjoin-1',
    title: 'INNER JOIN básico',
    level: 'intermedio',
    topic: 'INNER JOIN',
    description: 'Obtén el <code>nombre</code> del empleado, su <code>cargo</code> y el <code>nombre</code> del departamento al que pertenece.',
    hint: 'Haz INNER JOIN entre empleados y departamentos usando departamento_id.',
    solution: `SELECT e.nombre, e.apellido, e.cargo, d.nombre AS departamento\nFROM empleados e\nINNER JOIN departamentos d ON e.departamento_id = d.departamento_id;`,
    explanation: 'INNER JOIN une filas donde la condición ON es verdadera. Los alias e y d evitan ambigüedades cuando las dos tablas tienen columnas con el mismo nombre.'
  },
  {
    id: 'ex-innerjoin-2',
    title: 'INNER JOIN múltiple',
    level: 'intermedio',
    topic: 'INNER JOIN',
    description: 'Obtén el nombre del estudiante, el nombre del curso y su calificación. Usa la tabla <code>inscripciones</code> como tabla de unión.',
    hint: 'Necesitas INNER JOIN con inscripciones → estudiantes y inscripciones → cursos.',
    solution: `SELECT e.nombre, e.apellido, c.nombre AS curso, i.calificacion\nFROM inscripciones i\nINNER JOIN estudiantes e ON i.estudiante_id = e.estudiante_id\nINNER JOIN cursos c ON i.curso_id = c.curso_id\nWHERE i.calificacion IS NOT NULL\nORDER BY i.calificacion DESC;`,
    explanation: 'Cuando la relación es N:M (estudiantes-cursos), siempre pasas por la tabla intermedia (inscripciones). Encadenas dos JOINs.'
  },
  {
    id: 'ex-leftjoin-1',
    title: 'LEFT JOIN',
    level: 'intermedio',
    topic: 'LEFT JOIN',
    description: 'Muestra todos los cursos con el nombre del profesor que los imparte. Si un curso no tiene profesor asignado, también debe aparecer.',
    hint: 'Usa LEFT JOIN para que aparezcan todos los cursos.',
    solution: `SELECT c.nombre AS curso, c.nivel, c.precio,\n       CONCAT(p.nombre, ' ', p.apellido) AS profesor\nFROM cursos c\nLEFT JOIN profesores p ON c.profesor_id = p.profesor_id\nORDER BY c.nombre;`,
    explanation: 'LEFT JOIN garantiza que todos los cursos aparezcan aunque no tengan profesor. El profesor saldrá como NULL si no tiene ninguno asignado.'
  },
  {
    id: 'ex-union-1',
    title: 'UNION',
    level: 'intermedio',
    topic: 'UNION',
    description: 'Crea una lista unificada de <code>email</code>s de <code>estudiantes</code> y <code>clientes</code>, sin duplicados, añadiendo una columna <code>tipo</code>.',
    hint: 'Usa UNION para eliminar duplicados. Añade una columna de texto fija en cada SELECT.',
    solution: `SELECT email, 'Estudiante' AS tipo FROM estudiantes\nUNION\nSELECT email, 'Cliente' AS tipo FROM clientes\nORDER BY email;`,
    explanation: 'UNION combina resultados de dos SELECTs eliminando duplicados. Ambos SELECTs deben tener el mismo número de columnas.'
  },
  {
    id: 'ex-case-1',
    title: 'CASE',
    level: 'intermedio',
    topic: 'CASE',
    description: 'Selecciona el <code>nombre</code> y <code>precio</code> de todos los cursos y añade una columna llamada <code>categoria_precio</code> que diga: "Económico" si precio < 90000, "Estándar" si está entre 90000 y 149999, y "Premium" si es 150000 o más.',
    hint: 'Usa CASE WHEN ... THEN ... WHEN ... THEN ... ELSE ... END.',
    solution: `SELECT nombre, precio,\n  CASE\n    WHEN precio < 90000  THEN 'Económico'\n    WHEN precio < 150000 THEN 'Estándar'\n    ELSE 'Premium'\n  END AS categoria_precio\nFROM cursos\nORDER BY precio;`,
    explanation: 'CASE evalúa las condiciones en orden. En cuanto una es verdadera, devuelve ese valor y no evalúa las siguientes.'
  },
  {
    id: 'ex-cast-1',
    title: 'CAST',
    level: 'intermedio',
    topic: 'CAST',
    description: 'Selecciona el <code>nombre</code> del curso y el <code>precio</code> convertido a texto (tipo CHAR) con el alias <code>precio_texto</code>.',
    hint: 'Usa <code>CAST(columna AS CHAR)</code>.',
    solution: `SELECT nombre, CAST(precio AS CHAR) AS precio_texto\nFROM cursos;`,
    explanation: 'CAST convierte el tipo de dato. Aquí convierte un número DECIMAL a texto CHAR. Útil para concatenar números con texto.'
  },
  {
    id: 'ex-upper-1',
    title: 'UPPER',
    level: 'intermedio',
    topic: 'UPPER',
    description: 'Muestra el nombre de todos los empleados en MAYÚSCULAS con el alias <code>nombre_mayusculas</code>.',
    hint: 'Usa <code>UPPER(columna)</code>.',
    solution: `SELECT UPPER(nombre) AS nombre_mayusculas FROM empleados;`,
    explanation: 'UPPER convierte todo el texto a mayúsculas. LOWER lo convierte a minúsculas.'
  },
  {
    id: 'ex-substr-1',
    title: 'SUBSTR',
    level: 'intermedio',
    topic: 'SUBSTR',
    description: 'Extrae los primeros 3 caracteres del nombre de cada curso con el alias <code>inicio_nombre</code>.',
    hint: 'SUBSTR(texto, posicion_inicio, longitud). Las posiciones empiezan en 1.',
    solution: `SELECT nombre, SUBSTR(nombre, 1, 3) AS inicio_nombre\nFROM cursos;`,
    explanation: 'SUBSTR(nombre, 1, 3) extrae desde la posición 1 (inicio) hasta 3 caracteres de longitud.'
  },

  // ─────────────── AVANZADO ───────────────
  {
    id: 'ex-subquery-1',
    title: 'Subconsulta simple',
    level: 'avanzado',
    topic: 'Subconsultas',
    description: 'Lista los nombres y apellidos de los empleados cuyo salario es mayor al <strong>salario promedio</strong> de toda la empresa.',
    hint: 'Usa una subconsulta con AVG(salario) dentro del WHERE.',
    solution: `SELECT nombre, apellido, salario\nFROM empleados\nWHERE salario > (SELECT AVG(salario) FROM empleados)\nORDER BY salario DESC;`,
    explanation: 'La subconsulta (SELECT AVG(salario) FROM empleados) se ejecuta primero y devuelve un único número. Luego la consulta principal filtra con ese valor.'
  },
  {
    id: 'ex-subquery-2',
    title: 'Subconsulta con IN',
    level: 'avanzado',
    topic: 'Subconsultas',
    description: 'Obtén los nombres de los cursos en los que se ha inscrito <strong>al menos un estudiante</strong> de Bogotá.',
    hint: 'Usa IN con una subconsulta que obtenga los estudiante_id de Bogotá, luego los curso_id de inscripciones.',
    solution: `SELECT DISTINCT nombre\nFROM cursos\nWHERE curso_id IN (\n  SELECT curso_id\n  FROM inscripciones\n  WHERE estudiante_id IN (\n    SELECT estudiante_id\n    FROM estudiantes\n    WHERE ciudad = 'Bogotá'\n  )\n);`,
    explanation: 'Subconsultas anidadas: primero encuentra estudiantes de Bogotá, luego sus cursos, luego los nombres de esos cursos.'
  },
  {
    id: 'ex-cte-1',
    title: 'CTE básica',
    level: 'avanzado',
    topic: 'CTE',
    description: 'Usando una CTE, obtén la <strong>fecha de la inscripción más reciente</strong> de cada estudiante y muestra el nombre del estudiante y esa fecha.',
    hint: 'Define la CTE con MAX(fecha_inscripcion) agrupado por estudiante_id, luego haz JOIN con estudiantes.',
    solution: `WITH ultima_inscripcion AS (\n  SELECT estudiante_id, MAX(fecha_inscripcion) AS ultima_fecha\n  FROM inscripciones\n  GROUP BY estudiante_id\n)\nSELECT e.nombre, e.apellido, ui.ultima_fecha\nFROM estudiantes e\nJOIN ultima_inscripcion ui ON e.estudiante_id = ui.estudiante_id\nORDER BY ui.ultima_fecha DESC;`,
    explanation: 'La CTE calcula la fecha más reciente por estudiante. Luego el SELECT principal la une con la tabla estudiantes para obtener los nombres.'
  },
  {
    id: 'ex-cte-2',
    title: 'CTE encadenada',
    level: 'avanzado',
    topic: 'CTE',
    description: 'Usando múltiples CTEs: primero calcula el <strong>total vendido por empleado</strong>, luego muestra solo los que superaron <strong>1.000.000</strong> en ventas, con el nombre completo del empleado.',
    hint: 'Usa dos CTEs: una para total por empleado_id, otra para filtrar > 1000000.',
    solution: `WITH ventas_empleado AS (\n  SELECT empleado_id, COUNT(*) AS num_ventas, SUM(total) AS total_ventas\n  FROM ventas\n  WHERE estado = 'Pagada'\n  GROUP BY empleado_id\n),\nvendedores_top AS (\n  SELECT empleado_id, total_ventas\n  FROM ventas_empleado\n  WHERE total_ventas > 1000000\n)\nSELECT CONCAT(e.nombre, ' ', e.apellido) AS vendedor,\n       vt.total_ventas\nFROM empleados e\nJOIN vendedores_top vt ON e.empleado_id = vt.empleado_id\nORDER BY vt.total_ventas DESC;`,
    explanation: 'Las CTEs se pueden encadenar: la segunda CTE puede referenciar a la primera. Esto hace la consulta más legible que subconsultas anidadas.'
  },
  {
    id: 'ex-rownumber-1',
    title: 'ROW_NUMBER',
    level: 'avanzado',
    topic: 'ROW_NUMBER',
    description: 'Asigna un número secuencial a cada curso basado en su precio (del más caro al más barato). La nueva columna se llama <code>clasificacion</code>.',
    hint: 'Usa ROW_NUMBER() OVER (ORDER BY precio DESC).',
    solution: `SELECT\n  nombre,\n  precio,\n  ROW_NUMBER() OVER (ORDER BY precio DESC) AS clasificacion\nFROM cursos;`,
    explanation: 'ROW_NUMBER asigna números únicos. Si dos cursos tienen el mismo precio, cada uno recibirá un número diferente (el orden entre ellos puede variar).'
  },
  {
    id: 'ex-rank-1',
    title: 'RANK',
    level: 'avanzado',
    topic: 'RANK',
    description: 'Crea un ranking de empleados por salario. Los empleados con el mismo salario deben compartir el mismo rango. La columna se llama <code>ranking_salario</code>.',
    hint: 'Usa RANK() OVER (ORDER BY salario DESC). Los empates comparten rango y el siguiente número se salta.',
    solution: `SELECT\n  nombre,\n  apellido,\n  salario,\n  RANK() OVER (ORDER BY salario DESC) AS ranking_salario\nFROM empleados\nORDER BY ranking_salario;`,
    explanation: 'RANK da el mismo número a los empates y luego salta al siguiente número disponible. Si dos empleados son #3, el siguiente es #5.'
  },
  {
    id: 'ex-denserank-1',
    title: 'DENSE_RANK',
    level: 'avanzado',
    topic: 'DENSE_RANK',
    description: 'Crea un ranking de cursos por precio usando DENSE_RANK. Los cursos con el mismo precio comparten rango y los rangos siguen una secuencia continua sin saltos. Columna: <code>ranking_continuo</code>.',
    hint: 'Usa DENSE_RANK() OVER (ORDER BY precio DESC). A diferencia de RANK, no salta números.',
    solution: `SELECT\n  nombre,\n  precio,\n  DENSE_RANK() OVER (ORDER BY precio DESC) AS ranking_continuo\nFROM cursos\nORDER BY ranking_continuo;`,
    explanation: 'DENSE_RANK es como RANK pero sin saltos. Si dos cursos son #3, el siguiente es #4 (no #5 como en RANK).'
  },
  {
    id: 'ex-partitionby-1',
    title: 'PARTITION BY',
    level: 'avanzado',
    topic: 'PARTITION BY',
    description: 'Asigna un ranking de calificación a cada estudiante <strong>dentro de cada curso</strong> (no global). Columna: <code>ranking_en_curso</code>. Usa la tabla <code>inscripciones</code>, filtra donde calificacion IS NOT NULL.',
    hint: 'Usa RANK() OVER (PARTITION BY curso_id ORDER BY calificacion DESC).',
    solution: `SELECT\n  curso_id,\n  estudiante_id,\n  calificacion,\n  RANK() OVER (\n    PARTITION BY curso_id\n    ORDER BY calificacion DESC\n  ) AS ranking_en_curso\nFROM inscripciones\nWHERE calificacion IS NOT NULL\nORDER BY curso_id, ranking_en_curso;`,
    explanation: 'PARTITION BY reinicia el ranking en cada grupo (cada curso). Sin PARTITION BY el ranking sería global para todos los cursos mezclados.'
  }
];

// Exportar para uso global
if (typeof module !== 'undefined') module.exports = { EXERCISES };

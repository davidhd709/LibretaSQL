# 📓 Libreta SQL — Bases de Datos Relacionales

Plataforma personal de aprendizaje sobre SQL y Bases de Datos Relacionales. Incluye teoría, ejemplos, ejercicios prácticos y la base de datos `academia_sql` para practicar consultas reales.

---

## 🗂️ Estructura del proyecto

```
SQLApuntes/
├── index.html                  ← Página principal (abre esto)
├── README.md
│
├── assets/
│   ├── css/
│   │   └── styles.css          ← Diseño completo de la plataforma
│   └── js/
│       └── app.js              ← Lógica de navegación, búsqueda y renderizado
│
├── data/
│   ├── topics.js               ← Todo el contenido educativo (módulos y temas)
│   └── exercises.js            ← Ejercicios de práctica con soluciones
│
├── database/
│   └── academia_sql.sql        ← Script completo de la base de datos de práctica
│
└── pages/
    └── originales/             ← Archivos HTML originales del curso (conservados)
```

---

## 🚀 Cómo abrir la web

1. Abre la carpeta `SQLApuntes/` en tu explorador de archivos.
2. Haz doble clic en `index.html`.
3. Se abrirá directamente en tu navegador web.
4. No se requiere servidor, Node.js ni ninguna instalación.

> **Recomendación:** Usa Google Chrome o Firefox para la mejor experiencia.

---

## 🗄️ Cómo importar la base de datos en MySQL Workbench

### Paso 1 — Abrir el script
1. Abre **MySQL Workbench** y conéctate a tu servidor local (localhost, puerto 3306).
2. Ve a **File → Open SQL Script**.
3. Navega hasta la carpeta `database/` y selecciona `academia_sql.sql`.
4. Haz clic en **Open**.

### Paso 2 — Ejecutar el script
1. Presiona el botón **⚡ Execute** (el rayo) o usa `Ctrl + Shift + Enter`.
2. Espera a que finalice. Verás mensajes de éxito en la pestaña **Action Output**.

### Paso 3 — Verificar
```sql
USE academia_sql;
SHOW TABLES;
SELECT COUNT(*) FROM estudiantes;
SELECT COUNT(*) FROM ventas;
```

### Tablas incluidas
| Tabla | Filas aprox. |
|---|---|
| departamentos | 6 |
| empleados | 15 |
| categorias | 7 |
| profesores | 7 |
| cursos | 15 |
| estudiantes | 15 |
| inscripciones | 30 |
| clientes | 10 |
| productos | 15 |
| ventas | 25 |
| detalle_ventas | 45 |

---

## 🏋️ Cómo usar los ejercicios

1. En la web, haz clic en **"Ejercicios de Práctica"** en el menú lateral o en la tarjeta del módulo.
2. Filtra por nivel: **Básico**, **Intermedio** o **Avanzado**.
3. Lee el enunciado de cada ejercicio.
4. Si necesitas ayuda, haz clic en **"💡 Pista"**.
5. Cuando tengas tu respuesta, haz clic en **"👁️ Ver solución"** para compararla.
6. Copia el código con el botón **📋 Copiar** y pruébalo en MySQL Workbench.

---

## 📚 Módulos de contenido

| Módulo | Nivel | Temas |
|---|---|---|
| 1. Fundamentos de BD | Básico | ¿Qué es SQL?, SGBD, MySQL, Componentes |
| 2. Modelo Relacional | Básico | Llaves, Relaciones, Cardinalidad |
| 3. Normalización | Intermedio | 1FN, 2FN, 3FN |
| 4. Base de Datos de Práctica | Básico | Documentación de academia_sql |
| 5. SQL Básico | Básico | SELECT, WHERE, LIKE, IN, ORDER BY, LIMIT |
| 6. SQL Intermedio | Intermedio | GROUP BY, HAVING, JOINs, UNION, CASE, CAST |
| 7. SQL Avanzado | Avanzado | Subconsultas, CTEs, Window Functions |
| 8. Buenas Prácticas | Intermedio | Convenciones y recomendaciones |
| 9. Errores Comunes | Intermedio | Los 10 errores más frecuentes |

---

## ✨ Funcionalidades de la web

- 🔍 **Buscador** de temas en tiempo real
- 🌙 **Modo oscuro / claro** (se guarda automáticamente)
- 📋 **Botón para copiar** código SQL en un clic
- 🏋️ **Ejercicios con solución oculta** (pista + solución)
- ⭐ **Sistema de favoritos** guardado en el navegador
- 📈 **Progreso de lectura** guardado automáticamente
- 🕐 **Últimos temas vistos** en la página de inicio
- 📱 **Diseño responsive** para móvil, tablet y escritorio
- 🎨 **Resaltado de sintaxis SQL** en todos los bloques de código
- 🧭 **Navegación entre temas** (anterior / siguiente)

---

## 🛠️ Próximas mejoras recomendadas

- [ ] Simulador SQL en el navegador (usando sql.js para ejecutar consultas reales)
- [ ] Módulo de DDL: CREATE TABLE, ALTER TABLE, DROP
- [ ] Módulo de DML: INSERT, UPDATE, DELETE con precauciones
- [ ] Módulo de Transacciones: BEGIN, COMMIT, ROLLBACK
- [ ] Diagramas ER interactivos (SVG o canvas)
- [ ] Sistema de progreso con porcentaje por módulo
- [ ] Exportar apuntes personales a PDF
- [ ] Integración con ejercicios de la base de datos NetflixDB original
- [ ] Módulo de Performance: índices, EXPLAIN, optimización
- [ ] Módulo de PostgreSQL: diferencias con MySQL

---

## 📝 Créditos

- Contenido original: ejercicios del curso de SQL (NetflixDB)
- Base de datos de práctica: `academia_sql` (diseñada para este proyecto)
- Diseño y desarrollo: plataforma web estática con HTML, CSS y JavaScript puro

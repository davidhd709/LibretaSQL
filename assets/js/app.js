/* ============================================================
   LIBRETA SQL — Aplicación principal
   ============================================================ */

'use strict';

// ── Estado global ────────────────────────────────────────────
const STATE = {
  currentTopicId: null,
  favorites: JSON.parse(localStorage.getItem('sql-favorites') || '[]'),
  recentTopics: JSON.parse(localStorage.getItem('sql-recent') || '[]'),
  completedTopics: JSON.parse(localStorage.getItem('sql-completed') || '[]'),
  theme: localStorage.getItem('sql-theme') || 'light',
  sidebarOpen: false,
};

// ── SQL Lab — base de datos en memoria ──────────────────────
let LAB_DB = null;
let LAB_READY = false;

// ── Índice plano de todos los temas ─────────────────────────
let TOPIC_INDEX = [];

function buildIndex() {
  TOPIC_INDEX = [];
  MODULES.forEach(mod => {
    mod.topics.forEach(topic => {
      TOPIC_INDEX.push({
        ...topic,
        moduleId: mod.id,
        moduleTitle: mod.title,
        moduleIcon: mod.icon,
      });
    });
  });
}

// ── Init ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildIndex();
  applyTheme(STATE.theme);
  buildSidebar();
  initSearch();
  initThemeToggle();
  initMobileMenu();
  routeFromHash();

  window.addEventListener('hashchange', routeFromHash);
});

// ── Router (hash-based) ──────────────────────────────────────
function routeFromHash() {
  const hash = window.location.hash.replace('#', '');
  if (!hash || hash === 'home') {
    renderHome();
  } else if (hash === 'practica') {
    renderPracticePage();
  } else if (hash === 'lab') {
    renderLabPage();
  } else if (hash.startsWith('basededatos')) {
    renderDbPage();
  } else {
    const topic = TOPIC_INDEX.find(t => t.id === hash);
    if (topic) renderTopic(topic);
    else renderHome();
  }
}

function navigate(id) {
  window.location.hash = id;
}

// ── Theme ────────────────────────────────────────────────────
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('btn-theme');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function initThemeToggle() {
  const btn = document.getElementById('btn-theme');
  btn.addEventListener('click', () => {
    STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('sql-theme', STATE.theme);
    applyTheme(STATE.theme);
  });
}

// ── Sidebar ──────────────────────────────────────────────────
function buildSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = '';

  const homeLink = createEl('a', {
    class: 'sidebar-link',
    href: '#home',
    onclick: () => closeSidebar(),
  }, `<span class="sl-icon">🏠</span> Inicio`);
  const homeSection = createEl('div', { class: 'sidebar-section' }, homeLink.outerHTML);

  const practiceLink = createEl('a', {
    class: 'sidebar-link',
    href: '#practica',
    onclick: () => closeSidebar(),
  }, `<span class="sl-icon">🏋️</span> Ejercicios de Práctica`);
  homeSection.innerHTML += practiceLink.outerHTML;

  const labLink = createEl('a', {
    class: 'sidebar-link',
    href: '#lab',
    onclick: () => closeSidebar(),
  }, `<span class="sl-icon">⚗️</span> Laboratorio SQL`);
  homeSection.innerHTML += labLink.outerHTML;
  sidebar.appendChild(homeSection);

  MODULES.forEach(mod => {
    const section = document.createElement('div');
    section.className = 'sidebar-section';

    const header = document.createElement('div');
    header.className = 'sidebar-module-header';
    header.innerHTML = `
      <span>${mod.icon}</span>
      <span>${mod.title}</span>
      <span class="smh-arrow">▶</span>
    `;

    const topicsContainer = document.createElement('div');
    topicsContainer.className = 'sidebar-topics';
    topicsContainer.id = `sidebar-mod-${mod.id}`;

    mod.topics.forEach(topic => {
      const link = document.createElement('a');
      link.className = 'sidebar-link';
      link.setAttribute('data-topic-id', topic.id);
      link.href = `#${topic.id}`;
      link.innerHTML = `
        <span class="sl-icon"></span>
        <span>${topic.title}</span>
      `;
      link.addEventListener('click', () => {
        closeSidebar();
        setActiveSidebarLink(topic.id);
      });
      topicsContainer.appendChild(link);
    });

    header.addEventListener('click', () => {
      header.classList.toggle('open');
      topicsContainer.classList.toggle('open');
    });

    section.appendChild(header);
    section.appendChild(topicsContainer);
    sidebar.appendChild(section);
  });
}

function setActiveSidebarLink(topicId) {
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  const active = document.querySelector(`[data-topic-id="${topicId}"]`);
  if (active) {
    active.classList.add('active');
    // open parent module
    const parent = active.closest('.sidebar-topics');
    if (parent) {
      parent.classList.add('open');
      const header = parent.previousElementSibling;
      if (header) header.classList.add('open');
    }
  }
}

// ── Mobile menu ──────────────────────────────────────────────
function initMobileMenu() {
  const btn = document.getElementById('btn-menu');
  const overlay = document.getElementById('sidebar-overlay');

  btn.addEventListener('click', () => {
    STATE.sidebarOpen = !STATE.sidebarOpen;
    document.getElementById('sidebar').classList.toggle('open', STATE.sidebarOpen);
    overlay.classList.toggle('visible', STATE.sidebarOpen);
  });

  overlay.addEventListener('click', closeSidebar);
}

function closeSidebar() {
  STATE.sidebarOpen = false;
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('visible');
}

// ── Search ───────────────────────────────────────────────────
function initSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { results.classList.remove('visible'); return; }

    const matches = TOPIC_INDEX.filter(t =>
      t.title.toLowerCase().includes(q) ||
      t.moduleTitle.toLowerCase().includes(q) ||
      (t.content && t.content.toLowerCase().includes(q))
    ).slice(0, 8);

    if (!matches.length) { results.classList.remove('visible'); return; }

    results.innerHTML = matches.map(t => `
      <div class="search-result-item" onclick="navigate('${t.id}');document.getElementById('search-input').value='';document.getElementById('search-results').classList.remove('visible')">
        <span class="badge badge-${t.level}">${t.level}</span>
        <div>
          <div style="font-weight:600;font-size:.85rem">${highlight(t.title, q)}</div>
          <div style="font-size:.75rem;color:var(--color-text-muted)">${t.moduleIcon} ${t.moduleTitle}</div>
        </div>
      </div>
    `).join('');

    results.classList.add('visible');
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('#search-wrapper')) results.classList.remove('visible');
  });
}

function highlight(text, query) {
  const re = new RegExp(`(${escapeRe(query)})`, 'gi');
  return text.replace(re, '<mark style="background:#FEF08A;color:#1E293B;border-radius:2px;padding:0 2px">$1</mark>');
}

function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

// ── Recent topics ────────────────────────────────────────────
function addToRecent(topicId) {
  STATE.recentTopics = [topicId, ...STATE.recentTopics.filter(id => id !== topicId)].slice(0, 8);
  localStorage.setItem('sql-recent', JSON.stringify(STATE.recentTopics));
}

// ── Favorites ────────────────────────────────────────────────
function toggleFavorite(topicId) {
  if (STATE.favorites.includes(topicId)) {
    STATE.favorites = STATE.favorites.filter(id => id !== topicId);
  } else {
    STATE.favorites.push(topicId);
  }
  localStorage.setItem('sql-favorites', JSON.stringify(STATE.favorites));
  const btn = document.querySelector('.btn-fav');
  if (btn) btn.classList.toggle('active', STATE.favorites.includes(topicId));
}

// ── Mark completed ───────────────────────────────────────────
function markCompleted(topicId) {
  if (!STATE.completedTopics.includes(topicId)) {
    STATE.completedTopics.push(topicId);
    localStorage.setItem('sql-completed', JSON.stringify(STATE.completedTopics));
  }
}

// ── HOME PAGE ────────────────────────────────────────────────
function renderHome() {
  STATE.currentTopicId = null;
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  const homeLink = document.querySelector('a[href="#home"]');
  if (homeLink) homeLink.classList.add('active');

  const total = TOPIC_INDEX.length;
  const completed = STATE.completedTopics.length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  const recentHtml = STATE.recentTopics.length
    ? STATE.recentTopics.map(id => {
        const t = TOPIC_INDEX.find(x => x.id === id);
        return t ? `<span class="recent-chip" onclick="navigate('${t.id}')">${t.moduleIcon} ${t.title}</span>` : '';
      }).join('')
    : '<span style="color:var(--color-text-muted);font-size:.85rem">Aún no has visitado ningún tema.</span>';

  setContent(`
    <div class="page-enter">
      <div id="home-hero">
        <h1>📓 Libreta SQL</h1>
        <p>Bases de Datos Relacionales: desde cero hasta avanzado. Apuntes, ejemplos prácticos y ejercicios con la base de datos <code style="color:#6EE7B7;background:rgba(0,0,0,.3);padding:.1em .4em;border-radius:4px">academia_sql</code>.</p>
        <div class="hero-badges">
          <span class="hero-badge">🔵 SQL Básico</span>
          <span class="hero-badge">🟡 SQL Intermedio</span>
          <span class="hero-badge">🔴 SQL Avanzado</span>
          <span class="hero-badge">⚡ MySQL</span>
          <span class="hero-badge">🏗️ Normalización</span>
        </div>
      </div>

      <div style="margin-bottom:2.5rem">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.4rem">
          <span class="home-section-title" style="margin:0">Tu progreso</span>
          <span style="font-size:.85rem;color:var(--color-text-muted)">${completed} / ${total} temas visitados (${pct}%)</span>
        </div>
        <div class="progress-bar-wrapper"><div class="progress-bar" style="width:${pct}%"></div></div>
      </div>

      ${STATE.recentTopics.length ? `
      <div style="margin-bottom:2.5rem">
        <div class="home-section-title">Últimos temas vistos</div>
        <div class="recent-topics-list">${recentHtml}</div>
      </div>` : ''}

      <div class="home-section-title">Módulos de aprendizaje</div>
      <div class="cards-grid">
        ${MODULES.map(mod => `
          <div class="module-card" onclick="navigate('${mod.topics[0].id}')">
            <div class="mc-icon">${mod.icon}</div>
            <div class="mc-title">${mod.title}</div>
            <div class="mc-desc">${mod.description}</div>
            <div class="mc-badge"><span class="badge badge-${mod.level}">${mod.level}</span></div>
          </div>
        `).join('')}
        <div class="module-card" onclick="navigate('practica')">
          <div class="mc-icon">🏋️</div>
          <div class="mc-title">Ejercicios de Práctica</div>
          <div class="mc-desc">Ejercicios organizados por nivel con soluciones.</div>
          <div class="mc-badge"><span class="badge badge-basico">todos</span></div>
        </div>
        <div class="module-card lab-card" onclick="navigate('lab')">
          <div class="mc-icon">⚗️</div>
          <div class="mc-title">Laboratorio SQL</div>
          <div class="mc-desc">Escribe y ejecuta SQL real en el navegador. Sin servidor, sin instalar nada.</div>
          <div class="mc-badge"><span class="badge" style="background:#7C3AED;color:#fff">nuevo</span></div>
        </div>
      </div>

      <div class="learning-path">
        <div class="home-section-title" style="margin:0 0 1rem">Ruta recomendada de aprendizaje</div>
        <div class="path-steps">
          ${[
            ['Entender qué es una base de datos','Módulo 1: Fundamentos — Bases de Datos, SQL, SGBD'],
            ['Aprender tablas, llaves y relaciones','Módulo 2: Modelo Relacional y Módulo 3: Normalización'],
            ['Importar la base de datos de práctica','Módulo 4: Base de Datos academia_sql'],
            ['Practicar SELECT y filtros básicos','Módulo 5: SQL Básico — SELECT, WHERE, LIKE, ORDER BY'],
            ['Aprender JOINs y agrupaciones','Módulo 6: SQL Intermedio — JOIN, GROUP BY, HAVING'],
            ['Avanzar a subconsultas, CTEs y window functions','Módulo 7: SQL Avanzado'],
          ].map(([title, desc], i) => `
            <div class="path-step">
              <div class="step-num">${i + 1}</div>
              <div class="step-body">
                <div class="step-title">${title}</div>
                <div class="step-desc">${desc}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="margin-bottom:2rem">
        <div class="home-section-title">Base de datos usada en los ejemplos</div>
        <div class="schema-diagram">
          ${[
            { name: 'estudiantes',   pk: 'estudiante_id', fields: ['nombre','apellido','ciudad','carrera'] },
            { name: 'cursos',        pk: 'curso_id',      fields: ['nombre','nivel','precio','profesor_id'] },
            { name: 'inscripciones', pk: 'inscripcion_id',fields: ['estudiante_id FK','curso_id FK','calificacion'] },
            { name: 'empleados',     pk: 'empleado_id',   fields: ['nombre','cargo','salario','departamento_id'] },
            { name: 'departamentos', pk: 'departamento_id',fields: ['nombre','presupuesto','ciudad'] },
            { name: 'ventas',        pk: 'venta_id',      fields: ['cliente_id FK','total','estado'] },
          ].map(t => `
            <div class="schema-table-card">
              <div class="stc-header">${t.name}</div>
              <div class="stc-body">
                <div class="stc-field pk"><span class="field-name">${t.pk}</span><span class="field-type">PK</span></div>
                ${t.fields.map(f => {
                  const isFK = f.includes('FK');
                  const fname = f.replace(' FK','');
                  return `<div class="stc-field ${isFK ? 'fk' : ''}"><span class="field-name">${fname}</span><span class="field-type">${isFK ? 'FK' : ''}</span></div>`;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:.75rem">
          <button class="btn-sm btn-primary" onclick="navigate('academia-sql')">Ver documentación completa →</button>
        </div>
      </div>
    </div>
  `);
}

// ── TOPIC PAGE ───────────────────────────────────────────────
function renderTopic(topic) {
  STATE.currentTopicId = topic.id;
  addToRecent(topic.id);
  markCompleted(topic.id);
  setActiveSidebarLink(topic.id);

  const isFav = STATE.favorites.includes(topic.id);

  // Build flat nav list
  const allTopics = TOPIC_INDEX;
  const currentIdx = allTopics.findIndex(t => t.id === topic.id);
  const prevTopic = currentIdx > 0 ? allTopics[currentIdx - 1] : null;
  const nextTopic = currentIdx < allTopics.length - 1 ? allTopics[currentIdx + 1] : null;

  // Build TOC from h2 headings
  const h2Matches = [...(topic.content || '').matchAll(/<h2[^>]*>(.*?)<\/h2>/gi)];
  const tocHtml = h2Matches.length > 1
    ? `<div class="toc">
        <div class="toc-title">En esta página</div>
        <ul>${h2Matches.map(m => `<li><a href="#h-${slugify(m[1])}">${m[1]}</a></li>`).join('')}</ul>
      </div>` : '';

  // Process content to add IDs to h2
  let processedContent = (topic.content || '')
    .replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (_, attr, txt) =>
      `<h2${attr} id="h-${slugify(txt)}">${txt}</h2>`)
    .replace(/<pre><code([^>]*)>([\s\S]*?)<\/code><\/pre>/g, (_, attr, code) => {
      const lang = (attr.match(/class="language-(\w+)"/) || [])[1] || 'sql';
      const highlighted = lang === 'sql' ? highlightSQL(code) : escapeHtml(code);
      return `<div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-lang">${lang}</span>
          <button class="btn-copy" onclick="copyCode(this)">📋 Copiar</button>
        </div>
        <pre><code>${highlighted}</code></pre>
      </div>`;
    });

  // Quiz section
  const quizHtml = topic.quizQuestions && topic.quizQuestions.length
    ? renderQuiz(topic.quizQuestions)
    : '';

  setContent(`
    <div class="page-enter">
      <div class="breadcrumb">
        <a href="#home">Inicio</a>
        <span class="sep">›</span>
        <span>${topic.moduleTitle}</span>
        <span class="sep">›</span>
        <span>${topic.title}</span>
      </div>

      <div class="topic-header">
        <div style="flex:1">
          <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:.4rem">
            <span class="badge badge-${topic.level}">${topic.level}</span>
            <span style="font-size:.8rem;color:var(--color-text-muted)">${topic.moduleIcon} ${topic.moduleTitle}</span>
          </div>
          <h1>${topic.title}</h1>
        </div>
        <button class="btn-fav ${isFav ? 'active' : ''}" onclick="toggleFavorite('${topic.id}')" title="Agregar a favoritos">
          ${isFav ? '⭐' : '☆'}
        </button>
      </div>

      ${tocHtml}

      <div class="content-body">
        ${processedContent}
      </div>

      ${quizHtml}

      <div class="topic-nav">
        ${prevTopic ? `
          <button class="topic-nav-btn" onclick="navigate('${prevTopic.id}')">
            <div class="tnb-label">← Anterior</div>
            <div class="tnb-title">${prevTopic.title}</div>
          </button>` : '<div></div>'}
        ${nextTopic ? `
          <button class="topic-nav-btn next" onclick="navigate('${nextTopic.id}')">
            <div class="tnb-label">Siguiente →</div>
            <div class="tnb-title">${nextTopic.title}</div>
          </button>` : ''}
      </div>
    </div>
  `);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── SQL LAB ──────────────────────────────────────────────────

const LAB_EXAMPLES = [
  { label: 'Ver estudiantes',   sql: 'SELECT nombre, apellido, ciudad, carrera\nFROM estudiantes\nLIMIT 10;' },
  { label: 'Ver cursos',        sql: 'SELECT nombre, nivel, precio, duracion_horas\nFROM cursos\nORDER BY precio;' },
  { label: 'Empleados + dept',  sql: 'SELECT e.nombre, e.apellido, e.cargo, d.nombre AS departamento\nFROM empleados e\nINNER JOIN departamentos d\n  ON e.departamento_id = d.departamento_id\nORDER BY d.nombre;' },
  { label: 'GROUP BY',          sql: 'SELECT d.nombre AS departamento,\n       COUNT(*) AS empleados,\n       ROUND(AVG(e.salario), 0) AS salario_promedio\nFROM empleados e\nJOIN departamentos d ON e.departamento_id = d.departamento_id\nGROUP BY d.departamento_id, d.nombre\nORDER BY salario_promedio DESC;' },
  { label: 'LEFT JOIN cursos',  sql: 'SELECT c.nombre AS curso, c.nivel,\n       COUNT(i.inscripcion_id) AS inscritos\nFROM cursos c\nLEFT JOIN inscripciones i ON c.curso_id = i.curso_id\nGROUP BY c.curso_id, c.nombre, c.nivel\nORDER BY inscritos DESC;' },
  { label: 'Subconsulta',       sql: 'SELECT nombre, apellido, salario\nFROM empleados\nWHERE salario > (SELECT AVG(salario) FROM empleados)\nORDER BY salario DESC;' },
  { label: 'Ver tablas',        sql: "SELECT name AS tabla FROM sqlite_master\nWHERE type = 'table'\nORDER BY name;" },
];

async function initSQLLab() {
  if (LAB_READY) return true;
  const statusEl = document.getElementById('lab-status');
  if (statusEl) statusEl.textContent = 'Cargando motor SQL...';

  try {
    if (typeof initSqlJs === 'undefined') {
      throw new Error('sql.js no se cargó. Verifica tu conexión a internet.');
    }
    const SQL = await initSqlJs({
      locateFile: file =>
        `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`,
    });
    LAB_DB = new SQL.Database();
    LAB_DB.run(LAB_SCHEMA);
    LAB_READY = true;
    if (statusEl) statusEl.remove();
    const runBtn = document.getElementById('lab-run-btn');
    if (runBtn) { runBtn.disabled = false; runBtn.textContent = '▶ Ejecutar'; }
    return true;
  } catch (e) {
    if (statusEl) {
      statusEl.innerHTML = `<div class="lab-error">❌ No se pudo inicializar el laboratorio: ${escapeHtml(e.message)}<br><small>Necesitas conexión a internet la primera vez que abres el Lab.</small></div>`;
    }
    return false;
  }
}

async function renderLabPage() {
  STATE.currentTopicId = 'lab';
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  const labLink = document.querySelector('a[href="#lab"]');
  if (labLink) labLink.classList.add('active');

  const defaultSQL = 'SELECT nombre, apellido, ciudad, carrera\nFROM estudiantes\nLIMIT 10;';

  setContent(`
    <div class="page-enter">
      <div class="topic-header" style="margin-bottom:1rem">
        <div>
          <h1>⚗️ Laboratorio SQL</h1>
          <p style="color:var(--color-text-muted);margin-top:.25rem">
            Escribe y ejecuta SQL real directamente en el navegador usando la base de datos <code>academia_sql</code> completa.
            Motor: <strong>SQLite</strong> — compatible con el 95% de lo que aprendes en MySQL.
          </p>
        </div>
      </div>

      <div id="lab-status" class="lab-status-loading">
        <span class="lab-spinner"></span> Cargando motor SQL (requiere internet la primera vez)...
      </div>

      <div class="lab-examples-row">
        <span style="font-size:.8rem;color:var(--color-text-muted);flex-shrink:0">Ejemplos rápidos:</span>
        ${LAB_EXAMPLES.map(ex => `
          <button class="lab-example-chip" onclick="setLabSQL(${JSON.stringify(ex.sql)})">${ex.label}</button>
        `).join('')}
      </div>

      <div class="lab-editor-wrapper">
        <div class="lab-editor-header">
          <span class="lab-editor-label">SQL</span>
          <div style="display:flex;gap:.5rem;align-items:center">
            <span class="lab-hint">Ctrl + Enter para ejecutar</span>
            <button class="btn-sm" onclick="clearLabEditor()">Limpiar</button>
            <button id="lab-run-btn" class="btn-sm btn-primary lab-run-btn" onclick="runLabQuery()" disabled>
              ⏳ Iniciando...
            </button>
          </div>
        </div>
        <textarea
          id="lab-sql"
          class="lab-textarea"
          spellcheck="false"
          autocorrect="off"
          autocapitalize="off"
          placeholder="-- Escribe tu SQL aquí..."
        >${defaultSQL}</textarea>
      </div>

      <div id="lab-results" class="lab-results-area">
        <div class="lab-results-placeholder">
          Los resultados de tu consulta aparecerán aquí.
        </div>
      </div>

      <div class="lab-info-footer">
        <strong>Tablas disponibles:</strong>
        departamentos · empleados · categorias · profesores · cursos · estudiantes · inscripciones · clientes · productos · ventas · detalle_ventas
        &nbsp;|&nbsp;
        <strong>Nota:</strong> los datos se reinician si recargas la página. INSERT/UPDATE/DELETE funcionan durante la sesión.
      </div>
    </div>
  `);

  // Atajos de teclado
  const textarea = document.getElementById('lab-sql');
  textarea.addEventListener('keydown', e => {
    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      runLabQuery();
    }
    // Tab inserts spaces
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      textarea.value = textarea.value.substring(0, start) + '  ' + textarea.value.substring(end);
      textarea.selectionStart = textarea.selectionEnd = start + 2;
    }
  });

  await initSQLLab();
}

function setLabSQL(sql) {
  const el = document.getElementById('lab-sql');
  if (el) { el.value = sql; el.focus(); }
}

function clearLabEditor() {
  const el = document.getElementById('lab-sql');
  if (el) { el.value = ''; el.focus(); }
  const results = document.getElementById('lab-results');
  if (results) results.innerHTML = '<div class="lab-results-placeholder">Los resultados de tu consulta aparecerán aquí.</div>';
}

async function runLabQuery() {
  if (!LAB_READY) {
    const ok = await initSQLLab();
    if (!ok) return;
  }

  const sql = (document.getElementById('lab-sql').value || '').trim();
  if (!sql) { showToast('Escribe una consulta SQL primero.'); return; }

  const resultsDiv = document.getElementById('lab-results');
  resultsDiv.innerHTML = '';

  // Preprocesar comandos MySQL → SQLite
  const processed = preprocessLabSQL(sql);

  try {
    const t0 = performance.now();
    const results = LAB_DB.exec(processed);
    const ms = (performance.now() - t0).toFixed(1);

    if (!results || results.length === 0) {
      // Puede ser INSERT/UPDATE/DELETE/CREATE — obtener filas afectadas
      const changes = LAB_DB.getRowsModified();
      resultsDiv.innerHTML = `
        <div class="lab-success">
          ✅ Consulta ejecutada correctamente en ${ms}ms.
          ${changes > 0 ? `<strong>${changes} fila${changes !== 1 ? 's' : ''} afectada${changes !== 1 ? 's' : ''}.</strong>` : ''}
        </div>`;
    } else {
      resultsDiv.innerHTML = results.map((res, i) => renderLabTable(res, i, results.length, ms)).join('');
    }
  } catch (e) {
    resultsDiv.innerHTML = `
      <div class="lab-error">
        <strong>❌ Error SQL:</strong><br>
        <code style="font-size:.85rem;line-height:1.6">${escapeHtml(e.message)}</code>
      </div>`;
  }
}

function preprocessLabSQL(sql) {
  return sql
    .replace(/\bSHOW\s+TABLES\b\s*;?/gi,
      "SELECT name AS tabla FROM sqlite_master WHERE type='table' ORDER BY name;")
    .replace(/\bDESCRIBE\s+(\w+)\s*;?/gi,
      'PRAGMA table_info($1);')
    .replace(/\bDESC\s+(\w+)\s*;?/gi,
      (_, t) => /^(SELECT|FROM|ORDER|GROUP|HAVING|WHERE)/i.test(_.trim()) ? _ : `PRAGMA table_info(${t});`)
    .replace(/\bUSE\s+\w+\s*;?/gi, '-- USE no es necesario en SQL Lab');
}

function renderLabTable(res, idx, total, ms) {
  const { columns, values } = res;
  const count = values.length;
  return `
    <div class="lab-result-block">
      <div class="lab-result-header">
        <span>${total > 1 ? `Resultado ${idx + 1}` : 'Resultado'}</span>
        <span style="color:var(--color-text-muted);font-size:.8rem">
          ${count} fila${count !== 1 ? 's' : ''} · ${ms}ms
        </span>
      </div>
      <div class="result-table-wrapper">
        <table class="result-table">
          <thead>
            <tr>${columns.map(c => `<th>${escapeHtml(String(c ?? ''))}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${values.map(row => `
              <tr>${row.map(cell =>
                `<td>${cell === null
                  ? '<span class="lab-null">NULL</span>'
                  : escapeHtml(String(cell))}</td>`
              ).join('')}</tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ── DB Page ──────────────────────────────────────────────────
function renderDbPage() {
  const dbTopic = TOPIC_INDEX.find(t => t.id === 'academia-sql');
  if (dbTopic) renderTopic(dbTopic);
}

// ── Practice Page ────────────────────────────────────────────
function renderPracticePage(levelFilter) {
  STATE.currentTopicId = 'practica';
  const practiceLink = document.querySelector('a[href="#practica"]');
  if (practiceLink) {
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
    practiceLink.classList.add('active');
  }

  const currentFilter = levelFilter || 'todos';
  const filtered = currentFilter === 'todos'
    ? EXERCISES
    : EXERCISES.filter(e => e.level === currentFilter);

  setContent(`
    <div class="page-enter">
      <div class="topic-header">
        <div>
          <h1>🏋️ Ejercicios de Práctica</h1>
          <p style="color:var(--color-text-muted);margin-top:.3rem">
            ${EXERCISES.length} ejercicios basados en la base de datos <code>academia_sql</code>.
            Adaptados del curso original (NetflixDB).
          </p>
        </div>
      </div>

      <div class="filter-tabs">
        ${['todos','basico','intermedio','avanzado'].map(lvl => `
          <button class="filter-tab ${currentFilter === lvl ? 'active' : ''}"
            onclick="renderPracticePage('${lvl}')">
            ${lvl === 'todos' ? 'Todos' : lvl.charAt(0).toUpperCase() + lvl.slice(1)}
            (${lvl === 'todos' ? EXERCISES.length : EXERCISES.filter(e => e.level === lvl).length})
          </button>
        `).join('')}
      </div>

      ${filtered.map(ex => renderExerciseCard(ex)).join('')}
    </div>
  `);
}

function renderExerciseCard(ex) {
  return `
    <div class="exercise-card" id="ex-${ex.id}">
      <div class="ex-header">
        <span class="badge badge-${ex.level}">${ex.level}</span>
        <span class="ex-title">${ex.title}</span>
        <span style="margin-left:auto;font-size:.8rem;color:var(--color-text-muted)">${ex.topic}</span>
      </div>
      <div class="ex-desc">${ex.description}</div>
      <div class="ex-hint" id="hint-${ex.id}">💡 ${ex.hint}</div>
      <div class="ex-actions">
        <button class="btn-sm" onclick="toggleHint('${ex.id}')">💡 Pista</button>
        <button class="btn-sm btn-primary" onclick="toggleSolution('${ex.id}')">👁️ Ver solución</button>
      </div>
      <div class="ex-solution" id="sol-${ex.id}">
        <div class="code-block-wrapper">
          <div class="code-block-header">
            <span class="code-block-lang">SQL</span>
            <button class="btn-copy" onclick="copyCode(this)">📋 Copiar</button>
          </div>
          <pre><code>${highlightSQL(escapeHtml(ex.solution))}</code></pre>
        </div>
        <div class="ex-explanation">${ex.explanation}</div>
      </div>
    </div>
  `;
}

function toggleHint(id) {
  const hint = document.getElementById(`hint-${id}`);
  if (hint) hint.classList.toggle('visible');
}

function toggleSolution(id) {
  const sol = document.getElementById(`sol-${id}`);
  if (sol) sol.classList.toggle('visible');
}

// ── Quiz renderer ────────────────────────────────────────────
function renderQuiz(questions) {
  const id = `quiz-${Date.now()}`;
  return `
    <div class="quiz-section" id="${id}">
      <h3>🧠 Preguntas de repaso</h3>
      ${questions.map((q, qi) => {
        // Soporte para formato antiguo {q, a} y nuevo {q, options, correct}
        const opts = q.options
          ? q.options
          : [q.a, 'Ninguna de las anteriores', 'No aplica', 'Todas las anteriores'];
        const correctIdx = typeof q.correct === 'number' ? q.correct : 0;
        return `
        <div class="quiz-question" id="qq-${id}-${qi}" data-correct="${correctIdx}" data-answered="false">
          <div class="qnum">Pregunta ${qi + 1} de ${questions.length}</div>
          <div class="qtext">${q.q}</div>
          <ul class="quiz-options">
            ${opts.map((opt, oi) => `
              <li class="quiz-answer" id="qa-${id}-${qi}-${oi}" onclick="selectAnswer('${id}',${qi},${oi})">
                <div class="quiz-radio"></div>
                <span>${opt}</span>
              </li>
            `).join('')}
          </ul>
          <div class="quiz-feedback" id="qf-${id}-${qi}" style="display:none"></div>
          <button class="quiz-check-btn" onclick="checkAnswer('${id}',${qi})">Verificar respuesta</button>
        </div>`;
      }).join('')}
    </div>
  `;
}

function selectAnswer(quizId, qi, optionIdx) {
  const container = document.getElementById(`qq-${quizId}-${qi}`);
  if (container.dataset.answered === 'true') return;
  container.querySelectorAll('.quiz-answer').forEach((el, i) => {
    el.classList.toggle('selected', i === optionIdx);
  });
}

function checkAnswer(quizId, qi) {
  const container = document.getElementById(`qq-${quizId}-${qi}`);
  if (container.dataset.answered === 'true') return;

  const selected = container.querySelector('.quiz-answer.selected');
  if (!selected) { showToast('Selecciona una respuesta primero.'); return; }

  const correctIdx = parseInt(container.dataset.correct, 10);
  const answers = container.querySelectorAll('.quiz-answer');
  const selectedIdx = [...answers].indexOf(selected);

  container.dataset.answered = 'true';
  container.querySelector('.quiz-check-btn').disabled = true;
  container.querySelector('.quiz-check-btn').textContent = 'Respondida ✓';

  answers.forEach((el, i) => {
    if (i === correctIdx) {
      el.classList.add('correct');
    } else if (i === selectedIdx && selectedIdx !== correctIdx) {
      el.classList.add('incorrect');
    }
  });

  const feedback = document.getElementById(`qf-${quizId}-${qi}`);
  feedback.style.display = 'block';
  if (selectedIdx === correctIdx) {
    feedback.innerHTML = '<span style="color:#10B981;font-weight:600">✅ ¡Correcto!</span>';
    showToast('✅ ¡Correcto!', 'success');
  } else {
    const correctText = answers[correctIdx].querySelector('span').textContent;
    feedback.innerHTML = `<span style="color:#EF4444;font-weight:600">❌ Incorrecto.</span> La respuesta correcta es: <strong>${correctText}</strong>`;
  }
}

// ── SQL Syntax Highlighter ───────────────────────────────────
function highlightSQL(code) {
  const keywords = ['SELECT','FROM','WHERE','JOIN','INNER','LEFT','RIGHT','ON','GROUP','BY','ORDER','HAVING','LIMIT','OFFSET','DISTINCT','AS','AND','OR','NOT','IN','LIKE','BETWEEN','IS','NULL','CASE','WHEN','THEN','ELSE','END','WITH','UNION','ALL','INSERT','INTO','VALUES','UPDATE','SET','DELETE','CREATE','TABLE','DATABASE','DROP','ALTER','ADD','CONSTRAINT','PRIMARY','FOREIGN','KEY','REFERENCES','INDEX','VIEW','USE','SHOW','TABLES','DESCRIBE','AUTO_INCREMENT','DEFAULT','UNIQUE','NOT NULL','CHECK','GENERATED','STORED','TINYINT','INT','BIGINT','DECIMAL','VARCHAR','TEXT','DATE','DATETIME','ENUM','PARTITION','OVER','ROW_NUMBER','RANK','DENSE_RANK','COUNT','SUM','AVG','MIN','MAX','CONCAT','UPPER','LOWER','SUBSTR','CAST','CEILING','FLOOR','ROUND','COALESCE','IF','IFNULL'];
  const kwRe = new RegExp(`\\b(${keywords.join('|')})\\b`, 'gi');

  return escapeHtml(code)
    .replace(/(--.*)$/gm, '<span class="tok-cmt">$1</span>')
    .replace(/\/\*[\s\S]*?\*\//g, m => `<span class="tok-cmt">${m}</span>`)
    .replace(/'([^']*)'/g, "<span class=\"tok-str\">'$1'</span>")
    .replace(/\b(\d+\.?\d*)\b/g, '<span class="tok-num">$1</span>')
    .replace(kwRe, '<span class="tok-kw">$1</span>');
}

// ── Copy code ────────────────────────────────────────────────
function copyCode(btn) {
  const pre = btn.closest('.code-block-wrapper').querySelector('pre code');
  const text = pre ? pre.innerText : '';
  navigator.clipboard.writeText(text).then(() => {
    btn.classList.add('copied');
    btn.textContent = '✓ Copiado';
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.textContent = '📋 Copiar';
    }, 2000);
  });
}

// ── Toast ────────────────────────────────────────────────────
function showToast(msg, type) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = `toast visible ${type || ''}`;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.className = 'toast', 2500);
}

// ── Utilities ────────────────────────────────────────────────
function setContent(html) {
  document.getElementById('main').innerHTML = html;
}

function createEl(tag, attrs, innerHTML) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'onclick') el.addEventListener('click', v);
    else el.setAttribute(k, v);
  });
  if (innerHTML) el.innerHTML = innerHTML;
  return el;
}

function slugify(str) {
  return str.replace(/<[^>]+>/g, '').toLowerCase()
    .replace(/[áä]/g, 'a').replace(/[éë]/g, 'e')
    .replace(/[íï]/g, 'i').replace(/[óö]/g, 'o')
    .replace(/[úü]/g, 'u').replace(/ñ/g, 'n')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

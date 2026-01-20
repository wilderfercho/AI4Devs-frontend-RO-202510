# Mensaje de Commit Convencional

```
feat(frontend): implementar página Position con tablero Kanban para gestión de candidatos

Implementa la página Position con un tablero Kanban completo que permite visualizar
y gestionar candidatos en las distintas fases del proceso de selección mediante
drag & drop.

Características principales:
- Tablero Kanban dinámico con columnas generadas desde API
- Drag & Drop funcional usando HTML5 Drag & Drop API nativo
- Optimistic updates para mejor experiencia de usuario
- Diseño responsive (horizontal en desktop, vertical en móvil)
- Manejo completo de estados (loading, error, success)
- Navegación integrada con botón de volver

Componentes creados:
- positionService.ts: Servicio para consumir APIs de posiciones y candidatos
- CandidateCard.tsx: Componente reutilizable para mostrar información del candidato
- KanbanColumn.tsx: Componente para columnas del tablero Kanban
- KanbanBoard.tsx: Componente principal con lógica de drag & drop
- Position.tsx: Página principal que integra todos los componentes

Cambios en archivos existentes:
- App.js: Agregada ruta /positions/:id para la nueva página
- Positions.tsx: Agregada navegación al hacer clic en "Ver proceso"

Documentación:
- promt-WFS.md: Archivo para documentar todos los prompts utilizados en el proyecto

Endpoints utilizados:
- GET /positions/:id/interviewflow: Obtener flujo de entrevistas
- GET /positions/:id/candidates: Obtener candidatos de la posición
- PUT /candidates/:id: Actualizar fase del candidato

Closes #[número-de-issue-si-existe]
```

---

## Versión Corta (para commits rápidos)

```
feat(frontend): agregar tablero Kanban para gestión de candidatos en Position

- Implementa drag & drop con HTML5 nativo
- Agrega componentes reutilizables (KanbanBoard, KanbanColumn, CandidateCard)
- Integra servicios para consumo de APIs
- Diseño responsive y optimistic updates
```

---

## Formato según Conventional Commits

**Tipo:** `feat` (nueva funcionalidad)

**Ámbito:** `frontend` (cambios en el frontend)

**Descripción:** Breve descripción de la funcionalidad

**Cuerpo:** Detalles de los cambios realizados

**Footer:** Referencias a issues si aplica

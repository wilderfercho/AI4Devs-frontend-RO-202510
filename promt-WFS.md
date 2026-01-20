# Prompts del Proyecto - Workflow System (WFS)

Este archivo contiene todos los prompts utilizados durante el desarrollo del proyecto.

---

## Prompt: Implementación de Página Position con Tablero Kanban

**Fecha:** 2024

**Objetivo:** Implementar la página Position con un tablero Kanban para gestionar candidatos en un proceso de selección.

### Prompt Original

```
🎯 Prompt para IDE con IA
Actúa como frontend engineer senior, con experiencia en aplicaciones web modernas, UX/UI y consumo de APIs REST.
Tu objetivo es implementar la página Position, cuyo contenido interno muestra un tablero Kanban para gestionar los candidatos de una posición específica dentro de un proceso de selección.

🧠 Contexto funcional
La página permite visualizar y mover candidatos entre las distintas fases del proceso de contratación mediante drag & drop.
La estructura global de la aplicación (header, menú, footer) ya existe
Debes crear solo el contenido interno de la página
El positionId ya está disponible desde la ruta

🧩 Requerimientos de UI / UX
Mostrar en la parte superior:
Una flecha de volver que navegue al listado de posiciones
El título de la posición
Mostrar un Kanban dinámico:
Cada columna representa una fase del proceso
El número de columnas depende del flujo de entrevistas
Las columnas deben ordenarse por orderIndex
Cada tarjeta de candidato debe mostrar:
Nombre completo
Puntuación media (averageScore)
Drag & Drop:
Al mover una tarjeta a otra columna, se debe actualizar su fase vía API
La UI debe reflejar el cambio inmediatamente (optimistic update)
Responsive:
En desktop: columnas en horizontal
En móvil: columnas en vertical ocupando el ancho completo

🔌 Endpoints disponibles
Obtener flujo del proceso
GET /positions/:id/interviewFlow
{"positionName": "Senior backend engineer","interviewFlow": {"id": 1,"description": "Standard development interview process","interviewSteps": [{ "id": 1, "name": "Initial Screening", "orderIndex": 1 },{ "id": 2, "name": "Technical Interview", "orderIndex": 2 },{ "id": 3, "name": "Manager Interview", "orderIndex": 3 }]} } 

Obtener candidatos
GET /positions/:id/candidates
[{"fullName": "Jane Smith","currentInterviewStep": "Technical Interview","averageScore": 4} ] 

Actualizar fase del candidato
PUT /candidates/:id/stage
{"applicationId": "1","currentInterviewStep": "3" } 

🏗️ Requerimientos técnicos
Usar componentes reutilizables:
KanbanBoard
KanbanColumn
CandidateCard
Separar claramente:
lógica de datos
estado
UI
Manejar:
loading
error states
Usar drag & drop nativo o librería moderna
Código limpio, legible y escalable

✅ Resultado esperado
Una página funcional tipo Kanban
Columnas generadas dinámicamente desde la API
Candidatos correctamente ubicados
Cambio de fase persistido vía API
Buena experiencia en desktop y móvil
```

### Implementación Realizada

**Archivos creados:**
- `frontend/src/services/positionService.ts` - Servicio para consumir APIs de posiciones
- `frontend/src/components/CandidateCard.tsx` - Componente para mostrar tarjeta de candidato
- `frontend/src/components/KanbanColumn.tsx` - Componente para columnas del Kanban
- `frontend/src/components/KanbanBoard.tsx` - Componente principal del tablero Kanban con drag & drop
- `frontend/src/components/Position.tsx` - Página principal de Position

**Archivos modificados:**
- `frontend/src/App.js` - Agregada ruta `/positions/:id`
- `frontend/src/components/Positions.tsx` - Agregada navegación al hacer clic en "Ver proceso"

**Tecnologías utilizadas:**
- React con TypeScript
- React Bootstrap para UI
- React Router DOM para navegación
- HTML5 Drag & Drop API nativo
- Axios para peticiones HTTP

**Características implementadas:**
- ✅ Tablero Kanban dinámico con columnas generadas desde API
- ✅ Drag & Drop funcional con HTML5 nativo
- ✅ Optimistic updates para mejor UX
- ✅ Manejo de estados de carga y error
- ✅ Diseño responsive (horizontal en desktop, vertical en móvil)
- ✅ Navegación con botón de volver
- ✅ Separación clara de responsabilidades (servicios, componentes, lógica)

---

## Notas Adicionales

- El endpoint real del backend es `/positions/:id/interviewflow` (en minúsculas)
- El endpoint para actualizar fase es `PUT /candidates/:id` con body `{ applicationId, currentInterviewStep }`
- Se utiliza `currentInterviewStep` como número (ID del paso) en la API, pero se muestra el nombre en la UI

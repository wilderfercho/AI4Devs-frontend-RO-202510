# Guía de Pruebas - Página Position con Tablero Kanban

## 📋 Requisitos Previos

Antes de probar la aplicación, asegúrate de tener:

1. **Backend ejecutándose** en `http://localhost:3010`
2. **Base de datos PostgreSQL** corriendo (via Docker)
3. **Datos de prueba** en la base de datos (posiciones, candidatos, flujos de entrevistas)

---

## 🚀 Pasos para Probar

### 1. Verificar que el Backend esté corriendo

Abre una terminal y ejecuta:

```bash
cd backend
npm start
```

Deberías ver un mensaje indicando que el servidor está corriendo en el puerto 3010.

### 2. Verificar que la Base de Datos esté activa

```bash
# En la raíz del proyecto
docker-compose up -d
```

### 3. Iniciar el Frontend

Abre otra terminal y ejecuta:

```bash
cd frontend
npm start
```

El frontend debería abrirse automáticamente en `http://localhost:3000`

---

## ✅ Checklist de Pruebas

### Prueba 1: Navegación Básica

- [ ] **Acceder a la página de posiciones**
  - Ve a `http://localhost:3000/positions`
  - Deberías ver el listado de posiciones

- [ ] **Navegar a una posición específica**
  - Haz clic en el botón "Ver proceso" de cualquier posición
  - Deberías ser redirigido a `/positions/:id`
  - Deberías ver el título de la posición y el tablero Kanban

- [ ] **Botón de volver**
  - Haz clic en la flecha de volver (←) en la parte superior izquierda
  - Deberías regresar al listado de posiciones

### Prueba 2: Carga de Datos

- [ ] **Estado de carga**
  - Al entrar a una posición, deberías ver un spinner de carga
  - El mensaje "Cargando datos de la posición..." debería aparecer

- [ ] **Visualización del tablero**
  - Después de cargar, deberías ver:
    - El título de la posición en la parte superior
    - Columnas del Kanban (una por cada fase del proceso)
    - Las columnas ordenadas de izquierda a derecha según `orderIndex`
    - Candidatos distribuidos en sus respectivas columnas

- [ ] **Manejo de errores**
  - Si el backend no está corriendo o hay un error:
    - Deberías ver un mensaje de error
    - Debería aparecer un botón para volver a posiciones

### Prueba 3: Visualización de Candidatos

- [ ] **Tarjetas de candidatos**
  - Cada candidato debería mostrarse como una tarjeta con:
    - Nombre completo del candidato
    - Puntuación media (averageScore) con 1 decimal

- [ ] **Contador de candidatos**
  - Cada columna debería mostrar el número de candidatos en esa fase
  - Ejemplo: "3 candidatos" o "1 candidato"

- [ ] **Columnas vacías**
  - Si una columna no tiene candidatos, debería mostrar:
    - "No hay candidatos en esta fase"

### Prueba 4: Drag & Drop

- [ ] **Arrastrar candidato**
  - Haz clic y mantén presionado sobre una tarjeta de candidato
  - Arrástrala hacia otra columna
  - La tarjeta debería volverse semi-transparente mientras la arrastras

- [ ] **Soltar candidato**
  - Suelta la tarjeta en otra columna
  - El candidato debería moverse inmediatamente (optimistic update)
  - Deberías ver un indicador "Actualizando..." brevemente
  - El candidato debería aparecer en la nueva columna

- [ ] **Verificar persistencia**
  - Recarga la página (F5)
  - El candidato debería permanecer en la nueva columna
  - Esto confirma que el cambio se guardó en el backend

- [ ] **Prevenir movimiento innecesario**
  - Intenta arrastrar un candidato a la misma columna donde está
  - No debería ocurrir ningún cambio

### Prueba 5: Manejo de Errores en Drag & Drop

- [ ] **Error al actualizar**
  - Simula un error desconectando el backend temporalmente
  - Intenta mover un candidato
  - Deberías ver un mensaje de error
  - El candidato debería volver a su posición original (reversión del optimistic update)

### Prueba 6: Diseño Responsive

- [ ] **Desktop (ancho > 768px)**
  - Las columnas deberían estar en horizontal
  - Deberías poder hacer scroll horizontal si hay muchas columnas

- [ ] **Móvil (ancho < 768px)**
  - Abre las herramientas de desarrollador (F12)
  - Activa el modo responsive
  - Establece el ancho a menos de 768px
  - Las columnas deberían apilarse verticalmente
  - Cada columna debería ocupar el 100% del ancho

### Prueba 7: Rendimiento y UX

- [ ] **Optimistic Updates**
  - Los cambios deberían verse inmediatamente
  - No deberías tener que esperar la respuesta del servidor para ver el cambio

- [ ] **Feedback visual**
  - Al arrastrar, la tarjeta debería tener opacidad reducida
  - Al soltar, debería aparecer un indicador de carga breve

---

## 🐛 Solución de Problemas Comunes

### Problema: "Error al cargar los datos de la posición"

**Soluciones:**
1. Verifica que el backend esté corriendo en `http://localhost:3010`
2. Verifica que la posición con ese ID exista en la base de datos
3. Revisa la consola del navegador (F12) para ver errores específicos
4. Verifica que los endpoints del backend estén correctamente configurados:
   - `GET /positions/:id/interviewflow`
   - `GET /positions/:id/candidates`

### Problema: "No se puede arrastrar el candidato"

**Soluciones:**
1. Asegúrate de hacer clic y mantener presionado antes de arrastrar
2. Verifica que el candidato tenga `draggable={true}` en el código
3. Revisa la consola del navegador para errores de JavaScript

### Problema: "El candidato no se mueve después de soltarlo"

**Soluciones:**
1. Verifica que el backend esté respondiendo correctamente
2. Revisa la consola del navegador para errores de red
3. Verifica que el endpoint `PUT /candidates/:id` esté funcionando
4. Revisa que el `applicationId` y `currentInterviewStep` sean correctos

### Problema: "Las columnas no se ordenan correctamente"

**Soluciones:**
1. Verifica que los `orderIndex` en la base de datos sean correctos
2. Revisa que el servicio `getInterviewFlowByPosition` devuelva los pasos ordenados

---

## 📝 Datos de Prueba Recomendados

Para probar correctamente, asegúrate de tener en tu base de datos:

1. **Al menos una posición** con un flujo de entrevistas asociado
2. **Un flujo de entrevistas** con al menos 3 pasos (fases)
3. **Al menos 2-3 candidatos** asociados a esa posición
4. **Candidatos en diferentes fases** del proceso para ver la distribución

### Ejemplo de datos de prueba:

```sql
-- Posición con ID 1
-- Flujo de entrevistas con pasos:
--   1. Initial Screening (orderIndex: 1)
--   2. Technical Interview (orderIndex: 2)
--   3. Manager Interview (orderIndex: 3)

-- Candidatos:
--   - Candidato 1 en "Initial Screening"
--   - Candidato 2 en "Technical Interview"
--   - Candidato 3 en "Manager Interview"
```

---

## 🔍 Verificación de Endpoints

Puedes probar los endpoints directamente con curl o Postman:

### Obtener flujo de entrevistas:
```bash
curl http://localhost:3010/positions/1/interviewflow
```

### Obtener candidatos:
```bash
curl http://localhost:3010/positions/1/candidates
```

### Actualizar fase de candidato:
```bash
curl -X PUT http://localhost:3010/candidates/1 \
  -H "Content-Type: application/json" \
  -d '{"applicationId": "1", "currentInterviewStep": "2"}'
```

---

## ✅ Resultado Esperado

Al completar todas las pruebas, deberías tener:

- ✅ Una página Position completamente funcional
- ✅ Tablero Kanban con columnas dinámicas
- ✅ Drag & Drop funcionando correctamente
- ✅ Cambios persistidos en el backend
- ✅ Diseño responsive funcionando
- ✅ Manejo adecuado de errores y estados de carga

---

## 📞 Soporte

Si encuentras algún problema que no esté cubierto en esta guía:

1. Revisa la consola del navegador (F12 → Console)
2. Revisa los logs del backend
3. Verifica que todos los servicios estén corriendo
4. Consulta el archivo `promt-WFS.md` para más detalles de la implementación

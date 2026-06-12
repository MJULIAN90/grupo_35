todo-api/
├── index.js
├── package-lock.json
├── package.json
├── src/
│   ├── app.js
│   ├── middlewares/
│   │   └── errorHandler.js
│   └── utils/
│       └── validators.js
├── test/
│   ├── app.test.js
│   └── validators.test.js
└── vitest.config.js

# Entrega de la homework

El estudiante debe entregar un proyecto llamado `todo-api` que incluya:

- Configuración inicial con `package.json`
- Servidor Express funcionando
- Rutas CRUD para tareas
- Validaciones separadas en `validators.js`
- Middleware de errores en `errorHandler.js`
- Pruebas manuales realizadas con Postman, Thunder Client o Insomnia
- Tests con Vitest y Supertest

---

# Criterios de evaluación

## Funcionalidad

- `POST /tasks` crea tareas correctamente.
- `GET /tasks` lista todas las tareas.
- `GET /tasks/:id` obtiene una tarea por ID.
- `PUT /tasks/:id` actualiza una tarea.
- `DELETE /tasks/:id` elimina una tarea.

## Validaciones

- `title` es obligatorio.
- `title` debe ser string.
- `title` debe tener mínimo 3 caracteres.
- `title` no debe exceder 100 caracteres.
- `priority` solo acepta `low`, `medium` o `high`.
- `completed` solo acepta valores booleanos.

## Manejo de errores

- Responde `400` cuando hay errores de validación.
- Responde `404` cuando la tarea no existe.
- Usa un middleware centralizado para errores.

## Testing

- Incluye tests para validadores.
- Incluye tests para endpoints.
- Los tests corren con:

```bash
npm start
npm test
```
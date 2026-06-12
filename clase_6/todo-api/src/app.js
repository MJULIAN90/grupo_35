import express from "express";

import {
  validarTitle,
  validarPriority,
  validarCompleted,
} from "./utils/validators.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(express.json());

// Almacenamiento en memoria
let tasks = [];

// POST /tasks - Crear tarea
app.post("/tasks", (req, res, next) => {
  const { title, priority, completed = false } = req.body;

  // Opción 1: Validar cada campo por separado y devolver errores específicos

  const errorTitle = validarTitle(title);

  if (errorTitle) {
    const error = new Error(errorTitle);
    error.status = 400;
    return next(error);
  }

  const errorPriority = validarPriority(priority);

  if (errorPriority) {
    const error = new Error(errorPriority);
    error.status = 400;
    return next(error);
  }

  const errorCompleted = validarCompleted(completed);

  if (errorCompleted) {
    const error = new Error(errorCompleted);
    error.status = 400;
    return next(error);
  }

  /*
  Opción 2: Validar todo junto y devolver el primer error encontrado

  const errorTitle = validarTitle(title);
  const errorPriority = validarPriority(priority);
  const errorCompleted = validarCompleted(completed);

  if (errorTitle || errorPriority || errorCompleted) {
    const error = new Error(errorTitle || errorPriority || errorCompleted);
    error.status = 400;
    return next(error);
  }
  */

  const newTask = {
    id: tasks.length + 1,
    title: title.trim(),
    priority: priority || "medium",
    completed,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// GET /tasks - Listar todas
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// GET /tasks/:id - Obtener por ID
app.get("/tasks/:id", (req, res, next) => {
  const task = tasks.find((task) => task.id === Number(req.params.id));

  if (!task) {
    const error = new Error("Tarea no encontrada");
    error.status = 404;
    return next(error);
  }

  res.status(200).json(task);
});

// PUT /tasks/:id - Actualizar
app.put("/tasks/:id", (req, res, next) => {
  const task = tasks.find((task) => task.id === Number(req.params.id));

  if (!task) {
    const error = new Error("Tarea no encontrada");
    error.status = 404;
    return next(error);
  }

  const { title, priority, completed } = req.body;

  // Validar solo si el campo se proporciona
  if (title !== undefined) {
    const errorTitle = validarTitle(title);

    if (errorTitle) {
      const error = new Error(errorTitle);
      error.status = 400;
      return next(error);
    }

    task.title = title.trim();
  }

  if (priority !== undefined) {
    const errorPriority = validarPriority(priority);

    if (errorPriority) {
      const error = new Error(errorPriority);
      error.status = 400;
      return next(error);
    }

    task.priority = priority;
  }

  if (completed !== undefined) {
    const errorCompleted = validarCompleted(completed);

    if (errorCompleted) {
      const error = new Error(errorCompleted);
      error.status = 400;
      return next(error);
    }

    task.completed = completed;
  }

  res.status(200).json(task);
});

// DELETE /tasks/:id - Eliminar
app.delete("/tasks/:id", (req, res, next) => {
  const index = tasks.findIndex((task) => task.id === Number(req.params.id));

  if (index === -1) {
    const error = new Error("Tarea no encontrada");
    error.status = 404;
    return next(error);
  }

  tasks.splice(index, 1);

  res.status(200).json({
    message: "Tarea eliminada",
  });
});

// Ruta no encontrada
// Esta forma funciona bien en Express 4 y Express 5
app.use((req, res, next) => {
  const error = new Error(`Ruta ${req.originalUrl} no encontrada`);
  error.status = 404;
  next(error);
});

// Middleware de errores
app.use(errorHandler);

export default app;

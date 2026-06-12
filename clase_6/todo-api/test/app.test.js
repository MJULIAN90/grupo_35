// import { describe, test, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('POST /tasks', () => {
  test('crea tarea válida', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({
        title: 'Estudiar testing'
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.title).toBe('Estudiar testing');
    expect(response.body).toHaveProperty('id');
  });

  test('rechaza title vacío', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.error).toContain('requerido');
  });

  test('rechaza priority inválida', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({
        title: 'Test',
        priority: 'urgent'
      });

    expect(response.statusCode).toBe(400);
  });
});

describe('GET /tasks/:id', () => {
  test('retorna 404 para tarea inexistente', async () => {
    const response = await request(app).get('/tasks/999');

    expect(response.statusCode).toBe(404);
  });
});
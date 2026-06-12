// import { describe, test, expect } from 'vitest';
import { validarTitle, validarPriority } from '../src/utils/validators.js';

describe('validarTitle', () => {
  test('acepta título válido', () => {
    expect(validarTitle('Comprar leche')).toBe(null);
  });
  
  test('rechaza título vacío', () => {
    expect(validarTitle('')).toContain('requerido');
  });
  
  test('rechaza título muy corto', () => {
    expect(validarTitle('Hi')).toContain('al menos 3');
  });
});

describe('validarPriority', () => {
  test('acepta prioridades válidas', () => {
    expect(validarPriority('low')).toBe(null);
    expect(validarPriority('medium')).toBe(null);
    expect(validarPriority('high')).toBe(null);
  });
  
  test('rechaza prioridad inválida', () => {
    expect(validarPriority('urgent')).toContain('debe ser');
  });
});
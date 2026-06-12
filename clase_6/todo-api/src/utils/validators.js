export function validarTitle(title) {
  if (!title) return 'El título es requerido';

  if (typeof title !== 'string') return 'El título debe ser texto';

  if (title.trim().length < 3) return 'El título debe tener al menos 3 caracteres';

  if (title.length > 100) return 'El título no puede exceder 100 caracteres';
  
  return null;
}

export function validarPriority(priority) {

  if (priority === undefined) return null; // Campo opcional

  const validos = ['low', 'medium', 'high'];

  if (!validos.includes(priority)) {
    return 'Priority debe ser: low, medium o high';
  }
  return null;
}

export function validarCompleted(completed) {
  if (completed === undefined) return null; // Campo opcional

  if (typeof completed !== 'boolean') {
    return 'Completed debe ser true o false';
  }
  return null;
}
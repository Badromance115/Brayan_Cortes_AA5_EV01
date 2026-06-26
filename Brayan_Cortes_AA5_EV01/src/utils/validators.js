// Validaciones de datos de entrada.
// Estas funciones controlan campos obligatorios, longitudes y formato básico.

function validateRegisterData({ usuario, password }) {
  const errors = [];

  if (!usuario || String(usuario).trim().length === 0) {
    errors.push('El usuario es obligatorio.');
  }

  if (usuario && String(usuario).trim().length < 3) {
    errors.push('El usuario debe tener mínimo 3 caracteres.');
  }

  if (usuario && String(usuario).trim().length > 30) {
    errors.push('El usuario debe tener máximo 30 caracteres.');
  }

  if (!password || String(password).trim().length === 0) {
    errors.push('La contraseña es obligatoria.');
  }

  if (password && String(password).length < 6) {
    errors.push('La contraseña debe tener mínimo 6 caracteres.');
  }

  if (password && String(password).length > 60) {
    errors.push('La contraseña debe tener máximo 60 caracteres.');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

function validateLoginData({ usuario, password }) {
  const errors = [];

  if (!usuario || String(usuario).trim().length === 0) {
    errors.push('El usuario es obligatorio.');
  }

  if (!password || String(password).trim().length === 0) {
    errors.push('La contraseña es obligatoria.');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

module.exports = {
  validateRegisterData,
  validateLoginData
};

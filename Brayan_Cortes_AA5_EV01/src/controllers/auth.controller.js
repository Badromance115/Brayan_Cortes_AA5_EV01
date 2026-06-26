// Controlador de autenticación.
// Recibe las peticiones HTTP, valida datos y devuelve respuestas JSON.

const {
  createUser,
  findUserByUsername,
  verifyPassword
} = require('../services/user.service');

const {
  validateRegisterData,
  validateLoginData
} = require('../utils/validators');

const { successResponse, errorResponse } = require('../utils/response');

async function registerUser(req, res, next) {
  try {
    const { usuario, password } = req.body;

    const validation = validateRegisterData({ usuario, password });
    if (!validation.isValid) {
      return errorResponse(res, 400, 'Datos inválidos para el registro', validation.errors);
    }

    const existingUser = await findUserByUsername(usuario);
    if (existingUser) {
      return errorResponse(res, 409, 'El usuario ya se encuentra registrado');
    }

    const newUser = await createUser({ usuario, password });

    return successResponse(res, 201, 'Usuario registrado correctamente', {
      id: newUser.id,
      usuario: newUser.usuario,
      creadoEn: newUser.creadoEn
    });
  } catch (error) {
    return next(error);
  }
}

async function loginUser(req, res, next) {
  try {
    const { usuario, password } = req.body;

    const validation = validateLoginData({ usuario, password });
    if (!validation.isValid) {
      return errorResponse(res, 400, 'Datos inválidos para el inicio de sesión', validation.errors);
    }

    const user = await findUserByUsername(usuario);

    // Si el usuario no existe o la contraseña no coincide, se devuelve error de autenticación.
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return errorResponse(res, 401, 'Error en la autenticación');
    }

    return successResponse(res, 200, 'Autenticación satisfactoria', {
      usuario: user.usuario,
      fechaIngreso: new Date().toISOString()
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  registerUser,
  loginUser
};

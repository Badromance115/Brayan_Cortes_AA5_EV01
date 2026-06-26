// Rutas del servicio web de autenticación.
// Define los endpoints para registrar usuarios e iniciar sesión.

const express = require('express');
const {
  registerUser,
  loginUser
} = require('../controllers/auth.controller');

const router = express.Router();

// Endpoint para registrar un nuevo usuario.
// Método: POST
// URL: /api/auth/register
router.post('/register', registerUser);

// Endpoint para iniciar sesión.
// Método: POST
// URL: /api/auth/login
router.post('/login', loginUser);

module.exports = router;

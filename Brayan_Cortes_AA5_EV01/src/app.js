// Configuración principal de la aplicación Express.
// Aquí se registran middlewares, rutas y manejador de errores.

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const { errorHandler, notFoundHandler } = require('./middleware/error.middleware');

const app = express();

// Middlewares básicos para recibir JSON y permitir pruebas desde clientes externos.
app.use(cors());
app.use(express.json());

// Ruta de estado para verificar que el servicio web está funcionando.
app.get('/api/status', (req, res) => {
  res.status(200).json({
    ok: true,
    mensaje: 'Servicio web activo',
    evidencia: 'GA7-220501096-AA5-EV01',
    modulo: 'Registro e inicio de sesión'
  });
});

// Rutas del módulo de autenticación.
app.use('/api/auth', authRoutes);

// Manejadores de errores.
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = { app };

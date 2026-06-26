// Middlewares de manejo de errores.
// Ayudan a devolver mensajes claros cuando una ruta no existe o cuando ocurre una excepción.

function notFoundHandler(req, res) {
  return res.status(404).json({
    ok: false,
    mensaje: 'Ruta no encontrada',
    ruta: req.originalUrl
  });
}

function errorHandler(error, req, res, next) {
  console.error('Error interno:', error);

  return res.status(500).json({
    ok: false,
    mensaje: 'Error interno del servidor'
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};

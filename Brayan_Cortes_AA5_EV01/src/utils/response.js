// Utilidades para estandarizar las respuestas JSON de la API.

function successResponse(res, statusCode, message, data = null) {
  return res.status(statusCode).json({
    ok: true,
    mensaje: message,
    data
  });
}

function errorResponse(res, statusCode, message, errors = []) {
  return res.status(statusCode).json({
    ok: false,
    mensaje: message,
    errores: errors
  });
}

module.exports = {
  successResponse,
  errorResponse
};

// Punto de entrada del servicio web.
// Este archivo inicia el servidor Express y muestra la URL disponible para probar la API.

require('dotenv').config();
const { app } = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('====================================================');
  console.log(' Servicio web GA7-220501096-AA5-EV01 iniciado');
  console.log(` URL base: http://localhost:${PORT}`);
  console.log(` Estado:   http://localhost:${PORT}/api/status`);
  console.log('====================================================');
});

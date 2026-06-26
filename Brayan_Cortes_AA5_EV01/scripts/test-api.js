// Script opcional para probar la API automáticamente.
// Primero ejecute en otra terminal: npm run dev

const baseUrl = 'http://localhost:3000/api/auth';
const usuario = `usuario_${Date.now()}`;
const password = 'Clave123';

async function main() {
  const registerResponse = await fetch(`${baseUrl}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, password })
  });

  console.log('Registro:', await registerResponse.json());

  const loginOkResponse = await fetch(`${baseUrl}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, password })
  });

  console.log('Login correcto:', await loginOkResponse.json());

  const loginErrorResponse = await fetch(`${baseUrl}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, password: 'claveincorrecta' })
  });

  console.log('Login incorrecto:', await loginErrorResponse.json());
}

main().catch(console.error);

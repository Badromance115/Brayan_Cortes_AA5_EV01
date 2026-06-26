// Servicio de usuarios.
// Se encarga de leer, guardar y verificar usuarios.
// Para esta evidencia se usa un archivo JSON local como almacenamiento sencillo.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const usersFilePath = path.join(__dirname, '../../data/users.json');

function ensureDataFileExists() {
  const dataFolder = path.dirname(usersFilePath);

  if (!fs.existsSync(dataFolder)) {
    fs.mkdirSync(dataFolder, { recursive: true });
  }

  if (!fs.existsSync(usersFilePath)) {
    fs.writeFileSync(usersFilePath, '[]', 'utf8');
  }
}

function readUsers() {
  ensureDataFileExists();
  const fileContent = fs.readFileSync(usersFilePath, 'utf8');
  return JSON.parse(fileContent || '[]');
}

function saveUsers(users) {
  ensureDataFileExists();
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf8');
}

function normalizeUsername(usuario) {
  return String(usuario).trim().toLowerCase();
}

// Genera un hash seguro de la contraseña usando scrypt de Node.js.
// No se guarda la contraseña en texto plano.
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedPasswordHash) {
  const [salt, originalHash] = storedPasswordHash.split(':');

  if (!salt || !originalHash) {
    return false;
  }

  const hashToCompare = crypto.scryptSync(password, salt, 64).toString('hex');

  return crypto.timingSafeEqual(
    Buffer.from(originalHash, 'hex'),
    Buffer.from(hashToCompare, 'hex')
  );
}

async function findUserByUsername(usuario) {
  const users = readUsers();
  const username = normalizeUsername(usuario);

  return users.find((user) => user.usuarioNormalizado === username) || null;
}

async function createUser({ usuario, password }) {
  const users = readUsers();

  const newUser = {
    id: crypto.randomUUID(),
    usuario: String(usuario).trim(),
    usuarioNormalizado: normalizeUsername(usuario),
    passwordHash: hashPassword(password),
    creadoEn: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);

  return newUser;
}

module.exports = {
  createUser,
  findUserByUsername,
  verifyPassword
};

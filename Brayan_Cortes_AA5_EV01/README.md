# GA7-220501096-AA5-EV01 - Diseño y desarrollo de servicios web

**Aprendiz:** Brayan Nicolas Cortes Vanegas  
**Evidencia:** GA7-220501096-AA5-EV01  
**Caso:** Servicio web para registro e inicio de sesión  
**Tecnología:** Node.js + Express  
**Repositorio:** https://github.com/Badromance115/Brayan_Cortes_AA5_EV01

## 1. Descripción

Este proyecto implementa un servicio web tipo API REST para realizar el registro de usuarios y el inicio de sesión.  
El servicio recibe un usuario y una contraseña. Si la autenticación es correcta, devuelve el mensaje **"Autenticación satisfactoria"**. Si los datos no coinciden, devuelve **"Error en la autenticación"**.

El código contiene comentarios, aplica una estructura organizada por rutas, controladores, servicios, utilidades y middlewares, y está preparado para versionamiento con Git y GitHub.

## 2. Requisitos

- Node.js instalado.
- npm instalado.
- Postman, Thunder Client o PowerShell para probar los endpoints.

## 3. Instalación

Abra PowerShell dentro de la carpeta del proyecto y ejecute:

```powershell
npm install
```

## 4. Ejecución del servicio web

```powershell
npm run dev
```

La API queda disponible en:

```text
http://localhost:3000
```

Ruta de prueba:

```text
GET http://localhost:3000/api/status
```

## 5. Endpoints principales

### Registrar usuario

```text
POST http://localhost:3000/api/auth/register
```

Cuerpo JSON:

```json
{
  "usuario": "brayan",
  "password": "Clave123"
}
```

Respuesta esperada:

```json
{
  "ok": true,
  "mensaje": "Usuario registrado correctamente"
}
```

### Iniciar sesión correcto

```text
POST http://localhost:3000/api/auth/login
```

Cuerpo JSON:

```json
{
  "usuario": "brayan",
  "password": "Clave123"
}
```

Respuesta esperada:

```json
{
  "ok": true,
  "mensaje": "Autenticación satisfactoria"
}
```

### Iniciar sesión incorrecto

```text
POST http://localhost:3000/api/auth/login
```

Cuerpo JSON:

```json
{
  "usuario": "brayan",
  "password": "claveincorrecta"
}
```

Respuesta esperada:

```json
{
  "ok": false,
  "mensaje": "Error en la autenticación"
}
```

## 6. Comandos de prueba rápida en PowerShell

Registro:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" -Method POST -ContentType "application/json" -Body '{"usuario":"brayan","password":"Clave123"}'
```

Login correcto:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" -Method POST -ContentType "application/json" -Body '{"usuario":"brayan","password":"Clave123"}'
```

Login incorrecto:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" -Method POST -ContentType "application/json" -Body '{"usuario":"brayan","password":"Error123"}'
```

## 7. Versionamiento

Para subir el proyecto a GitHub:

```powershell
git init
git add .
git commit -m "Evidencia AA5 EV01 servicio web autenticacion"
git branch -M main
git remote add origin https://github.com/Badromance115/Brayan_Cortes_AA5_EV01.git
git push -u origin main
```

## 8. Entrega

La carpeta comprimida debe llamarse:

```text
Brayan_Cortes_AA5_EV01.zip
```

Debe incluir:

- Archivos del proyecto.
- Código fuente comentado.
- Archivo `ENLACE_REPOSITORIO.txt`.
- Documentación.
- Colección de Postman.

# Diseño del servicio web - GA7-220501096-AA5-EV01

## 1. Objetivo del servicio

Diseñar y codificar un servicio web que permita registrar usuarios e iniciar sesión mediante usuario y contraseña.

## 2. Caso planteado

El servicio recibirá un usuario y una contraseña.  
Si la autenticación es correcta, devolverá un mensaje de autenticación satisfactoria.  
Si la autenticación falla, devolverá un error de autenticación.

## 3. Arquitectura propuesta

El proyecto se organiza en capas:

- `routes`: define las rutas del servicio web.
- `controllers`: recibe las peticiones HTTP y genera respuestas.
- `services`: contiene la lógica de usuarios, almacenamiento y validación de contraseña.
- `utils`: contiene validaciones y funciones de respuesta.
- `middleware`: controla errores generales de la aplicación.
- `data`: almacena usuarios en formato JSON para esta evidencia.

## 4. Endpoints diseñados

| Método | Ruta | Función |
|---|---|---|
| GET | `/api/status` | Verifica que el servicio esté activo |
| POST | `/api/auth/register` | Registra un nuevo usuario |
| POST | `/api/auth/login` | Inicia sesión con usuario y contraseña |

## 5. Reglas de validación

- El usuario es obligatorio.
- El usuario debe tener mínimo 3 caracteres.
- El usuario debe tener máximo 30 caracteres.
- La contraseña es obligatoria.
- La contraseña debe tener mínimo 6 caracteres.
- La contraseña debe tener máximo 60 caracteres.
- No se permite registrar dos usuarios con el mismo nombre.
- La contraseña no se almacena en texto plano.

## 6. Respuestas esperadas

### Registro correcto

```json
{
  "ok": true,
  "mensaje": "Usuario registrado correctamente"
}
```

### Login correcto

```json
{
  "ok": true,
  "mensaje": "Autenticación satisfactoria"
}
```

### Login incorrecto

```json
{
  "ok": false,
  "mensaje": "Error en la autenticación"
}
```

## 7. Estándares aplicados

- Nombres de archivos claros.
- Código separado por responsabilidades.
- Comentarios en el código.
- Respuestas JSON estandarizadas.
- Uso de Git y GitHub para versionamiento.
- Archivo `.gitignore` para evitar subir dependencias y datos sensibles.

# Casos de prueba del servicio web

## CP-01 - Estado del servicio

**Método:** GET  
**URL:** `/api/status`  
**Resultado esperado:** el servicio responde que está activo.

## CP-02 - Registro correcto

**Método:** POST  
**URL:** `/api/auth/register`  
**Datos:**

```json
{
  "usuario": "brayan",
  "password": "Clave123"
}
```

**Resultado esperado:** `Usuario registrado correctamente`.

## CP-03 - Registro con usuario repetido

**Método:** POST  
**URL:** `/api/auth/register`  
**Datos:** mismo usuario ya registrado.  
**Resultado esperado:** `El usuario ya se encuentra registrado`.

## CP-04 - Login correcto

**Método:** POST  
**URL:** `/api/auth/login`  
**Datos:** usuario y contraseña correctos.  
**Resultado esperado:** `Autenticación satisfactoria`.

## CP-05 - Login incorrecto

**Método:** POST  
**URL:** `/api/auth/login`  
**Datos:** usuario correcto y contraseña incorrecta.  
**Resultado esperado:** `Error en la autenticación`.

## CP-06 - Validación de campos vacíos

**Método:** POST  
**URL:** `/api/auth/login` o `/api/auth/register`  
**Datos:** usuario o contraseña vacíos.  
**Resultado esperado:** mensaje de datos inválidos.

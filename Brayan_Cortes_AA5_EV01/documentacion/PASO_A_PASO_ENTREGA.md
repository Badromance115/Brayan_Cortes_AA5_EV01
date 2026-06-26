# Paso a paso para ejecutar, versionar y entregar

## 1. Abrir la carpeta del proyecto

```powershell
cd "C:\Users\braya\Downloads\Analista y Desarrollador de Software de Alto Nivel\LEVEL SEVEN\Brayan_Cortes_AA5_EV01"
```

## 2. Instalar dependencias

```powershell
npm install
```

## 3. Ejecutar el servicio web

```powershell
npm run dev
```

## 4. Probar el servicio

Abrir Postman o usar PowerShell con `Invoke-RestMethod`.

## 5. Crear repositorio en GitHub

Nombre del repositorio:

```text
Brayan_Cortes_AA5_EV01
```

## 6. Subir a GitHub

```powershell
git init
git add .
git commit -m "Evidencia AA5 EV01 servicio web autenticacion"
git branch -M main
git remote add origin https://github.com/Badromance115/Brayan_Cortes_AA5_EV01.git
git push -u origin main
```

## 7. Verificar estado

```powershell
git status
```

Debe decir:

```text
nothing to commit, working tree clean
```

## 8. Comprimir para entregar

Eliminar `node_modules` antes de comprimir si existe:

```powershell
Remove-Item -Recurse -Force node_modules
```

Comprimir carpeta:

```powershell
Compress-Archive -Path ".\Brayan_Cortes_AA5_EV01" -DestinationPath ".\Brayan_Cortes_AA5_EV01.zip" -Force
```

## 9. Entregar

Subir el archivo:

```text
Brayan_Cortes_AA5_EV01.zip
```

en el espacio de la evidencia GA7-220501096-AA5-EV01.

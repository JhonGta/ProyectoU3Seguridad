# Plataforma Web Segura

Backend en Node.js + Express + TypeScript + MySQL + 2FA + Captcha + ABAC + HTTPS

## Instalación

1. Clona el repositorio y entra a la carpeta del proyecto.
2. Copia el archivo `.env.copy` a `.env` y configura tus variables de entorno (DB, HTTPS, etc).
3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Compila el proyecto:

   ```bash
   npm run build
   ```

5. Inicia el servidor:

   ```bash
   npm start
   ```

6. Para desarrollo puedes usar:

   ```bash
   npm run dev
   ```

## Variables de entorno necesarias (`.env`)

Ver archivo `.env.copy` y completa con tus datos reales.

## Estructura del proyecto

- `src/config/` — Configuración y variables de entorno
- `src/controllers/` — Lógica de negocio y controladores
- `src/middlewares/` — Middlewares de seguridad (2FA, Captcha, ABAC)
- `src/routes/` — Rutas de la API
- `src/index.ts` — Entrada principal del servidor

## Base de datos

- Usa MySQL. No hay conexión directa en el código, configura tu `.env`.
- Ejecuta los scripts SQL proporcionados para crear las tablas necesarias.

## HTTPS

- El servidor soporta HTTPS. Debes configurar las rutas de los certificados en `.env`.

## Seguridad

- Incluye autenticación con 2FA, Captcha local, control de acceso ABAC y Helmet.

## Frontend

- El frontend simple está en la carpeta `frontend/`.

---

**No uses este proyecto en producción sin revisarlo y adaptarlo a tus necesidades reales de seguridad.**

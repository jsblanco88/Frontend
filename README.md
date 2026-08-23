# Frontend de gestión de usuarios

Aplicación web para iniciar sesión y administrar usuarios mediante una API REST. El frontend está construido con Express, EJS, JavaScript vanilla, CSS y Axios.

## Funcionalidades

- Inicio de sesión con correo y contraseña.
- Visualización de la lista de usuarios.
- Permisos según el rol del usuario.
- Usuarios normales: solo pueden consultar la lista.
- Administradores: pueden activar, desactivar y eliminar usuarios.
- Creación de cuentas nuevas con rol `user` por defecto.
- Mensajes de validación y errores de conexión.
- Diseño responsive para escritorio y dispositivos móviles.

## Requisitos

- Node.js instalado.
- La API de usuarios ejecutándose en el puerto `9100`.
- Acceso a la base de datos configurada por la API.

## Instalación

Desde la carpeta del frontend:

```bash
npm install
```

Crea un archivo `.env` en la raíz del proyecto. Un ejemplo de configuración es:

```env
PORT=7600
API_SERVER=http://127.0.0.1:9100
```

`PORT` define el puerto del frontend y `API_SERVER` indica la dirección base de la API. No guardes contraseñas ni credenciales reales en el repositorio.

## Ejecución

Para iniciar el frontend:

```bash
npm start
```

Para ejecutarlo en modo desarrollo, reiniciando al detectar cambios:

```bash
npm run dev
```

La aplicación estará disponible en:

```text
http://localhost:7600
```

## Rutas principales

- `/`: inicio de sesión.
- `/users/create`: creación de cuentas.
- `/users/admin`: vista de gestión de usuarios.
- `/users/restore`: vista de restauración de usuarios.

## API utilizada

El frontend consume la API configurada en `API_SERVER` mediante Axios:

- `POST /api/users/login`: iniciar sesión.
- `GET /api/users`: obtener usuarios.
- `POST /api/users`: crear una cuenta.
- `PATCH /api/users/:id/deactivate`: desactivar un usuario.
- `PATCH /api/users/:id/reactivate`: activar un usuario.
- `DELETE /api/users/:id`: eliminar un usuario.

La API debe permitir solicitudes CORS desde el origen del frontend.

## Estructura

```text
Frontend/
├── components/
│   ├── accountCreation.ejs
│   ├── userManagement.ejs
│   └── userRestores.ejs
├── pages/users/
│   ├── AdminUser.ejs
│   ├── createUser.ejs
│   └── restoreUser.ejs
├── src/
│   └── app.js
├── index.html
├── index.js
├── styles.css
├── package.json
└── .env
```

## Seguridad

El archivo `.env` contiene configuración local y puede incluir información sensible. No lo publiques ni lo subas al repositorio. Las contraseñas de los usuarios deben ser gestionadas y cifradas por la API, nunca por el navegador.

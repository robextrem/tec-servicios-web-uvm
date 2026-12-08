# Semana 8 — CRUD de usuarios con MySQL

Demo en Express con conexión a MySQL local usando `mysql2` (pool de conexiones) y placeholders `?` con valores separados — nada de concatenar strings en el SQL.

## Requisitos

- Node.js v18 o superior
- MySQL corriendo en `localhost:3306`

## Instalación

```bash
cd semana8
npm install
```

## Base de datos

Crea la base y la tabla corriendo esto en tu MySQL:

```sql
CREATE DATABASE tec_web;
USE tec_web;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE
);

INSERT INTO usuarios (nombre, email) VALUES
  ('Ana López', 'ana@uvm.edu'),
  ('Luis García', 'luis@uvm.edu');
```

## Conexión

`db.js` trae los valores directos (para la demo local) en un objeto con campos separados:

```js
const pool = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: 'password',
  database: 'tec_web',
});
```

Si tu usuario/contraseña de MySQL son otros, edítalos ahí. Después de la clase, los valores se mueven a un `.env`.

**Importante:** la app no crea nada — la base y la tabla se crean corriendo el query de arriba en MySQL, como parte de la práctica.

## Ejecución

```bash
npm run dev
```

El servidor queda en `http://localhost:3000` (usa `PORT=3008 npm run dev` para cambiar el puerto). Abre el navegador en esa dirección para la demo visual, o usa la API directo.

## Endpoints

| Método | Ruta | SQL | Respuesta |
|--------|------|-----|-----------|
| GET | `/usuarios` | SELECT | 200 + JSON |
| GET | `/usuarios/:id` | SELECT | 200 + JSON · 404 |
| POST | `/usuarios` | INSERT | 201 + usuario creado |
| PUT | `/usuarios/:id` | UPDATE | 200 confirmación |
| DELETE | `/usuarios/:id` | DELETE | 204 No Content |

## Estructura

```
semana8/
├─ index.js                      # punto de entrada — crea la tabla y arranca
├─ db.js                         # pool de conexiones a MySQL
├─ controllers/
│  └─ usuarios.controller.js     # CRUD con placeholders ?
├─ routes/
│  └─ usuarios.routes.js         # delega en el controlador
└─ public/
   └─ index.html                 # demo visual del CRUD
```

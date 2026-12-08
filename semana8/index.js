import express from 'express';
import usuariosRouter from './routes/usuarios.routes.js';

const app = express();

app.use(express.json());
app.use(express.static('public'));

app.use(usuariosRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`API lista en http://localhost:${port}`);
});

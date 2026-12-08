import db from '../db.js';

export const getAll = async (req, res) => {
  const [usuarios] = await db.query('SELECT * FROM usuarios');
  res.json(usuarios);
};

export const getOne = async (req, res) => {
  const id = req.params.id
  const [rows] = await db.query(
    'SELECT * FROM usuarios WHERE id = ?',
    [id]
  );
  const usuario = rows.at(0);

  if (!usuario) {
    return res.status(404).json({
      error: 'No encontrado'
    });
  }

  res.json(usuario);
};

export const create = async (req, res) => {
  const { nombre, email } = req.body;
  await db.query(
    'INSERT INTO usuarios (nombre, email) VALUES (?, ?)',
    [nombre, email]
  );
  const [rows] = await db.query(
    'SELECT * FROM usuarios WHERE email = ?',
    [email]
  );
  res.status(201).json(rows.at(0));
};

export const update = async (req, res) => {
  const { nombre, email } = req.body;
  await db.query(
    'UPDATE usuarios SET nombre = ?, email = ? WHERE id = ?',
    [nombre, email, req.params.id]
  );
  res.json({
    actualizado: true
  });
};

export const remove = async (req, res) => {
  await db.query(
    'DELETE FROM usuarios WHERE id = ?',
    [req.params.id]
  );
  res.status(204).end();
};

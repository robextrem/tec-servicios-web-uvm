import mysql from 'mysql2/promise';

//Falta instalar dotenv

const db = await mysql.createConnection({
  /*host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'tec_web_',*/
  host:     process.env.DB_HOST,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME

});

export default db;

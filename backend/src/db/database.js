import dotenv from 'dotenv';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

// Necesario para usar __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargamos variables de entorno
dotenv.config();

// Resolvemos el path de la base de datos desde .env
const dbPath = path.resolve(process.env.DB_PATH);

// Abrimos la base de datos SQLite
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al abrir la base de datos', err);
  } else {
    console.log('Base de datos SQLite conectada');
  }
});

export default db;

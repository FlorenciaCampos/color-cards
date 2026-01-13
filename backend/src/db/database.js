
require("dotenv").config();

const sqlite3 = require("sqlite3").verbose();
const path = require("path");


const dbPath = path.resolve(process.env.DB_PATH);



const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error al abrir la base de datos", err);
  } else {
    console.log("Base de datos SQLite conectada");
  }
});

module.exports = db;

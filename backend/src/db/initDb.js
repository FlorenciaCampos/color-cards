require("dotenv").config();
const db = require("./database");

// Activamos claves foráneas para futuras relaciones (cards → users)
db.run("PRAGMA foreign_keys = ON;");

const createUsersTableSQL = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  location TEXT,
  disciplines TEXT,
  bio TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`;

db.run(createUsersTableSQL, (err) => {
  if (err) {
    console.error("❌ Error creando tabla users:", err.message);
  } else {
    console.log("✅ Tabla users creada (o ya existía).");
  }
  db.close();
});
``

import db from '../db/database.js';

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

export const UserModel = {
  async create({ email, password_hash, full_name, location, disciplines, bio }) {
    const sql = `
      INSERT INTO users (email, password_hash, full_name, location, disciplines, bio)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const result = await run(sql, [
      email,
      password_hash,
      full_name,
      location ?? null,
      disciplines ?? null,
      bio ?? null
    ]);

    return result.lastID;
  },

  async findByEmail(email) {
    return get(`SELECT * FROM users WHERE email = ?`, [email]);
  },

  async findById(id) {
    return get(`SELECT * FROM users WHERE id = ?`, [id]);
  }
};

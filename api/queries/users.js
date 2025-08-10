import { pool } from "../db.js";

export async function createUser({ email, password, rol, lenguage }) {
  const text = `
    INSERT INTO usuarios (email, password, rol, lenguage)
    VALUES ($1, $2, $3, $4)
    RETURNING id, email, rol, lenguage
  `;
  const values = [email, password, rol, lenguage];
  const { rows } = await pool.query(text, values);
  return rows[0];
}

export async function getUserByEmail(email) {
  const { rows } = await pool.query(
    "SELECT * FROM usuarios WHERE email = $1 LIMIT 1",
    [email]
  );
  return rows[0] || null;
}

export async function getUserPublicByEmail(email) {
  const { rows } = await pool.query(
    "SELECT id, email, rol, lenguage FROM usuarios WHERE email = $1 LIMIT 1",
    [email]
  );
  return rows[0] || null;
}

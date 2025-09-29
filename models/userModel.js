import pool from "../config/db.js";

export const findById = async (id) => {
  const [rows] = await pool.query("SELECT id, username, email FROM users WHERE id = ?", [id]);
  return rows[0];
};

export const findByEmail = async (email) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

export const findByUsername = async (username) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE username = ?", [username]);
  return rows[0];
};

export const createUser = async (username, email, hashedPassword) => {
  await pool.query(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
    [username, email, hashedPassword]
  );
};
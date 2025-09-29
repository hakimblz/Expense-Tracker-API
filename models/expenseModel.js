import pool from "../config/db.js";

export const createExpense = async (userId, amount, category, date, description) => {
  await pool.query(
    "INSERT INTO expenses (user_id, amount, category, date, description) VALUES (?, ?, ?, ?, ?)",
    [userId, amount, category, date, description]
  );
};

export const getExpensesByUser = async (userId) => {
  const [rows] = await pool.query("SELECT * FROM expenses WHERE user_id = ?", [userId]);
  return rows;
};

export const getExpenseById = async (id, userId) => {
  const [rows] = await pool.query("SELECT * FROM expenses WHERE id = ? AND user_id = ?", [id, userId]);
  return rows[0];
};

export const updateExpense = async (id, userId, data) => {
  await pool.query(
    "UPDATE expenses SET amount = ?, category = ?, date = ?, description = ? WHERE id = ? AND user_id = ?",
    [data.amount, data.category, data.date, data.description, id, userId]
  );
};

export const deleteExpense = async (id, userId) => {
  await pool.query("DELETE FROM expenses WHERE id = ? AND user_id = ?", [id, userId]);
};
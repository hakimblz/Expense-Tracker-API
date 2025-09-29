import jwt from "jsonwebtoken";
import pool from "../config/db.js"; // Ton pool MySQL

export const authMiddleware = async (req, res, next) => {
  let token;
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Récupérer l'utilisateur depuis MySQL
    const [rows] = await pool.query("SELECT id, username FROM users WHERE id = ?", [decoded.id]);
    if (rows.length === 0) return res.status(401).json({ message: "Not authorized, user not found" });
    req.user = rows[0];
    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: "Not authorized, token invalid" });
  }
};
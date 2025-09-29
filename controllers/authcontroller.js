import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db.js"; // ta connexion MySQL

// 👉 REGISTER
export const register = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Vérifier si username existe déjà
    const [usernameRows] = await pool.query("SELECT * FROM users WHERE username = ?", [username]);
    if (usernameRows.length > 0) {
      return res.status(400).json({ message: "Username already exists" });
    }

    // Vérifier si email existe déjà
    const [emailRows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (emailRows.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hacher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 8);

    // Insérer l'utilisateur dans MySQL
    await pool.query(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      [username, email, hashedPassword]
    );

    res.status(201).json({ message: "User registered successfully ✅" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 👉 LOGIN
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Vérifier si l'email existe
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) {
      return res.status(400).json({ message: "Email or password is incorrect" });
    }

    const user = rows[0];

    // Vérifier le mot de passe
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Email or password is incorrect" });
    }

    // Générer le token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Login successful ✅", token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }

};


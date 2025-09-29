import express from "express";
import dotenv from "dotenv";
import pool from "./config/db.js"; // ton pool MySQL

import authRoutes from "./routes/authRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import reportRoutes from "./routes/reportRoutes.js"; // petit fix du nom

dotenv.config();

const app = express();

// Vérifier connexion MySQL
pool.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Erreur de connexion MySQL:", err);
    process.exit(1); // arrêter le serveur si DB non dispo
  }
  console.log("✅ Connecté à MySQL");
  connection.release(); // libère la connexion
});

app.use(express.json());

// Routes principales
app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/reports", reportRoutes);

// Middleware gestion d’erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

export default app;

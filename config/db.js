import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config(); // charge le fichier .env

// Créer une connexion avec les infos du .env
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: process.env.PORT
});

// Exporter la connexion
export default pool;

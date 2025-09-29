import { Router } from "express";
import { register, login } from "../controllers/authcontroller.js";

const router = Router();

// Route pour l’inscription
router.post("/register", register);

// Route pour la connexion
router.post("/login", login);

router.get("/test", (req, res) => res.send("Test OK"));

export default router;
